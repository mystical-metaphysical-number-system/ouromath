export class MMPNumber {
    sign: -1 | 0 | 1; // -1 for negative, 0 for zero, 1 for positive
    magnitude: () => AsyncGenerator<number>;  // digit generator for exact arithmetic, e.g. [2,4,5] = 245 in given base
    precision: number; // maximum iterator steps - infinity for void/nothing (no displacement = infinite precision)
    base: number = 10;
    rank: number;
    constructor(
        {
            sign,
            magnitude,
            precision,
            rank,
        }: {
            sign: -1 | 0 | 1;
            magnitude: () => AsyncGenerator<number>;
            precision: number;
            rank?: number;
        }
    ) {
        this.sign = sign;
        this.magnitude = magnitude;
        this.precision = precision;
        this.rank = rank ?? (sign === 0 || precision === 0 ? 0 : 1);
    }


    async ouroboros (right: MMPNumber): Promise<MMPNumber> {
        // signless operands (metaphysical): peek at generator to orient the void
        if (this.sign === 0 || right.sign === 0) {
            const leftFirst = await this.magnitude().next();
            const rightFirst = await right.magnitude().next();
            const leftVal = leftFirst.done ? 0 : leftFirst.value;
            const rightVal = rightFirst.done ? 0 : rightFirst.value;
            const sign: -1 | 0 | 1 = rightVal > leftVal ? 1 : leftVal > rightVal ? -1 : 0;
            return new MMPNumber({
                sign,
                magnitude: async function*() { while(true) yield Infinity; },
                precision: 0,
                rank: 0
            });
        }

        const maxRank = Math.max(this.rank, right.rank);

        if (this.sign !== right.sign) {
            // cross-composition: opposite orientations promote to next rank
            // sign follows the right operand: {}_- ↻ {}_+ = +, {}_+ ↻ {}_- = -
            return new MMPNumber({
                sign: right.sign as -1 | 1,
                magnitude: async function*() { yield 1; },
                precision: 1,
                rank: maxRank + 1
            });
        }

        // self-composition: absorptive — higher rank dominates, fixed point
        const dominant = this.rank >= right.rank ? this : right;
        return new MMPNumber({
            sign: dominant.sign,
            magnitude: dominant.magnitude,
            precision: dominant.precision,
            rank: maxRank
        });
    }
    async toFloatingPoint () { 
        const digits: number[] = [];
        let steps = 0;
        const gen = this.magnitude();

        // signless + no precision: peek to distinguish pure infinity from nothingness
        if (this.sign === 0 && this.precision === 0) {
            const first = await gen.next();
            return (!first.done && first.value === Infinity) ? Infinity : 0;
        }
        
        for await (const digit of gen) {
            if (steps >= this.precision) break;
            if (digit === Infinity) return Infinity;
            digits.push(digit);
            steps++;
        }
        
        // First digit is most significant: [2,4,5] = 2*10^2 + 4*10^1 + 5*10^0 = 245
        let sum = 0;
        for (let i = 0; i < digits.length; i++) {
            sum += digits[i] * this.base ** (digits.length - 1 - i);
        }
        
        return this.sign * sum;
    }


}
