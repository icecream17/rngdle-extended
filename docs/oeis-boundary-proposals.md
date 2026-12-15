# OEIS boundary decisions and remaining possibilities

The active inventory is [oeis-badge-status.md](oeis-badge-status.md). Status and implemented columns are the authority for the live links. This note records the second audit's design decisions, not a substitute for the pinned rank/score manifests. The earlier all-boundaries thought experiment is preserved in the [previous revision](https://github.com/icecream17/rngdle-extended/blob/a00b0232c5eff4a502f512b499d9f1ef3296107460ee4dd415d8196a8690d4cd/docs/oeis-boundary-proposals.md).

## Approved and implemented in v52

All these extensions make an ordinary mathematical definition include the previously excluded trivial case. The new discoveries remain recorded; their payouts are covered only on the stated trivial witnesses. The EP decrease is the change to that badge's own weight, not the entire roll.

| Badge ID(s) | Added terms | Natural cover | Badge EP impact |
|---|---|---|---|
| hetero | 0–9 | Single Digit: uniqueness is automatic | unchanged (593) |
| asc | 0–9 | Single Digit: no adjacent comparison to fail | −2.15% |
| dec | 0–9 | Single Digit: no adjacent comparison to fail | −1.18% |
| steps, slopes | 0–9 | Single Digit: vacuous monotonicity | <0.21% each |
| zuckerman | 1–9 | Single Digit: n/n=1; zero remains excluded | −1.89% |
| palbase3…palbase9 | 0 through base−1 | Single Digit, only when representation has one digit in that base | <0.4% each |
| hexpal | 0–15 | Single Digit (0–9), All-Letter Hex (10–15) | −0.38% |

Two former strict edges were converted to witness-conditioned rules, Ascension → Runway and Decay → Perfect Landing, with x.L>1. Strict Ascension/Decay → Heterogeneous remains valid because Heterogeneous was also extended. Homogeneous was not extended, so its Contiguous Pair and Turtle edges are still valid. The new coverage explanations explicitly describe the trivial witnesses. Hex Palindrome uses its existing shared hex family, including family priority; no new base-N-palindrome qualification was introduced.

## Undecided extensions

These 12 prior missing-boundary candidates are retained for discussion. Figures are individual badge EP weights under the hypothetical extension, calculated from the current counts. No new qualification or edge below is implemented.

| Badge | Missing values | EP before → after | Reason for holding / potential cover |
|---|---|---:|---|
| Square Pyramidal | 0 | 699,301 → 694,444 | Empty sum is canonical; Zero or Idempotent would be an explicitly designed empty-construction cover, not an existing identical witness. |
| Consecutive Integer Product | 0 | 1,010,101 → 1,000,000 | Including a zero factor is natural mathematically; Zero could cover the zero product, but changes the intended positive-factor witness. |
| Octahedral | 0, 1 | 884,956 → 869,565 | Canonical empty/unit construction; possible Idempotent cover is a boundary balance rule. |
| Dodecahedral | 0, 1 | 1,694,915 → 1,639,344 | Same; existing strict Dodecahedral → Tetrahedral remains true but is the wrong direction for covering the new payout. |
| Icosahedral | 0, 1 | 1,369,863 → 1,333,333 | Same canonical extension; no clearly natural incoming cover yet. |
| Subfactorial | 0 | 12,500,000 → 11,111,111 | !1=0 is standard; 11.1% weight loss; Zero cover would be a boundary exception. |
| Harmonic Divisor | 1 | 3,333,333 → 3,225,806 | One has exactly one divisor; could use One or Idempotent for the singleton divisor witness, but no intrinsic existing implication. |
| Kaprekar Number | 1 | 2,040,816 → 2,000,000 | Idempotent is plausible because 1²=1. Verify fixed-width versus arbitrary-width OEIS definitions first (A006886 uses a broader split convention). |
| Kaprekar Fixed Point | 0 | 25,000,000 → 20,000,000 | 20% EP loss; 0−0=0. Idempotent/Zero would be boundary-specific. |
| Homogeneous | 0–9 | 2,222,222 → 1,818,182 | Single Digit naturally covers vacuous equality but 18.2% weight loss and pair-based meaning; strict Contiguous Pair and Turtle edges would need conversion. |
| Disarium | 0–9 | 12,500,000 → 5,555,556 | Single Digit naturally covers, but 55.6% weight loss for interesting solutions. |
| Munchausen | 0, 1 | 100,000,000 → 33,333,333 | Idempotent could cover trivial self-powers; 66.7% EP loss for 3435 is too substantial without a deliberate redesign. |

For 0/1 sequence extensions, prefer a genuine shared witness to an arbitrary cross-family balancing edge. If deliberately adopting a generalized degenerate-boundary policy, explain the actual empty or unit construction in each card, preserve discoverability, and explicitly authorize the larger changes to rare badges. A link can also be implemented later with a boundary note instead of changing qualification; the current exact-only policy leaves it off.

## Power of Two (2^n) — existing badge, proposed covers

Power of Two already exists as `base2`, linked to [A000079](https://oeis.org/A000079), with 20 qualifying rolls from 1 through 524288 and 5,000,000 EP each before suppression. Do not duplicate it. Its existing strict covers are Fibbinary, All-Number Hex, and Terminating Decimal; the latter also covers Humble. It already conditionally covers Prime Power and the base 4/8/16 0/1 badges, since only exponents with the right remainder yield a leading 1 in those representations.

A natural incremental option is `base2 → even, div64, div256` as **co-earned conditional** edges: a power of two with exponent at least 1, 6 or 8 respectively supplies those factors by construction. One is a power of two but is not divisible by 2. Existing Byte Boundary → Full Stack → Even coverage makes some edges redundant on large powers, but the proposed source would cover the remaining highest divisibility badge. Do not make these strict. The scoring experiment below uses the calibrated v52 game, unchanged EP, and the proposed edges in memory only.

| Roll | v52 raw EP | With divisibility covers | Reduction |
|---:|---:|---:|---:|
| 1 | 376219190 | 376219190 | 0 |
| 2 | 250209199 | 250209199 | 0 |
| 4 | 163545276 | 163545276 | 0 |
| 8 | 142522197 | 142522197 | 0 |
| 16 | 9877659 | 9877659 | 0 |
| 32 | 18688736 | 18688736 | 0 |
| 64 | 26402025 | 26395625 | 6400 |
| 128 | 20593548 | 20587148 | 6400 |
| 256 | 40511609 | 40486014 | 25595 |
| 512 | 32567111 | 32541516 | 25595 |
| 1024 | 41309370 | 41283775 | 25595 |
| 2048 | 150103904 | 150078309 | 25595 |
| 4096 | 50896498 | 50870903 | 25595 |
| 8192 | 63868372 | 63842777 | 25595 |
| 16384 | 88388003 | 88362408 | 25595 |
| 32768 | 88392359 | 88366764 | 25595 |
| 65536 | 88369766 | 88344171 | 25595 |
| 131072 | 88379963 | 88354368 | 25595 |
| 262144 | 88380007 | 88354412 | 25595 |
| 524288 | 88376888 | 88351293 | 25595 |

Across the twenty rolls, the proposed divisibility bundle reduces raw EP by 319,940 in total, at most 25,595 on a single roll. A second experiment additionally covers all co-earned fixed-exponent powers (`pow2` through `pow19`); this removes 378,294,938 raw EP across the twenty rolls (maximum 33,358,928). I favor keeping the fixed-exponent power badges separate: 64=2^6=8²=4³=2^6 conveys distinct exponent structure, not merely a factor-of-two witness. A broad power-cover rule would change the existing high-power rarity philosophy and may over-nerf the rarer powers.

No Power of Two edges were added to v52. Divisibility covers are a reasonable next small graph-only proposal if reducing redundant EP on powers of two is desired. Check potential/active graph cycles and exact rank effects before publishing. Never add a duplicate 2^n badge.

## Calibration and reproducibility

- v52 candidate recount: all 1,000,000 rolls scanned; all changed counts checked against v51 counts and explicit added boundaries.
- Candidate compaction: 195,191 ordinary affected candidates, 163,241 proved unchanged, 31,950 independently scored old/new. The compaction tool is [boundary-delta.mjs](../tools/boundary-delta.mjs). It preserves all candidate recount/strict checks; skips only where changed memberships and earned weights, families/order, and changed active edges are identical. The complete recount must confirm the expected counts before scoring.
- Score delta: 31,845 changed rolls, 63,900 old/new reference and cycle checks, 429,870 strict checks; all 12 old score shards patched and decoded, and independent histogram consistency verified.
- See the [current rank pointer](rank-cache-current.json) and [score pointer](score-cache-current.json) for live values. Development checkpoints and the calibrated cache are retained on their separate branches, not merged as raw files into main.
