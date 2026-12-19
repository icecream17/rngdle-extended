# Collection badge examples

The Collection Example button opens a read-only Lab preview and highlights the target badge (opening any enclosing coverage disclosure). A direct example means the target is a paying root according to the actual production `score` function, rather than merely a qualifying badge under a covering badge. A single-digit whole-roll cap is still applied normally. No predicates, coverage edges, scoring, discoveries, progress, or puzzle seed logic change merely to improve an example.

## Selection

`node tools/generate-badge-examples.mjs --write` selects examples against the calibrated source. Run without `--write` for an exhaustive optimality check. It uses real predicates and the production score (including family winner, all strict/conditional/witness edges, cap and Transcendent roll cutoff). Priority:

1. Avoid a Transcendent roll wherever there is a non-Transcendent qualifying roll.
2. Within that category avoid exposure of another hidden badge, including hidden badges whose total EP would not reach the Transcendent cutoff.
3. Within equally safe categories prefer a paying root over a covered qualifying badge.
4. Preserve existing equally good examples; for replacements, use the first qualifying number in ascending order with the best attainable quality.

A target with an optimal example needs no more searching; all remaining targets are checked through the entire 0–999999 universe. The only possible fallbacks are required by the scoring or spoiler-avoidance priorities. An undiscovered hidden badge remains undisclosed in Collection; a hidden badge's own example is accessible only through its already discovered Collection entry. No change to general Lab disclosure policy. Public docs intentionally omit hidden badge numbers.

Refresh after any relevant qualification, scoring, supersession, or rarity-cut changes, **after** calibration. Because the generated table lives outside scoring markers, rebind the final source/cache pointers following the presentation-only workflow if this is a separate change. Run the check again before promotion; no separate scoring-version bump for examples alone. The test-records suite exercises a direct example and the fallback paths.

## v57 exhaustive check (2026-12-17)

- 519 qualifying examples checked; 110 numbers replaced. Of 510 ordinary badges, direct examples improved from 401 to 508. Of those 508, 443 avoid a Transcendent roll and unrelated hidden badges; 65 are necessarily Transcendent under these priorities. No selected ordinary example exposes an unrelated hidden badge.
- The only two ordinary badges without a paying roll anywhere in the universe: **Heaviest** (999999: Maximum covers it) and **Eon** (e.g. 200000: Deep Void (5) covers it). Keep these as valid covered examples; don't change supersession merely to find a direct example. There are no ordinary examples left covered solely to avoid spoilers.
- Exact score histogram, cuts, cap, rank and all 12 score-shard descriptors are unchanged. This is a presentation-only source rebind.

## v58 Zipper spacing check

Recalibrated after conditional Zipper → Absolute Spacing. Exactly one example changed (Absolute Spacing 131→1353). All 519 examples exhaustively rechecked; ordinary direct count remains 508, including 443 non-hidden-rarity and unrelated-secret-free examples. The same two unavoidable covered fallbacks remain. No further example changes needed.
