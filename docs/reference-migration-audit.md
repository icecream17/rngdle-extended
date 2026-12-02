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
