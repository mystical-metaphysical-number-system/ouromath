
import { test, describe } from 'node:test';
import assert from 'node:assert';
import {MMPNumber} from './OuroMath.ts';

describe('Ouromath', () => {

    test("The nothingness", async () => {
        const nothingness = new MMPNumber({
            // the nothigness cannot possess a sign
            sign: 0,
            // the empty generator function yields all before yielding
            magnitude: async function*() {},
            // we have full knowledge of its position on the numberline, before we yield, thuse precision is infinite
            precision: Infinity
        });
        const result = await nothingness.toFloatingPoint();
        assert.strictEqual(result, 0);
    });

    test("The nun", async () => {
        // the nun is an encodable nothingness, the inverse of the
        // if the heh is a very large but indefinite number, the nun is a very small and definite number
        const nun = new MMPNumber({
            sign: 0,
            magnitude: async function*() { yield* [0]; },
            precision: 1
        });
        const result = await nun.toFloatingPoint();
        assert.strictEqual(result, 0);
        // encoding may appear more sensible when doing perhaps a block of zeros say 5 0s
        const blockOfZeros = new MMPNumber({
            sign: 0,
            magnitude: async function*() { yield* [0, 0, 0, 0, 0]; },
            precision: 5
        });
        const blockOfZerosResult = await blockOfZeros.toFloatingPoint();
        assert.strictEqual(blockOfZerosResult, 0);
        // this blockofzeros is also 'nun' encoded as 00000
    });

    test("The infinity", async () => {
        const infinity = new MMPNumber({
            // the infinity cannot possess a sign, you'd think of negative infinities as natural, but in mmp, you'd have to proove it, which would involve trying to place it somwhere on the numberline
            // maybe giving it a negaive generator for -9999 for negative heh, thats fine, but not true infinite
            sign: 0,
            magnitude: async function*() { while(true) yield Infinity; },
            precision: 0
        });
        const result = await infinity.toFloatingPoint();
        assert.strictEqual(result, Infinity);
    });
    test("The heh", async () => {
        // heh is a very large but indefinite number, useful to encode infinites on boundaries
        const heh = new MMPNumber({
            // the infinity cannot possess a sign, you'd think of negative infinities as natural, but in mmp, you'd have to proove it, which would involve trying to place it somwhere on the numberline
            // the heh is an actual number though thus can have a sign

            sign: 1,
            magnitude: async function*() { while(true) yield 9; },
            precision: 5
        });
        const result = await heh.toFloatingPoint();
        assert.strictEqual(result, 99999);
    });

    test("ouroboros to create the infinite nothingness", async () => {
        const nothingness = new MMPNumber({
            sign: 0,
            magnitude: async function*() {},
            precision: Infinity
        });
        const infinity = new MMPNumber({
            sign: 0,
            magnitude: async function*() { while(true) yield Infinity; },
            precision: 0
        });

        const positiveVoid = await nothingness.ouroboros(infinity);
        console.log(positiveVoid);
        const positiveVoidResult = await positiveVoid.toFloatingPoint();
        console.log(positiveVoidResult);
        assert.strictEqual(positiveVoidResult, 0);
        // should return an mmpNumber with sign: 1 
        // an infinte magnitude generator
        // and no precision
        // this means it wont error because we never step into the infinite generator
        // so like a well of untapped infinite potential
        // to floating point should be 0 (positive zero if that can exist in js)

        const negativeVoid = await infinity.ouroboros(nothingness);
        console.log(negativeVoid);
        const negativeVoidResult = await negativeVoid.toFloatingPoint();
        console.log(negativeVoidResult);
        assert.strictEqual(negativeVoidResult, -0);
        // should return an mmpNumber with sign: -1 
        // an infinte magnitude generator
        // and no precision
        // this means it wont error because we never step into the infinite generator
        // so like a well of untapped infinite potential
        // just in the opposite direction
        // to floating point should be 0 (negative zero if that can exist in js)
    });

    test("ouroborosing the infinite nothingness together gives unity", async () => {
        // this is the fundemental identity of mmp 
    const nothingness = new MMPNumber({
            sign: 0,
            magnitude: async function*() {},
            precision: Infinity
        });
    const infinity = new MMPNumber({
            sign: 0,
            magnitude: async function*() { while(true) yield Infinity; },
            precision: 0
    })

    const positiveVoid = await nothingness.ouroboros(infinity);
    const negativeVoid = await infinity.ouroboros(nothingness);

    const unity = await negativeVoid.ouroboros(positiveVoid);
    const unityResult = await unity.toFloatingPoint();
    console.log(unityResult);
    assert.strictEqual(unityResult, 1);
    // unity is MMP number 1 sign:1, maginitude is just yield of [1], precision is 1

    // negative 1
    const negativeUnity = await positiveVoid.ouroboros(negativeVoid);
    const negativeUnityResult = await negativeUnity.toFloatingPoint();
    console.log(negativeUnityResult);
    assert.strictEqual(negativeUnityResult, -1);

    })

    test('MMPNumber with finite generator', async () => {
        const mmpNumber = new MMPNumber({
            sign: 1,
            magnitude: async function*() { yield* [2, 4, 5]; },
            precision: 3,
            rank: 1
        });
        const result = await mmpNumber.toFloatingPoint();
        // [2,4,5] = 2*10^2 + 4*10^1 + 5*10^0 = 200 + 40 + 5 = 245
        assert.strictEqual(result, 245);
        assert.strictEqual(mmpNumber.rank, 1);
    });

    test("ouroboros unity on on unit itself gives unity", async () => {
        const unity = new MMPNumber({
            sign: 1,
            magnitude: async function*() { yield 1; },
            precision: 1,
            rank: 1
        });
        const result = await unity.ouroboros(unity);
        console.log('result', result);
        const resultResult = await result.toFloatingPoint();
        console.log('resultResult', resultResult);
        assert.strictEqual(resultResult, 1);
        assert.strictEqual(result.rank, 1);
    });

    test("negative unit on unity promotes up the number chain", async () => {
        // the number chain is zero, natural, polynumber, multinumber, metanumber, etc
        const negativeUnity = new MMPNumber({
            sign: -1,
            magnitude: async function*() { yield 1; },
            precision: 1,
            rank: 1
        });
        const unity = new MMPNumber({
            sign: 1, 
            magnitude: async function*() { yield 1; },
            precision: 1,
            rank: 1
        });
        const x = await negativeUnity.ouroboros(unity);
        console.log('x', x);
        assert.strictEqual(x.rank, 2);
        assert.strictEqual(x.sign, 1);
        const xResult = await x.toFloatingPoint();
        console.log('xResult', xResult);
        assert.strictEqual(xResult, 1);

        const negativeX = await unity.ouroboros(negativeUnity);
        console.log('negativeX', negativeX);
        assert.strictEqual(negativeX.rank, 2);
        assert.strictEqual(negativeX.sign, -1);
        const negativeXResult = await negativeX.toFloatingPoint();
        console.log('negativeXResult', negativeXResult);
        assert.strictEqual(negativeXResult, -1);

    })
    


    /*

    test("MMP Nothing - infinite precision, empty generator", async () => {
        // Nothing: no digits = no displacement = infinite precision
        const mmpNothing = new MMPNumber({
            sign: 1,
            magnitude: async function*() {},
            precision: Infinity
        });
        const result = await mmpNothing.toFloatingPoint();
        assert.strictEqual(result, 0);
    });
    
    test("MMP Infinite - empty precision, infinite generator", async () => {
        // Nothing: no digits = no displacement = infinite precision
        const mmpInifnite = new MMPNumber({
            sign: 1,
            magnitude: async function*() {},
            precision: Infinity
        });
        const result = await mmpInifnite.toFloatingPoint();
        assert.strictEqual(result, 0);
    });

    test("MMP Heh - maximal magnitude at precision bound", async () => {
        // All 9s with positive powers = maximal representable number
        // precision=5: 9*10^0 + 9*10^1 + 9*10^2 + 9*10^3 + 9*10^4 = 9 + 90 + 900 + 9000 + 90000 = 99999
        const mmpHeh = new MMPNumber({
            sign: 1,
            magnitude: async function*() { while(true) yield 9; },
            precision: 5
        });
        const result = await mmpHeh.toFloatingPoint();
        assert.strictEqual(result, 99999);
        console.log(`Max magnitude (base 10, precision 5): ${result}`);
    });

    */

});