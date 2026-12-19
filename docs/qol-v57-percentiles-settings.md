# v57 quality-of-life release — 2026-12-17

## Implemented design

- Classic and Lab share the same exact, **inclusive** EP comparison at the end of the reveal/preview. Choose whichever tail is smaller (top or bottom); the headline is simply “Bottom 26.7529% by EP” or its top-tail counterpart. The minimum/maximum retain the extremum label and exact tail percentage in that same headline. Expand Exact score comparison for a compact table of Lower / Same / Higher counts. Removed the redundant explanatory sentence and version note at the author’s request (2026-12-18). No arbitrary tie rank and no changes to rarity bands, EP, RNG, or historical records.
- Lazy-load a versioned public frequency-only payload `percentiles-v57.json` (~484 KiB uncompressed, 119,293 scores). It contains no roll identities or badge lists; the existing exact histogram is the source. Reject mismatched version, universe, cutoff values, invalid frequencies/mass or a missing score. Failed/offline load leaves the gameplay result usable. It is fetched only when displaying a completed Classic or Lab result and reused in that session.
- Settings is its own navigation tab. Reveal preference retains its existing storage key; badge-odds preference has a separate local key, defaults to ratio and switches between ratio and exact qualification percentage. Reset remains confirmed, has a standard red action and does not remove preferences. No saved progress key/schema changes.
- Collection keeps undiscovered secrets hidden; the default has separate Series and Standalone sections, ordinary badge matches plus discovered secret matches, and stable sorting by series, EP (both directions), name or times discovered. Example buttons sit under odds in one right-hand column, independent of description length. Search also accepts stable IDs; filter buttons expose pressed state.
- Lab deep links use `#lab/123456` (current scoring, no save mutation). Plain or properly comma-/space-grouped pasted integers, leading zeros and surrounding whitespace accepted; decimals, exponents, negative/out-of-range values and malformed grouping rejected. Old preview stays intentionally visible when input is edited/invalid; Clear removes it, input and number route. Personal highest/lowest ten both get **Inspect in Lab** buttons; historical EP and tier remain as recorded, with the preview explicitly current scoring, not a historical replay.
- Existing puzzle inspection and badge examples also use the deep-link route.

- Public guide: omit the hidden rarity name and numeric examples for the exceptional single-digit scores, while preserving the cap rule and explanation. The public-info check still verifies the cap and the seven ordinary rarity examples against actual scores and rejects any secretly qualifying example.

## Approved but deliberately deferred

- Export/import: do not implement until a versioned schema with validated complete save (Classic + activities), migration and confirmation semantics is agreed; exclude cached odds/prefs unless explicitly desired. No cross-tab merge or locking (explicit hold).
- Pocket Mirror/Rhyme witness consistency and four outstanding OEIS rows: accepted, separate evidence tasks; verify witnesses and exact memberships before linking. No scoring or new badge changes during this pass.
- Badge tree and badge-update changelog: approved backlog only, not implemented. Actual historic replay (rather than current Lab inspection) remains distinct and requires a snapshot/version policy. Keep old award records unchanged. Personal rarity distribution and save-write warnings remain open separate items.
- Stale Lab previews are intentional; don't add automatic clearing/stale warnings merely because the input changes.

## Verification

Node: 48 rank tests, 174 score-shard tests, existing record/reveal/evidence tests plus new settings/search/Lab route/record inspection tests passed. All 119,293 distinct score-frequency groups independently checked against exact cumulative counts. The actual pinned v57 source/cache verified; scoring source sections all byte-identical, 10 cap-guard candidates, zero score changes, identical histogram, cuts/cap/top and 12 existing score-shard descriptors reused. The new rank and score manifests are verifiably bound to the presentation source. Chromium executable was attempted but its actual binary is absent from this environment, so mobile layout and real browser behavior are not yet visually verified. Use the browser checklist on the deployed site.

For future scoring releases: regenerate the public frequency payload from the **new** verified pinned rank baseline and matching source/pointer using `node tools/generate-percentiles.mjs /path/to/baseline.json`. Stage it atomically with the new version's index and pointers, and run `node tools/test-percentiles.mjs`. Never copy an old version's frequencies forward by renaming. For a proven presentation-only release all scores and the version are unchanged; keep the existing public data bytes. The browser fails closed if its versioned data is unavailable.

The 2026-12-18 compact percentile and spoiler-free guide update passes the exact-rank rendering tests (including both tails and extrema), public-info verification and presentation-only cache rebind. No score/histogram changes. Real browser layout check remains open.
