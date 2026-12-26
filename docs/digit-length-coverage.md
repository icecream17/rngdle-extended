# Digit-length coverage inventory (v58 audit; v59 implementation)

**Later decision (v65):** Contiguous Sixes → Six Digits remains guaranteed indirectly through Balanced Pairs; the old direct edge is removed. The original v58/v59 inventory below is historical. See [whole-library review](supersession-audit-v64.md).

Audit of all 519 actual badge predicates over all 1,000,000 rolls. Exclude the six length badges themselves. Every badge has a validated example; a badge whose exact count exceeds the size of its example's length bucket cannot be length-exclusive. Check the remaining 297 candidates exhaustively for members outside that bucket, then recount each survivor and evaluate the actual earned conditional/witness/family graph and score on every match. 91 badge predicates imply precisely one digit length within this range, 86 ordinary and 5 hidden (hidden names and witnesses omitted). Counts and assessments in the table are the historical v58 audit; implementation status is recorded below.

## Recommendations and judgment

- **Strong structural candidates (14)**: Prime Mosaic, Balanced Pairs, Interleaved Sequence, Polydivisible (6), Sequence (6), Contiguous Sixes, Three Pair, Contiguous Three Pair, Two Triples, Two Contiguous Triples, Framed Quad, Framed Double, Digit Symphony, Rollercoaster. These either explicitly partition/use all six positions or require at least six positions. Two Contiguous Triples already strictly covers Two Triples, so 13 new direct edges suffice if adopted together. Contiguous Three Pair may have repeated pair values, so it needs its own direct edge.
- All 154,538 distinct current rolls in the union of these 14 predicates currently receive the 111 EP for Six Digits. If all 14 are approved, this is a small but real scoring change. The first six Consider badges (excluding Hello) raise the union to 155,672.
- **Consider**: Deep Void (5), Eon (a nonzero leading digit plus five zeros), Heavier and Heaviest (digit sum above the five-digit maximum), Colossal and Maximum (numeric upper-range threshold). Hello also requires six positions because the substring 07734 cannot be a canonical leading substring. These are less central to the properties.
- Prime Permutations and its four tiers all happen to require six digits in this range; at most four choices of final prime digit times 4! = 96 possible distinct five-digit arrangements (fewer if there are repeated digits); therefore the tiers requiring at least 100 prime permutations have a direct combinatorial length bound. The base tier's exclusivity is verified exhaustively: an independent sieve of all five-digit primes grouped by digit multiset gives a maximum of 39 (signature 13789), below its threshold of 50. This is a finite exact result, not the same as an elementary structural bound. If accepted as a length cover, use the broad base family edge where valid rather than redundant tier edges. Binary Rainbow needs at least 18 binary digits, so six decimal digits; Pangram requires five distinct hex letters, with minimum 0xABCDE. These are meaningful size consequences but secondary to their actual representation.
- Exact singleton numbers or exact references, powers/anagrams, Collatz thresholds, byte encodings, and other finite-range or alternate-representation coincidences do not automatically deserve covers. Bit already strictly covers Single Digit. Zero and One have the length EP suppressed independently by Bit.
- No new length edges were added in v58. The three candidate categories were approved and implemented in v59 (see below). Retain Zipper → Even Spacing (Absolute); remove only its displayed rationale.

## All ordinary matches

Matches: exact badge predicate count. Paid: matches where its digit-length badge still contributes EP in v58 (before any new edges). Path: matches where this badge already has an earned graph path to its length badge. A row is a mathematical implication *within* the 0–999999 universe, not necessarily an appropriate supersession. See `node tools/audit-digit-length-coverage.mjs` to reproduce the inventory.

| Digits | Badge | Matches | Paid | Path | Assessment |
|---:|---|---:|---:|---:|---|
| 1 | [Zero](https://icecream17.github.io/rngdle-extended/#collection/dig0) | 1 | 0 | 0 | Already suppressed by Bit |
| 1 | [One](https://icecream17.github.io/rngdle-extended/#collection/dig1) | 1 | 0 | 0 | Already suppressed by Bit |
| 1 | [Two](https://icecream17.github.io/rngdle-extended/#collection/dig2) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Three](https://icecream17.github.io/rngdle-extended/#collection/dig3) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Four](https://icecream17.github.io/rngdle-extended/#collection/dig4) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Five](https://icecream17.github.io/rngdle-extended/#collection/dig5) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Six](https://icecream17.github.io/rngdle-extended/#collection/dig6) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Seven](https://icecream17.github.io/rngdle-extended/#collection/dig7) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Eight](https://icecream17.github.io/rngdle-extended/#collection/dig8) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Nine](https://icecream17.github.io/rngdle-extended/#collection/dig9) | 1 | 1 | 0 | Exact singleton/reference |
| 1 | [Bit](https://icecream17.github.io/rngdle-extended/#collection/idempotent) | 2 | 0 | 2 | Already covered |
| 2 | [Exact Unlucky](https://icecream17.github.io/rngdle-extended/#collection/refx13) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact 9+10; Blackjack](https://icecream17.github.io/rngdle-extended/#collection/refx21) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact Miku](https://icecream17.github.io/rngdle-extended/#collection/refx39) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact Meaning](https://icecream17.github.io/rngdle-extended/#collection/refx42) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact Area](https://icecream17.github.io/rngdle-extended/#collection/refx51) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact Six-Seven](https://icecream17.github.io/rngdle-extended/#collection/refx67) | 1 | 1 | 0 | Exact singleton/reference |
| 2 | [Exact Nice](https://icecream17.github.io/rngdle-extended/#collection/refx69) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Base 4 Staircase](https://icecream17.github.io/rngdle-extended/#collection/basestep4) | 1 | 1 | 0 | Range or representation-specific |
| 3 | [Exact Integer limits](https://icecream17.github.io/rngdle-extended/#collection/refx255) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Absolute zero](https://icecream17.github.io/rngdle-extended/#collection/refx273) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact No-Scope](https://icecream17.github.io/rngdle-extended/#collection/refx360) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Error](https://icecream17.github.io/rngdle-extended/#collection/refx404) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Botanist](https://icecream17.github.io/rngdle-extended/#collection/refx420) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Fahrenheit](https://icecream17.github.io/rngdle-extended/#collection/refx451) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Devil](https://icecream17.github.io/rngdle-extended/#collection/refx666) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact WYSI](https://icecream17.github.io/rngdle-extended/#collection/refx727) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Jackpot](https://icecream17.github.io/rngdle-extended/#collection/refx777) | 1 | 1 | 0 | Exact singleton/reference |
| 3 | [Exact Emergency](https://icecream17.github.io/rngdle-extended/#collection/refx911) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [13th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram13) | 23 | 23 | 0 | Range or representation-specific |
| 4 | [Exact Leet](https://icecream17.github.io/rngdle-extended/#collection/refx1337) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Ramanujan number](https://icecream17.github.io/rngdle-extended/#collection/refx1729) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Year of Love / Moon Landing](https://icecream17.github.io/rngdle-extended/#collection/refx1969) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Big Brother](https://icecream17.github.io/rngdle-extended/#collection/refx1984) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Y2K](https://icecream17.github.io/rngdle-extended/#collection/refx2000) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Mobile game](https://icecream17.github.io/rngdle-extended/#collection/refx2048) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Boob](https://icecream17.github.io/rngdle-extended/#collection/refx8008) | 1 | 1 | 0 | Exact singleton/reference |
| 4 | [Exact Over 9000](https://icecream17.github.io/rngdle-extended/#collection/refx9001) | 1 | 1 | 0 | Exact singleton/reference |
| 5 | [Meaningful Bytes](https://icecream17.github.io/rngdle-extended/#collection/meaningfulbytes) | 400 | 400 | 0 | Range or representation-specific |
| 5 | [14th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram14) | 119 | 119 | 0 | Range or representation-specific |
| 5 | [15th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram15) | 119 | 119 | 0 | Range or representation-specific |
| 5 | [16th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram16) | 29 | 29 | 0 | Range or representation-specific |
| 5 | [Sum of 14th Powers](https://icecream17.github.io/rngdle-extended/#collection/powersum14) | 2 | 2 | 0 | Range or representation-specific |
| 5 | [Sum of 15th Powers](https://icecream17.github.io/rngdle-extended/#collection/powersum15) | 2 | 2 | 0 | Range or representation-specific |
| 5 | [Exact Funny Numbers](https://icecream17.github.io/rngdle-extended/#collection/refx42069) | 1 | 1 | 0 | Exact singleton/reference |
| 5 | [Exact Funny Numbers](https://icecream17.github.io/rngdle-extended/#collection/refx69420) | 1 | 1 | 0 | Exact singleton/reference |
| 5 | [Unicode Soul](https://icecream17.github.io/rngdle-extended/#collection/unicodesoul) | 1821 | 1821 | 0 | Range or representation-specific |
| 6 | [Balanced Pairs](https://icecream17.github.io/rngdle-extended/#collection/balancedpairs) | 4665 | 4665 | 0 | Recommend |
| 6 | [Binary Rainbow](https://icecream17.github.io/rngdle-extended/#collection/binaryrainbow) | 18548 | 18548 | 0 | Secondary size consequence |
| 6 | [Collatz (400+)](https://icecream17.github.io/rngdle-extended/#collection/collatz400) | 101 | 101 | 0 | Range or representation-specific |
| 6 | [Collatz (500+)](https://icecream17.github.io/rngdle-extended/#collection/collatz500) | 4 | 4 | 0 | Range or representation-specific |
| 6 | [Colossal](https://icecream17.github.io/rngdle-extended/#collection/colossal) | 999 | 999 | 0 | Consider |
| 6 | [Contiguous Three Pair](https://icecream17.github.io/rngdle-extended/#collection/cthreepair) | 729 | 729 | 0 | Recommend |
| 6 | [Two Contiguous Triples](https://icecream17.github.io/rngdle-extended/#collection/ctwotriples) | 81 | 81 | 0 | Recommend |
| 6 | [Digit Symphony](https://icecream17.github.io/rngdle-extended/#collection/digitsymphony) | 15250 | 15250 | 0 | Recommend |
| 6 | [Eon](https://icecream17.github.io/rngdle-extended/#collection/eon) | 9 | 9 | 0 | Consider |
| 6 | [Framed Quad](https://icecream17.github.io/rngdle-extended/#collection/framed4) | 729 | 729 | 0 | Recommend |
| 6 | [Framed Double](https://icecream17.github.io/rngdle-extended/#collection/frameddouble) | 6561 | 6561 | 0 | Recommend |
| 6 | [Heavier](https://icecream17.github.io/rngdle-extended/#collection/heavier) | 210 | 210 | 0 | Consider |
| 6 | [Heaviest](https://icecream17.github.io/rngdle-extended/#collection/heaviest) | 1 | 1 | 0 | Consider |
| 6 | [Interleaved Sequence](https://icecream17.github.io/rngdle-extended/#collection/interleavedseq) | 240 | 240 | 0 | Recommend |
| 6 | [Light Mode](https://icecream17.github.io/rngdle-extended/#collection/lightmode) | 7428 | 7428 | 0 | Range or representation-specific |
| 6 | [Long Name](https://icecream17.github.io/rngdle-extended/#collection/longname) | 6237 | 6237 | 0 | Range or representation-specific |
| 6 | [Maximum](https://icecream17.github.io/rngdle-extended/#collection/maximum) | 1 | 1 | 0 | Consider |
| 6 | [Pangram](https://icecream17.github.io/rngdle-extended/#collection/multilingual) | 600 | 600 | 0 | Secondary size consequence |
| 6 | [Polydivisible (6)](https://icecream17.github.io/rngdle-extended/#collection/polydiv6) | 1200 | 1200 | 0 | Recommend |
| 6 | [17th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram17) | 299 | 299 | 0 | Range or representation-specific |
| 6 | [18th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram18) | 179 | 179 | 0 | Range or representation-specific |
| 6 | [19th Power Anagram](https://icecream17.github.io/rngdle-extended/#collection/poweranagram19) | 179 | 179 | 0 | Range or representation-specific |
| 6 | [Sum of 17th Powers](https://icecream17.github.io/rngdle-extended/#collection/powersum17) | 2 | 2 | 0 | Range or representation-specific |
| 6 | [Sum of 18th Powers](https://icecream17.github.io/rngdle-extended/#collection/powersum18) | 2 | 2 | 0 | Range or representation-specific |
| 6 | [Prime Assembly](https://icecream17.github.io/rngdle-extended/#collection/primeassembly) | 20760 | 20760 | 0 | Secondary size consequence |
| 6 | [Prime Convention](https://icecream17.github.io/rngdle-extended/#collection/primeconvention) | 6360 | 6360 | 0 | Secondary size consequence |
| 6 | [Prime Legion](https://icecream17.github.io/rngdle-extended/#collection/primelegion) | 1440 | 1440 | 0 | Secondary size consequence |
| 6 | [Prime Mosaic](https://icecream17.github.io/rngdle-extended/#collection/primemosaic) | 7980 | 7980 | 0 | Recommend |
| 6 | [Prime Permutations](https://icecream17.github.io/rngdle-extended/#collection/primepermutations) | 150660 | 150660 | 0 | Secondary size consequence |
| 6 | [Prime Supreme](https://icecream17.github.io/rngdle-extended/#collection/primesupreme) | 720 | 720 | 0 | Secondary size consequence |
| 6 | [Hello](https://icecream17.github.io/rngdle-extended/#collection/refc07734) | 9 | 9 | 0 | Consider |
| 6 | [Exact Speed of Light](https://icecream17.github.io/rngdle-extended/#collection/refx299792) | 1 | 1 | 0 | Exact singleton/reference |
| 6 | [Rollercoaster](https://icecream17.github.io/rngdle-extended/#collection/roller) | 114381 | 114381 | 0 | Recommend |
| 6 | [Turntable](https://icecream17.github.io/rngdle-extended/#collection/rotdiv) | 8 | 8 | 0 | Range or representation-specific |
| 6 | [Contiguous Sixes](https://icecream17.github.io/rngdle-extended/#collection/run6) | 9 | 9 | 0 | Recommend |
| 6 | [Sequence (6)](https://icecream17.github.io/rngdle-extended/#collection/seq6) | 9 | 9 | 0 | Recommend |
| 6 | [Three Pair](https://icecream17.github.io/rngdle-extended/#collection/threepair) | 9720 | 9720 | 0 | Recommend |
| 6 | [Two Triples](https://icecream17.github.io/rngdle-extended/#collection/twotriples) | 810 | 810 | 0 | Recommend |
| 6 | [Deep Void (5)](https://icecream17.github.io/rngdle-extended/#collection/void5) | 9 | 9 | 0 | Consider |

## v59 implemented — 2026-12-18

The author approved all Recommend, Consider and Secondary size consequence candidates: 28 badges. All cover Six Digits through 20 added strict edges or eight verified active indirect paths. Exact predicates and rarity/EP per badge remain unchanged.

- Direct: Prime Mosaic, Balanced Pairs, Interleaved Sequence, Polydivisible (6), Sequence (6), Contiguous Sixes, Three Pair, Contiguous Three Pair, Two Triples, Framed Quad, Framed Double, Digit Symphony, Rollercoaster, Eon, Heavier, Colossal, Hello, Binary Rainbow, Pangram, Prime Permutations.
- Indirect: Two Contiguous Triples → Two Triples; Deep Void (5) → Eon (equal-count same family, declaration order gives Deep Void priority); Heaviest → Heavier; Maximum → Heaviest → Heavier; the four higher Prime Permutations tiers → Prime Permutations. The existing game guarantees activation of these paths on each match. Eon is the direct edge precisely because Deep Void (5) precedes it and both coincide in the current roll range.
- All 20 direct edges have at least one witness where omitting just that edge loses attribution from the source to Six Digits. `node tools/test-digit-length-coverage.mjs` verifies all 28 complete memberships, active paths, necessity, and the exact union. No new edges for the other categories or hidden badges.
- Exactly 291,195 rolls lose 111 EP each, with unchanged badge counts and cap. The complete rank histogram and public percentiles were regenerated; ten changed score shards are pinned and read back, two unchanged shards reused. Six Digits is still discovered when covered. Its Collection example was refreshed from 100001 to a paying 100010. The Rare public example was replaced with 100102 because its previous example crossed the revised tier boundary.
- New explanatory text is limited to the less obvious Binary Rainbow, Pangram, Prime Permutations, Heavier, and Hello implications. The prior Zipper explanation stays removed.

See [v59 release report](rank-release-v59-45d53d1b37e9.json). The table above retains the original v58 payout and path audit, not new v59 counts of paid length EP.
