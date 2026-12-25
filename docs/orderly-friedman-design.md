# Self-reconstructing digit expressions — 2026-12-24

Status: author approved broad Self-Expression and allowed a hidden stronger badge; standalone flat Direct Expression held/rejected. Check current manifests for implementation status. The author asked to try splitting a decimal roll into contiguous blocks and inserting operators so the expression evaluates to the original roll.

## Definition and exact counts

The mathematical name for the broad version is **orderly (nice) Friedman number** ([OEIS A080035](https://oeis.org/A080035)): retain every decimal digit exactly once, in original order; allow contiguous canonical decimal integer blocks and operations +, −, ×, ÷ and exponentiation; allow parentheses and unary negation. Require a nontrivial expression, not the original literal, no padded multicharacter blocks, no division by zero or undefined powers. A single zero block is permitted. The verified witnesses are exact rational expressions (including integer negative exponents and rational powers with exact rational results where necessary). No factorial, decimal point, invented digit, digit reordering, or arbitrary additional constants.

| Width | Orderly (broad) | Pure insertion (flat) |
|---:|---:|---:|
| 1–2 | 0 | 0 |
| 3 | 3 | 1 |
| 4 | 11 | 2 |
| 5 | 93 | 33 |
| 6 | 541 | 55 |
| Total | 648 | 91 |

The complete published six-digit-and-under orderly list is from [Erich Friedman's research page](https://erich-friedman.github.io/mathmagic/0800.html), which reports the complete six-digit nice list (Rex Thrasher's completeness proof). The numerical records were extracted from the 3–4, [five-digit](https://erich-friedman.github.io/mathmagic/0800/5digit.html), and [six-digit](https://erich-friedman.github.io/mathmagic/0800/6digitnice.html) tables, retaining the orderly entries. The resulting counts agree exactly with the reported totals. The ordered [number list](orderly-friedman-numbers.json) stores all 648 qualifying rolls; [witness TSV](orderly-friedman-witnesses.tsv) supplies an exact arithmetic witness for each and an independently generated flat witness for the 91 qualifying flat rolls. The broad witness source is the published mathematical examples, normalized and checked independently (including correcting the multiplication in 17536 and making implicit multiplication explicit in 531441); the broad list's completeness is from the published enumeration, not an independent exhaustive search. A broad dynamic-programming experiment was intentionally stopped after the complete published list and exact witness audit were established.

## A stricter alternative: pure insertion

Only insert binary operators at gaps (or leave a gap uncut). No parentheses, no unary operations, standard precedence: exponentiation right-associative, multiplication/division left-associative, addition/subtraction left-associative. Same canonical blocks and exact arithmetic. This allows 736 = 7 + 3^6, 2502 = 2 + 50^2, 2592 = 2^5 × 9^2, 15642 = 1 + 5^6 + 4^2, 34425 = 3^4 × 425. It excludes 127 = −1 + 2^7 and 343 = (3+4)^3.

The 648 orderly values exhaust the candidate set for the stricter rule. Independently enumerate all nontrivial gap fillings (six choices: no cut or one of five operators) for each candidate. `tools/audit-orderly-flat.cpp` checked 4,266,450 canonical-literal fillings using exact modular arithmetic with prime 1,000,000,007. Powers in the unparenthesized grammar have nonnegative integer exponent towers. The modular computation handles exponent lifting with exact capped tower magnitudes and Euler's totient for composite moduli. Every nonzero power-chain value has prime factors smaller than the prime modulus (all decimal literals are smaller than it), so nonzero division denominators are invertible modulo the prime. Reject undefined zero powers and zero denominators. A true rational equality must satisfy the modular congruence; false positives are possible, but every one of the 177 surviving expressions was checked by exact rational arithmetic and equals its roll. This proves **91** flat rolls without any magnitude cutoff, not merely a bounded search. Verify:

```sh
g++ -std=c++17 -O3 tools/audit-orderly-flat.cpp -o /tmp/audit-orderly-flat
python -c 'import json; print(*json.load(open("docs/orderly-friedman-numbers.json"))["numbers"], sep="\n")' | /tmp/audit-orderly-flat > /tmp/orderly-flat.tsv
python tools/verify-orderly-friedman.py /tmp/orderly-flat.tsv
```

The second script verifies all 648 broad witnesses, all 91 stored flat witnesses, and (with the optional argument) every modular survivor, including equality of the flat sets. It never uses floating-point powers.

## Why exponentiation is essential

Even allowing arbitrary parentheses and rational intermediate values, +, −, ×, ÷ alone cannot produce the rolled number from a nontrivial split. For a reduced rational p/q (q>0) define size |p|+q. Each of these four operations has output size at most the product of the inputs' sizes; reduction cannot increase size. Unary negation leaves size unchanged. Combining two nonzero literal leaves of a binary expression makes the bound strict, because the product (|p|+q)(|r|+s) includes a strictly positive term absent from the corresponding result-size bound. For a decimal concatenation of positive prefix a and k-digit block b, (a+1)(b+1) ≤ a·10^k+b+1 since b+1 ≤ 10^k. Iterate over blocks, giving size ≤ N+1. Any zero block makes this concatenation inequality strict (the prefix is positive); if there are no zero blocks, the bottom internal operation is strict. Thus every such nontrivial expression has size < N+1, whereas N/1 has size N+1. Exponentiation is not merely a rarity adjustment; it is essential.

## Names and scoring design

Preferred game name: **Self-Expression**, a useful double meaning; alternatives **Reassembly**, **Self-Rewrite**, **Autographic**, **Orderly Friedman** (standard mathematical name). A possible two-tier series is Self-Expression (648) and Direct Expression (91). The latter is strictly stronger and should cover the former via the shared family, not stack EP. Author approved the broad version only; do not add the flat standalone variant. Broad allows more surprising structure; flat is elegant, closer to literal operator insertion and easier to read. Broader odds: 0.0648% (about 1 in 1,543); flat: 0.0091% (about 1 in 10,989). If scored at current EP formula, base EP would be 154,321 and 1,098,901 respectively, before any other valid coverage.

Against actual v60 predicates, the broad list has no strict outgoing implication to another existing badge. It intersects Equation on 19 rolls and Power Equation on none. The relationship is independent: Equation places an equals sign within the number, Self-Expression equates the entire expression to the original roll. Keep them separate; do not fold them into Equation's series. It intersects Double Reading on zero and Inverted Echo on two. Prefer using a verified precomputed number-to-witness map in a future release, not an expensive search on every roll. Exact membership and evidence must be tested against the stored table, with scores calibrated as usual.

## Approved related badges (separate from this research pass)

Double Reading and Inverted Echo are authorized for the next scoring release, not implemented during this focused research prompt. Exact audit against the current v60 source:

- Double Reading: 32 matches (13 five-digit, 19 six-digit). For each, two distinct contiguous canonical positive three-term partitions satisfy distinct binary operators among +, −, ×, ÷; multiplication factors and division divisor and quotient must exceed 1. Distinct operators on the very same partition do not count. Equation is the **only** existing strict consequence of all 32. Make Double Reading and Equation a single Equation series, giving Double Reading priority by rarity; no duplicate explicit edge needed. Power Equation remains independent (zero overlap). Show both actual operand split/operator witnesses with shared decimal digit colors.
- Inverted Echo: 5,280 matches (615 four-digit, 4,665 six-digit). Each corresponding pair across the two halves has identical sum. No existing badge is strictly implied on all 5,280. Pitch-shifted Echo overlaps on 162 (81 of each length); the sum and difference equations together force each half to be homogeneous, so the two badges repeat the same halfwise-pair achievement in that overlap. Recommend a Halfwise Echo series with Pitch-shifted Echo and Inverted Echo; Pitch-shifted Echo is rarer (4,290 hits) and wins the shared series. Ordinary Echo belongs to Repeated blocks; do not move it or the Mirrored sums family. Inverted Echo intersects Echo/Homogeneous on 18, Sum Pairs on 705 and Complement on 99; no automatic implication, mirrored and halfwise pairs are genuinely different. Consider the precise co-earned Homogeneous→Inverted Echo edge for four/six equal digits (same witness; two-digit vacuity excluded); no generic strict edges or size-specific edges. Inverted Echo evidence should align the corresponding digit pairs and show their common sum, e.g. 473859: 4+8 = 7+5 = 3+9 = 12.
- Before implementation, verify family and conditional graph changes, refresh examples/registry/evidence and calibrate the exact scores, caps and rarity. No other candidate badges are approved by this note.


## Final badge decisions and distinct multiple solutions

Approved: Self-Expression, the 648-roll broad verified table. Direct Expression is not an ordinary badge. Pure operator insertion has exactly 91 qualifying rolls and 177 valid expressions: 24 rolls have more than one syntactic expression, only three have more than one digit partition. Many distinctions are operator identities or zero/one padding, not genuine alternative discoveries. A natural, precisely defined narrower secret uses two direct expressions (no unary signs or parentheses) with different largest nontrivial powers, where a nontrivial power has integer base and exponent both greater than 1. Among every one of the 177 independently verified expressions there is exactly one roll with this property. The hidden badge **Alter Ego** records and displays the two actual witnesses, and strictly covers Self-Expression. This is a deliberate stronger exact criterion, not a claim about the total number of broadly parenthesized alternative solutions. The secret is hidden from ordinary collection/discovery count and onboarding under existing policies; no public rarity/trigger example.

The standalone flat table/audit stays as research and as proof of the secret criterion. The prior approved Double Reading and Inverted Echo are included in v61, with the family decisions above and the co-earned Homogeneous → Inverted Echo edge for the 18 relevant rolls. No automatic new chapter or random puzzle pool.

Exact implementation and release: [v61 rank report](rank-release-v61-ce719b83c02f.json); new exhaustive runtime checks in `tools/test-new-expression-badges.mjs`.

### Signed expression display (presentation-only)

Unary minus now attaches to its following operand at the beginning or after an operator/open parenthesis; binary subtraction keeps space on both sides. The same formatter handles both the ordinary and hidden expression evidence. Simulated rendering checks cover 127, 3864, 24576 and 2737; the [source rebind report](rank-release-v61-79e856b28f77.json) verifies zero changed scores, version and percentile data unchanged, all twelve score shard descriptors reused. Real browser visuals remain unverified; see [browser checklist](browser-regression.md).
