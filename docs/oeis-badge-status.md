# OEIS badge status

Living inventory keyed by stable badge ID. Source: [index.html](../index.html), audited against [source commit 2f58b9576987](https://github.com/icecream17/rngdle-extended/commit/2f58b95769871bc6dad9c8a05dd347eca5a0b4ed502adfaa4cb946a4d6eba1b1). This is a link audit, not an authorization to alter badge scoring.

- **exact**: canonical sequence definition and initial distinct values agree with the predicate; for formula/finite sequences marked full, all expected in-range members qualify and their number agrees with the baked count. Repeated terms and index offsets do not matter. Prefix checks are evidence, not a proof of all later terms.
- **missing boundary**: same definition apart from explicit omitted terms at the boundary, verified against the current predicate. No scoring changes authorized.
- **linked**: plausible or related candidate only, including unsuccessful checks; do not present as exact. A known non-equivalent reference is labeled in the note.
- **no suitable match**: reviewed as a literal singleton, curated/game-specific predicate or otherwise unsuitable for a useful OEIS membership link. This is provisional, not proof the OEIS lacks such an entry.
- **not looked at**: no candidate recorded; does not mean no sequence exists.
- **Implemented**: a link is rendered in the shared badge metadata footer in Classic, Lab and Collection; only exact matches are enabled. The second audit classifies 100 formerly unreviewed badges; mathematical boundary extensions are separately recorded.

Some direct OEIS pages were inaccessible during the first pass; the second audit used direct entries where accessible and search-index excerpts for definitions. search-index excerpts, canonical mathematical definitions and known initial terms were used. Full set checks use the existing calibrated count as a negative-membership guard, not a fresh million-roll recount. See notes for individual checks. Candidate entries and offsets should be revisited as more OEIS data becomes available. All counts below are generated from the source badge array, including generated badges and reference badges. Rebuild this table when adding/removing badges; preserve stable IDs and do not assume a missing candidate is a rejection.

| Status | Count |
|---|---:|
| exact | 123 |
| missing boundary | 12 |
| linked | 50 |
| no suitable match | 75 |
| not looked at | 253 |
| Total | 513 |

| Badge ID | Badge | Status | OEIS | Implemented | Evidence / remaining question |
|---|---|---|---|---|---|
| `abundant` | Abundant | exact | [A005101](https://oeis.org/A005101) | Yes | Initial distinct membership checked through 72 (15 badge terms). |
| `almostecho` | Almost Echo | not looked at | — | No | No candidate recorded. |
| `almostpal` | Almost Palindrome | not looked at | — | No | No candidate recorded. |
| `alternator` | Alternator | not looked at | — | No | No candidate recorded. |
| `amicable` | Amicable Number | exact | [A063990](https://oeis.org/A063990) | Yes | Initial distinct membership checked through 6368 (10 badge terms). |
| `aper3` | Root Climber | linked | [A031286](https://oeis.org/A031286) | No | Candidate additive persistence values, not membership threshold. |
| `asc` | Ascension | exact | [A009993](https://oeis.org/A009993) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 466. |
| `auto` | Automorphic | exact | [A003226](https://oeis.org/A003226) | Yes | Initial distinct membership checked through 890625 (12 badge terms). |
| `average` | Average | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `balanced` | Balanced | not looked at | — | No | No candidate recorded. |
| `balancedpairs` | Balanced Pairs | not looked at | — | No | No candidate recorded. |
| `base01_16` | Base 16 0/1 | exact | [A033052](https://oeis.org/A033052) | Yes | Full in-range set checked (32 terms, baked count agrees). Published list of all 32 in-range terms including 0 and 1. |
| `base01_4` | Base 4 0/1 | exact | [A000695](https://oeis.org/A000695) | Yes | Full in-range set checked (1024 terms, baked count agrees). Binary digits interpreted in base 4. |
| `base01_5` | Base 5 0/1 | exact | [A033042](https://oeis.org/A033042) | Yes | Full in-range set checked (512 terms, baked count agrees). Binary digits interpreted in base 5. |
| `base01_6` | Base 6 0/1 | exact | [A033043](https://oeis.org/A033043) | Yes | Full in-range set checked (256 terms, baked count agrees). Binary digits interpreted in base 6; published OEIS formula. |
| `base01_7` | Base 7 0/1 | exact | [A033044](https://oeis.org/A033044) | Yes | Full in-range set checked (256 terms, baked count agrees). Binary digits interpreted in base 7; published OEIS formula. |
| `base01_8` | Base 8 0/1 | exact | [A033045](https://oeis.org/A033045) | Yes | Full in-range set checked (128 terms, baked count agrees). Binary digits interpreted in base 8; published OEIS formula. |
| `base01_9` | Base 9 0/1 | exact | [A033046](https://oeis.org/A033046) | Yes | Full in-range set checked (128 terms, baked count agrees). Binary digits interpreted in base 9; published OEIS formula. |
| `base10` | Power of Ten | exact | [A011557](https://oeis.org/A011557) | Yes | Full in-range set checked (6 terms, baked count agrees). Formula 10^n. |
| `base2` | Power of Two | exact | [A000079](https://oeis.org/A000079) | Yes | Full in-range set checked (20 terms, baked count agrees). Formula 2^n. |
| `base3` | Power of Three | exact | [A000244](https://oeis.org/A000244) | Yes | Full in-range set checked (13 terms, baked count agrees). Formula 3^n. |
| `base5` | Power of Five | exact | [A000351](https://oeis.org/A000351) | Yes | Full in-range set checked (9 terms, baked count agrees). Formula 5^n. |
| `base7` | Power of Seven | exact | [A000420](https://oeis.org/A000420) | Yes | Full in-range set checked (8 terms, baked count agrees). Formula 7^n. |
| `basepal3` | Base-N Palindrome | not looked at | — | No | No candidate recorded. |
| `basepal4` | Base-N Palindrome (4) | not looked at | — | No | No candidate recorded. |
| `basepal5` | Base-N Palindrome (5) | not looked at | — | No | No candidate recorded. |
| `basepal6` | Base-N Palindrome (6) | not looked at | — | No | No candidate recorded. |
| `basepal7` | Base-N Palindrome (7) | not looked at | — | No | No candidate recorded. |
| `baserep` | Base-N Repdigit | not looked at | — | No | No candidate recorded. |
| `basestep16` | Base 16 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep4` | Base 4 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep5` | Base 5 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep6` | Base 6 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep7` | Base 7 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep8` | Base 8 Staircase | not looked at | — | No | No candidate recorded. |
| `basestep9` | Base 9 Staircase | not looked at | — | No | No candidate recorded. |
| `betrothed` | Betrothed Number | not looked at | — | No | No candidate recorded. |
| `binary` | Binary Soul | exact | [A007088](https://oeis.org/A007088) | Yes | Initial distinct membership checked through 1111 (16 badge terms). |
| `binaryblaze` | Binary Blaze | not looked at | — | No | No candidate recorded. |
| `binaryinferno` | Binary Inferno | not looked at | — | No | No candidate recorded. |
| `binaryrainbow` | Binary Rainbow | not looked at | — | No | No candidate recorded. |
| `binecho` | Binary Echo | not looked at | — | No | No candidate recorded. |
| `binpal` | Binary Palindrome | exact | [A006995](https://oeis.org/A006995) | Yes | Initial distinct membership checked through 65 (16 badge terms). |
| `blackjack` | Blackjack | not looked at | — | No | No candidate recorded. |
| `bookends` | Bookends | not looked at | — | No | No candidate recorded. |
| `brilliant2` | 2-Brilliant | not looked at | — | No | No candidate recorded. |
| `canyon` | Canyon | not looked at | — | No | No candidate recorded. |
| `carmichael` | Carmichael Number | exact | [A002997](https://oeis.org/A002997) | Yes | Initial distinct membership checked through 15841 (9 badge terms). |
| `cascade` | Cascade | not looked at | — | No | No candidate recorded. |
| `catalan` | Catalan Number | exact | [A000108](https://oeis.org/A000108) | Yes | Full in-range set checked (13 terms, baked count agrees). Published OEIS values, including 742900. |
| `centeredsquare` | Centered Square Number | exact | [A001844](https://oeis.org/A001844) | Yes | Full in-range set checked (707 terms, baked count agrees). Closed-form sequence. |
| `century` | Century | not looked at | — | No | No candidate recorded. |
| `cfullhouse` | Contiguous Full House | not looked at | — | No | No candidate recorded. |
| `clean` | Clean | not looked at | — | No | No candidate recorded. |
| `collatz300` | Collatz (300+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatz400` | Collatz (400+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatz500` | Collatz (500+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatzrank100` | Collatz Top 1% | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatzrank7000` | Collatz Top 1 in 7,000 | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `colorless` | Colorless | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `colossal` | Colossal | not looked at | — | No | No candidate recorded. |
| `compdig` | Composite Digits | linked | [A046035](https://oeis.org/A046035) | No | Candidate digit alphabet; check title/terms. |
| `complement` | Complement | not looked at | — | No | No candidate recorded. |
| `compositetriple` | Consecutive Composite Factors | not looked at | — | No | No candidate recorded. |
| `con2` | 2 Consecutive Numbers | not looked at | — | No | No candidate recorded. |
| `con2c` | 2 Consecutive Numbers (Contains) | not looked at | — | No | No candidate recorded. |
| `con2near` | 2 Consecutive Numbers (Nearby) | not looked at | — | No | No candidate recorded. |
| `con2two` | Two-Digit Consecutive Numbers | not looked at | — | No | No candidate recorded. |
| `con3` | 3 Consecutive Numbers | not looked at | — | No | No candidate recorded. |
| `con3c` | 3 Consecutive Numbers (Contains) | not looked at | — | No | No candidate recorded. |
| `con3scr` | 3 Consecutive Numbers (Scrambled) | not looked at | — | No | No candidate recorded. |
| `con4` | 4 Consecutive Numbers | not looked at | — | No | No candidate recorded. |
| `con4c` | 4 Consecutive Numbers (Contains) | not looked at | — | No | No candidate recorded. |
| `con4scr` | 4 Consecutive Numbers (Scrambled) | not looked at | — | No | No candidate recorded. |
| `cousin` | Cousin Prime | linked | [A023200](https://oeis.org/A023200) | No | Smaller member only; game accepts both members. Search for union sequence. |
| `cpair` | Contiguous Pair | not looked at | — | No | No candidate recorded. |
| `crescendo` | Crescendo | not looked at | — | No | No candidate recorded. |
| `cshift` | Cyclic Shift | not looked at | — | No | No candidate recorded. |
| `cthreepair` | Contiguous Three Pair | not looked at | — | No | No candidate recorded. |
| `ctwopair` | Contiguous Two Pair | not looked at | — | No | No candidate recorded. |
| `ctwotriples` | Two Contiguous Triples | not looked at | — | No | No candidate recorded. |
| `cubeanagram` | Cube Anagram | not looked at | — | No | No candidate recorded. |
| `cubedig` | Cubic Digits | linked | [A046033](https://oeis.org/A046033) | No | Candidate digit alphabet; check title/terms. |
| `cubesum` | Sum of Cubes | exact | [A003325](https://oeis.org/A003325) | Yes | Initial distinct membership checked through 217 (15 badge terms). |
| `cunn3` | Cunningham Chain (3) | linked | [A059762](https://oeis.org/A059762) | No | Related: exact maximal chain starts, not all length >=3 subchains. |
| `cunn4` | Cunningham Chain (4) | linked | [A059763](https://oeis.org/A059763) | No | Related: exact maximal chain starts, not all length >=4 subchains. |
| `darkmode` | Dark Mode | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `dec` | Decay | exact | [A009995](https://oeis.org/A009995) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 847. |
| `deficient` | Deficient | exact | [A005100](https://oeis.org/A005100) | Yes | Initial distinct membership checked through 25 (20 badge terms). |
| `dig0` | Zero | no suitable match | — | No | Literal equality to a chosen number (Exactly 0.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig1` | One | no suitable match | — | No | Literal equality to a chosen number (Exactly 1.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig2` | Two | no suitable match | — | No | Literal equality to a chosen number (Exactly 2.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig3` | Three | no suitable match | — | No | Literal equality to a chosen number (Exactly 3.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig4` | Four | no suitable match | — | No | Literal equality to a chosen number (Exactly 4.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig5` | Five | no suitable match | — | No | Literal equality to a chosen number (Exactly 5.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig6` | Six | no suitable match | — | No | Literal equality to a chosen number (Exactly 6.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig7` | Seven | no suitable match | — | No | Literal equality to a chosen number (Exactly 7.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig8` | Eight | no suitable match | — | No | Literal equality to a chosen number (Exactly 8.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `dig9` | Nine | no suitable match | — | No | Literal equality to a chosen number (Exactly 9.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `digdiv` | Digit Divisor | exact | [A002796](https://oeis.org/A002796) | Yes | Published initial distinct membership checked through 212 (61 terms); positive integer divisible by every nonzero digit. |
| `digitalfossil` | Digital Fossil | not looked at | — | No | No candidate recorded. |
| `digitquine` | Digit Quine | not looked at | — | No | No candidate recorded. |
| `digitsdiv3` | Every Digit Divisible by 3 | not looked at | — | No | No candidate recorded. |
| `digitsdiv4` | Every Digit Divisible by 4 | not looked at | — | No | No candidate recorded. |
| `digitsymphony` | Digit Symphony | not looked at | — | No | No candidate recorded. |
| `disarium` | Disarium | missing boundary | [A032799](https://oeis.org/A032799) | No | Full in-range set checked (8 terms, baked count agrees). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. All in-range terms. |
| `div11` | Eleven | exact | [A008593](https://oeis.org/A008593) | Yes | Checked initial membership through 319 (30 terms). OEIS multiples of 11 including zero; predicate exactly n % 11 = 0. |
| `div12` | Dozen | exact | [A008594](https://oeis.org/A008594) | Yes | Checked initial membership through 348 (30 terms). OEIS multiples of 12 including zero; predicate exactly n % 12 = 0. |
| `div13` | Baker’s Dozen | exact | [A008595](https://oeis.org/A008595) | Yes | Checked initial membership through 377 (30 terms). OEIS multiples of 13 including zero; predicate exactly n % 13 = 0. |
| `div144` | Gross | not looked at | — | No | No candidate recorded. |
| `div1440` | Full Day | not looked at | — | No | No candidate recorded. |
| `div1728` | Full Chest | not looked at | — | No | No candidate recorded. |
| `div256` | Byte Boundary | not looked at | — | No | No candidate recorded. |
| `div3` | Divisible by Three | exact | [A008585](https://oeis.org/A008585) | Yes | Checked initial membership through 87 (30 terms). OEIS multiples of 3 including zero; predicate exactly n % 3 = 0. |
| `div3456` | Double Chest | not looked at | — | No | No candidate recorded. |
| `div365` | Annual | not looked at | — | No | No candidate recorded. |
| `div52` | Full Deck | not looked at | — | No | No candidate recorded. |
| `div5280` | Mile | not looked at | — | No | No candidate recorded. |
| `div60` | Sexagesimal | not looked at | — | No | No candidate recorded. |
| `div64` | Full Stack | not looked at | — | No | No candidate recorded. |
| `div7` | Lucky Seven (Divisible) | exact | [A008589](https://oeis.org/A008589) | Yes | Checked initial membership through 203 (30 terms). OEIS multiples of 7 including zero; predicate exactly n % 7 = 0. |
| `div86400` | Daily | not looked at | — | No | No candidate recorded. |
| `div9` | Divisible by Nine | exact | [A008591](https://oeis.org/A008591) | Yes | Checked initial membership through 261 (30 terms). OEIS multiples of 9 including zero; predicate exactly n % 9 = 0. |
| `dodecahedral` | Dodecahedral Number | missing boundary | [A006566](https://oeis.org/A006566) | No | Full in-range set checked (59 terms, baked count agrees). OEIS-only: 0, 1. Compare canonical figurate formula. |
| `doublefactorial` | Double Factorial | exact | [A006882](https://oeis.org/A006882) | Yes | Full in-range set checked (14 terms, baked count agrees). Even and odd double factorials. |
| `doubleidentity` | Self-Portrait | not looked at | — | No | No candidate recorded. |
| `dstair` | Double Staircase | not looked at | — | No | No candidate recorded. |
| `duality` | Duality | not looked at | — | No | No candidate recorded. |
| `dunes` | Dunes | not looked at | — | No | No candidate recorded. |
| `e` | Euler’s Number | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e3` | Euler’s Number Slice (3) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e4` | Euler’s Number Slice (4) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e5` | Euler’s Number Slice (5) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `echo` | Echo | not looked at | — | No | No candidate recorded. |
| `el1` | Hydrogen (1) | not looked at | — | No | No candidate recorded. |
| `el2` | Helium (2) | not looked at | — | No | No candidate recorded. |
| `el3` | Lithium (3) | not looked at | — | No | No candidate recorded. |
| `el4` | Beryllium (4) | not looked at | — | No | No candidate recorded. |
| `el5` | Boron (5) | not looked at | — | No | No candidate recorded. |
| `el6` | Carbon (6) | not looked at | — | No | No candidate recorded. |
| `el7` | Nitrogen (7) | not looked at | — | No | No candidate recorded. |
| `el8` | Oxygen (8) | not looked at | — | No | No candidate recorded. |
| `el9` | Fluorine (9) | not looked at | — | No | No candidate recorded. |
| `emirp` | Emirp | exact | [A006567](https://oeis.org/A006567) | Yes | Initial distinct membership checked through 199 (15 badge terms). |
| `eon` | Eon | not looked at | — | No | No candidate recorded. |
| `epoch` | Epoch | not looked at | — | No | No candidate recorded. |
| `equation` | Equation | not looked at | — | No | No candidate recorded. |
| `equilibrium` | Equilibrium | not looked at | — | No | No candidate recorded. |
| `euler2` | Euler Pseudoprime | exact | [A047713](https://oeis.org/A047713) | Yes | Initial distinct membership checked through 104653 (37 terms). Published OEIS prefix and equivalent definition. |
| `even` | Even | exact | [A005843](https://oeis.org/A005843) | Yes | Initial distinct membership checked through 60 (31 terms). Standard sequence of nonnegative even numbers. |
| `evenabs` | Even Spacing (Absolute) | not looked at | — | No | No candidate recorded. |
| `evensp` | Even Spacing | not looked at | — | No | No candidate recorded. |
| `factorial` | Factorial | exact | [A000142](https://oeis.org/A000142) | Yes | Full in-range set checked (9 terms, baked count agrees). Factorials. |
| `factorion` | Factorion | exact | [A014080](https://oeis.org/A014080) | Yes | Full in-range set checked (4 terms, baked count agrees). |
| `feather` | Feather | not looked at | — | No | No candidate recorded. |
| `fermat` | Fermat Prime | exact | [A019434](https://oeis.org/A019434) | Yes | Full in-range set checked (5 terms, baked count agrees). |
| `fib` | Fibonacci Number | exact | [A000045](https://oeis.org/A000045) | Yes | Full in-range set checked (30 terms, baked count agrees). Fibonacci recurrence. |
| `fibbin` | Fibbinary | exact | [A003714](https://oeis.org/A003714) | Yes | Initial distinct membership checked through 42 (21 badge terms). |
| `fibchain` | Fibonacci Chain | not looked at | — | No | No candidate recorded. |
| `fibslice` | Fibonacci | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `fibslice4` | Fibonacci Slice (4) | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `fibslice5` | Fibonacci Slice (5) | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `firefly` | Firefly | not looked at | — | No | No candidate recorded. |
| `flush` | Flush | linked | [A014261](https://oeis.org/A014261) | No | Related: all odd digits; game also all even digits and length >=2. |
| `foursq` | Four Squares | exact | [A004215](https://oeis.org/A004215) | Yes | Initial distinct membership checked through 95 (15 badge terms). |
| `framed3` | Framed Triple | not looked at | — | No | No candidate recorded. |
| `framed4` | Framed Quad | not looked at | — | No | No candidate recorded. |
| `frameddouble` | Framed Double | not looked at | — | No | No candidate recorded. |
| `framedpair` | Framed Pair | not looked at | — | No | No candidate recorded. |
| `fullcircle` | Full Circle | not looked at | — | No | No candidate recorded. |
| `fullhouse` | Full House | not looked at | — | No | No candidate recorded. |
| `funny2` | Funny Numbers | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `gapone` | Gap One | not looked at | — | No | No candidate recorded. |
| `ghost` | Ghost | not looked at | — | No | No candidate recorded. |
| `grounded` | Takeoff | not looked at | — | No | No candidate recorded. |
| `groundedextreme` | Runway | not looked at | — | No | No candidate recorded. |
| `halfdiv` | Half Divisor | not looked at | — | No | No candidate recorded. |
| `happy` | Happy Number | exact | [A007770](https://oeis.org/A007770) | Yes | Initial distinct membership checked through 100 (20 badge terms). |
| `harmonicdivisor` | Harmonic Divisor Number | missing boundary | [A001599](https://oeis.org/A001599) | No | Initial distinct membership checked through 6200 (9 badge terms). OEIS-only: 1. |
| `harshad` | Harshad Number | exact | [A005349](https://oeis.org/A005349) | Yes | Initial distinct membership checked through 42 (20 badge terms). |
| `hcn` | Highly Composite | exact | [A002182](https://oeis.org/A002182) | Yes | Initial distinct membership checked through 840 (15 badge terms). |
| `heavier` | Heavier | not looked at | — | No | No candidate recorded. |
| `heaviest` | Heaviest | not looked at | — | No | No candidate recorded. |
| `heavy` | Heavy | not looked at | — | No | No candidate recorded. |
| `heavymetal` | Heavy Metal | not looked at | — | No | No candidate recorded. |
| `heptomino` | Heptomino | not looked at | — | No | No candidate recorded. |
| `hetero` | Heterogeneous | exact | [A010784](https://oeis.org/A010784) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 168571. |
| `hexa` | Hexagonal | exact | [A000384](https://oeis.org/A000384) | Yes | Full in-range set checked (708 terms, baked count agrees). Closed-form sequence. |
| `hexalpha` | All-Letter Hex | not looked at | — | No | No candidate recorded. |
| `hexnums` | All-Number Hex | not looked at | — | No | No candidate recorded. |
| `hexomino` | Hexomino | not looked at | — | No | No candidate recorded. |
| `hexpal` | Hex Palindrome | exact | [A029730](https://oeis.org/A029730) | Yes | Prior mathematical membership check plus newly included 0–15; new boundary predicates tested. Calibrated count after extension: 4161. |
| `hexrep` | Hex Repdigit | linked | [A048340](https://oeis.org/A048340) | No | Candidate base-16 repdigits; compare definition and single-digit boundary. |
| `hexword5` | Five-Letter Hex Word | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `hexwords` | Hex Words | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `hexwordx` | Exact Hex Word | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `highroller` | High Roller | not looked at | — | No | No candidate recorded. |
| `hills` | Hills | linked | [A032865](https://oeis.org/A032865) | No | Related: one orientation of strict zigzag; game accepts both with at least three digits. |
| `homog` | Homogeneous | missing boundary | [A010785](https://oeis.org/A010785) | No | Initial distinct membership checked through 111 (10 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
| `hop2` | Hopscotch | not looked at | — | No | No candidate recorded. |
| `hop3` | Double Hop | not looked at | — | No | No candidate recorded. |
| `humble` | Humble Number | exact | [A002473](https://oeis.org/A002473) | Yes | Initial distinct membership checked through 30 (22 badge terms). |
| `icosahedral` | Icosahedral Number | missing boundary | [A006564](https://oeis.org/A006564) | No | Full in-range set checked (73 terms, baked count agrees). OEIS-only: 0, 1. Compare canonical figurate formula. |
| `idempotent` | Idempotent | not looked at | — | No | No candidate recorded. |
| `interleavedseq` | Interleaved Sequence | not looked at | — | No | No candidate recorded. |
| `juggler` | Juggler | linked | [A071160](https://oeis.org/A071160) | No | Related subset; not equivalent. |
| `kaprekarfixed` | Kaprekar Fixed Point | missing boundary | [A099009](https://oeis.org/A099009) | No | Initial distinct membership checked through 631764 (4 badge terms). OEIS-only: 0. Unpadded decimal digit sorting. |
| `kaprekarnumber` | Kaprekar Number | missing boundary | [A006886](https://oeis.org/A006886) | No | Full in-range fixed-width set checked (49 terms, baked count agrees). OEIS-only: 1. A053816 is an alternate related convention; use A006886 fixed-width code. |
| `keypadclosed` | Keypad Shape | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `keypadiconic` | Iconic Keypad Shape | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `keypadopen` | Open Keypad Shape | not looked at | — | No | No candidate recorded. |
| `keypadopeniconic` | Open Iconic Keypad Shape | not looked at | — | No | No candidate recorded. |
| `kind3` | Three of a Kind | not looked at | — | No | No candidate recorded. |
| `kind4` | Four of a Kind | not looked at | — | No | No candidate recorded. |
| `kind5` | Five of a Kind | not looked at | — | No | No candidate recorded. |
| `ladder` | Acceleration | not looked at | — | No | No candidate recorded. |
| `ladderdown` | Deceleration | not looked at | — | No | No candidate recorded. |
| `len1` | Single Digit | not looked at | — | No | No candidate recorded. |
| `len2` | Two Digits | not looked at | — | No | No candidate recorded. |
| `len3` | Three Digits | not looked at | — | No | No candidate recorded. |
| `len4` | Four Digits | not looked at | — | No | No candidate recorded. |
| `len5` | Five Digits | not looked at | — | No | No candidate recorded. |
| `len6` | Six Digits | not looked at | — | No | No candidate recorded. |
| `leyland` | Leyland Number | linked | [A076980](https://oeis.org/A076980) | No | Different definition (equal bases and exceptional 3); look for distinct-base variant. |
| `liftoff` | Touchdown | not looked at | — | No | No candidate recorded. |
| `liftoffextreme` | Perfect Landing | not looked at | — | No | No candidate recorded. |
| `lightmode` | Light Mode | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `longname` | Long Name | not looked at | — | No | No candidate recorded. |
| `lookandsay` | Look and Say | exact | [A005150](https://oeis.org/A005150) | Yes | Full in-range set checked (6 terms, baked count agrees). Next term has eight digits; subsequent lengths do not decrease. |
| `lowball` | Low Ball | not looked at | — | No | No candidate recorded. |
| `lucas` | Lucas Number | exact | [A000032](https://oeis.org/A000032) | Yes | Full in-range set checked (29 terms, baked count agrees). Lucas recurrence. |
| `lucky7` | Lucky Seven | not looked at | — | No | No candidate recorded. |
| `lychrelescape` | Lychrel Recoil | not looked at | — | No | No candidate recorded. |
| `maximum` | Maximum | no suitable match | — | No | Literal equality to a chosen number (Exactly 999,999, the highest roll.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `meaningfulbytes` | Meaningful Bytes | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `mersenne` | Mersenne Prime | exact | [A000668](https://oeis.org/A000668) | Yes | Full in-range set checked (7 terms, baked count agrees). |
| `mesa` | Mesa | not looked at | — | No | No candidate recorded. |
| `metronome` | Metronome | not looked at | — | No | No candidate recorded. |
| `millennium` | Millennium | not looked at | — | No | No candidate recorded. |
| `miniecho` | Mini Echo | not looked at | — | No | No candidate recorded. |
| `miniscr` | Mini Scramble | not looked at | — | No | No candidate recorded. |
| `mirrorbook` | Mirror Bookends | not looked at | — | No | No candidate recorded. |
| `mirrorcube` | Mirror Cube | not looked at | — | No | No candidate recorded. |
| `mirrorpower` | Mirror Power | not looked at | — | No | No candidate recorded. |
| `mirrorsquare` | Mirror Square | not looked at | — | No | No candidate recorded. |
| `missingboth` | Missing Both | not looked at | — | No | No candidate recorded. |
| `missinge` | Missing E | not looked at | — | No | No candidate recorded. |
| `missingvowel` | Missing I | not looked at | — | No | No candidate recorded. |
| `mountain` | Mountain | not looked at | — | No | No candidate recorded. |
| `multilingual` | Pangram | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `munchausen` | Munchausen | missing boundary | [A046253](https://oeis.org/A046253) | No | Full in-range set checked (3435 only, baked count agrees). OEIS-only: 0, 1. Published list uses 0^0=0. |
| `namedcolor` | Named Color | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `narc` | Narcissistic | exact | [A005188](https://oeis.org/A005188) | Yes | Full in-range set checked (21 terms, baked count agrees). |
| `neighborchain` | Neighbor Chain | not looked at | — | No | No candidate recorded. |
| `neighbors` | Neighbors | not looked at | — | No | No candidate recorded. |
| `nine2` | Double Nine | not looked at | — | No | No candidate recorded. |
| `nine3` | Triple Nine | not looked at | — | No | No candidate recorded. |
| `nine4` | Quad Nine | not looked at | — | No | No candidate recorded. |
| `nine5` | Quint Nine | not looked at | — | No | No candidate recorded. |
| `norepeats` | No Repeats | not looked at | — | No | No candidate recorded. |
| `notrepdigitfactor` | Non-Repdigit Factor | not looked at | — | No | No candidate recorded. |
| `octahedral` | Octahedral Number | missing boundary | [A005900](https://oeis.org/A005900) | No | Full in-range set checked (113 terms, baked count agrees). OEIS-only: 0, 1. Compare canonical figurate formula. |
| `octomino` | Octomino | not looked at | — | No | No candidate recorded. |
| `odd` | Odd | exact | [A005408](https://oeis.org/A005408) | Yes | Initial distinct membership checked through 61 (31 terms). Standard sequence of positive odd numbers. |
| `oddone` | Odd One Out | not looked at | — | No | No candidate recorded. |
| `oddreflection` | Odd Reflection | not looked at | — | No | No candidate recorded. |
| `ouro` | Ouroboros | exact | [A000312](https://oeis.org/A000312) | Yes | Checked initial membership through 823543 (7 terms). OEIS n^n; JavaScript 0^0=1 duplicates 1. |
| `pair` | Pair | linked | [A109303](https://oeis.org/A109303) | No | Candidate complement of distinct digit numbers; verify offset. |
| `pairedbook` | Paired Bookends | not looked at | — | No | No candidate recorded. |
| `pal` | Palindrome | exact | [A002113](https://oeis.org/A002113) | Yes | Initial distinct membership checked through 121 (22 badge terms). |
| `palbase3` | Base 3 Palindrome | exact | [A014190](https://oeis.org/A014190) | Yes | Prior mathematical membership check plus newly included 0–2; new boundary predicates tested. Calibrated count after extension: 2100. |
| `palbase4` | Base 4 Palindrome | exact | [A014192](https://oeis.org/A014192) | Yes | Prior mathematical membership check plus newly included 0–3; new boundary predicates tested. Calibrated count after extension: 2000. |
| `palbase5` | Base 5 Palindrome | exact | [A029952](https://oeis.org/A029952) | Yes | Prior mathematical membership check plus newly included 0–4; new boundary predicates tested. Calibrated count after extension: 2224. |
| `palbase6` | Base 6 Palindrome | exact | [A029953](https://oeis.org/A029953) | Yes | Prior mathematical membership check plus newly included 0–5; new boundary predicates tested. Calibrated count after extension: 2067. |
| `palbase7` | Base 7 Palindrome | exact | [A029954](https://oeis.org/A029954) | Yes | Prior mathematical membership check plus newly included 0–6; new boundary predicates tested. Calibrated count after extension: 2816. |
| `palbase8` | Base 8 Palindrome | exact | [A029803](https://oeis.org/A029803) | Yes | Prior mathematical membership check plus newly included 0–7; new boundary predicates tested. Calibrated count after extension: 2464. |
| `palbase9` | Base 9 Palindrome | exact | [A029955](https://oeis.org/A029955) | Yes | Prior mathematical membership check plus newly included 0–8; new boundary predicates tested. Calibrated count after extension: 2099. |
| `palprime` | Palindromic Prime | exact | [A002385](https://oeis.org/A002385) | Yes | Initial distinct membership checked through 383 (14 badge terms). |
| `partitionnumber` | Partition Number | exact | [A000041](https://oeis.org/A000041) | Yes | Full in-range set checked (60 terms, baked count agrees). p(0)=p(1)=1. |
| `penta` | Pentagonal | exact | [A000326](https://oeis.org/A000326) | Yes | Full in-range set checked (817 terms, baked count agrees). Closed-form sequence. |
| `pentomino` | Pentomino | not looked at | — | No | No candidate recorded. |
| `per3` | Persistent | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `per5` | Tenacious | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `per7` | Relentless | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `perfect` | Perfect Number | exact | [A000396](https://oeis.org/A000396) | Yes | Full in-range set checked (4 terms, baked count agrees). |
| `perpetualmotion` | Perpetual Motion | not looked at | — | No | No candidate recorded. |
| `phi` | Golden Ratio | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `phi4` | Golden Ratio Slice (4) | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `phi5` | Golden Ratio Slice (5) | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `pi` | Pi | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi3` | Pi Slice (3) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi4` | Pi Slice (4) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi5` | Pi Slice (5) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pitchshiftecho` | Pitch-shifted Echo | not looked at | — | No | No candidate recorded. |
| `pocket` | Pocket Mirror | not looked at | — | No | No candidate recorded. |
| `polydiv4` | Polydivisible (4) | linked | [A144688](https://oeis.org/A144688) | No | Related; checks only first four prefixes. |
| `polydiv5` | Polydivisible (5) | linked | [A144688](https://oeis.org/A144688) | No | Related; checks only first five prefixes. |
| `polydiv6` | Polydivisible (6) | linked | [A144688](https://oeis.org/A144688) | No | Related; six-digit restriction. |
| `pow10` | 10th Power | exact | [A008454](https://oeis.org/A008454) | Yes | Full in-range set checked (4 terms, baked count agrees). Formula n^10; higher powers have few in-range terms. |
| `pow11` | 11th Power | exact | [A008455](https://oeis.org/A008455) | Yes | Full in-range set checked (4 terms, baked count agrees). Formula n^11; higher powers have few in-range terms. |
| `pow12` | 12th Power | exact | [A008456](https://oeis.org/A008456) | Yes | Full in-range set checked (4 terms, baked count agrees). Formula n^12; higher powers have few in-range terms. |
| `pow13` | 13th Power | exact | [A010801](https://oeis.org/A010801) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^13; higher powers have few in-range terms. |
| `pow14` | 14th Power | exact | [A010802](https://oeis.org/A010802) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^14; higher powers have few in-range terms. |
| `pow15` | 15th Power | exact | [A010803](https://oeis.org/A010803) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^15; higher powers have few in-range terms. |
| `pow16` | 16th Power | exact | [A010804](https://oeis.org/A010804) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^16; higher powers have few in-range terms. |
| `pow17` | 17th Power | exact | [A010805](https://oeis.org/A010805) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^17; higher powers have few in-range terms. |
| `pow18` | 18th Power | exact | [A010806](https://oeis.org/A010806) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^18; higher powers have few in-range terms. |
| `pow19` | 19th Power | exact | [A010807](https://oeis.org/A010807) | Yes | Full in-range set checked (3 terms, baked count agrees). Formula n^19; higher powers have few in-range terms. |
| `pow2` | 2nd Power | exact | [A000290](https://oeis.org/A000290) | Yes | Full in-range set checked (1000 terms, baked count agrees). Formula n^2; higher powers have few in-range terms. |
| `pow3` | 3rd Power | exact | [A000578](https://oeis.org/A000578) | Yes | Full in-range set checked (100 terms, baked count agrees). Formula n^3; higher powers have few in-range terms. |
| `pow4` | 4th Power | exact | [A000583](https://oeis.org/A000583) | Yes | Full in-range set checked (32 terms, baked count agrees). Formula n^4; higher powers have few in-range terms. |
| `pow5` | 5th Power | exact | [A000584](https://oeis.org/A000584) | Yes | Full in-range set checked (16 terms, baked count agrees). Formula n^5; higher powers have few in-range terms. |
| `pow6` | 6th Power | exact | [A001014](https://oeis.org/A001014) | Yes | Full in-range set checked (10 terms, baked count agrees). Formula n^6; higher powers have few in-range terms. |
| `pow7` | 7th Power | exact | [A001015](https://oeis.org/A001015) | Yes | Full in-range set checked (8 terms, baked count agrees). Formula n^7; higher powers have few in-range terms. |
| `pow8` | 8th Power | exact | [A001016](https://oeis.org/A001016) | Yes | Full in-range set checked (6 terms, baked count agrees). Formula n^8; higher powers have few in-range terms. |
| `pow9` | 9th Power | exact | [A001017](https://oeis.org/A001017) | Yes | Full in-range set checked (5 terms, baked count agrees). Formula n^9; higher powers have few in-range terms. |
| `poweranagram10` | 10th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram11` | 11th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram12` | 12th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram13` | 13th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram14` | 14th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram15` | 15th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram16` | 16th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram17` | 17th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram18` | 18th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram19` | 19th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram4` | 4th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram5` | 5th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram6` | 6th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram7` | 7th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram8` | 8th Power Anagram | not looked at | — | No | No candidate recorded. |
| `poweranagram9` | 9th Power Anagram | not looked at | — | No | No candidate recorded. |
| `powerdifference` | Difference of Like Powers | not looked at | — | No | No candidate recorded. |
| `powerequation` | Power Equation | not looked at | — | No | No candidate recorded. |
| `powerful` | Powerful Number | exact | [A001694](https://oeis.org/A001694) | Yes | Initial distinct membership checked through 125 (17 badge terms). |
| `powersum10` | Sum of 10th Powers | not looked at | — | No | No candidate recorded. |
| `powersum11` | Sum of 11th Powers | not looked at | — | No | No candidate recorded. |
| `powersum12` | Sum of 12th Powers | not looked at | — | No | No candidate recorded. |
| `powersum13` | Sum of 13th Powers | not looked at | — | No | No candidate recorded. |
| `powersum14` | Sum of 14th Powers | not looked at | — | No | No candidate recorded. |
| `powersum15` | Sum of 15th Powers | not looked at | — | No | No candidate recorded. |
| `powersum16` | Sum of 16th Powers | not looked at | — | No | No candidate recorded. |
| `powersum17` | Sum of 17th Powers | not looked at | — | No | No candidate recorded. |
| `powersum18` | Sum of 18th Powers | not looked at | — | No | No candidate recorded. |
| `powersum4` | Sum of 4th Powers | not looked at | — | No | No candidate recorded. |
| `powersum5` | Sum of 5th Powers | not looked at | — | No | No candidate recorded. |
| `powersum6` | Sum of 6th Powers | not looked at | — | No | No candidate recorded. |
| `powersum7` | Sum of 7th Powers | not looked at | — | No | No candidate recorded. |
| `powersum8` | Sum of 8th Powers | not looked at | — | No | No candidate recorded. |
| `powersum9` | Sum of 9th Powers | not looked at | — | No | No candidate recorded. |
| `ppower` | Prime Power | exact | [A246547](https://oeis.org/A246547) | Yes | Initial distinct membership checked through 256 (16 badge terms). |
| `practical` | Practical Number | exact | [A005153](https://oeis.org/A005153) | Yes | Initial distinct membership checked through 48 (17 badge terms). |
| `primarypseudo` | Primary Pseudoperfect | exact | [A054377](https://oeis.org/A054377) | Yes | Full in-range set checked (5 terms, baked count agrees). Published OEIS prefix contains all in-range terms; both exclude 1. |
| `prime` | Prime Number | exact | [A000040](https://oeis.org/A000040) | Yes | Initial distinct membership checked through 71 (20 badge terms). |
| `primeassembly` | Prime Assembly | not looked at | — | No | No candidate recorded. |
| `primeconvention` | Prime Convention | not looked at | — | No | No candidate recorded. |
| `primedig` | Prime Digits | linked | [A046034](https://oeis.org/A046034) | No | Candidate digit alphabet; check title/terms. |
| `primelegion` | Prime Legion | not looked at | — | No | No candidate recorded. |
| `primemosaic` | Prime Mosaic | not looked at | — | No | No candidate recorded. |
| `primepermutations` | Prime Permutations | not looked at | — | No | No candidate recorded. |
| `primesum` | Prime Sum | exact | [A007504](https://oeis.org/A007504) | Yes | Initial distinct membership checked through 381 (16 badge terms). |
| `primesupreme` | Prime Supreme | not looked at | — | No | No candidate recorded. |
| `primitivepyth` | Primitive Pythagorean | linked | [A008846](https://oeis.org/A008846) | No | Primitive hypotenuse set; verify offset (1) and terms. |
| `primorial` | Primorial | exact | [A002110](https://oeis.org/A002110) | Yes | Full in-range set checked (8 terms, baked count agrees). Products of consecutive primes starting at 2. |
| `pronic` | Pronic Number | exact | [A002378](https://oeis.org/A002378) | Yes | Full in-range set checked (1000 terms, baked count agrees). Closed-form sequence. |
| `purehue` | Pure Hue | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `pyth` | Pythagorean | exact | [A009003](https://oeis.org/A009003) | Yes | Checked initial membership through 50 (18 terms). OEIS hypotenuse numbers; positive integers divisible by some prime 1 mod 4. |
| `pythtriple` | Pythagorean Triple | not looked at | — | No | No candidate recorded. |
| `quarter` | Quarter-Century | not looked at | — | No | No candidate recorded. |
| `quartet` | Quartet | not looked at | — | No | No candidate recorded. |
| `readablebytes` | Readable Bytes | not looked at | — | No | No candidate recorded. |
| `refc007` | Secret Agent | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc07734` | Hello | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc1337` | Leet | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc1984` | Big Brother | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc39` | Miku | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc404` | Error | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc42` | Meaning | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc420` | Botanist | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc666` | Devil | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc67` | Six-Seven | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc69` | Nice | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc727` | WYSI | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc777` | Jackpot | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc8008` | Boob | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refc911` | Emergency | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refhigh` | High Selective Exact | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `reflow` | Low Selective Exact | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refselectivec` | Selective Contains | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refslopc` | Contains Slop | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refslopx` | Exact Slop | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `refx13` | Exact Unlucky | no suitable match | — | No | Literal equality to a chosen number (Exactly 13: Unlucky.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx1337` | Exact Leet | no suitable match | — | No | Literal equality to a chosen number (Exactly 1337: Leet.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx142857` | Exact Cyclic | no suitable match | — | No | Literal equality to a chosen number (Exactly 142857: Cyclic.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx1729` | Exact Ramanujan number | no suitable match | — | No | Literal equality to a chosen number (Exactly 1729: Ramanujan number.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx1969` | Exact Year of Love / Moon Landing | no suitable match | — | No | Literal equality to a chosen number (Exactly 1969: Year of Love / Moon Landing.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx1984` | Exact Big Brother | no suitable match | — | No | Literal equality to a chosen number (Exactly 1984: Big Brother.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx2000` | Exact Y2K | no suitable match | — | No | Literal equality to a chosen number (Exactly 2000: Y2K.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx2048` | Exact Mobile game | no suitable match | — | No | Literal equality to a chosen number (Exactly 2048: Mobile game.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx21` | Exact 9+10; Blackjack | no suitable match | — | No | Literal equality to a chosen number (Exactly 21: 9+10; Blackjack.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx255` | Exact Integer limits | no suitable match | — | No | Literal equality to a chosen number (Exactly 255: Integer limits.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx273` | Exact Absolute zero | no suitable match | — | No | Literal equality to a chosen number (Exactly 273: Absolute zero.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx299792` | Exact Speed of Light | no suitable match | — | No | Literal equality to a chosen number (Exactly 299792: Speed of Light.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx360` | Exact No-Scope | no suitable match | — | No | Literal equality to a chosen number (Exactly 360: No-Scope.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx39` | Exact Miku | no suitable match | — | No | Literal equality to a chosen number (Exactly 39: Miku.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx404` | Exact Error | no suitable match | — | No | Literal equality to a chosen number (Exactly 404: Error.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx42` | Exact Meaning | no suitable match | — | No | Literal equality to a chosen number (Exactly 42: Meaning.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx420` | Exact Botanist | no suitable match | — | No | Literal equality to a chosen number (Exactly 420: Botanist.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx42069` | Exact Funny Numbers | no suitable match | — | No | Literal equality to a chosen number (Exactly 42069: Funny Numbers.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx451` | Exact Fahrenheit | no suitable match | — | No | Literal equality to a chosen number (Exactly 451: Fahrenheit.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx51` | Exact Area | no suitable match | — | No | Literal equality to a chosen number (Exactly 51: Area.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx666` | Exact Devil | no suitable match | — | No | Literal equality to a chosen number (Exactly 666: Devil.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx67` | Exact Six-Seven | no suitable match | — | No | Literal equality to a chosen number (Exactly 67: Six-Seven.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx69` | Exact Nice | no suitable match | — | No | Literal equality to a chosen number (Exactly 69: Nice.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx69420` | Exact Funny Numbers | no suitable match | — | No | Literal equality to a chosen number (Exactly 69420: Funny Numbers.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx727` | Exact WYSI | no suitable match | — | No | Literal equality to a chosen number (Exactly 727: WYSI.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx777` | Exact Jackpot | no suitable match | — | No | Literal equality to a chosen number (Exactly 777: Jackpot.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx8008` | Exact Boob | no suitable match | — | No | Literal equality to a chosen number (Exactly 8008: Boob.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx9001` | Exact Over 9000 | no suitable match | — | No | Literal equality to a chosen number (Exactly 9001: Over 9000.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `refx911` | Exact Emergency | no suitable match | — | No | Literal equality to a chosen number (Exactly 911: Emergency.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `repdigitfactor` | Repdigit Factor | not looked at | — | No | No candidate recorded. |
| `repdigitunlimited` | Repdigit Factor (Any Length) | not looked at | — | No | No candidate recorded. |
| `reptend` | Full Reptend Prime | exact | [A001913](https://oeis.org/A001913) | Yes | Initial distinct membership checked through 131 (12 badge terms). |
| `repunit` | Repunit | exact | [A002275](https://oeis.org/A002275) | Yes | Full in-range set checked (6 terms, baked count agrees). |
| `revdiv` | Reverse Divisible | not looked at | — | No | No candidate recorded. |
| `reverseengineer` | Reverse Engineer | not looked at | — | No | No candidate recorded. |
| `rhyme` | Rhyme | not looked at | — | No | No candidate recorded. |
| `rightangle` | Right Angle | not looked at | — | No | No candidate recorded. |
| `roller` | Rollercoaster | not looked at | — | No | No candidate recorded. |
| `romanmirror` | Roman Mirror | not looked at | — | No | No candidate recorded. |
| `root2` | Root Two | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `root24` | Root Two Slice (4) | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `root25` | Root Two Slice (5) | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `rotdiv` | Turntable | not looked at | — | No | No candidate recorded. |
| `rough` | Rough Number | not looked at | — | No | No candidate recorded. |
| `royal` | Royal Flush | not looked at | — | No | No candidate recorded. |
| `run3` | Contiguous Trips | not looked at | — | No | No candidate recorded. |
| `run4` | Contiguous Quads | not looked at | — | No | No candidate recorded. |
| `run5` | Contiguous Fives | not looked at | — | No | No candidate recorded. |
| `run6` | Contiguous Sixes | not looked at | — | No | No candidate recorded. |
| `safe` | Safe Prime | exact | [A005385](https://oeis.org/A005385) | Yes | Initial distinct membership checked through 227 (11 badge terms). |
| `sandwich` | Sandwich | not looked at | — | No | No candidate recorded. |
| `scramble` | Scramble | not looked at | — | No | No candidate recorded. |
| `semi` | Semiprime | exact | [A001358](https://oeis.org/A001358) | Yes | Initial distinct membership checked through 49 (17 badge terms). |
| `semicent` | Semi-Century | not looked at | — | No | No candidate recorded. |
| `semiclean` | Semi-Clean | not looked at | — | No | No candidate recorded. |
| `semieon` | Semi-Eon | not looked at | — | No | No candidate recorded. |
| `semiepoch` | Semi-Epoch | not looked at | — | No | No candidate recorded. |
| `semimill` | Semi-Millennium | not looked at | — | No | No candidate recorded. |
| `seq3` | Sequence (3) | not looked at | — | No | No candidate recorded. |
| `seq4` | Sequence (4) | not looked at | — | No | No candidate recorded. |
| `seq6` | Sequence (6) | not looked at | — | No | No candidate recorded. |
| `sexy` | Sexy Prime | exact | [A136207](https://oeis.org/A136207) | Yes | Initial distinct membership checked through 337 (57 terms). Published OEIS prefix and equivalent definition. |
| `sflush` | Straight Flush | not looked at | — | No | No candidate recorded. |
| `slopes` | Slopes | exact | [A009996](https://oeis.org/A009996) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 8002. |
| `smith` | Smith Number | exact | [A006753](https://oeis.org/A006753) | Yes | Initial distinct membership checked through 378 (15 badge terms). |
| `snake` | Snake Eyes | not looked at | — | No | No candidate recorded. |
| `sophie` | Sophie Germain Prime | exact | [A005384](https://oeis.org/A005384) | Yes | Initial distinct membership checked through 131 (12 badge terms). |
| `sphenic` | Sphenic | exact | [A007304](https://oeis.org/A007304) | Yes | Initial distinct membership checked through 165 (13 badge terms). |
| `spy` | Spy Number | linked | [A034710](https://oeis.org/A034710) | No | Game adds 0; positive OEIS sequence, not a missing-boundary case. |
| `sqdig` | Square Digits | exact | [A046030](https://oeis.org/A046030) | Yes | Checked initial membership through 109 (20 terms). OEIS digits that are squares. |
| `sqfree` | Square-Free | exact | [A005117](https://oeis.org/A005117) | Yes | Initial distinct membership checked through 30 (19 badge terms). |
| `sqprod` | Square Product | linked | [A062371](https://oeis.org/A062371) | No | Related: OEIS ignores zeros in product, game excludes zeros; find exact nonzero-product entry. |
| `sqtwice` | Twice Squared | linked | [A025426](https://oeis.org/A025426) | No | Candidate numbers expressible as two squares in multiple ways; verify positive/unordered convention. |
| `squareanagram` | Square Anagram | not looked at | — | No | No candidate recorded. |
| `squarepyramidal` | Square Pyramidal Number | missing boundary | [A000330](https://oeis.org/A000330) | No | Full in-range set checked (143 terms, baked count agrees). OEIS-only: 0. Formula sum of positive squares. |
| `starnumber` | Star Number | exact | [A003154](https://oeis.org/A003154) | Yes | Full in-range set checked (408 terms, baked count agrees). Closed-form sequence. |
| `steps` | Steps | exact | [A009994](https://oeis.org/A009994) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 5005. |
| `straight` | Straight | not looked at | — | No | No candidate recorded. |
| `strobo` | Strobogrammatic | exact | [A000787](https://oeis.org/A000787) | Yes | Initial distinct membership checked through 16191 (47 badge terms). OEIS published prefix, 6↔9. |
| `strobo7seg` | Seven-Segment Strobogrammatic | exact | [A018846](https://oeis.org/A018846) | Yes | Initial distinct membership checked through 2882 (54 badge terms). OEIS published prefix, calculator digits. |
| `subfactorial` | Subfactorial | missing boundary | [A000166](https://oeis.org/A000166) | No | Full in-range set checked (8 terms, baked count agrees). OEIS-only: 0. !1=0; !0=!2=1. |
| `sumpairs` | Sum Pairs | not looked at | — | No | No candidate recorded. |
| `super` | Superabundant | exact | [A004394](https://oeis.org/A004394) | Yes | Initial distinct membership checked through 840 (15 badge terms). |
| `tau` | Tau | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `tau4` | Tau Slice (4) | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `tau5` | Tau Slice (5) | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `taxi` | Taxicab | exact | [A001235](https://oeis.org/A001235) | Yes | Initial distinct membership checked through 65728 (10 badge terms). |
| `tenner` | Perfect Ten | not looked at | — | No | No candidate recorded. |
| `terminating` | Terminating Decimal | exact | [A003592](https://oeis.org/A003592) | Yes | Initial distinct membership checked through 128 (17 badge terms). |
| `tern01` | Ternary 0/1 | exact | [A005836](https://oeis.org/A005836) | Yes | Full in-range set checked (8192 terms, baked count agrees). Binary digits interpreted in base 3. |
| `ternbalance` | Ternary Balance | not looked at | — | No | No candidate recorded. |
| `tetra` | Tetrahedral | exact | [A000292](https://oeis.org/A000292) | Yes | Full in-range set checked (181 terms, baked count agrees). Closed-form sequence. |
| `tetromino` | Tetromino | not looked at | — | No | No candidate recorded. |
| `threefactors` | Consecutive Integer Product | missing boundary | [A007531](https://oeis.org/A007531) | No | Full in-range set checked (99 terms, baked count agrees). OEIS-only: 0. Three consecutive nonnegative integers. |
| `threepair` | Three Pair | not looked at | — | No | No candidate recorded. |
| `threeq` | Three-Quarter Century | not looked at | — | No | No candidate recorded. |
| `totsq` | Totient Square | exact | [A039770](https://oeis.org/A039770) | Yes | Initial distinct membership checked through 505 (56 terms). Published OEIS prefix and equivalent definition. |
| `tri` | Triangular | exact | [A000217](https://oeis.org/A000217) | Yes | Full in-range set checked (1414 terms, baked count agrees). Closed-form sequence. |
| `tribonacci` | Tribonacci Number | exact | [A000073](https://oeis.org/A000073) | Yes | Full in-range set checked (24 terms, baked count agrees). Index shift does not change distinct values. |
| `trimorphic` | Trimorphic Number | exact | [A033819](https://oeis.org/A033819) | Yes | Initial distinct membership checked through 249 (15 badge terms). |
| `trinity` | Trinity | not looked at | — | No | No candidate recorded. |
| `triomino` | Triomino | not looked at | — | No | No candidate recorded. |
| `turtle` | Turtle | not looked at | — | No | No candidate recorded. |
| `twin` | Twin Prime | exact | [A001097](https://oeis.org/A001097) | Yes | Initial distinct membership checked through 181 (25 terms). Published OEIS prefix and equivalent definition. |
| `twinsand` | Twin Sandwich | linked | [A014574](https://oeis.org/A014574) | No | Candidate twin-prime means; verify sequence including 4. |
| `twopair` | Two Pair | not looked at | — | No | No candidate recorded. |
| `twotriples` | Two Triples | not looked at | — | No | No candidate recorded. |
| `unearthedfossil` | Unearthed Fossil | not looked at | — | No | No candidate recorded. |
| `unicodesoul` | Unicode Soul | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `valley` | Valley | not looked at | — | No | No candidate recorded. |
| `vampire` | Vampire Number | exact | [A014575](https://oeis.org/A014575) | Yes | Initial distinct membership checked through 105210 (10 badge terms). |
| `veryabundant` | Highly Abundant | linked | [A023196](https://oeis.org/A023196) | No | Candidate sigma(n)>=3n; confirm threshold and offset. |
| `void` | Void | exact | [A052382](https://oeis.org/A052382) | Yes | Initial distinct membership checked through 29 (27 terms). Positive integers with no decimal zero. |
| `void2` | Deep Void | not looked at | — | No | No candidate recorded. |
| `void3` | Deep Void (3) | not looked at | — | No | No candidate recorded. |
| `void4` | Deep Void (4) | not looked at | — | No | No candidate recorded. |
| `void5` | Deep Void (5) | not looked at | — | No | No candidate recorded. |
| `waterfall` | Waterfall | not looked at | — | No | No candidate recorded. |
| `weird` | Weird Number | exact | [A006037](https://oeis.org/A006037) | Yes | Initial distinct membership checked through 10570 (9 badge terms). |
| `wilson` | Wilson Prime | exact | [A007540](https://oeis.org/A007540) | Yes | Full in-range set checked (3 terms, baked count agrees). Three known terms; no further term in game range. |
| `zipper` | Zipper | not looked at | — | No | No candidate recorded. |
| `zuckerman` | Zuckerman Number | exact | [A007602](https://oeis.org/A007602) | Yes | Prior mathematical membership check plus newly included 1–9; new boundary predicates tested. Calibrated count after extension: 476. |

See [boundary extensions and proposed supersessions](oeis-boundary-proposals.md) for design discussion. Keep the badge definition, OEIS metadata, and scoring review independent.
