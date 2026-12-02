# Reference migration audit — review gate

Final placement review is complete; live gameplay remains v31. Counts below enumerate all one million unpadded decimal rolls against the current ledger tables, not a final reconciled implementation. EP = round(100,000,000 / count).

| Mode / placement | Unique tokens | Union rolls | EP if pooled | Exclusive within mode |
|---|---:|---:|---:|---:|
| ExactRetain | 30 | 30 | 3333333 | 30 |
| ExactSelective | 93 | 93 | 1075269 | 93 |
| ExactSlop | 144 | 144 | 694444 | 144 |
| ContainsRetain | 15 | 210172 | 476 | 87123 |
| ContainsSelective | 18 | 157500 | 635 | 60850 |
| ContainsSlop | 12 | 509656 | 196 | 327827 |

Overlap counts (within mode): {"ContainsRetain+Slop":95431,"ContainsSelective+Slop":69032,"ContainsRetain+Selective+Slop":17366,"ContainsRetain+Selective":10252}. Retain is shown as a hypothetical union only, not a proposed pool. Exact Selective split by recognition would require new judgments; illustrative split into 37 and 56 tokens by digit length is not recommended as a semantic ranking. Equal-sized numbered parts would give similar EP but arbitrary membership. Recommend separate exact and contains pools, and keep one Selective exact pool unless its EP is too close to Slop; compare two balanced parts or High/Low after explicit recognition-band review. Contains Slop includes single digit 7, which dominates union frequency; existing Lucky Seven/divisibility may make it redundant.

## Reconciliation blockers
- Live predicates omitted from Contains ledger: 4242,6969,6767,7777,77777,58008,80085; compound Funny Numbers (both 69 and 420); Boiling Point (373 or 212). Decide preserve or migrate; no silent removal. Existing exact variants and compound predicates must be mapped by ID, not token alone.
- Slice table contains conflicting historical placements; family decisions override rows. Pi/Euler/Phi/Fibonacci/Root Two/Tau standalone; 32-bit and other established selective slices need a decision on whether to preserve progressive EP tiers inside pools or keep separate slice badges. Avogadro fixed Selective, not progressive. Cyclic and Light exact endpoints must not duplicate slice rows. Unapproved short prefixes should not become new predicates by accident.
- Exact aliases: 8686/868686 and 800 have multiple labels; one qualifying token per pool, preserve meaningful labels as evidence. 727727 only Contains by explicit decision. Verify original RNGdle dates and credits before migration.
- Existing discovery IDs combine different destination tiers (e.g. nicex, wysix, exactmeme, emx). Splitting cannot faithfully reconstruct which token was discovered from an old badge ID alone. Preserve legacy discoveries separately or grant pool credit conservatively; requires approval.

## Proposed supersession rules (review required)
1. Exact reference covers Contains of the same reference on that roll, not unrelated substrings; use witness-specific rules for pooled badges. Do not suppress an entire pool if it has another independent matching reference. A single pool badge may need witness-level scoring or a simpler policy of retaining EP when any independent witness survives.
2. Standalone reference covers duplicate pooled alias only; deduplicate exact tokens across pools before scoring. Selective and Slop can stack only for independent witnesses, not repetitions of the same reference. Avoid blanket cross-pool edges.
3. Preserve independent mathematical achievements (Taxicab 1729, powers, divisibility), unless explicitly approved same-witness coverage. Preserve existing Full Circle and divisibility rules.
4. Preserve all earned discoveries independent of scoring. Recompute qualification counts, cache signatures, EP, cap and full rarity cutoffs after migration; test browser and old saves.

Stop before gameplay migration: pool structure, omitted predicates, progressive slice treatment and legacy discovery mapping require human review. No new scoring rules applied.

## v32 reference migration — implemented
Author authorized fresh save if needed; key rngdle+v3 isolates old progress (not deleted). REFERENCE_DATA in index.html is the implemented inventory. Exact High 38 (2,631,579 EP), Low 70 (1,428,571 EP), Slop 143 (699,301 EP); Selective Contains 166,997 (599 EP), Slop Contains 62,119 (1,610 EP). Note Contains Slop is rarer than Selective, so raw EP hierarchy is inverted; explicit priority still favors Selective. Exact overrides all curated Contains on the roll; within mode standalone > selective > slop, including independent witnesses, as interpreted from author decision. All earned discoveries remain visible; a selective repeat embedded in a standalone pattern cannot score separately. Standalone slice families retain original predicates and family scoring; selective slice prefixes merged into Low Exact and Selective Contains, no progressive rewards there. Existing Lucky Seven retained, removed duplicate Slop 7; removed redundant 5555/55555 within Slop Contains, 1414 greeting exact duplicates Root Two, 112358 exact duplicates Fibonacci family. Boob variants merged into standalone Contains; compound Funny Numbers retained standalone. High/Low assignment editorial, not separately reviewed. No new arbitrary slice prefixes introduced. Existing unrelated mathematical badges preserved; 360 reference now separate from Full Circle family (independent reference scoring). Six-digit 727727 stays Contains by explicit decision. Full calibration all 1m rolls, 477 counts matched, 10,319 sampled reference scoring checks, 4,722,062 strict checks; 100 Transcendant. CUTS=[3399,11907,22749,47012,83013,347701,25600767], cap477465312. See docs/calibration-v32.json. Browser and Node filesystem adaptive cache integration not run. Browser cache signature includes reference entries/mode/rank; adaptive source invalidation expected. Remaining review: inverted Contains EP, global priority vs independent witnesses, original date/credit accuracy and legacy slice row discrepancies. Historical review tables above are not authoritative runtime inventory.
