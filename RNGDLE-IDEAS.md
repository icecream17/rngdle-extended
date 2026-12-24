# RNGdle+ — Ideas for improvement

Living backlog for future chats. Game source: [index.html](index.html). Follow the [developer handoff](docs/developer-handoff.md) for current release and calibration. Read current source before implementing; preserve IDs and progress, avoid duplicate predicates, add evidence, regenerate counts and score cutoffs over 0–999999, validate and commit to main.

See [gameplay depth and interest ideas](docs/gameplay-depth-ideas.md) for the separate mode/progression design discussion and comparison table (not authorization to implement).

## Discord mathematics backlog (P5 evaluation)
Review remaining Discord ideas against current v42 inventory; retrieve missing definitions, identify duplicates and assess mathematical/gameplay value before proposing implementation. See [current priority categories](RNGDLE-EVIDENCE-PLAN.md). Original Discord messages have not been retrieved in this pass. See [v42 Discord badge decisions](docs/discord-badge-decisions-v42.md) for the approved batch, exact duplicate audit, credited existing badges, rejected proposals and outstanding investigations.

- Amicable pair concatenations (220284, 284220), same family as amicable. Betrothed implemented in v42.
- Centered cube; Centered Square and Square Pyramidal implemented in v42.
- Cube-happy numbers; superior highly composite; hyperperfect. Double Factorial implemented in v42.
- Lucky-number sieve; superfactorial; super-prime. Look and Say and Tribonacci implemented in v42.
- Parasitic numbers (compare existing Rotational); triangular square; primitive weird.
- Untouchable numbers: exact computation needs a proven bound on possible generators beyond roll range.
- Three Consecutive Factors implemented in v42.
- Mersenne exponents (known proven list, not claimed complete). Fermat numbers rejected as in-range duplicate of Fermat Prime.
- Triprime; 3-brilliant (equal-length prime factors); 3-/5-/7-smooth as family with Humble. 2-Brilliant implemented in v42; separate prime square/cube badges rejected.
- Gaussian primes: decide complex encoding first; polyomino permutations; nongeometric numbers (OEIS A090467); rotational symmetry (check Strobogrammatic).
- Discord-only definitions to retrieve before implementing: numerically/purely balanced, natural exponent rounded, polynomial, ringed, superposition.
- Skip broad complements (unhappy, nonterminating reciprocal), redundant anti-prime, integer 2.5th powers equivalent to fifth powers, surreal integers, unrestricted polynomial badges. Nontotient is broad; consider a rarer variant.

## Slice backlog
- Cyclic 142857 prefixes; Light 299792 and Molar 602214 (extend existing families); Pi secondary 265358 and reversed 951413 (same Pi family).
- Root Two 141 and Tau 628 three-digit slices; Golden Ratio already implemented.
- Alpha 250291: clarify intended constant (possibly fine-structure constant digits after initial 007? Do not assume).
- Exact culture suggestions and remaining digit math/patterns Discord sections deferred by user except Power Equation, Balanced Pairs, Interleaved Sequence and Pitch-shifted Echo implemented in v42. Poker patterns unreviewed, not rejected.

## Other ideas
- Improve badge organization and visualization: show directed EP supersession relationships alongside series, distinguish suppressed badges from ordinary series losers, and make overlapping mathematical progressions easy to navigate. Consider a graph or expandable relationship view.
- Juggling variants (three balls, six or more balls), permutation order/involution/full cycle, binary polyomino holes/blocks/crosses, Kaprekar orbit lengths, digit-set identity with square, self numbers in multiple bases.
- Balance: consider excluding exponent zero from fixed-base powers, trivial 0/1 perfect powers, and equal bases from Sum of Powers; these dominate top EP. Evaluate counts and rankings before changing. Distinct bases may create singleton badges; consider implications.
- Coverage analysis: target low-overlap badges with 300–3000 qualifying rolls; mythics welcome, particularly non-exact properties.
- Improve evidence: actual juggling arc diagram, figurate geometry, richer byte display. Browser-test rendering.

## Recently implemented
- Explicit EP supersession: perfect powers suppress proper divisor exponents instead of sharing one family; Hex Repdigit suppresses Base-N Repdigit and Base-N Palindrome. Grouped power-of-two and power-of-three restricted base digits; retained existing mirror series. Removed duplicate Self-Describing Number (Digit Quine retained). Historical implication snapshot intentionally unchanged.
- Meaningful Bytes: 72 ordinary words in three casings plus 184 exact-case additions (400 distinct two-letter ASCII combinations); same scoring family as Readable Bytes, 250,000 EP, highlighted hex and decoded ASCII evidence. Exact counts and score cutoffs regenerated.
Juggler, Pentomino, Kaprekar Fixed Point; two contiguous triples, 360 family, two-digit consecutive numbers, prime sum, star number; amicable, trimorphic, Kaprekar number, distinct-base Leyland, dodecahedral/octahedral/icosahedral, subfactorial, self-describing, harmonic divisor, partition, Zuckerman; 32-bit limit, anti-fallacy, Fibonacci, gamma, gravitational, ln(2), Planck slices.

## Next-agent calibration trial (pending approval)
See [measured Right Angle badge and Automorphic→Trimorphic proposal](docs/next-agent-calibration-trial.md). Both are deliberately unimplemented; the original trial used the v38 cache; if approved, re-evaluate against the current manifest and change recipes.

## v43 follow-up
See [v43 decisions and calibration](docs/discord-badge-decisions-v43.md). Collatz, keypad, composite factors, connected ominoes and Semiprime supersession implemented; free-polyomino counting sequence deferred. Prior v42 pending investigations superseded by this decision record. Browser integration remains untested.

## 2026-12-24 surprising badges — proposal only

See [checked candidate rules and design principles](docs/surprising-badge-design.md). Candidate mathematical properties are not approved implementations; prioritize core gameplay.
