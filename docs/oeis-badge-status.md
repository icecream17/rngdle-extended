# OEIS badge status

Living inventory keyed by stable badge ID. Source: [index.html](../index.html), audited against [source commit 2f58b9576987](https://github.com/icecream17/rngdle-extended/commit/2f58b95769871bc6dad9c8a05dd347eca5a0b4ed502adfaa4cb946a4d6eba1b1). This is a link audit, not an authorization to alter badge scoring.

- **exact**: canonical sequence definition and initial distinct values agree with the predicate; for formula/finite sequences marked full, all expected in-range members qualify and their number agrees with the baked count. Repeated terms and index offsets do not matter. Prefix checks are evidence, not a proof of all later terms.
- **missing boundary**: same definition apart from explicit omitted terms at the boundary, verified against the current predicate. No scoring changes authorized.
- **linked**: plausible or related candidate only, including unsuccessful checks; do not present as exact. A known non-equivalent reference is labeled in the note.
- **not looked at**: no candidate recorded; does not mean no sequence exists.
- **Implemented**: a link is rendered in the shared badge metadata footer in Classic, Lab and Collection; only exact matches are enabled in this pass.

Direct OEIS page fetching failed in this session; search-index excerpts, canonical mathematical definitions and known initial terms were used. Full set checks use the existing calibrated count as a negative-membership guard, not a fresh million-roll recount. See notes for individual checks. Candidate entries and offsets should be revisited as more OEIS data becomes available. All counts below are generated from the source badge array, including generated badges and reference badges. Rebuild this table when adding/removing badges; preserve stable IDs and do not assume a missing candidate is a rejection.

| Status | Count |
|---|---:|
| exact | 100 |
| missing boundary | 26 |
| linked | 34 |
| not looked at | 353 |
| Total | 513 |

| Badge ID | Badge | Status | OEIS | Implemented | Evidence / remaining question |
|---|---|---|---|---|---|
| `abundant` | Abundant | exact | [A005101](https://oeis.org/A005101) | Yes | Initial distinct membership checked through 72 (15 badge terms). |
| `almostecho` | Almost Echo | not looked at | — | No | No candidate recorded. |
| `almostpal` | Almost Palindrome | not looked at | — | No | No candidate recorded. |
| `alternator` | Alternator | not looked at | — | No | No candidate recorded. |
| `amicable` | Amicable Number | exact | [A063990](https://oeis.org/A063990) | Yes | Initial distinct membership checked through 6368 (10 badge terms). |
| `aper3` | Root Climber | not looked at | — | No | No candidate recorded. |
| `asc` | Ascension | missing boundary | [A009993](https://oeis.org/A009993) | No | Initial distinct membership checked through 23 (9 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
| `auto` | Automorphic | exact | [A003226](https://oeis.org/A003226) | Yes | Initial distinct membership checked through 890625 (12 badge terms). |
| `average` | Average | not looked at | — | No | No candidate recorded. |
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
| `colorless` | Colorless | not looked at | — | No | No candidate recorded. |
| `colossal` | Colossal | not looked at | — | No | No candidate recorded. |
| `compdig` | Composite Digits | not looked at | — | No | No candidate recorded. |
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
| `cubedig` | Cubic Digits | not looked at | — | No | No candidate recorded. |
| `cubesum` | Sum of Cubes | exact | [A003325](https://oeis.org/A003325) | Yes | Initial distinct membership checked through 217 (15 badge terms). |
| `cunn3` | Cunningham Chain (3) | not looked at | — | No | No candidate recorded. |
| `cunn4` | Cunningham Chain (4) | not looked at | — | No | No candidate recorded. |
| `darkmode` | Dark Mode | not looked at | — | No | No candidate recorded. |
| `dec` | Decay | missing boundary | [A009995](https://oeis.org/A009995) | No | Initial distinct membership checked through 43 (10 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
| `deficient` | Deficient | exact | [A005100](https://oeis.org/A005100) | Yes | Initial distinct membership checked through 25 (20 badge terms). |
| `dig0` | Zero | not looked at | — | No | No candidate recorded. |
| `dig1` | One | not looked at | — | No | No candidate recorded. |
| `dig2` | Two | not looked at | — | No | No candidate recorded. |
| `dig3` | Three | not looked at | — | No | No candidate recorded. |
| `dig4` | Four | not looked at | — | No | No candidate recorded. |
| `dig5` | Five | not looked at | — | No | No candidate recorded. |
| `dig6` | Six | not looked at | — | No | No candidate recorded. |
| `dig7` | Seven | not looked at | — | No | No candidate recorded. |
| `dig8` | Eight | not looked at | — | No | No candidate recorded. |
| `dig9` | Nine | not looked at | — | No | No candidate recorded. |
| `digdiv` | Digit Divisor | exact | [A002796](https://oeis.org/A002796) | Yes | Published initial distinct membership checked through 212 (61 terms); positive integer divisible by every nonzero digit. |
| `digitalfossil` | Digital Fossil | not looked at | — | No | No candidate recorded. |
| `digitquine` | Digit Quine | not looked at | — | No | No candidate recorded. |
| `digitsdiv3` | Every Digit Divisible by 3 | not looked at | — | No | No candidate recorded. |
| `digitsdiv4` | Every Digit Divisible by 4 | not looked at | — | No | No candidate recorded. |
| `digitsymphony` | Digit Symphony | not looked at | — | No | No candidate recorded. |
| `disarium` | Disarium | missing boundary | [A032799](https://oeis.org/A032799) | No | Full in-range set checked (8 terms, baked count agrees). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. All in-range terms. |
| `div11` | Eleven | not looked at | — | No | No candidate recorded. |
| `div12` | Dozen | not looked at | — | No | No candidate recorded. |
| `div13` | Baker’s Dozen | not looked at | — | No | No candidate recorded. |
| `div144` | Gross | not looked at | — | No | No candidate recorded. |
| `div1440` | Full Day | not looked at | — | No | No candidate recorded. |
| `div1728` | Full Chest | not looked at | — | No | No candidate recorded. |
| `div256` | Byte Boundary | not looked at | — | No | No candidate recorded. |
| `div3` | Divisible by Three | not looked at | — | No | No candidate recorded. |
| `div3456` | Double Chest | not looked at | — | No | No candidate recorded. |
| `div365` | Annual | not looked at | — | No | No candidate recorded. |
| `div52` | Full Deck | not looked at | — | No | No candidate recorded. |
| `div5280` | Mile | not looked at | — | No | No candidate recorded. |
| `div60` | Sexagesimal | not looked at | — | No | No candidate recorded. |
| `div64` | Full Stack | not looked at | — | No | No candidate recorded. |
| `div7` | Lucky Seven (Divisible) | not looked at | — | No | No candidate recorded. |
| `div86400` | Daily | not looked at | — | No | No candidate recorded. |
| `div9` | Divisible by Nine | not looked at | — | No | No candidate recorded. |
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
| `flush` | Flush | not looked at | — | No | No candidate recorded. |
| `foursq` | Four Squares | exact | [A004215](https://oeis.org/A004215) | Yes | Initial distinct membership checked through 95 (15 badge terms). |
| `framed3` | Framed Triple | not looked at | — | No | No candidate recorded. |
| `framed4` | Framed Quad | not looked at | — | No | No candidate recorded. |
| `frameddouble` | Framed Double | not looked at | — | No | No candidate recorded. |
| `framedpair` | Framed Pair | not looked at | — | No | No candidate recorded. |
| `fullcircle` | Full Circle | not looked at | — | No | No candidate recorded. |
| `fullhouse` | Full House | not looked at | — | No | No candidate recorded. |
| `funny2` | Funny Numbers | not looked at | — | No | No candidate recorded. |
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
| `hetero` | Heterogeneous | missing boundary | [A010784](https://oeis.org/A010784) | No | Initial distinct membership checked through 20 (10 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
| `hexa` | Hexagonal | exact | [A000384](https://oeis.org/A000384) | Yes | Full in-range set checked (708 terms, baked count agrees). Closed-form sequence. |
| `hexalpha` | All-Letter Hex | not looked at | — | No | No candidate recorded. |
| `hexnums` | All-Number Hex | not looked at | — | No | No candidate recorded. |
| `hexomino` | Hexomino | not looked at | — | No | No candidate recorded. |
| `hexpal` | Hex Palindrome | missing boundary | [A029730](https://oeis.org/A029730) | No | Full in-range nontrivial palindromes checked (4145 terms, baked count agrees). OEIS-only: 0–15 (one digit in base 16). |
| `hexrep` | Hex Repdigit | linked | [A048340](https://oeis.org/A048340) | No | Candidate base-16 repdigits; compare definition and single-digit boundary. |
| `hexword5` | Five-Letter Hex Word | not looked at | — | No | No candidate recorded. |
| `hexwords` | Hex Words | not looked at | — | No | No candidate recorded. |
| `hexwordx` | Exact Hex Word | not looked at | — | No | No candidate recorded. |
| `highroller` | High Roller | not looked at | — | No | No candidate recorded. |
| `hills` | Hills | not looked at | — | No | No candidate recorded. |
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
| `keypadclosed` | Keypad Shape | not looked at | — | No | No candidate recorded. |
| `keypadiconic` | Iconic Keypad Shape | not looked at | — | No | No candidate recorded. |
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
| `lightmode` | Light Mode | not looked at | — | No | No candidate recorded. |
| `longname` | Long Name | not looked at | — | No | No candidate recorded. |
| `lookandsay` | Look and Say | exact | [A005150](https://oeis.org/A005150) | Yes | Full in-range set checked (6 terms, baked count agrees). Next term has eight digits; subsequent lengths do not decrease. |
| `lowball` | Low Ball | not looked at | — | No | No candidate recorded. |
| `lucas` | Lucas Number | exact | [A000032](https://oeis.org/A000032) | Yes | Full in-range set checked (29 terms, baked count agrees). Lucas recurrence. |
| `lucky7` | Lucky Seven | not looked at | — | No | No candidate recorded. |
| `lychrelescape` | Lychrel Recoil | not looked at | — | No | No candidate recorded. |
| `maximum` | Maximum | not looked at | — | No | No candidate recorded. |
| `meaningfulbytes` | Meaningful Bytes | not looked at | — | No | No candidate recorded. |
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
| `multilingual` | Pangram | not looked at | — | No | No candidate recorded. |
| `munchausen` | Munchausen | missing boundary | [A046253](https://oeis.org/A046253) | No | Full in-range set checked (3435 only, baked count agrees). OEIS-only: 0, 1. Published list uses 0^0=0. |
| `namedcolor` | Named Color | not looked at | — | No | No candidate recorded. |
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
| `ouro` | Ouroboros | not looked at | — | No | No candidate recorded. |
| `pair` | Pair | not looked at | — | No | No candidate recorded. |
| `pairedbook` | Paired Bookends | not looked at | — | No | No candidate recorded. |
| `pal` | Palindrome | exact | [A002113](https://oeis.org/A002113) | Yes | Initial distinct membership checked through 121 (22 badge terms). |
| `palbase3` | Base 3 Palindrome | missing boundary | [A014190](https://oeis.org/A014190) | No | Full in-range nontrivial palindromes checked (2097 terms, baked count agrees). OEIS-only: 0–2 (one digit in base 3). |
| `palbase4` | Base 4 Palindrome | missing boundary | [A014192](https://oeis.org/A014192) | No | Full in-range nontrivial palindromes checked (1996 terms, baked count agrees). OEIS-only: 0–3 (one digit in base 4). |
| `palbase5` | Base 5 Palindrome | missing boundary | [A029952](https://oeis.org/A029952) | No | Full in-range nontrivial palindromes checked (2219 terms, baked count agrees). OEIS-only: 0–4 (one digit in base 5). |
| `palbase6` | Base 6 Palindrome | missing boundary | [A029953](https://oeis.org/A029953) | No | Full in-range nontrivial palindromes checked (2061 terms, baked count agrees). OEIS-only: 0–5 (one digit in base 6). |
| `palbase7` | Base 7 Palindrome | missing boundary | [A029954](https://oeis.org/A029954) | No | Full in-range nontrivial palindromes checked (2809 terms, baked count agrees). OEIS-only: 0–6 (one digit in base 7). |
| `palbase8` | Base 8 Palindrome | missing boundary | [A029803](https://oeis.org/A029803) | No | Full in-range nontrivial palindromes checked (2456 terms, baked count agrees). OEIS-only: 0–7 (one digit in base 8). |
| `palbase9` | Base 9 Palindrome | missing boundary | [A029955](https://oeis.org/A029955) | No | Full in-range nontrivial palindromes checked (2090 terms, baked count agrees). OEIS-only: 0–8 (one digit in base 9). |
| `palprime` | Palindromic Prime | exact | [A002385](https://oeis.org/A002385) | Yes | Initial distinct membership checked through 383 (14 badge terms). |
| `partitionnumber` | Partition Number | exact | [A000041](https://oeis.org/A000041) | Yes | Full in-range set checked (60 terms, baked count agrees). p(0)=p(1)=1. |
| `penta` | Pentagonal | exact | [A000326](https://oeis.org/A000326) | Yes | Full in-range set checked (817 terms, baked count agrees). Closed-form sequence. |
| `pentomino` | Pentomino | not looked at | — | No | No candidate recorded. |
| `per3` | Persistent | not looked at | — | No | No candidate recorded. |
| `per5` | Tenacious | not looked at | — | No | No candidate recorded. |
| `per7` | Relentless | not looked at | — | No | No candidate recorded. |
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
| `primedig` | Prime Digits | not looked at | — | No | No candidate recorded. |
| `primelegion` | Prime Legion | not looked at | — | No | No candidate recorded. |
| `primemosaic` | Prime Mosaic | not looked at | — | No | No candidate recorded. |
| `primepermutations` | Prime Permutations | not looked at | — | No | No candidate recorded. |
| `primesum` | Prime Sum | exact | [A007504](https://oeis.org/A007504) | Yes | Initial distinct membership checked through 381 (16 badge terms). |
| `primesupreme` | Prime Supreme | not looked at | — | No | No candidate recorded. |
| `primitivepyth` | Primitive Pythagorean | not looked at | — | No | No candidate recorded. |
| `primorial` | Primorial | exact | [A002110](https://oeis.org/A002110) | Yes | Full in-range set checked (8 terms, baked count agrees). Products of consecutive primes starting at 2. |
| `pronic` | Pronic Number | exact | [A002378](https://oeis.org/A002378) | Yes | Full in-range set checked (1000 terms, baked count agrees). Closed-form sequence. |
| `purehue` | Pure Hue | not looked at | — | No | No candidate recorded. |
| `pyth` | Pythagorean | not looked at | — | No | No candidate recorded. |
| `pythtriple` | Pythagorean Triple | not looked at | — | No | No candidate recorded. |
| `quarter` | Quarter-Century | not looked at | — | No | No candidate recorded. |
| `quartet` | Quartet | not looked at | — | No | No candidate recorded. |
| `readablebytes` | Readable Bytes | not looked at | — | No | No candidate recorded. |
| `refc007` | Secret Agent | not looked at | — | No | No candidate recorded. |
| `refc07734` | Hello | not looked at | — | No | No candidate recorded. |
| `refc1337` | Leet | not looked at | — | No | No candidate recorded. |
| `refc1984` | Big Brother | not looked at | — | No | No candidate recorded. |
| `refc39` | Miku | not looked at | — | No | No candidate recorded. |
| `refc404` | Error | not looked at | — | No | No candidate recorded. |
| `refc42` | Meaning | not looked at | — | No | No candidate recorded. |
| `refc420` | Botanist | not looked at | — | No | No candidate recorded. |
| `refc666` | Devil | not looked at | — | No | No candidate recorded. |
| `refc67` | Six-Seven | not looked at | — | No | No candidate recorded. |
| `refc69` | Nice | not looked at | — | No | No candidate recorded. |
| `refc727` | WYSI | not looked at | — | No | No candidate recorded. |
| `refc777` | Jackpot | not looked at | — | No | No candidate recorded. |
| `refc8008` | Boob | not looked at | — | No | No candidate recorded. |
| `refc911` | Emergency | not looked at | — | No | No candidate recorded. |
| `refhigh` | High Selective Exact | not looked at | — | No | No candidate recorded. |
| `reflow` | Low Selective Exact | not looked at | — | No | No candidate recorded. |
| `refselectivec` | Selective Contains | not looked at | — | No | No candidate recorded. |
| `refslopc` | Contains Slop | not looked at | — | No | No candidate recorded. |
| `refslopx` | Exact Slop | not looked at | — | No | No candidate recorded. |
| `refx13` | Exact Unlucky | not looked at | — | No | No candidate recorded. |
| `refx1337` | Exact Leet | not looked at | — | No | No candidate recorded. |
| `refx142857` | Exact Cyclic | not looked at | — | No | No candidate recorded. |
| `refx1729` | Exact Ramanujan number | not looked at | — | No | No candidate recorded. |
| `refx1969` | Exact Year of Love / Moon Landing | not looked at | — | No | No candidate recorded. |
| `refx1984` | Exact Big Brother | not looked at | — | No | No candidate recorded. |
| `refx2000` | Exact Y2K | not looked at | — | No | No candidate recorded. |
| `refx2048` | Exact Mobile game | not looked at | — | No | No candidate recorded. |
| `refx21` | Exact 9+10; Blackjack | not looked at | — | No | No candidate recorded. |
| `refx255` | Exact Integer limits | not looked at | — | No | No candidate recorded. |
| `refx273` | Exact Absolute zero | not looked at | — | No | No candidate recorded. |
| `refx299792` | Exact Speed of Light | not looked at | — | No | No candidate recorded. |
| `refx360` | Exact No-Scope | not looked at | — | No | No candidate recorded. |
| `refx39` | Exact Miku | not looked at | — | No | No candidate recorded. |
| `refx404` | Exact Error | not looked at | — | No | No candidate recorded. |
| `refx42` | Exact Meaning | not looked at | — | No | No candidate recorded. |
| `refx420` | Exact Botanist | not looked at | — | No | No candidate recorded. |
| `refx42069` | Exact Funny Numbers | not looked at | — | No | No candidate recorded. |
| `refx451` | Exact Fahrenheit | not looked at | — | No | No candidate recorded. |
| `refx51` | Exact Area | not looked at | — | No | No candidate recorded. |
| `refx666` | Exact Devil | not looked at | — | No | No candidate recorded. |
| `refx67` | Exact Six-Seven | not looked at | — | No | No candidate recorded. |
| `refx69` | Exact Nice | not looked at | — | No | No candidate recorded. |
| `refx69420` | Exact Funny Numbers | not looked at | — | No | No candidate recorded. |
| `refx727` | Exact WYSI | not looked at | — | No | No candidate recorded. |
| `refx777` | Exact Jackpot | not looked at | — | No | No candidate recorded. |
| `refx8008` | Exact Boob | not looked at | — | No | No candidate recorded. |
| `refx9001` | Exact Over 9000 | not looked at | — | No | No candidate recorded. |
| `refx911` | Exact Emergency | not looked at | — | No | No candidate recorded. |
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
| `slopes` | Slopes | missing boundary | [A009996](https://oeis.org/A009996) | No | Initial distinct membership checked through 33 (9 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
| `smith` | Smith Number | exact | [A006753](https://oeis.org/A006753) | Yes | Initial distinct membership checked through 378 (15 badge terms). |
| `snake` | Snake Eyes | not looked at | — | No | No candidate recorded. |
| `sophie` | Sophie Germain Prime | exact | [A005384](https://oeis.org/A005384) | Yes | Initial distinct membership checked through 131 (12 badge terms). |
| `sphenic` | Sphenic | exact | [A007304](https://oeis.org/A007304) | Yes | Initial distinct membership checked through 165 (13 badge terms). |
| `spy` | Spy Number | linked | [A034710](https://oeis.org/A034710) | No | Game adds 0; positive OEIS sequence, not a missing-boundary case. |
| `sqdig` | Square Digits | not looked at | — | No | No candidate recorded. |
| `sqfree` | Square-Free | exact | [A005117](https://oeis.org/A005117) | Yes | Initial distinct membership checked through 30 (19 badge terms). |
| `sqprod` | Square Product | linked | [A062371](https://oeis.org/A062371) | No | Related: OEIS ignores zeros in product, game excludes zeros; find exact nonzero-product entry. |
| `sqtwice` | Twice Squared | not looked at | — | No | No candidate recorded. |
| `squareanagram` | Square Anagram | not looked at | — | No | No candidate recorded. |
| `squarepyramidal` | Square Pyramidal Number | missing boundary | [A000330](https://oeis.org/A000330) | No | Full in-range set checked (143 terms, baked count agrees). OEIS-only: 0. Formula sum of positive squares. |
| `starnumber` | Star Number | exact | [A003154](https://oeis.org/A003154) | Yes | Full in-range set checked (408 terms, baked count agrees). Closed-form sequence. |
| `steps` | Steps | missing boundary | [A009994](https://oeis.org/A009994) | No | Initial distinct membership checked through 22 (10 badge terms). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. |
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
| `twinsand` | Twin Sandwich | not looked at | — | No | No candidate recorded. |
| `twopair` | Two Pair | not looked at | — | No | No candidate recorded. |
| `twotriples` | Two Triples | not looked at | — | No | No candidate recorded. |
| `unearthedfossil` | Unearthed Fossil | not looked at | — | No | No candidate recorded. |
| `unicodesoul` | Unicode Soul | not looked at | — | No | No candidate recorded. |
| `valley` | Valley | not looked at | — | No | No candidate recorded. |
| `vampire` | Vampire Number | exact | [A014575](https://oeis.org/A014575) | Yes | Initial distinct membership checked through 105210 (10 badge terms). |
| `veryabundant` | Highly Abundant | not looked at | — | No | No candidate recorded. |
| `void` | Void | exact | [A052382](https://oeis.org/A052382) | Yes | Initial distinct membership checked through 29 (27 terms). Positive integers with no decimal zero. |
| `void2` | Deep Void | not looked at | — | No | No candidate recorded. |
| `void3` | Deep Void (3) | not looked at | — | No | No candidate recorded. |
| `void4` | Deep Void (4) | not looked at | — | No | No candidate recorded. |
| `void5` | Deep Void (5) | not looked at | — | No | No candidate recorded. |
| `waterfall` | Waterfall | not looked at | — | No | No candidate recorded. |
| `weird` | Weird Number | exact | [A006037](https://oeis.org/A006037) | Yes | Initial distinct membership checked through 10570 (9 badge terms). |
| `wilson` | Wilson Prime | exact | [A007540](https://oeis.org/A007540) | Yes | Full in-range set checked (3 terms, baked count agrees). Three known terms; no further term in game range. |
| `zipper` | Zipper | not looked at | — | No | No candidate recorded. |
| `zuckerman` | Zuckerman Number | missing boundary | [A007602](https://oeis.org/A007602) | No | Initial distinct membership checked through 36 (5 badge terms). OEIS-only: 1, 2, 3, 4, 5, 6, 7, 8, 9. |

See [boundary extensions and proposed supersessions](oeis-boundary-proposals.md) for design discussion. Keep the badge definition, OEIS metadata, and scoring review independent.
