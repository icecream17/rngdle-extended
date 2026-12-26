# Whole-library supersession review (v64; 2026-12-26)

Pinned source hash `5f17a1b81b4d3b8d084b2731cd1bb1538063f89496d59b47e42deaa244866baf`, calibrated v64 main `c521566f5456019463b2d99ba8ae7674a729883de905a3a0a90b30f3e3bdf119`. All 1,000,000 values were evaluated using the live predicates. All 526 qualification counts agree with PRECALC; 1,013 reference suppression comparisons passed; the active directed graph was acyclic at every roll. There are 125,930 ordered co-earned pairs, 3,628 strict directional implications, and 2,722 strict implications with at least one missing directed path. Among non-strict pairs, **18,754** individual decimal-length slices are implications covering every source roll of that length, with 584 already completely covered by active paths. The remaining ordered pairs have no overlap and cannot become active without changing qualification. This is a finite-universe mathematical inventory, **not** an inference that every subset should score less.

## Decision scale

- **Accepted:** existing coverage or a new, exceptionally strong same-witness/construction recommendation (editorial acceptance in this audit, not a claim the author previously approved it).
- **Very likely:** compelling, but a meaningful different interpretation, magnitude, prior hold, or scope tradeoff warrants review.
- **Likely:** substantial justification, with a real tradeoff.
- **Possible:** legitimate structural or deliberately narrow witness idea; not enough to favor automatically.
- **Unlikely:** retain independent EP by default, including incidental finite-range implications, most unreviewed co-earnings, and attribution-only proposals.
- **Rejected:** explicit prior rejections or impossible/invalid blanket directions. Distinguish author decisions from audit judgments.

The original v64 audit changed no game code. The author-selected follow-up is described below; all figures in these tables are **historical v64 before-state** rather than v65 payout counts. Prior author approvals/rejections/holds in [guidelines](../RNGDLE-SUPERSESSION-GUIDELINES.md), [decision history](../RNGDLE-EVIDENCE-PLAN.md), [repeated patterns](repeated-pattern-coverage.md), [exact-one digits](exact-one-digit-coverage.md), [length](digit-length-coverage.md), and [boundaries](oeis-boundary-proposals.md) take precedence. This preserves all earlier holds pending a decision about actual scoring.

## Files and reading order

- [Curated decisions](supersession-decisions-v64.tsv): specific nonsecret candidates including held/rejected decisions, exact scope counts when identifiable. The more readable high-tier tables below contain the important new decisions.
- [Complete nonsecret strict-gap inventory](supersession-strict-gaps-v64.tsv): *every* strict source→target implication without an active path on every source roll, not only the appealing ones. The first-pass defaults are policy classifications, not thousands of individualized proofs; the curated rows override them.
- Reproduce the complete raw matrix with `node tools/audit-all-supersessions.mjs > audit.json`. Each ordered overlapping pair contains exact co-earning/path/payout counts by decimal length, direct-rule types, and first overlap. It includes hidden discoveries; don't publish spoilers in public badge guides. The full private ledger includes all 276,150 ordered pairs (including all disjoint cases); the companion length-implications TSV records every one of the 18,754 nontrivial restricted length implications. Absent pairs in raw JSON are disjoint, not missing research.

**Scope:** all = unconditional implication; co-earned = both source and target qualify (the reason must explain every such case before using a co-earned rule); lenN = only that decimal length; even-length = lengths 2/4/6; witness = exact positional test, whose metrics must be audited separately (see earlier witness audits). Some older held cases have narrower witness conditions than the co-earned figures: never implement them as blanket overlaps. Payout counts are the number of rolls where the target currently pays EP in the indicated scope, *not* net score loss after the global 0/1 cap or after simultaneous rules. Existing path counts distinguish suppression by this source from independent suppression. Reverse paths must be zero on any new edge's active witnesses. Prefer an intermediate source if it guarantees the path; do not add redundant direct edges.

## Author decision — 2026-12-26

The author rejected Turtle → Neighbors: 45 of the 2,773 Turtle rolls are homogeneous, so Neighbors does not follow unconditionally. Although the co-earned rule is mathematically valid on 2,728 rolls, a nonconstant path introduces independently meaningful information. Keep both badges separately rewarding; the earlier proposal would only newly suppress 64 targets.

The other original Accepted rows and all Very Likely rows scoped all or len6 are approved. All other Very Likely / Likely / Possible rows remain held. The private inventory has one additional accepted all-scope implication, deliberately not named here.

### Redundancy decisions

* Mile → Clean is inherited through Sexagesimal → Clean. Full Circle → Clean is likewise inherited through Sexagesimal; remove the direct shortcut.
* Contiguous Sixes → Six Digits is now inherited through Balanced Pairs → Six Digits; remove the direct shortcut.
* Sequence (6) → Divisible by Three now reaches it through Sum Pairs at six digits; remove the direct shortcut.
* Zipper → Duality and Zipper → Hills have new paths on six-digit rolls but not shorter rolls. Keep the existing edges; do not confuse partial coverage or zero payout change with full redundancy.
* All three removed direct edges are simultaneously absent from the final graph; check an active path from the original source on every qualifying roll, not just independent target suppression. The other higher-confidence proposals are not widened beyond their author-approved scope.

## Tiered recommendations (v64 metrics; updated author tiers)

### Accepted (author-approved)

| Source → target | Scope | Hits | Already path | Target pays | Reason |
|---|---|---:|---:|---:|---|
| Mersenne Prime → Base-N Repdigit | all | 7 | 0 | 7 | Binary representation is a repdigit of p ones; exact construction and a generic representation reward. |
| Mersenne Prime → Binary Echo | all | 7 | 0 | 7 | A block of one bit repeated p times (p>=2); same defining binary witness. |
| Every Digit Divisible by 4 → Flush | co-earned | 726 | 0 | 726 | Every digit is even; length >=2 is only eligibility limit; same all-digit witness, not the rejected Flush-to-number-parity direction. |
| Open Keypad Shape → Heterogeneous | all | 928 | 0 | 703 | Open shape's defining traversal uses distinct vertices; same digits and no repeated start. |
| Open Iconic Keypad Shape → Heterogeneous | all | 32 | 0 | 32 | Open iconic shape uses distinct vertices; same witness, distinct family member. |
| Consecutive Integer Product → Divisible by Three | all | 99 | 0 | 11 | Three consecutive integer factors include a multiple of three. |
| Consecutive Integer Product → Even | all | 99 | 0 | 1 | Three consecutive integer factors include an even integer, just like accepted Pronic-to-Even. |
| Sexagesimal → Clean | all | 16,667 | 0 | 10,911 | Multiples of 60 are multiples of 10; Full Circle now inherits through Sexagesimal. |
| Mile → Clean | all | 190 | 0 | 98 | Multiples of 5280 are multiples of 60; inherited through Sexagesimal, no direct edge. |
| Heavy Metal → Every Digit Divisible by 3 | all | 20 | 0 | 20 | Only 0 and 6, immediate all-digit divisibility-by-3 witness. |
| 3 Consecutive Numbers → Divisible by Three | all | 97 | 0 | 42 | Concatenated three consecutive integers have sum 3(a+1) modulo 3, since 10=1 mod 3. |
| 3 Consecutive Numbers (Scrambled) → Divisible by Three | all | 360 | 0 | 160 | Same congruence independent of permutation; no Contains edge because unrelated digits can change residue. |
| Perpetual Motion → Void | all | 2,802 | 0 | 1,288 | Every throw is explicitly nonzero; same digit witness, analogous to Persistent and Zuckerman-to-Void. |
| Prime Mosaic → Void | all | 7,980 | 0 | 3,018 | Three two-digit primes: neither tens nor units digit is zero; same partition witness. |
| Mersenne Prime → Binary Palindrome | all | 7 | 0 | 7 | All ones read identically from either end; same witness, but a separate palindrome reward. |
| Fermat Prime → Binary Palindrome | all | 5 | 0 | 5 | 2^(2^k)+1 has two endpoint 1 bits with only zeros between. |
| Echo → Lucky Seven (Divisible) | len6 | 900 | 0 | 891 | n=1001*A, and 1001=7*11*13, the repeated half supplies divisibility. |
| Echo → Baker’s Dozen | len6 | 900 | 0 | 668 | n=1001*A, and 1001=7*11*13, the repeated half supplies divisibility. |
| Sum Pairs → Divisible by Three | len6 | 4,665 | 0 | 1,547 | Three equal mirror-pair sums make total digit sum three times common sum. |
| Inverted Echo → Divisible by Three | len6 | 4,665 | 0 | 1,772 | Three equal halfwise pair sums make total digit sum three times common sum. |
| Contiguous Sixes → Balanced Pairs | all | 9 | 0 | 9 | Six identical digits give the same sum for all three adjacent pairs; author now approved the formerly held proposal. |
| Quarter-Century → Non-Repdigit Factor | all | 10,000 | 0 | 10,000 | Ends in 25, hence factor 25; any positive decimal repdigit is d*R with R coprime to 10 and v5(d)<=1. |
| Three-Quarter Century → Non-Repdigit Factor | all | 10,000 | 0 | 10,000 | Ends in 75, hence factor 25; same obstruction to any repdigit multiple. |
| Single Digit → Narcissistic | all | 10 | 0 | 10 | Every single digit n equals n^1 (including zero); prior v57 deliberately left undecided; author now approved the cap-changing consequence. |
| Zipper → Rollercoaster | len6 | 81 | 0 | 81 | Five alternating nonzero signed moves; same position witness and length limit. |
| Zipper → Balanced Pairs | len6 | 81 | 0 | 81 | AB/AB/AB give three identical sums. |
| Zipper → Two Triples | len6 | 81 | 0 | 81 | ABABAB has exactly three As and three Bs. |

### Very likely

| Source → target | Scope | Hits | Already path | Target pays | Reason |
|---|---|---:|---:|---:|---|
| Even Spacing → Sum Pairs | co-earned | 71 | 0 | 59 | Mirror terms of an arithmetic progression have equal sum; target needs at least four positions. |
| Even Spacing → Pitch-shifted Echo | co-earned | 30 | 0 | 21 | Nonzero common step and even length: half difference is h*d. Generalizes current Sequence (6) edge. |
| Straight Flush → Even Spacing | len5 | 3 | 0 | 3 | Exact five-digit Straight Flush is signed arithmetic progression with step +/-2; six-digit extra digit can be independent. |
| Straight Flush → Flush | len5 | 3 | 0 | 3 | All five fixed digits have same parity; six-digit extra digit can be independent. |
| Baker’s Dozen → Pythagorean | co-earned | 76,923 | 0 | 47,199 | Each positive multiple 13k is the hypotenuse with legs 5k,12k; zero excluded by triangle definition. Same precedent as Clean-to-Pythagorean. |
| Full Deck → Pythagorean | co-earned | 19,230 | 0 | 11,605 | Inherits Divisible by 13 route if adopted, no direct edge. |
| Zipper → Palindrome | co-earned | 162 | 0 | 139 | Odd-length alternating string is its own reversal; even lengths have different endpoints. |
| Pitch-shifted Echo → Sum Pairs | len4 | 525 | 0 | 444 | AB(A+d)(B+d) gives equal mirrored sums A+B+d, same half-shift witness. |
| Cyclic Shift → Palindrome | len4 | 81 | 0 | 81 | Nontrivial rotation of two-digit AB gives BA, so ABBA palindrome. |
| Odd One Out → Almost Palindrome | co-earned | 1,296 | 0 | 1,296 | One singleton against identical remaining digits creates exactly one mismatched mirror pair unless the singleton occupies odd center. |
| Odd One Out → Almost Echo | co-earned | 810 | 0 | 810 | At even length one singleton against identical remaining digits creates exactly one unequal corresponding half pair. |
| Firefly → Almost Palindrome | co-earned | 1,134 | 0 | 1,134 | Inherits Odd One Out when selected; don't add direct edge. |
| Firefly → Almost Echo | co-earned | 810 | 0 | 810 | Inherits Odd One Out when selected; don't add direct edge. |

### Likely

| Source → target | Scope | Hits | Already path | Target pays | Reason |
|---|---|---:|---:|---:|---|
| Mersenne Prime → Binary Blaze | co-earned | 3 | 0 | 0 | Long all-one representation supplies the entire run; length threshold only. |
| Mersenne Prime → Binary Inferno | co-earned | 3 | 0 | 3 | Longer all-one representation supplies the entire run; prefer existing family paths. |
| Fermat Prime → Fibbinary | co-earned | 4 | 0 | 0 | For k>=1 the two 1s have at least one separating 0; 3 is the genuine short-boundary exception. |
| Power of Ten → Clean | co-earned | 5 | 0 | 1 | For exponent >=1 decimal power is exactly one followed by zeroes; preserve independent Binary Soul. |
| Echo → Sum Pairs | len4 | 90 | 0 | 81 | ABAB has mirrored sums A+B; on six digits unrelated extra condition. |
| Contiguous Three Pair → Paired Bookends | co-earned | 648 | 0 | 648 | AABBCC, A!=C supplies outer paired runs; A=C is a meaningful exception. |
| Paired Bookends → Pitch-shifted Echo | len4 | 81 | 0 | 81 | AABB same two constant halves, distinct outer digits; don't suppress six-digit unrelated middles. |
| Heavy Metal → Divisible by Nine | all | 20 | 0 | 16 | Exactly three 6s give digit sum 18, structural rather than parity. |
| Straight Flush → Ascension | len5 | 1 | 0 | 1 | Increasing exact five-digit witness only; co-earned target selects orientation. |
| Straight Flush → Decay | len5 | 2 | 0 | 2 | Decreasing exact five-digit witness only; co-earned target selects orientation. |
| Keypad Shape → Almost Palindrome | all | 928 | 0 | 928 | Closed small shape is 4 or 5 digits, matching endpoints, exactly one nonmatching mirror pair; distinct interior digits. |
| Heavy Metal → Digit Divisor | all | 20 | 0 | 20 | Last digit 0/6 and digit sum 18 ensure divisibility by 6; zero ignored by Digit Divisor. |
| Heavy Metal → Harshad Number | all | 20 | 0 | 20 | Digit sum exactly 18; divisibility by 18 follows evenness and digit sum. |
| Heavier → High Roller | all | 210 | 0 | 210 | Six-digit sum >=50 forces every digit >=5 since remaining five sum at most 45. |
| Binary Soul → Feather | all | 64 | 0 | 62 | At most six 0/1 digits, sum <=6; meaningful bounded sum but already rare iconic source. |
| Pure Hue → Contiguous Pair | all | 594 | 0 | 144 | At least one 99 RGB channel supplies an actual repeated nine pair, regardless of leading zero padding; iconic suffix policy still relevant. |
| Six-Seven → 2 Consecutive Numbers (Contains) | all | 49,401 | 0 | 37,789 | Contains the adjacent consecutive numbers 6,7 exactly; same literal substrings but curated reference independence. |
| Straight Flush → Even Spacing (Absolute) | len5 | 3 | 0 | 0 | Via Even Spacing if selected; don't add redundant direct rule. |
| Dozen → Abundant | co-earned | 83,333 | 0 | 64,278 | 12 is abundant and abundance ratio sigma(n)/n cannot decrease on multiples; zero exception. |
| Sexagesimal → Abundant | co-earned | 16,666 | 0 | 3,740 | Inherits Divisible by 12 if adopted. |
| Gross → Abundant | co-earned | 6,944 | 0 | 3,438 | Inherits Divisible by 12 if adopted. |
| Mile → Abundant | co-earned | 189 | 0 | 0 | Inherits Divisible by 12 if adopted. |
| Full Circle → Highly Abundant | co-earned | 2,777 | 0 | 2,777 | sigma(360)=1170>=1080 and sigma(n)/n nondecreases on multiples, so all positive multiples highly abundant; caps/independent divisor property matter. |
| Mile → Highly Abundant | co-earned | 189 | 0 | 189 | sigma(5280)=18144>=15840; positive multiples inherit ratio. Separate mathematical observation. |
| Full Stack → Non-Repdigit Factor | co-earned | 15,624 | 0 | 12,500 | Factor 2^6 cannot divide d*repunit for d<=9; zero excluded. Same proof as Quarter. |
| Gross → Non-Repdigit Factor | co-earned | 6,944 | 0 | 5,556 | Factor 2^4 cannot divide d*repunit for d<=9; zero excluded. |
| Mile → Non-Repdigit Factor | co-earned | 189 | 0 | 0 | Factor 2^5 cannot divide d*repunit for d<=9; consider inherited Div60/Clean cover before adding. |
| Terminating Decimal → Non-Repdigit Factor | co-earned | 94 | 0 | 23 | Positive 2^a*5^b divides a repdigit iff it divides its one-digit multiplier d<=9; exactly terminating denominators >9 fail. |
| Zipper → Full House | co-earned | 162 | 0 | 81 | Length five or six gives counts 3+2 or 3+3; same repeat counts, prefer Two Triples intermediate for six when adopted. |
| Zipper → Echo | len4 | 81 | 0 | 45 | ABAB is two identical halves. Six-digit alternating halves differ; condition must be length four. |
| Zipper → Inverted Echo | len6 | 81 | 0 | 81 | ABABAB has halves ABA/BAB with pairwise sums A+B. |
| Zipper → Sum Pairs | even-length | 162 | 0 | 144 | On even length, mirrored positions have opposite digit; Sum Pairs needs four digits. |
| Zipper → Pocket Mirror | len6 | 81 | 0 | 81 | Five-digit alternating substring ABABA is a palindrome; on length five Zipper-to-Palindrome could inherit Pocket Mirror. |
| Zipper → Sandwich | len3 | 81 | 0 | 81 | ABA is exactly distinct-inner sandwich. |
| Palindrome → Inverted Echo | len4 | 90 | 0 | 81 | ABBA gives halfwise sums A+B; six-digit overlap adds extra constraints. |
| Cyclic Shift → Inverted Echo | len4 | 81 | 0 | 81 | ABBA halfwise sums A+B; inherit the Palindrome-to-Inverted Echo if chosen. |
| Cyclic Shift → Sandwich | len4 | 81 | 0 | 81 | ABBA, A!=B, guarantees matching unique endpoints with distinct middle. |
| Cyclic Shift → Framed Pair | len4 | 81 | 0 | 81 | ABBA, A!=B, exact framed middle run. |
| Cyclic Shift → Duality | len4 | 81 | 0 | 81 | ABBA contains exactly two distinct digits; same witness. |
| Contiguous Two Pair → Pitch-shifted Echo | len4 | 81 | 0 | 81 | AABB gives constant nonzero difference; prefer one direction of paired-bookend relation only. |
| Contiguous Two Pair → Duality | len4 | 81 | 0 | 81 | AABB contains exactly two distinct digits. |
| Paired Bookends → Duality | len4 | 81 | 0 | 81 | AABB contains exactly two distinct digits; equivalence issue with Contiguous Two Pair. |
| Heterogeneous → Neighbors | len6 | 136,080 | 0 | 48,472 | Pigeonhole: at most five nonadjacent choices from ten decimal digits, so six distinct digits guarantee neighbors; size-bound not a positional path. |
| Duality → Pair | co-earned | 4,536 | 0 | 0 | More than two positions with exactly two distinct digits guarantees repeat; same counting witness. |
| Trinity → Pair | co-earned | 78,408 | 0 | 0 | More than three positions with exactly three distinct digits guarantees repeat; same counting witness. |
| Quartet → Pair | co-earned | 340,200 | 0 | 8,120 | More than four positions with exactly four distinct digits guarantees repeat; same counting witness. |
| Firefly → Four of a Kind | co-earned | 891 | 0 | 243 | Five or six positions with one singleton explicitly give four or five of other digit. |
| Firefly → Five of a Kind | co-earned | 486 | 0 | 324 | Six positions give five equal digits; same witness, with family propagation to Four of a Kind. |

### Possible

| Source → target | Scope | Hits | Already path | Target pays | Reason |
|---|---|---:|---:|---:|---|
| Fermat Prime → Base 4 0/1 | co-earned | 4 | 0 | 1 | For k>=1, exponent 2^k is divisible by 2; the same two powers of 4 make digits 0/1. |
| Fermat Prime → Base 16 0/1 | co-earned | 3 | 0 | 3 | For k>=2 exponent divisible by 4; base conversion is a distinct observation. |
| Power of Ten → Deep Void | co-earned | 4 | 0 | 0 | Exponent >=2 implies suffix 00; zero-run/ending achievements intentionally independently rewarding. |
| Power of Ten → Century | co-earned | 4 | 0 | 1 | Exponent >=2 implies suffix 00; independent higher power-of-ten milestone. |
| Homogeneous → Echo | co-earned | 27 | 0 | 27 | Same digits guarantee repeat at even length; retained earlier conditional proposal, whole roll reward tradeoff. |
| Homogeneous → Sum Pairs | co-earned | 27 | 0 | 27 | Any mirrored pair has same sum, length >=4; held in v63 review. |
| Homogeneous → Bookends | co-earned | 27 | 0 | 27 | All digits equal, length >=4; held in v63 review. |
| Contiguous Sixes → Echo | all | 9 | 0 | 9 | Prefer generalized Homogeneous conditional if supported. |
| Contiguous Sixes → Bookends | all | 9 | 0 | 9 | Prefer generalized Homogeneous conditional if supported. |
| Contiguous Sixes → Sum Pairs | all | 9 | 0 | 9 | Prefer generalized Homogeneous conditional if supported. |
| Contiguous Sixes → Square Product | all | 9 | 0 | 9 | Six equal digits yield d^6; distinct arithmetic observation. |
| Paired Bookends → Sum Pairs | len4 | 81 | 0 | 72 | AABB reflected sum A+B; six-digit middles might add information. |
| Echo → Three Pair | len6 | 648 | 0 | 648 | Three distinct digits in the repeated half; extra distinctness constraint but same position witness. |
| Cyclic Shift → Three Pair | len6 | 1,296 | 0 | 1,296 | Three distinct digits in the first half; extra distinctness constraint but same position witness. |
| Palindrome → Three Pair | len6 | 648 | 0 | 648 | Three distinct mirror-pair values; extra distinctness constraint but same position witness. |
| Three Pair → Square Product | co-earned | 7,560 | 0 | 7,560 | Three exact digit pairs give a square whenever no zero. |
| Echo → Square Product | co-earned | 819 | 0 | 819 | Product of duplicate halves is squared when all digits nonzero. |
| Cyclic Shift → Square Product | co-earned | 1,512 | 0 | 1,512 | Rotation preserves half product; nonzero makes full product a square. |
| Palindrome → Square Product | even-length | 819 | 0 | 819 | Each mirrored digit occurs twice; nonzero condition essential, odd center imposes additional square condition. |
| Double Staircase → Square Product | all | 120 | 0 | 120 | Identical positive halves yield squared product, prefer Echo rule if accepted. |
| Cyclic Shift → Two Pair | all | 1,863 | 0 | 0 | At least two distinct repeated values; current payout zero, improve attribution only if desired. |
| Royal Flush → Ascension | len5 | 1 | 0 | 0 | Exact 56789 is strictly increasing; retain iconic Royal Flush distinction/other prior held overlaps. |
| Royal Flush → Scramble | len5 | 1 | 0 | 0 | Exact 56789 is sorted consecutive digits; six digits can add independent information. |
| Power of Ten → Happy Number | all | 6 | 0 | 6 | Single 1 with zeros always has digit-square sum 1; separate digit dynamics. |
| Power of Ten → Feather | all | 6 | 0 | 5 | Digit sum 1; compare Binary Soul-to-Feather and propagation despite iconic independence. |
| Power of Ten → Slopes | all | 6 | 0 | 4 | For exponent>=1, nonincreasing digits, except one digit vacuity; prior accepted monotonicity boundary. |
| Triple Nine → Four Squares | all | 1,000 | 0 | 1,000 | n ends in 999, hence n=7 mod8 by 1000 divisible by 8; Legendre obstruction. Remarkable but distinct arithmetic trophy. |
| Quad Nine → Four Squares | all | 100 | 0 | 100 | Inherits Nine3 for same suffix if approved. |
| Quint Nine → Four Squares | all | 10 | 0 | 10 | Inherits Nine3 for same suffix if approved. |
| Perfect Number → Hexagonal | all | 4 | 0 | 4 | Every even perfect number has form 2^(p-1)(2^p-1), a hexagonal number; no proof all perfect numbers even (prior rejection). |
| Perfect Number → Practical Number | all | 4 | 0 | 4 | All four known roll-range perfect numbers are practical; separate representability and number theoretic structure. |
| Meaningful Bytes → Five Digits | all | 400 | 0 | 400 | Two ASCII letters 0x41..0x7A fit exactly five decimal digits; alternate representation size. |
| Unicode Soul → Five Digits | all | 1,821 | 0 | 1,821 | Two UTF-8 bytes 0xC2..0xDF / 0x80..0xBF imply exactly five decimal digits. |
| Prime Convention → Heterogeneous | all | 6,360 | 0 | 6,343 | Exhaustively necessary six distinct digits; prior reviewed finite-multiset restrictions, general bound needed for strong tier. |
| Prime Legion → Heterogeneous | all | 1,440 | 0 | 1,436 | Inherits convention if accepted. |
| Prime Supreme → Heterogeneous | all | 720 | 0 | 718 | Inherits convention if accepted. |
| Centered Square Number → Deficient | all | 707 | 0 | 235 | Range-specific divisor bound from coprime consecutive legs; all 707 qualify, separate number theory. |
| Primitive Pythagorean → Deficient | all | 87,881 | 0 | 14,174 | Prime factors of primitive hypotenuse all 1 mod4; at this range reciprocal factors bound divisor sum ratio, distinct achievement. |
| Turntable → Eleven | all | 8 | 0 | 8 | Exactly 8 current turns imply 11; need proof over allowed lengths, not just observed identities. |
| Turntable → Divisible by Nine | all | 8 | 0 | 6 | Exactly 8 current turns imply 9; n and its rotation are congruent mod 9 but multiplier matters; avoid overgeneralizing. |
| Reverse Divisible → Divisible by Nine | all | 6 | 0 | 6 | All 6 reversal multiples satisfy; congruence confines multiplier cases, finite proof needed. |
| Reverse Divisible → Eleven | all | 6 | 0 | 6 | All 6 reversal multiples satisfy; digit reversal construction, finite proof needed. |
| WYSI → Lucky Seven | all | 3,979 | 0 | 3,979 | Literal 727 contains 7 twice; semantic reference independent from digit occurrence. |
| Jackpot → Lucky Seven | all | 3,700 | 0 | 3,700 | Literal 777 contains 7 three times; iconic number independent. |
| Funny Numbers → Meaning | all | 60 | 0 | 58 | 420 substring contains 42; prefer refc420 path if policy approved. |
| Fibonacci → Fibonacci Chain | all | 3 | 0 | 3 | Exact Fibonacci prefix splits into successive terms; shared math witness, but rare fixed reference independently notable. |
| Root Two Slice (4) → Mini Echo | all | 299 | 0 | 294 | Required 1414 repeats block 14; fixed constant prefix is partly arbitrary. |
| Root Two Slice (5) → Mini Echo | all | 20 | 0 | 20 | Inherits Root Two 4-digit prefix if adopted. |
| Annual → Pythagorean | co-earned | 2,739 | 0 | 0 | Positive multiples of 365 are multiples of 5, hence hypotenuses of 3k,4k,5k; already suppressed by Clean/Semi-Clean. |
| Century → Abundant | all | 9,999 | 0 | 7,233 | 100 is abundant; proper divisor sum ratio nondecreases on multiples, but iconic decimal endings independent. |
| Semi-Millennium → Abundant | all | 1,000 | 0 | 803 | 500 abundant; prefer more general Century relation through active paths if selected. |
| Millennium → Practical Number | all | 999 | 0 | 999 | 1000 practical; factor support sufficient for each multiplier below 1000; range-derived representability, user previously rejected independent records. |
| Epoch → Practical Number | all | 99 | 0 | 99 | 10000 practical; factor support for multiplier <100; alternate suffix/representability independence. |
| Semi-Epoch → Practical Number | all | 100 | 0 | 100 | 5000 practical; factor support within bound. |
| Semi-Eon → Practical Number | all | 10 | 0 | 10 | 50000 practical; factor support within bound. |
| Power of Two → Non-Repdigit Factor | co-earned | 16 | 0 | 16 | Power of two >=16, inherits Terminating if adopted. |
| Power of Five → Non-Repdigit Factor | co-earned | 7 | 0 | 7 | Power of five >=25, inherits Terminating if adopted. |
| Square-Free → Repdigit Factor (Any Length) | co-earned | 574,154 | 0 | 453,314 | Square-free n not divisible by 10 divides some d*repunit with d taking any factor 2 or 5; shared factorization but target independent. |
| Iconic Keypad Shape → Almost Palindrome | co-earned | 22 | 0 | 22 | Closed iconic shapes may be longer; extra interior mirrored-pair condition must match actual shape, not arbitrary co-earn. |
| Zipper → Bookends | even-length | 162 | 0 | 162 | Two-digit ends match on length four/six, same repeated witness but preserve prior Bookends judgment. |
| Zipper → Odd One Out | len3 | 81 | 0 | 81 | ABA has exactly one distinct digit B; independent one-different interpretation. |
| Zipper → Colorless | len6 | 81 | 0 | 81 | Three repeated AB channels yield equal RGB; independent color representation. |
| Cyclic Shift → Dunes | len4 | 81 | 0 | 81 | ABBA rises/falls with flat center; separate shape description. |
| Contiguous Two Pair → Sum Pairs | len4 | 81 | 0 | 72 | AABB mirrored sums A+B; same arithmetic witness. |
| Open Keypad Shape → Trinity | len3 | 588 | 0 | 588 | Exactly three distinct vertices, but length and variety are separate observations. |
| Open Keypad Shape → Quartet | len4 | 340 | 0 | 340 | Exactly four distinct vertices; previous Heterogeneous-to-Quartet rejection prevents broad rule. |
| Keypad Shape → Trinity | len4 | 588 | 0 | 588 | Three distinct vertices plus closing repeated first key. |
| Keypad Shape → Quartet | len5 | 340 | 0 | 340 | Four distinct vertices plus closing repeated first key. |

### Unlikely

See the full curated table for every named case and the strict-gap inventory for all remaining strict implications. Representative judgment families are summarized below.

### Rejected

See the full curated table for every named case and the strict-gap inventory for all remaining strict implications. Representative judgment families are summarized below.

## Review across the rest of the inventory

- **Repeated positions and sequences:** strong arithmetic/positional generalizations are above; the earlier v63 conditional rules remain held. Do not suppress Three Pair merely because a shorter witness repeats two digits. Mirrored or repeated six digits can prove a square digit product only without zeros (odd-length mirrors need a square center).
- **Exact-one digits:** the earlier held singleton/endpoint witness rules remain possible; the curated TSV lists each digit separately. See the earlier witness audit for exact counts. Heterogeneous and other whole-number distinctness conditions guarantee at most one occurrence, not any particular digit. Do not erase every singleton reward by blanket rules.
- **Exact and familiar numbers:** preserve author-protected Binary Soul versus Power of Ten, Deep Void and nine suffix versus repeated-digit rewards, Royal Flush versus contained consecutive numbers, and distinct reference meanings. An exact number trivially implies every property it happens to have, but that is not useful direction.
- **Representation and arithmetic:** keep most cross-base matches independent because base choice adds information. Mersenne/Fermat constructions are special because their definitions explicitly determine binary representation. Treat the independent RGB, text, color and polyomino predicates similarly. Shared divisibility or repeated structure deserves targeted consideration; pure overlap does not.
- **Prime/factor/statistical badges:** prime parity and semiprime square-free remain rejected. Deficiency of primitive hypotenuses in this finite range follows because their prime factors are 1 mod 4; the five smallest such primes already have product above the range, and the upper bound product p/(p−1) for the four smallest is <2. That's meaningful but still a distinct number-theoretic reward. Carmichael/deficient, practical/record statistics, and high prime-permutation singleton restrictions should not be accepted on correlation alone.
- **Length and singleton boundaries:** explicit structural six-digit sources already implemented; byte encodings have transparent numeric bounds but different achievements. Single Digit → Narcissistic is especially natural, yet may change 0/1 cap and merits separate review. Existing Bit and power-family decisions remain intact.
- **High powers, sums and anagrams:** all approved exponent-divisor paths remain. Remaining high-power, anagram, and exact-reference implications often come from only 0/1 and one or two other values or a shared finite digit multiset. Do not replace the v53 carefully chosen Power of Two family with wholesale rarity-order grouping.
- **Remaining possible redundancy if held rules are later selected:** Sexagesimal, Mile and Full Circle are resolved above. Divisible by 52 → Pythagorean would inherit Divisible by 13. Even Spacing → Pitch-shifted Echo and Sum Pairs would allow removing the two direct Sequence (6) shortcuts if active paths hold for all hits. Nine4/Nine5 inherit Nine3's Four Squares if approved; do not duplicate. Existing family/reference priority and payout-independent discovery are preserved. Recheck the actual combined graph and coverage attribution before any source edit.
- **Unlikely/rejected defaults:** disjoint pairs rejected; uncovered strict implications default Unlikely unless a curated rationale supports a different tier. Partial overlap without a proposed shared witness is Unlikely, not a claim that every conceivable narrower predicate is invalid. There are infinitely many ad hoc witness conditions (e.g. selecting one particular roll); enumerating all pair overlaps and length slices exhausts the finite pair inventory but cannot exhaust all possible meaningful mathematical conditions. The machine-readable ledger intentionally separates policy defaults from curated decisions.

## Historical original Accepted-only proposal check (superseded)

The original 15 public Accepted rows (before the author rejected Turtle and promoted more rows) reduced to **14 proposed edges** (12 strict, two co-earned; Mile inherits Sexagesimal → Clean). Run `node tools/check-supersession-proposal-v64.mjs /path/to/v64-index.html` to simulate them without changing the game source. All 1,000,000 rolls were checked for source eligibility; 32,203 distinct affected candidates including 0–9 guards were evaluated with the actual old and hypothetical new scorer. Every proposed strict rule passed, no combined active cycle occurred on any affected roll, and the inherited Mile path was verified. 16,919 scores decrease, aggregate reduction 15,741,316 EP across the universe, largest individual reduction 150,335 EP, cap unchanged at 502,126,948. These are hypothetical score deltas, not a calibrated release. No scoring change is made; existing Full Circle → Clean may be redundant after the proposal, but removal was not included in this simulation.

## v65 verification and release

The approved public relationships number 27 (Mile → Clean is inherited); the one private all-scope approval is included without a public spoiler. Final graph adds 19 strict, 1 co-earned and 7 six-digit witness-conditioned edges, and removes the three proven shortcuts. No predicate, EP weight, family, discovery, save or qualification change. Reproduce the joint removal proof with the pinned v64 source and current source using the new redundancy checker, and run the v65 supersession tests. In the final graph the removed Full Circle path holds on all 2,778 source rolls; Contiguous Sixes and Sequence (6) each hold on all 9 source rolls. Mile's inherited path holds on 190 rolls. The two old Zipper paths are not globally redundant.

Exact graph delta checked 49,132 strict implications and 61,080 affected payout intersections, with 83,360 old/new scorer comparisons and an acyclic-potential proof for every added edge; all 40,714 changed capped roll totals decrease. The 526 counts are unchanged; the 0/1 cap goes from 502,126,948 to 492,603,138; top 100 count and top cutoff remain unchanged. All twelve exact score shards are patched and read back; two Collection example changes were separately source-rebound with zero score changes. The [release report](rank-release-v65-a39891bc03f2.json) and pinned manifests are the release authority, not this historical matrix. The public rarity guide and percentile asset were regenerated without hidden identities.

## Historical rejection reconciliation and current consistency review (v65, 2026-12-26)

**No scoring changes in this review.** Historical author decisions are not identical to the audit's policy defaults. The most instructive cases:

- **Power of Ten → Binary Soul**, **Royal Flush → 4 Consecutive Numbers (Contains)**, **Deep Void (3/4) or Triple/Quad Nine → Contiguous Trips/Quads**: recognizable/iconic patterns deserve their own reward alongside generic mathematical achievements. Longer zero/nine analogues are deferred, not individually rejected. In v65 Binary Soul still pays on five of six powers of ten, and all 20 Royal Flush rolls independently pay the Contains target.
- **Semiprime → Square-Free:** 209,867 of 210,035 semiprimes are square-free; 168 prime squares are exceptions. Distinctness of the two primes is extra information, not a missing witness length. Keep it. Sphenic already requires three distinct primes, so its Square-Free edge is different. Deficient for semiprimes remains approved except the perfect case 6.
- **Zipper → Alternator** (225 co-earned vs 180 same-parity cases), **Turtle → Neighbors** (2,728 vs 45 homogeneous cases): opposite parity or a nonconstant step adds information. By contrast the approved Zipper → Hopscotch/Hills/Absolute Spacing rules merely require enough positions to express the same alternating witness.
- **Prime/Factorial/Carmichael/Euler Pseudoprime/Rough → number parity**, **Flush → Even/Odd**: parity is incidental or additional information. Perfect → Even was also removed: four observed perfect numbers do not prove all perfect numbers even. Do not confuse zero marginal payout with a directed edge: Factorial and Perfect currently do not pay Even on co-earned rolls, because of other sources, but have no path from those sources themselves.
- **Neighbor Chain → Gap One** at two digits, **Heterogeneous → Quartet** / **Trinity → Heterogeneous** at the matching length: conditional equivalence with no intrinsic priority; reject arbitrary direction. **Contiguous Two Pair ↔ Framed Pair or Three Pair**: overlapping positional/count witnesses can each add information.
- **Highly Composite → Practical**, **Superabundant → Practical / Highly Composite**: all these overlaps are strict in the present range, but divisor count, divisor-sum ratio and representability are separate achievements. All 31 superabundant rolls still independently pay Highly Composite.
- **Repunit → Strobogrammatic**: explicitly rejected; the natural design interpretation is independently viewing the numeral through a rotation. All six Repunit rolls still pay Strobogrammatic. **Hex Repdigit → Binary Echo** (31 of 59 co-earned) and **Binary Echo → Base-N Repdigit** (114 of 1,048 co-earned) were rejected as partial cross-representation equivalences.
- Prior **Heaviest → Maximum** direction was reversed (Maximum → Heaviest), rather than choosing a tied direction arbitrarily.

### Actual records versus obsolete rejections

Rechecked all 38 rejected rows in the v65 public decision TSV as it stood before this reconciliation, with actual strict, co-earned, witness and EP/declaration family paths. Only Clean → Touchdown had an active forward path (all 99,999 co-earned rolls): the v27 rejection was explicitly reversed by the v45 request (see the evidence history), so the edge is correct and the old TSV status was stale. Botanist → Meaning was rejected before the reference migration; modern Contains Botanist → Contains Meaning has **no path on all 3,999 co-earned rolls** (3,995 pay Meaning). Exact Botanist at 420 nevertheless suppresses Contains Meaning under the later explicitly adopted exact-before-Contains priority. That is a separate policy choice; if the intended exception protects Meaning even on exactly 420, review it explicitly. The Contains-to-Contains row is rejected, not merely Possible.

The archived v64 exhaustive predicate matrix is valid for v65 because the entire qualification/helper/declaration source is byte-identical and all 526 counts agree. Every current strict edge was checked against it: **319 edges, 5,614,283 source memberships, zero counterexamples**. Independently rechecked the potentially ambiguous conditional consecutive-number rules: all 28,848 / 1,880 co-earned overlaps for Contains 3 / Contains 4 and Sequence 3 / 4 have an actual ascending one-digit shared witness; all 80 Even Spacing / Metronome matches have nonzero common step. The v65 approval and length-guard tests remain valid. No logically false strict edge or unauthorized reintroduced author rejection found.

### Genuine design inconsistency worth deciding next: independent cross-base witnesses

The existing Homogeneous → Base-N Repdigit guard explicitly protects other-base repdigit witnesses. Apply that same principle consistently if the author wants it to be a general *cross-base* rule:

| Currently active edge | Additional witness | Co-earned source rolls with additional witness | Target would newly pay if narrowed |
|---|---|---:|---:|
| Mersenne Prime → Base-N Repdigit | Repdigit in a base other than 2 | 2 of 7 | 2 |
| Hex Repdigit → Base-N Repdigit | Repdigit in a base other than 16 | 20 of 59 | 20 |
| Base-N Repdigit → Base-N Palindrome (3) | At least three distinct multi-digit palindromic bases, rather than qualification only via the repdigit exception | 355 of 1,821 | 234 |

Examples: 31 is 11111 in base 2, 111 in base 5 and 11 in base 30; 85 is 55 in hex and 1111 in base 4; 17 is 11 in hex, 10001 in binary and 101 in base 4. The last case earns the three-base palindrome target independently of its sole repdigit representation. The 121 other independently qualifying Base-N Palindrome rolls already have another incoming cover (normally a higher tier). Joint narrowing would restore 256 raw target payments on 250 distinct rolls before any single-digit cap recalibration. This is a proposed **witness-scope correction, not an invalid mathematical implication**; all three strict relationships were approved historically and should not be changed without a decision. Prefer preserving these alternate base witnesses if consistent with the Homogeneous precedent, not deleting the edges wholesale. In contrast, Mersenne → Binary Echo / Binary Palindrome and Fermat → Binary Palindrome are consequences in the defining binary representation; the earlier partial-equivalence rejection does not disprove them. The author's repunit rotation exception is chiefly a design/taste analogy, not a logical contradiction.

No unapproved scoring edit: this review records candidates for decision. The source and both calibrated v65 pointers remain byte-identical.

## Next action

The author-selected v65 configuration is implemented and calibrated; do not adopt other tiers or broaden witness scopes. Re-run the full matrix only when a new review needs new metrics; the before-state files remain useful as an audit snapshot. No uncalibrated change on main.
