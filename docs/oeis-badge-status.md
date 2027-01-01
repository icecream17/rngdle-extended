# OEIS badge status

Living inventory keyed by stable badge ID. Source: [index.html](../index.html), first audited against [source commit 2f58b9576987](https://github.com/icecream17/rngdle-extended/commit/2f58b95769871bc6dad9c8a05dd347eca5a0b4ed502adfaa4cb946a4d6eba1b1). This is a link audit, not an authorization to alter badge scoring.

- **exact**: canonical sequence definition and initial distinct values agree with the predicate; for formula/finite sequences marked full, all expected in-range members qualify and their number agrees with the baked count. Repeated terms and index offsets do not matter. Prefix checks are evidence, not a proof of all later terms.
- **missing boundary**: same definition apart from explicit omitted terms at the boundary, verified against the current predicate. No scoring changes authorized.
- **linked**: plausible or related candidate only, including unsuccessful checks; do not present as exact. A known non-equivalent reference is labeled in the note.
- **no suitable match**: reviewed as a literal singleton, curated/game-specific predicate or otherwise unsuitable for a useful OEIS membership link. This is provisional, not proof the OEIS lacks such an entry.
- **not looked at**: no candidate recorded; does not mean no sequence exists.
- **Implemented**: a link is rendered in the shared badge metadata footer in Classic, Lab and Collection; only exact matches are enabled. See [boundary decisions](oeis-boundary-proposals.md) for subsequent extensions.

Some direct OEIS pages were inaccessible during the first pass; the second audit used direct entries where accessible and search-index excerpts for definitions. Earlier full set checks used the existing calibrated count as a negative-membership guard, not a fresh million-roll recount. See notes for individual checks. Candidate entries and offsets should be revisited as more OEIS data becomes available. All counts below are generated from the source badge array, including generated badges and reference badges. Rebuild this table when adding/removing badges; preserve stable IDs and do not assume a missing candidate is a rejection.

The [third pass](rank-release-v53-7b6eb4715d8e.json) reviewed the remaining 253 predicates against [v53](https://github.com/icecream17/rngdle-extended/commit/bbd7a7d1813345510a5607b54f0252c32901050112dc8fdd659fe4e499bf391c). All 253 baked counts were reproduced by running the game predicates over 0–999999. The 44 newly enabled links matched 2,069 in-range terms in total. Candidate searches used initial terms or definition keywords. For new exact and boundary entries, published terms came from the [OEIS sequence files](https://github.com/oeis/oeisdata) and were compared in order after the stated omissions. Counts of checked terms refer to the in-range terms in those files. A search miss is provisional. Related entries stay out of the game. See [boundary decisions](oeis-boundary-proposals.md) for the cutoff cases.

| Status | Count |
|---|---:|
| exact | 177 |
| missing boundary | 24 |
| linked | 104 |
| no suitable match | 216 |
| not looked at | 9 |
| Total | 530 |

| Badge ID | Badge | Status | OEIS | Implemented | Evidence / remaining question |
|---|---|---|---|---|---|
| `abundant` | Abundant | exact | [A005101](https://oeis.org/A005101) | Yes | Initial distinct membership checked through 72 (15 badge terms). |
| `almostecho` | Almost Echo | linked | [A020338](https://oeis.org/A020338) | No | The doublet entry requires equal halves. Here precisely one place differs. |
| `almostpal` | Almost Palindrome | linked | [A002113](https://oeis.org/A002113) | No | Full palindrome only. The game requires one mismatch. |
| `alterego` | Alter Ego | not looked at | — | No | Hidden game-specific stronger orderly expression property. Exact direct-expression audit; no linked sequence reviewed. |
| `alternator` | Alternator | missing boundary | [A030141](https://oeis.org/A030141) | No | OEIS also includes 0–9. Next 55 terms agree. |
| `amicable` | Amicable Number | exact | [A063990](https://oeis.org/A063990) | Yes | Initial distinct membership checked through 6368 (10 badge terms). |
| `aper3` | Root Climber | linked | [A031286](https://oeis.org/A031286) | No | Candidate additive persistence values, not membership threshold. |
| `asc` | Ascension | exact | [A009993](https://oeis.org/A009993) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 466. |
| `auto` | Automorphic | exact | [A003226](https://oeis.org/A003226) | Yes | Initial distinct membership checked through 890625 (12 badge terms). |
| `average` | Average | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `balanced` | Balanced | exact | [A240927](https://oeis.org/A240927) | Yes | First 46 terms agree. |
| `balancedpairs` | Balanced Pairs | no suitable match | — | No | No equivalent entry established for this test. Six digits grouped into three adjacent pairs with equal digit sums. Starts 100101, 100110, 101001, 101010, … |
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
| `basepal3` | Base-N Palindrome | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 3, 4, 5, 6, … |
| `basepal4` | Base-N Palindrome (4) | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 21, 24, 26, 28, … |
| `basepal5` | Base-N Palindrome (5) | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 36, 60, 72, 80, … |
| `basepal6` | Base-N Palindrome (6) | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 252, 300, 1432, 1477, … |
| `basepal7` | Base-N Palindrome (7) | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 300, 1477. |
| `baserep` | Base-N Repdigit | no suitable match | — | No | Restricted to bases 2–36 and multi-digit representations. No matching base range and witness rule located. Starts 3, 4, 5, 6, … |
| `basestep16` | Base 16 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 4660, 9029, 12816, 13398, … |
| `basestep4` | Base 4 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 228. |
| `basestep5` | Base 5 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 194, 430, 586, 2930. |
| `basestep6` | Base 6 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 310, 569, 726, 985, … |
| `basestep7` | Base 7 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 466, 866, 1134, 1266, … |
| `basestep8` | Base 8 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 668, 1253, 1672, 1838, … |
| `basestep9` | Base 9 Staircase | no suitable match | — | No | Requires a four-digit minimum and both directions in the specified base. Starts 922, 1742, 2358, 2562, … |
| `betrothed` | Betrothed Number | exact | [A005276](https://oeis.org/A005276) | Yes | All 33 in-range terms agree. |
| `binary` | Binary Soul | exact | [A007088](https://oeis.org/A007088) | Yes | Initial distinct membership checked through 1111 (16 badge terms). |
| `binaryblaze` | Binary Blaze | no suitable match | — | No | Specific binary run or overlapping-window threshold. Starts 255, 510, 511, 767, … |
| `binaryinferno` | Binary Inferno | no suitable match | — | No | Specific binary run or overlapping-window threshold. Starts 4095, 8190, 8191, 12287, … |
| `binaryrainbow` | Binary Rainbow | no suitable match | — | No | Specific binary run or overlapping-window threshold. Starts 135902, 135918, 135926, 136030, … |
| `binecho` | Binary Echo | exact | [A121016](https://oeis.org/A121016) | Yes | First 51 terms agree. A nontrivial cyclic rotation fixes the word exactly when a shorter block tiles it. Independent block generation matched all 1,048 hits across the million rolls (tools/test-roll-surprises.mjs). |
| `binpal` | Binary Palindrome | exact | [A006995](https://oeis.org/A006995) | Yes | Initial distinct membership checked through 65 (16 badge terms). |
| `blackjack` | Blackjack | no suitable match | — | No | No matching decimal digit-sum value or threshold confirmed. Starts 399, 489, 498, 579, … |
| `bookends` | Bookends | linked | [A369347](https://oeis.org/A369347) | No | An identical two-digit border need not cover the entire word by overlapping prefixes. |
| `brilliant2` | 2-Brilliant | exact | [A078972](https://oeis.org/A078972) | Yes | First 55 terms agree. |
| `canyon` | Canyon | linked | [A183086](https://oeis.org/A183086) | No | Strict turns omit flats accepted here. |
| `carmichael` | Carmichael Number | exact | [A002997](https://oeis.org/A002997) | Yes | Initial distinct membership checked through 15841 (9 badge terms). |
| `cascade` | Cascade | missing boundary | [A138141](https://oeis.org/A138141) | No | OEIS also includes 1–9. All 30 remaining in-range terms agree. |
| `catalan` | Catalan Number | exact | [A000108](https://oeis.org/A000108) | Yes | Full in-range set checked (13 terms, baked count agrees). Published OEIS values, including 742900. |
| `census` | Census | no suitable match | — | No | Fixed game-specific list of population counts for 0–999999, not a sequence independent of the game. |
| `centeredsquare` | Centered Square Number | exact | [A001844](https://oeis.org/A001844) | Yes | Full in-range set checked (707 terms, baked count agrees). Closed-form sequence. |
| `century` | Century | no suitable match | — | No | Literal zero suffix requires a positive prefix. A multiples entry including zero would differ. Starts 100, 200, 300, 400, … |
| `cfullhouse` | Contiguous Full House | linked | [A291312](https://oeis.org/A291312) | No | Exact 3+2 frequencies exclude 4+2 or 3+3. The contiguous version also restricts order. |
| `clean` | Clean | exact | [A008592](https://oeis.org/A008592) | Yes | First 54 terms agree. |
| `closedcircuit` | Closed Circuit | not looked at | — | No | Added in v54. Sequence review pending. |
| `collatz300` | Collatz (300+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatz400` | Collatz (400+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatz500` | Collatz (500+) | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatzchamp` | The 524-athlon | no suitable match | — | No | Unique longest trajectory in a fixed range. |
| `collatzrecord` | Collatz Record | exact | [A006877](https://oeis.org/A006877) | Yes | All 44 strict records including 1 agree. |
| `collatzrank100` | Collatz Top 1% | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `collatzrank7000` | Collatz Top 1 in 7,000 | linked | [A006577](https://oeis.org/A006577) | No | Stopping-time values, not membership. |
| `colorless` | Colorless | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `colossal` | Colossal | no suitable match | — | No | Small fixed set or endpoint defined by the game. Starts 999001, 999002, 999003, 999004, … |
| `compdig` | Composite Digits | linked | [A046035](https://oeis.org/A046035) | No | Candidate digit alphabet; check title/terms. |
| `complement` | Complement | exact | [A284811](https://oeis.org/A284811) | Yes | First 47 terms agree. Fixed points of reverse 9-complement (A267193). |
| `compositetriple` | Consecutive Composite Factors | no suitable match | — | No | No equivalent entry established for this test. Three adjacent entries in the sorted list of positive divisors are composite and multiply to the roll. Starts 192, 432, 480, 512, … |
| `con2` | 2 Consecutive Numbers | exact | [A001704](https://oeis.org/A001704) | Yes | First 45 terms agree. |
| `con2c` | 2 Consecutive Numbers (Contains) | linked | [A001704](https://oeis.org/A001704) | No | Whole concatenation only. The game also accepts an embedded block. |
| `con2near` | 2 Consecutive Numbers (Nearby) | linked | [A001704](https://oeis.org/A001704) | No | The reference joins the two numbers. This predicate separates them. |
| `con2two` | Two-Digit Consecutive Numbers | linked | [A001704](https://oeis.org/A001704) | No | The badge admits surrounding digits and fixes both component lengths to two. |
| `con3` | 3 Consecutive Numbers | missing boundary | [A001703](https://oeis.org/A001703) | No | OEIS also includes 12 (the initial 0 in 012 disappears). Next 36 terms agree. |
| `con3c` | 3 Consecutive Numbers (Contains) | linked | [A001703](https://oeis.org/A001703) | No | Whole concatenation only. The game also accepts an embedded block. |
| `con3scr` | 3 Consecutive Numbers (Scrambled) | linked | [A001703](https://oeis.org/A001703) | No | Ascending order in the reference is excluded here. |
| `con4` | 4 Consecutive Numbers | exact | [A279204](https://oeis.org/A279204) | Yes | All 8 in-range terms agree. |
| `con4c` | 4 Consecutive Numbers (Contains) | linked | [A279204](https://oeis.org/A279204) | No | Whole concatenation only. The game also accepts an embedded block. |
| `con4scr` | 4 Consecutive Numbers (Scrambled) | linked | [A279204](https://oeis.org/A279204) | No | Ascending order in the reference is excluded here. |
| `convergence` | Convergence | not looked at | — | No | User-defined strict endpoint-distance order, at least three canonical decimal digits. 1,924 qualifying rolls verified; no sequence link established. |
| `cousin` | Cousin Prime | linked | [A023200](https://oeis.org/A023200) | No | Smaller member only; game accepts both members. Search for union sequence. |
| `cpair` | Contiguous Pair | exact | [A171901](https://oeis.org/A171901) | Yes | First 54 terms agree. |
| `crescendo` | Crescendo | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 124, 139, 248, 1248, … |
| `cshift` | Cyclic Shift | no suitable match | — | No | No equivalent entry established for this test. Two different halves, with the second formed by rotating the first one place left or right. Starts 1001, 1221, 1331, 1441, … |
| `cthreepair` | Contiguous Three Pair | linked | [A033008](https://oeis.org/A033008) | No | Every run must have length two in the entry. Here the roll must also have six digits. |
| `ctwopair` | Contiguous Two Pair | linked | [A033008](https://oeis.org/A033008) | No | The reference requires runs of exactly two. The badge has different run lengths or run counts. |
| `ctwotriples` | Two Contiguous Triples | linked | [A033008](https://oeis.org/A033008) | No | The reference requires runs of exactly two. The badge has different run lengths or run counts. |
| `cubeanagram` | Cube Anagram | linked | [A235994](https://oeis.org/A235994) | No | The entry accepts an unchanged number. The game requires a different rearrangement. |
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
| `digitalfossil` | Digital Fossil | no suitable match | — | No | No equivalent entry established for this test. Its decimal digits occur in its square before the end (at least two digits). Starts 10, 50, 60, 100, … |
| `digitquine` | Digit Quine | exact | [A138480](https://oeis.org/A138480) | Yes | All 3 in-range terms agree. |
| `digitsdiv3` | Every Digit Divisible by 3 | no suitable match | — | No | No equivalent entry established for this test. Uses only 0, 3, 6 and 9. Starts 0, 3, 6, 9, … |
| `digitsdiv4` | Every Digit Divisible by 4 | exact | [A343810](https://oeis.org/A343810) | Yes | First 47 terms agree. |
| `digitsymphony` | Digit Symphony | no suitable match | — | No | No equivalent entry established for this test. Has five distinct adjacent absolute differences forming a consecutive set. Starts 100251, 100259, 100263, 100269, … |
| `disarium` | Disarium | missing boundary | [A032799](https://oeis.org/A032799) | No | Full in-range set checked (8 terms, baked count agrees). OEIS-only: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. All in-range terms. |
| `div11` | Eleven | exact | [A008593](https://oeis.org/A008593) | Yes | Checked initial membership through 319 (30 terms). OEIS multiples of 11 including zero; predicate exactly n % 11 = 0. |
| `div12` | Dozen | exact | [A008594](https://oeis.org/A008594) | Yes | Checked initial membership through 348 (30 terms). OEIS multiples of 12 including zero; predicate exactly n % 12 = 0. |
| `div13` | Baker’s Dozen | exact | [A008595](https://oeis.org/A008595) | Yes | Checked initial membership through 377 (30 terms). OEIS multiples of 13 including zero; predicate exactly n % 13 = 0. |
| `div144` | Gross | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 144, 288, 432, … |
| `div1440` | Full Day | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 1440, 2880, 4320, … |
| `div1728` | Full Chest | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 1728, 3456, 5184, … |
| `div256` | Byte Boundary | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 256, 512, 768, … |
| `div3` | Divisible by Three | exact | [A008585](https://oeis.org/A008585) | Yes | Checked initial membership through 87 (30 terms). OEIS multiples of 3 including zero; predicate exactly n % 3 = 0. |
| `div3456` | Double Chest | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 3456, 6912, 10368, … |
| `div365` | Annual | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 365, 730, 1095, … |
| `div52` | Full Deck | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 52, 104, 156, … |
| `div5280` | Mile | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 5280, 10560, 15840, … |
| `div60` | Sexagesimal | exact | [A169823](https://oeis.org/A169823) | Yes | First 46 terms agree. |
| `div64` | Full Stack | exact | [A152691](https://oeis.org/A152691) | Yes | First 46 terms agree. |
| `div7` | Lucky Seven (Divisible) | exact | [A008589](https://oeis.org/A008589) | Yes | Checked initial membership through 203 (30 terms). OEIS multiples of 7 including zero; predicate exactly n % 7 = 0. |
| `div86400` | Daily | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 86400, 172800, 259200, … |
| `div9` | Divisible by Nine | exact | [A008591](https://oeis.org/A008591) | Yes | Checked initial membership through 261 (30 terms). OEIS multiples of 9 including zero; predicate exactly n % 9 = 0. |
| `divergence` | Divergence | not looked at | — | No | Reversal counterpart (leading zeros are not padded): strict increase in distance from the first digit, at least three digits. 2,188 qualifying rolls verified; no sequence link established. |
| `dodecahedral` | Dodecahedral Number | exact | [A006566](https://oeis.org/A006566) | Yes | 61 distinct values after restoring the missing initial terms to the previously checked sequence. Index starts at zero. |
| `doublefactorial` | Double Factorial | exact | [A006882](https://oeis.org/A006882) | Yes | Full in-range set checked (14 terms, baked count agrees). Even and odd double factorials. |
| `doubleidentity` | Self-Portrait | no suitable match | — | No | No equivalent entry established for this test. Contains both its digit sum and nonzero digit product as decimal substrings. Starts 1, 2, 3, 4, … |
| `doublereading` | Double Reading | not looked at | — | No | Two distinct three-term partitions with distinct equation operators. Exact full-range count verified; no OEIS candidate checked. |
| `dstair` | Double Staircase | linked | [A020338](https://oeis.org/A020338) | No | Repeated halves alone do not impose the strict ascent within each half. |
| `duality` | Duality | exact | [A031955](https://oeis.org/A031955) | Yes | First 102 terms agree. |
| `dunes` | Dunes | linked | [A152054](https://oeis.org/A152054) | No | Being bouncy only requires both directions. It does not require alternating steps. |
| `e` | Euler’s Number | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e3` | Euler’s Number Slice (3) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e4` | Euler’s Number Slice (4) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `e5` | Euler’s Number Slice (5) | linked | [A001113](https://oeis.org/A001113) | No | Decimal expansion reference. |
| `echo` | Echo | exact | [A020338](https://oeis.org/A020338) | Yes | First 46 terms agree. |
| `el1` | Hydrogen (1) | exact | [A043493](https://oeis.org/A043493) | Yes | First 50 terms agree. |
| `el2` | Helium (2) | exact | [A043497](https://oeis.org/A043497) | Yes | First 50 terms agree. |
| `el3` | Lithium (3) | exact | [A043501](https://oeis.org/A043501) | Yes | First 50 terms agree. |
| `el4` | Beryllium (4) | exact | [A043505](https://oeis.org/A043505) | Yes | First 50 terms agree. |
| `el5` | Boron (5) | exact | [A043509](https://oeis.org/A043509) | Yes | First 50 terms agree. |
| `el6` | Carbon (6) | exact | [A043513](https://oeis.org/A043513) | Yes | First 50 terms agree. |
| `el7` | Nitrogen (7) | exact | [A043517](https://oeis.org/A043517) | Yes | First 50 terms agree. |
| `el8` | Oxygen (8) | exact | [A043521](https://oeis.org/A043521) | Yes | First 56 terms agree. |
| `el9` | Fluorine (9) | exact | [A043525](https://oeis.org/A043525) | Yes | First 56 terms agree. |
| `emirp` | Emirp | exact | [A006567](https://oeis.org/A006567) | Yes | Initial distinct membership checked through 199 (15 badge terms). |
| `eon` | Eon | no suitable match | — | No | Literal zero suffix requires a positive prefix. A multiples entry including zero would differ. Starts 100000, 200000, 300000, 400000, … |
| `epoch` | Epoch | no suitable match | — | No | Literal zero suffix requires a positive prefix. A multiples entry including zero would differ. Starts 10000, 20000, 30000, 40000, … |
| `equation` | Equation | linked | [A068520](https://oeis.org/A068520) | No | The entry allows different expression shapes and operators. |
| `equilibrium` | Equilibrium | linked | [A002113](https://oeis.org/A002113) | No | A multi-digit palindrome has equal endpoints. No reflection is required between them here. |
| `euler2` | Euler Pseudoprime | exact | [A047713](https://oeis.org/A047713) | Yes | Initial distinct membership checked through 104653 (37 terms). Published OEIS prefix and equivalent definition. |
| `even` | Even | exact | [A005843](https://oeis.org/A005843) | Yes | Initial distinct membership checked through 60 (31 terms). Standard sequence of nonnegative even numbers. |
| `evenabs` | Even Spacing (Absolute) | no suitable match | — | No | No equivalent entry established for this test. At least three digits with the same absolute difference at every step. Starts 101, 111, 121, 123, … |
| `evensp` | Even Spacing | exact | [A135643](https://oeis.org/A135643) | Yes | First 47 terms agree. |
| `factorial` | Factorial | exact | [A000142](https://oeis.org/A000142) | Yes | Full in-range set checked (9 terms, baked count agrees). Factorials. |
| `factorion` | Factorion | exact | [A014080](https://oeis.org/A014080) | Yes | Full in-range set checked (4 terms, baked count agrees). |
| `feather` | Feather | no suitable match | — | No | No matching decimal digit-sum value or threshold confirmed. Starts 0, 1, 2, 3, … |
| `fermat` | Fermat Prime | exact | [A019434](https://oeis.org/A019434) | Yes | Full in-range set checked (5 terms, baked count agrees). |
| `fib` | Fibonacci Number | exact | [A000045](https://oeis.org/A000045) | Yes | Full in-range set checked (30 terms, baked count agrees). Fibonacci recurrence. |
| `fibbin` | Fibbinary | exact | [A003714](https://oeis.org/A003714) | Yes | Initial distinct membership checked through 42 (21 badge terms). |
| `fibchain` | Fibonacci Chain | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 1011, 1123, 1235, 1347, … |
| `fibslice` | Fibonacci | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `fibslice4` | Fibonacci Slice (4) | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `fibslice5` | Fibonacci Slice (5) | linked | [A000045](https://oeis.org/A000045) | No | Concatenation reference, not membership. |
| `firefly` | Firefly | linked | [A210666](https://oeis.org/A210666) | No | The one-outlier entry includes three-digit numbers. Firefly requires at least four. |
| `firstcubes` | Sum of First Cubes | exact | [A000537](https://oeis.org/A000537) | Yes | Closed form (k(k+1)/2)^2, including k=0. All 45 in-range terms checked by successive cube sums. |
| `flush` | Flush | linked | [A014261](https://oeis.org/A014261) | No | Related: all odd digits; game also all even digits and length >=2. |
| `foursq` | Four Squares | exact | [A004215](https://oeis.org/A004215) | Yes | Initial distinct membership checked through 95 (15 badge terms). |
| `framed3` | Framed Triple | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 10001, 10002, 10003, 10004, … |
| `framed4` | Framed Quad | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 100001, 100002, 100003, 100004, … |
| `frameddouble` | Framed Double | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 100110, 100112, 100113, 100114, … |
| `framedpair` | Framed Pair | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 1001, 1002, 1003, 1004, … |
| `fullcircle` | Full Circle | no suitable match | — | No | No standalone multiples sequence with this divisor and zero policy confirmed. Starts 0, 360, 720, 1080, … |
| `fullhouse` | Full House | linked | [A291312](https://oeis.org/A291312) | No | Exact 3+2 frequencies exclude 4+2 or 3+3. The contiguous version also restricts order. |
| `fullspectrum` | Full Spectrum | exact | [A363927](https://oeis.org/A363927) | Yes | Exact equal positive multiplicities across the square and cube. All 12 in-range terms match independently enumerated membership (including the first two terms 69, 6534). |
| `funny2` | Funny Numbers | no suitable match | — | No | Curated cultural reference or token pool; no suitable mathematical OEIS membership identified. Generic substring sequences may exist, but would not explain the curated reference. |
| `gapone` | Gap One | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 10, 12, 21, 23, … |
| `ghost` | Ghost | exact | [A043489](https://oeis.org/A043489) | Yes | First 49 terms agree. |
| `glassprime` | Glass Prime | exact | [A050249](https://oeis.org/A050249) | Yes | Weakly prime; composite for every changed digit, including leading zero. All five published in-range terms match independently enumerated membership. |
| `grounded` | Takeoff | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 12, 13, 14, 15, … |
| `groundedextreme` | Runway | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 12, 13, 14, 15, … |
| `halfdiv` | Half Divisor | linked | [A247626](https://oeis.org/A247626) | No | The reference allows unequal split widths. The game fixes the midpoint. |
| `happy` | Happy Number | exact | [A007770](https://oeis.org/A007770) | Yes | Initial distinct membership checked through 100 (20 badge terms). |
| `harmonicdivisor` | Harmonic Divisor Number | missing boundary | [A001599](https://oeis.org/A001599) | No | Initial distinct membership checked through 6200 (9 badge terms). OEIS-only: 1. |
| `harshad` | Harshad Number | exact | [A005349](https://oeis.org/A005349) | Yes | Initial distinct membership checked through 42 (20 badge terms). |
| `hcn` | Highly Composite | exact | [A002182](https://oeis.org/A002182) | Yes | Initial distinct membership checked through 840 (15 badge terms). |
| `heavier` | Heavier | no suitable match | — | No | No matching decimal digit-sum value or threshold confirmed. Starts 599999, 689999, 698999, 699899, … |
| `heaviest` | Heaviest | no suitable match | — | No | Small fixed set or endpoint defined by the game. Starts 999999. |
| `heavy` | Heavy | no suitable match | — | No | No matching decimal digit-sum value or threshold confirmed. Starts 99999, 189999, 198999, 199899, … |
| `heavymetal` | Heavy Metal | no suitable match | — | No | No matching decimal digit-sum value or threshold confirmed. Starts 666, 6066, 6606, 6660, … |
| `heptomino` | Heptomino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `hetero` | Heterogeneous | exact | [A010784](https://oeis.org/A010784) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 168571. |
| `hexa` | Hexagonal | exact | [A000384](https://oeis.org/A000384) | Yes | Full in-range set checked (708 terms, baked count agrees). Closed-form sequence. |
| `hexalpha` | All-Letter Hex | exact | [A228774](https://oeis.org/A228774) | Yes | First 51 terms agree. |
| `hexnums` | All-Number Hex | exact | [A102489](https://oeis.org/A102489) | Yes | First 71 terms agree. Decimal strings read in hexadecimal cover precisely the permitted digits. |
| `hexomino` | Hexomino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `hexpal` | Hex Palindrome | exact | [A029730](https://oeis.org/A029730) | Yes | Prior mathematical membership check plus newly included 0–15; new boundary predicates tested. Calibrated count after extension: 4161. |
| `hexrep` | Hex Repdigit | linked | [A048340](https://oeis.org/A048340) | No | Candidate base-16 repdigits; compare definition and single-digit boundary. |
| `hexword5` | Five-Letter Hex Word | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `hexwords` | Hex Words | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `hexwordx` | Exact Hex Word | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `highroller` | High Roller | no suitable match | — | No | No equivalent entry established for this test. Only digits 5 to 9. Starts 5, 6, 7, 8, … |
| `hills` | Hills | linked | [A032865](https://oeis.org/A032865) | No | Related: one orientation of strict zigzag; game accepts both with at least three digits. |
| `homog` | Homogeneous | exact | [A010785](https://oeis.org/A010785) | Yes | All 55 decimal repdigits, including 0–9. The original prefix check through 111 now agrees. |
| `hop2` | Hopscotch | linked | [A056525](https://oeis.org/A056525) | No | An odd palindrome of length at least three has this central repeat. It need not extend to the whole roll. |
| `hop3` | Double Hop | no suitable match | — | No | No equivalent entry established for this test. The same digit at every other position three times. Starts 10101, 10111, 10121, 10131, … |
| `humble` | Humble Number | exact | [A002473](https://oeis.org/A002473) | Yes | Initial distinct membership checked through 30 (22 badge terms). |
| `icosahedral` | Icosahedral Number | exact | [A006564](https://oeis.org/A006564) | Yes | 75 distinct values after restoring the missing initial terms to the previously checked sequence. Index starts at zero. |
| `idempotent` | Bit | no suitable match | — | No | Small fixed set or endpoint defined by the game. Starts 0, 1. |
| `interleavedseq` | Interleaved Sequence | no suitable match | — | No | No equivalent entry established for this test. Six digits whose odd and even positions each form a sequence of three digits stepping up or down by 1. Starts 102132, 112233, 122130, 122334, … |
| `invertedecho` | Inverted Echo | not looked at | — | No | Corresponding pairs across halves have equal sums, length at least four; no candidate checked. |
| `juggler` | Juggler | linked | [A071160](https://oeis.org/A071160) | No | Related subset; not equivalent. |
| `kaprekarfixed` | Kaprekar Fixed Point | missing boundary | [A099009](https://oeis.org/A099009) | No | Initial distinct membership checked through 631764 (4 badge terms). OEIS-only: 0. Unpadded decimal digit sorting. |
| `kaprekarnumber` | Kaprekar Number | missing boundary | [A006886](https://oeis.org/A006886) | No | Full in-range fixed-width set checked (49 terms, baked count agrees). OEIS-only: 1. A053816 is an alternate related convention; use A006886 fixed-width code. |
| `keypadclosed` | Keypad Shape | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `keypadiconic` | Iconic Keypad Shape | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `keypadopen` | Open Keypad Shape | no suitable match | — | No | Depends on the chosen phone layout and catalogue of permitted paths. Starts 102, 103, 104, 105, … |
| `keypadopeniconic` | Open Iconic Keypad Shape | no suitable match | — | No | Depends on the chosen phone layout and catalogue of permitted paths. Starts 1397, 1793, 2486, 2684, … |
| `kind3` | Three of a Kind | exact | [A291266](https://oeis.org/A291266) | Yes | First 56 terms agree. |
| `kind4` | Four of a Kind | linked | [A291266](https://oeis.org/A291266) | No | The reference threshold is three occurrences. No matching higher threshold confirmed. |
| `kind5` | Five of a Kind | linked | [A291266](https://oeis.org/A291266) | No | The reference threshold is three occurrences. No matching higher threshold confirmed. |
| `ladder` | Acceleration | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 1001, 1014, 1027, 1124, … |
| `ladderdown` | Deceleration | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 1221, 1331, 1344, 1441, … |
| `len1` | Single Digit | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 0, 1, 2, 3, … |
| `len2` | Two Digits | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 10, 11, 12, 13, … |
| `len3` | Three Digits | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 100, 101, 102, 103, … |
| `len4` | Four Digits | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 1000, 1001, 1002, 1003, … |
| `len5` | Five Digits | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 10000, 10001, 10002, 10003, … |
| `len6` | Six Digits | no suitable match | — | No | Decimal length interval. A list of digit counts would give the wrong values. Starts 100000, 100001, 100002, 100003, … |
| `leyland` | Leyland Number | linked | [A076980](https://oeis.org/A076980) | No | Different definition (equal bases and exceptional 3); look for distinct-base variant. |
| `liftoff` | Touchdown | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 10, 20, 21, 30, … |
| `liftoffextreme` | Perfect Landing | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 10, 20, 21, 30, … |
| `lightmode` | Light Mode | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `longname` | Long Name | no suitable match | — | No | Game threshold under US number spelling. Starts 173373, 173377, 173378, 173773, … |
| `lookandsay` | Look and Say | exact | [A005150](https://oeis.org/A005150) | Yes | Full in-range set checked (6 terms, baked count agrees). Next term has eight digits; subsequent lengths do not decrease. |
| `lowball` | Low Ball | exact | [A007091](https://oeis.org/A007091) | Yes | First 66 terms agree. Base-5 digit strings read as decimal give precisely the allowed alphabet. |
| `lucas` | Lucas Number | exact | [A000032](https://oeis.org/A000032) | Yes | Full in-range set checked (29 terms, baked count agrees). Lucas recurrence. |
| `lucky7` | Lucky Seven | exact | [A011537](https://oeis.org/A011537) | Yes | First 56 terms agree. |
| `lychrelescape` | Lychrel Recoil | no suitable match | — | No | No equivalent entry established for this test. First reaches a palindrome after 50–100 reverse-and-add iterations. Starts 10677, 10833, 10911, 11667, … |
| `maximum` | Maximum | no suitable match | — | No | Literal equality to a chosen number (Exactly 999,999, the highest roll.); a constant/singleton entry would not be a useful mathematical membership reference. |
| `meaningfulbytes` | Meaningful Bytes | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `mersenne` | Mersenne Prime | exact | [A000668](https://oeis.org/A000668) | Yes | Full in-range set checked (7 terms, baked count agrees). |
| `mesa` | Mesa | linked | [A134853](https://oeis.org/A134853) | No | Strict turns omit flats accepted here. |
| `metronome` | Metronome | linked | [A034840](https://oeis.org/A034840) | No | The game excludes zero differences and restricts term widths to 1–3 digits. |
| `millennium` | Millennium | no suitable match | — | No | Literal zero suffix requires a positive prefix. A multiples entry including zero would differ. Starts 1000, 2000, 3000, 4000, … |
| `miniecho` | Mini Echo | linked | [A020338](https://oeis.org/A020338) | No | The game finds a repeated two-digit block anywhere. The entry doubles a whole word. |
| `miniscr` | Mini Scramble | linked | [A215014](https://oeis.org/A215014) | No | The game tests substrings of selected lengths. The sequence sorts the entire number. |
| `mirrorbook` | Mirror Bookends | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 1001, 1111, 1221, 1331, … |
| `mirrorcube` | Mirror Cube | linked | [A366080](https://oeis.org/A366080) | No | The reference admits any perfect power. The game selects specific exponents. |
| `mirrorpower` | Mirror Power | linked | [A366080](https://oeis.org/A366080) | No | The reference admits any perfect power. The game selects specific exponents. |
| `mirrorsquare` | Mirror Square | linked | [A366080](https://oeis.org/A366080) | No | The reference admits any perfect power. The game selects specific exponents. |
| `missingboth` | Missing Both | linked | [A006933](https://oeis.org/A006933) | No | Intersection of the E and I bans (A006933 and A089589), with a lower cutoff. |
| `missinge` | Missing E | missing boundary | [A006933](https://oeis.org/A006933) | No | OEIS also includes 19 E-free values below 1001. Next 41 terms agree. |
| `missingvowel` | Missing I | missing boundary | [A089589](https://oeis.org/A089589) | No | OEIS starts below the cutoff. All 60 terms in the entry prefix are excluded. Its stated 30,276 values equal 175 excluded plus 30,101 qualifying. |
| `mountain` | Mountain | missing boundary | [A134853](https://oeis.org/A134853) | No | OEIS also includes 1–9. Next 42 terms agree. |
| `multilingual` | Pangram | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `munchausen` | Munchausen | missing boundary | [A046253](https://oeis.org/A046253) | No | Full in-range set checked (3435 only, baked count agrees). OEIS-only: 0, 1. Published list uses 0^0=0. |
| `mutual` | Mutual Admiration | not looked at | — | No | Added in v54. Sequence review pending. |
| `namedcolor` | Named Color | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `narc` | Narcissistic | exact | [A005188](https://oeis.org/A005188) | Yes | Full in-range set checked (21 terms, baked count agrees). |
| `neighborchain` | Neighbor Chain | missing boundary | [A033075](https://oeis.org/A033075) | No | OEIS also includes 1–9. Next 45 terms agree. |
| `neighbors` | Neighbors | linked | [A082927](https://oeis.org/A082927) | No | The reference requires adjacent positions. The game permits separated digits. |
| `nine2` | Double Nine | linked | [A044812](https://oeis.org/A044812) | No | The entry requires 99 in n but not in n+1. The badge accepts any 99 suffix, including 99099. |
| `nine3` | Triple Nine | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 999, 1999, 2999, 3999, … |
| `nine4` | Quad Nine | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 9999, 19999, 29999, 39999, … |
| `nine5` | Quint Nine | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 99999, 199999, 299999, 399999, … |
| `norepeats` | No Repeats | exact | [A059916](https://oeis.org/A059916) | Yes | All 16 in-range terms agree. |
| `notrepdigitfactor` | Non-Repdigit Factor | exact | [A083118](https://oeis.org/A083118) | Yes | First 58 terms agree. |
| `octahedral` | Octahedral Number | exact | [A005900](https://oeis.org/A005900) | Yes | 115 distinct values after restoring the missing initial terms to the previously checked sequence. Index starts at zero. |
| `octomino` | Octomino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `odd` | Odd | exact | [A005408](https://oeis.org/A005408) | Yes | Initial distinct membership checked through 61 (31 terms). Standard sequence of positive odd numbers. |
| `oddone` | Odd One Out | exact | [A210666](https://oeis.org/A210666) | Yes | First 52 terms agree. |
| `oddreflection` | Odd Reflection | exact | [A135739](https://oeis.org/A135739) | Yes | First 56 terms agree. |
| `ouro` | Ouroboros | exact | [A000312](https://oeis.org/A000312) | Yes | Checked initial membership through 823543 (7 terms). OEIS n^n; JavaScript 0^0=1 duplicates 1. |
| `pair` | Pair | linked | [A109303](https://oeis.org/A109303) | No | Candidate complement of distinct digit numbers; verify offset. |
| `pairedbook` | Paired Bookends | no suitable match | — | No | The positions and outside digits matter in addition to the equalities. Starts 1100, 1122, 1133, 1144, … |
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
| `pentomino` | Pentomino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `per3` | Persistent | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `per5` | Tenacious | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `per7` | Relentless | linked | [A003001](https://oeis.org/A003001) | No | Related: multiplicative persistence records, not membership threshold. |
| `perfect` | Perfect Number | exact | [A000396](https://oeis.org/A000396) | Yes | Full in-range set checked (4 terms, baked count agrees). |
| `perfectportrait` | Perfect Portrait | linked | [A062237](https://oeis.org/A062237) | No | Related only: this entry allows zero product and only sum-first order. Game requires positive product and either order; all ten in-range witnesses verified. |
| `perpetualmotion` | Perpetual Motion | linked | [A071160](https://oeis.org/A071160) | No | Related siteswap entry. No equivalence established for the no-rest and single-cycle tests. |
| `phi` | Golden Ratio | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `phi4` | Golden Ratio Slice (4) | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `phi5` | Golden Ratio Slice (5) | linked | [A001622](https://oeis.org/A001622) | No | Decimal expansion reference. |
| `pi` | Pi | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi3` | Pi Slice (3) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi4` | Pi Slice (4) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pi5` | Pi Slice (5) | linked | [A000796](https://oeis.org/A000796) | No | Decimal expansion reference, not membership. |
| `pitchshiftecho` | Pitch-shifted Echo | no suitable match | — | No | No equivalent entry established for this test. Four or six digits; every corresponding digit in the two halves differs by the same nonzero signed amount. Starts 1021, 1032, 1043, 1054, … |
| `pocket` | Pocket Mirror | linked | [A002113](https://oeis.org/A002113) | No | Only a four- or five-digit substring must be palindromic. |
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
| `poweranagram10` | 10th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 1042, 1204, 1240, 1402, … |
| `poweranagram11` | 11th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 2084, 2408, 2480, 2804, … |
| `poweranagram12` | 12th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 4069, 4609, 4690, 4906, … |
| `poweranagram13` | 13th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 1289, 1298, 1829, 1892, … |
| `poweranagram14` | 14th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 13468, 13486, 13648, 13684, … |
| `poweranagram15` | 15th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 23678, 23687, 23768, 23786, … |
| `poweranagram16` | 16th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 35566, 35656, 35665, 36556, … |
| `poweranagram17` | 17th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 101237, 101273, 101327, 101372, … |
| `poweranagram18` | 18th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 122446, 122464, 122644, 124246, … |
| `poweranagram19` | 19th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 224588, 224858, 224885, 225488, … |
| `poweranagram4` | 4th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 18, 61, 256, 265, … |
| `poweranagram5` | 5th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 23, 234, 324, 342, … |
| `poweranagram6` | 6th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 46, 279, 297, 792, … |
| `poweranagram7` | 7th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 182, 218, 281, 812, … |
| `poweranagram8` | 8th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 265, 526, 562, 625, … |
| `poweranagram9` | 9th Power Anagram | no suitable match | — | No | Requires a different arrangement, fixed exponent and no leading zero. No equivalent permutation sequence confirmed. Starts 125, 152, 215, 251, … |
| `powerdifference` | Difference of Like Powers | no suitable match | — | No | No equivalent entry established for this test. Of the form nᵏ − cᵏ for integers n > c ≥ 1 and k ≥ 3. Starts 7, 15, 19, 26, … |
| `powerequation` | Power Equation | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 224, 238, 329, 2416, … |
| `powerful` | Powerful Number | exact | [A001694](https://oeis.org/A001694) | Yes | Initial distinct membership checked through 125 (17 badge terms). |
| `powersum10` | Sum of 10th Powers | missing boundary | [A004802](https://oeis.org/A004802) | No | OEIS also includes 2 (both bases equal 1). All 5 remaining in-range terms agree. |
| `powersum11` | Sum of 11th Powers | missing boundary | [A004813](https://oeis.org/A004813) | No | OEIS also includes 2 (both bases equal 1). All 5 remaining in-range terms agree. |
| `powersum12` | Sum of 12th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 4097, 8192, 531442, 535537. |
| `powersum13` | Sum of 13th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 8193, 16384. |
| `powersum14` | Sum of 14th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 16385, 32768. |
| `powersum15` | Sum of 15th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 32769, 65536. |
| `powersum16` | Sum of 16th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 65537, 131072. |
| `powersum17` | Sum of 17th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 131073, 262144. |
| `powersum18` | Sum of 18th Powers | no suitable match | — | No | No matching fixed exponent entry confirmed. Positive equal bases are allowed but 1 + 1 is excluded. Starts 262145, 524288. |
| `powersum4` | Sum of 4th Powers | missing boundary | [A003336](https://oeis.org/A003336) | No | OEIS also includes 2 (both bases equal 1). Next 47 terms agree. |
| `powersum5` | Sum of 5th Powers | missing boundary | [A003347](https://oeis.org/A003347) | No | OEIS also includes 2 (both bases equal 1). Next 42 terms agree. |
| `powersum6` | Sum of 6th Powers | missing boundary | [A003358](https://oeis.org/A003358) | No | OEIS also includes 2 (both bases equal 1). Next 35 terms agree. |
| `powersum7` | Sum of 7th Powers | missing boundary | [A003369](https://oeis.org/A003369) | No | OEIS also includes 2 (both bases equal 1). All 25 remaining in-range terms agree. |
| `powersum8` | Sum of 8th Powers | missing boundary | [A003380](https://oeis.org/A003380) | No | OEIS also includes 2 (both bases equal 1). All 14 remaining in-range terms agree. |
| `powersum9` | Sum of 9th Powers | missing boundary | [A003391](https://oeis.org/A003391) | No | OEIS also includes 2 (both bases equal 1). All 9 remaining in-range terms agree. |
| `ppower` | Prime Power | exact | [A246547](https://oeis.org/A246547) | Yes | Initial distinct membership checked through 256 (16 badge terms). |
| `practical` | Practical Number | exact | [A005153](https://oeis.org/A005153) | Yes | Initial distinct membership checked through 48 (17 badge terms). |
| `primarypseudo` | Primary Pseudoperfect | exact | [A054377](https://oeis.org/A054377) | Yes | Full in-range set checked (5 terms, baked count agrees). Published OEIS prefix contains all in-range terms; both exclude 1. |
| `prime` | Prime Number | exact | [A000040](https://oeis.org/A000040) | Yes | Initial distinct membership checked through 71 (20 badge terms). |
| `primeassembly` | Prime Assembly | no suitable match | — | No | Game-specific threshold on distinct prime permutations, counting the original when prime. Starts 102379, 102397, 102739, 102793, … |
| `primeconvention` | Prime Convention | no suitable match | — | No | Game-specific threshold on distinct prime permutations, counting the original when prime. Starts 103789, 103798, 103879, 103897, … |
| `primedig` | Prime Digits | linked | [A046034](https://oeis.org/A046034) | No | Candidate digit alphabet; check title/terms. |
| `primelegion` | Prime Legion | no suitable match | — | No | Game-specific threshold on distinct prime permutations, counting the original when prime. Starts 123479, 123497, 123749, 123794, … |
| `primemosaic` | Prime Mosaic | no suitable match | — | No | No equivalent entry established for this test. Splits into three distinct two-digit primes. Starts 111317, 111319, 111323, 111329, … |
| `primepermutations` | Prime Permutations | no suitable match | — | No | Game-specific threshold on distinct prime permutations, counting the original when prime. Starts 101237, 101239, 101267, 101273, … |
| `primesum` | Prime Sum | exact | [A007504](https://oeis.org/A007504) | Yes | Initial distinct membership checked through 381 (16 badge terms). |
| `primesupreme` | Prime Supreme | no suitable match | — | No | Game-specific threshold on distinct prime permutations, counting the original when prime. Starts 123479, 123497, 123749, 123794, … |
| `primitivepyth` | Primitive Pythagorean | linked | [A008846](https://oeis.org/A008846) | No | Primitive hypotenuse set; verify offset (1) and terms. |
| `primorial` | Primorial | exact | [A002110](https://oeis.org/A002110) | Yes | Full in-range set checked (8 terms, baked count agrees). Products of consecutive primes starting at 2. |
| `pronic` | Pronic Number | exact | [A002378](https://oeis.org/A002378) | Yes | Full in-range set checked (1000 terms, baked count agrees). Closed-form sequence. |
| `purehue` | Pure Hue | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `pyth` | Pythagorean | exact | [A009003](https://oeis.org/A009003) | Yes | Checked initial membership through 50 (18 terms). OEIS hypotenuse numbers; positive integers divisible by some prime 1 mod 4. |
| `pythtriple` | Pythagorean Triple | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 345, 435, 3045, 3405, … |
| `quarter` | Quarter-Century | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 25, 125, 225, 325, … |
| `quartet` | Quartet | exact | [A031969](https://oeis.org/A031969) | Yes | First 43 terms agree. |
| `readablebytes` | Readable Bytes | no suitable match | — | No | No equivalent entry established for this test. Its big-endian binary representation, padded to whole bytes, decodes entirely to printable ASCII (including spaces). Starts 32, 33, 34, 35, … |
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
| `repdigitfactor` | Repdigit Factor | linked | [A083118](https://oeis.org/A083118) | No | Opposite polarity. The entry lists positive nondivisors. The game includes zero. This badge also caps the witness at six digits. |
| `repdigitunlimited` | Repdigit Factor (Any Length) | linked | [A083118](https://oeis.org/A083118) | No | Opposite polarity. The entry lists positive nondivisors. The game includes zero. |
| `reptend` | Full Reptend Prime | exact | [A001913](https://oeis.org/A001913) | Yes | Initial distinct membership checked through 131 (12 badge terms). |
| `repunit` | Repunit | exact | [A002275](https://oeis.org/A002275) | Yes | Full in-range set checked (6 terms, baked count agrees). |
| `returnaddress` | Return Address | not looked at | — | No | Added in v54. Sequence review pending. |
| `revdiv` | Reverse Divisible | exact | [A031877](https://oeis.org/A031877) | Yes | All 6 in-range terms agree. |
| `reverseengineer` | Reverse Engineer | exact | [A008919](https://oeis.org/A008919) | Yes | All 6 in-range terms agree. |
| `rhyme` | Rhyme | no suitable match | — | No | No equivalent entry established for this test. The same 2-3 digit chunk appears twice without overlap. Starts 1010, 1111, 1212, 1313, … |
| `rightangle` | Right Angle | no suitable match | — | No | The decimal split and its admissible components matter. Listing the underlying mathematical objects is insufficient. Starts 34, 43, 68, 86, … |
| `roller` | Rollercoaster | linked | [A152054](https://oeis.org/A152054) | No | Being bouncy only requires both directions. It does not require alternating steps. |
| `romanmirror` | Roman Mirror | exact | [A078715](https://oeis.org/A078715) | Yes | All 18 in-range terms agree. |
| `root2` | Root Two | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `root24` | Root Two Slice (4) | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `root25` | Root Two Slice (5) | linked | [A002193](https://oeis.org/A002193) | No | Decimal expansion reference. |
| `rotdiv` | Turntable | no suitable match | — | No | No equivalent entry established for this test. For a positive roll, rotating the digits one place left or right gives a different multiple of the roll. A leading zero in the result is dropped. Starts 102564, 128205, 142857, 153846, … |
| `rough` | Rough Number | no suitable match | — | No | No equivalent entry established for this test. Greater than 1, with every prime factor at least 100. Starts 101, 103, 107, 109, … |
| `royal` | Royal Flush | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 56789, 156789, 256789, 356789, … |
| `run3` | Contiguous Trips | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 111, 222, 333, 444, … |
| `run4` | Contiguous Quads | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 1111, 2222, 3333, 4444, … |
| `run5` | Contiguous Fives | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 11111, 22222, 33333, 44444, … |
| `run6` | Contiguous Sixes | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 111111, 222222, 333333, 444444, … |
| `safe` | Safe Prime | exact | [A005385](https://oeis.org/A005385) | Yes | Initial distinct membership checked through 227 (11 badge terms). |
| `sandwich` | Sandwich | no suitable match | — | No | First and last positions determine the test. Adjacent-digit or sorted-digit variants differ. Starts 101, 121, 131, 141, … |
| `scramble` | Scramble | missing boundary | [A215014](https://oeis.org/A215014) | No | OEIS also includes 0–9. Next 58 terms agree. |
| `secondbite` | Second Bite | not looked at | — | No | Added in v54. Sequence review pending. |
| `selfexpression` | Self-Expression | exact | [A080035](https://oeis.org/A080035) | Yes | Complete published orderly Friedman enumeration through six digits, all 648 witnesses independently verified; exact map in game. |
| `semi` | Semiprime | exact | [A001358](https://oeis.org/A001358) | Yes | Initial distinct membership checked through 49 (17 badge terms). |
| `semicent` | Semi-Century | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 50, 150, 250, 350, … |
| `semiclean` | Semi-Clean | exact | [A017329](https://oeis.org/A017329) | Yes | First 54 terms agree. |
| `semieon` | Semi-Eon | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 50000, 150000, 250000, 350000, … |
| `semiepoch` | Semi-Epoch | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 5000, 15000, 25000, 35000, … |
| `semimill` | Semi-Millennium | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 500, 1500, 2500, 3500, … |
| `seq3` | Sequence (3) | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 123, 210, 234, 321, … |
| `seq4` | Sequence (4) | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 1234, 2345, 3210, 3456, … |
| `seq6` | Sequence (6) | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 123456, 234567, 345678, 456789, … |
| `sexy` | Sexy Prime | exact | [A136207](https://oeis.org/A136207) | Yes | Initial distinct membership checked through 337 (57 terms). Published OEIS prefix and equivalent definition. |
| `sflush` | Straight Flush | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 13579, 86420, 97531, 102468, … |
| `slopes` | Slopes | exact | [A009996](https://oeis.org/A009996) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 8002. |
| `smith` | Smith Number | exact | [A006753](https://oeis.org/A006753) | Yes | Initial distinct membership checked through 378 (15 badge terms). |
| `snake` | Snake Eyes | no suitable match | — | No | No equivalent entry established for this test. Exactly two 1s and no other repeated digit. Starts 11, 101, 110, 112, … |
| `sophie` | Sophie Germain Prime | exact | [A005384](https://oeis.org/A005384) | Yes | Initial distinct membership checked through 131 (12 badge terms). |
| `sphenic` | Sphenic | exact | [A007304](https://oeis.org/A007304) | Yes | Initial distinct membership checked through 165 (13 badge terms). |
| `spy` | Spy Number | linked | [A034710](https://oeis.org/A034710) | No | Game adds 0; positive OEIS sequence, not a missing-boundary case. |
| `sqdig` | Square Digits | exact | [A046030](https://oeis.org/A046030) | Yes | Checked initial membership through 109 (20 terms). OEIS digits that are squares. |
| `sqfree` | Square-Free | exact | [A005117](https://oeis.org/A005117) | Yes | Initial distinct membership checked through 30 (19 badge terms). |
| `sqprod` | Square Product | linked | [A062371](https://oeis.org/A062371) | No | Related: OEIS ignores zeros in product, game excludes zeros; find exact nonzero-product entry. |
| `sqtwice` | Twice Squared | linked | [A025426](https://oeis.org/A025426) | No | Candidate numbers expressible as two squares in multiple ways; verify positive/unordered convention. |
| `squareanagram` | Square Anagram | linked | [A235993](https://oeis.org/A235993) | No | The entry accepts an unchanged number. The game requires a different rearrangement. |
| `squarepyramidal` | Square Pyramidal Number | exact | [A000330](https://oeis.org/A000330) | Yes | 144 distinct values after restoring the missing initial terms to the previously checked sequence. Index starts at zero. |
| `starnumber` | Star Number | exact | [A003154](https://oeis.org/A003154) | Yes | Full in-range set checked (408 terms, baked count agrees). Closed-form sequence. |
| `steps` | Steps | exact | [A009994](https://oeis.org/A009994) | Yes | Prior mathematical membership check plus newly included 0–9; new boundary predicates tested. Calibrated count after extension: 5005. |
| `straight` | Straight | no suitable match | — | No | The admissible block lengths, directions and positions are part of the predicate. Starts 12345, 23456, 34567, 43210, … |
| `strobo` | Strobogrammatic | exact | [A000787](https://oeis.org/A000787) | Yes | Initial distinct membership checked through 16191 (47 badge terms). OEIS published prefix, 6↔9. |
| `strobo7seg` | Seven-Segment Strobogrammatic | exact | [A018846](https://oeis.org/A018846) | Yes | Initial distinct membership checked through 2882 (54 badge terms). OEIS published prefix, calculator digits. |
| `subfactorial` | Subfactorial | missing boundary | [A000166](https://oeis.org/A000166) | No | Full in-range set checked (8 terms, baked count agrees). OEIS-only: 0. !1=0; !0=!2=1. |
| `sumpairs` | Sum Pairs | no suitable match | — | No | No equivalent entry established for this test. Digits mirrored across the middle always add to the same total (4+ digits). Starts 1010, 1021, 1032, 1043, … |
| `super` | Superabundant | exact | [A004394](https://oeis.org/A004394) | Yes | Initial distinct membership checked through 840 (15 badge terms). |
| `tau` | Tau | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `tau4` | Tau Slice (4) | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `tau5` | Tau Slice (5) | linked | [A019692](https://oeis.org/A019692) | No | Decimal expansion reference. |
| `taxi` | Taxicab | exact | [A001235](https://oeis.org/A001235) | Yes | Initial distinct membership checked through 65728 (10 badge terms). |
| `tenner` | Perfect Ten | exact | [A052224](https://oeis.org/A052224) | Yes | First 54 terms agree. |
| `terminating` | Terminating Decimal | exact | [A003592](https://oeis.org/A003592) | Yes | Initial distinct membership checked through 128 (17 badge terms). |
| `tern01` | Ternary 0/1 | exact | [A005836](https://oeis.org/A005836) | Yes | Full in-range set checked (8192 terms, baked count agrees). Binary digits interpreted in base 3. |
| `ternbalance` | Ternary Balance | exact | [A049354](https://oeis.org/A049354) | Yes | First 53 terms agree. |
| `tetra` | Tetrahedral | exact | [A000292](https://oeis.org/A000292) | Yes | Full in-range set checked (181 terms, baked count agrees). Closed-form sequence. |
| `tetromino` | Tetromino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `threefactors` | Consecutive Integer Product | missing boundary | [A007531](https://oeis.org/A007531) | No | Full in-range set checked (99 terms, baked count agrees). OEIS-only: 0. Three consecutive nonnegative integers. |
| `threepair` | Three Pair | linked | [A291269](https://oeis.org/A291269) | No | The entry specifies exactly two pairs. The game uses minimum frequencies for distinct digits. |
| `threeq` | Three-Quarter Century | no suitable match | — | No | Specific decimal suffix. Containing the string anywhere would be broader. Starts 75, 175, 275, 375, … |
| `totsq` | Totient Square | exact | [A039770](https://oeis.org/A039770) | Yes | Initial distinct membership checked through 505 (56 terms). Published OEIS prefix and equivalent definition. |
| `tri` | Triangular | exact | [A000217](https://oeis.org/A000217) | Yes | Full in-range set checked (1414 terms, baked count agrees). Closed-form sequence. |
| `tribonacci` | Tribonacci Number | exact | [A000073](https://oeis.org/A000073) | Yes | Full in-range set checked (24 terms, baked count agrees). Index shift does not change distinct values. |
| `trimorphic` | Trimorphic Number | exact | [A033819](https://oeis.org/A033819) | Yes | Initial distinct membership checked through 249 (15 badge terms). |
| `trinity` | Trinity | exact | [A031962](https://oeis.org/A031962) | Yes | First 52 terms agree. |
| `triomino` | Triomino | linked | [A165197](https://oeis.org/A165197) | No | The diagonal coding agrees. OEIS selects canonical shapes while the game accepts placements of a fixed size. |
| `turtle` | Turtle | linked | [A376425](https://oeis.org/A376425) | No | The entry uses differences modulo ten, so it allows 90. The game does not. |
| `twin` | Twin Prime | exact | [A001097](https://oeis.org/A001097) | Yes | Initial distinct membership checked through 181 (25 terms). Published OEIS prefix and equivalent definition. |
| `twinsand` | Twin Sandwich | linked | [A014574](https://oeis.org/A014574) | No | Candidate twin-prime means; verify sequence including 4. |
| `twopair` | Two Pair | linked | [A291269](https://oeis.org/A291269) | No | The entry specifies exactly two pairs. The game uses minimum frequencies for distinct digits. |
| `twotriples` | Two Triples | no suitable match | — | No | No equivalent entry established for this test. Two different digits, each appearing exactly three times. Starts 100011, 100101, 100110, 101001, … |
| `unearthedfossil` | Unearthed Fossil | no suitable match | — | No | No equivalent entry established for this test. A perfect square containing its square root before the end, with a root of at least two digits. Starts 100, 2500, 3600, 10000, … |
| `unicodesoul` | Unicode Soul | no suitable match | — | No | Game-specific construction, threshold, curated alphabet or presentation convention. No sufficiently specific mathematical entry identified in this pass; revisit if a matching sequence is found. |
| `valley` | Valley | exact | [A183086](https://oeis.org/A183086) | Yes | First 60 terms agree. |
| `vampire` | Vampire Number | exact | [A014575](https://oeis.org/A014575) | Yes | Initial distinct membership checked through 105210 (10 badge terms). |
| `veryabundant` | Highly Abundant | linked | [A023196](https://oeis.org/A023196) | No | Candidate sigma(n)>=3n; confirm threshold and offset. |
| `void` | Void | exact | [A052382](https://oeis.org/A052382) | Yes | Initial distinct membership checked through 29 (27 terms). Positive integers with no decimal zero. |
| `void2` | Deep Void | linked | [A044332](https://oeis.org/A044332) | No | The entry requires 00 in n but not in n−1. The badge also accepts 1001. |
| `void3` | Deep Void (3) | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 1000, 2000, 3000, 4000, … |
| `void4` | Deep Void (4) | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 10000, 20000, 30000, 40000, … |
| `void5` | Deep Void (5) | no suitable match | — | No | An uninterrupted substring of the required length is essential. Frequency alone is insufficient. Starts 100000, 200000, 300000, 400000, … |
| `waterfall` | Waterfall | missing boundary | [A138142](https://oeis.org/A138142) | No | OEIS also includes 0–9. All 35 remaining in-range terms agree. |
| `weird` | Weird Number | exact | [A006037](https://oeis.org/A006037) | Yes | Initial distinct membership checked through 10570 (9 badge terms). |
| `wilson` | Wilson Prime | exact | [A007540](https://oeis.org/A007540) | Yes | Full in-range set checked (3 terms, baked count agrees). Three known terms; no further term in game range. |
| `zipper` | Zipper | linked | [A046075](https://oeis.org/A046075) | No | The entry excludes two-digit alternations such as 12. |
| `zuckerman` | Zuckerman Number | exact | [A007602](https://oeis.org/A007602) | Yes | Prior mathematical membership check plus newly included 1–9; new boundary predicates tested. Calibrated count after extension: 476. |

See [boundary extensions and proposed supersessions](oeis-boundary-proposals.md) for design discussion. Keep the badge definition, OEIS metadata, and scoring review independent.
