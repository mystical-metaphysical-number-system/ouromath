// The ouroboros hierarchy — each level answers a question the level below cannot.
//
//  Zero    "is there anything?"        → the void, bare orientation (+/-)
//  Nat     "how many?"                 → 1, 2, 3 ... (counting)
//  Poly    "how does it change?"       → x, x², 2x+1 ... (the first variable)
//  Multi   "how do two things relate?" → xy, x²y, 2x+3y ... (needs a second variable)
//  Meta    "how do relations relate?"  → ... (needs a third)
//
// The jump from Nat to Poly is the one that feels most intuitive:
//   you know what 1 is, and x is just "1 that can vary."
//   Every algebra student has done this step without thinking twice.
//
// The jump from Zero to Nat is the same move, one level down:
//   the void {}_± is "something that can be oriented" — it's not a value yet.
//   1 is the first value that arises when you cross two opposite orientations.
//   void⁻ ↻ void⁺  →  1       (same operation as  unity⁻ ↻ unity⁺  →  x)
//
// The "new irreducible symbol" is the concrete test:
//
//   const x  = new Polynumber(1n, [1]);        // rank 2 generator
//   const y  = new Polynumber(1n, [0, 1]);     // rank 3 generator
//   const xy = x.multiply(y);                  // Polynumber(1n, [1,1])
//
//   You cannot express xy as any polynomial in x alone.
//   y is genuinely new — irreducible at the Poly level.
//   The same way x is irreducible at the Nat level (no natural number IS x).
//   The same way 1 is irreducible at the Zero level (0+0=0, you can't get 1 from 0).
//
// The ouroboros chain that forces each new symbol into existence:
//
//   nothingness ↻ infinity  →  {}_+   (void gets direction)
//   {}_- ↻ {}_+             →  1      (first number — rank 0→1)
//   (-1) ↻ 1                →  x      (first variable — rank 1→2)
//   (-x) ↻ x                →  y      (second variable — rank 2→3)
//   (-y) ↻ y                →  z      (third variable — rank 3→4)
//
// In boxmath exponents arrays, the new symbol always shifts the active slot right:
//   1:  Multinumber.constant(1n)                     — no variable
//   x:  Polynumber(1n, [1])                          — exponents[0] = 1
//   y:  Polynumber(1n, [0, 1])                       — exponents[1] = 1
//   z:  Polynumber(1n, [0, 0, 1])                    — exponents[2] = 1
//
// The rank of an MMPNumber tells you which slot:  exponents[rank - 2] = 1
//
// ─────────────────────────────────────────────────────────────────────────────
// What does `yield` mean at each rank?
// ─────────────────────────────────────────────────────────────────────────────
//
// At rank 1 (Nat), the generator yields DIGITS — coefficients on powers of the base:
//   sign: 1, precision: 3, magnitude: yield* [2,4,5]
//   → 2·10² + 4·10¹ + 5·10⁰ = 245       (digit = "how much of this position")
//
// The semantics are IDENTICAL at every rank — digit = coefficient on a
// position-determined power of the BASE. Only the base changes:
//
//   rank 1  base = 10:    digit[i] · 10^(precision−1−i)
//   rank 2  base = α(x):  digit[i] ·  x^(precision−1−i)
//   rank 3  base = β(y):  digit[i] ·  y^(precision−1−i)
//
// The rank-1 example again:
//   sign: 1, precision: 3, magnitude: yield* [2,4,5]
//   → 2·10² + 4·10¹ + 5·10⁰ = 245
//
// The rank-2 analog — constructing positiveX:
//
//   const positiveX = new MMPNumber({
//     sign: 1,
//     rank: 2,
//     precision: 5,
//     magnitude: async function*() {
//       yield 0;  // 0·x⁴
//       yield 0;  // 0·x³
//       yield 0;  // 0·x²
//       yield 1;  // 1·x¹  ← this is where x lives
//       yield 0;  // 0·x⁰
//     }
//   });
//   → 0·x⁴ + 0·x³ + 0·x² + 1·x + 0  =  x
//
// Note: the leading zeros make the degree explicit — precision 5 allocates
// degree-4 down to degree-0, and x sits at degree-1 (position 3).
//
// The "polynomial heh" (highest-density rank-2 number at precision 5):
//   magnitude: async function*() { while(true) yield 1; }
//   → 1·x⁴ + 1·x³ + 1·x² + 1·x + 1  =  x⁴+x³+x²+x+1
//   — direct analog of heh = 99999 at rank 1
//
// This is why x feels intuitive coming from 1:
//   1  says "I am this many"    — base 10, digits are quantities
//   x  says "I am this shape"   — base α,  digits are coefficients on powers of x
//   The generator structure is unchanged. Only the base changes.

export type Rank = number; // 0 = void, 1 = Nat, 2 = Poly (x), 3 = Multi (y), 4 = Meta (z) ...
