# Calibration and adaptive membership cache — current workflow

**Current connector workflow (2026-12-04):** [Calibration change recipes](rank-change-recipes.md) is the canonical entry point. [Exact rank-cache release workflow](rank-cache-release.md) is operational and preferred when no persistent Node checkout exists. [Pinned complete baseline](rank-cache-current.json) points to the full exact score-frequency histogram and top tail for the published release. Every scoring change must be staged, recalibrated and baked before publication to main; no deferred live rarity. This file documents the separate local adaptive membership/score-array path, which remains useful in a persistent checkout. The complete histogram on a dedicated cache branch is deliberately not .rngdle-cache and is not a raw score array.

**Read this if using the separate local adaptive membership CLI.** For ordinary connector changes use the recipes instead; do not publish staged/deferred source to main. Node.js 18+; no dependencies. Run at repository root. This supersedes the historical 33-badge cache instructions and v28 chunk scripts. The source of truth is index.html; the cache is developer-side, not browser storage.

## Why the old cache covered only 33 badges

The original 33 were selected because they were relatively expensive predicates with compact membership payloads. Their historical total was 771,255 bytes. The limiting resource was **AI API/GitHub transfer size**, not local disk space. GitHub warns about individual files above 50 MB and blocks normal Git files above 100 MB; AI connectors may have much smaller practical limits. For 483 badges, dense bitsets alone would occupy 60,375,000 bytes; adaptive encoding based on v35 counts totals approximately 14,820,590 bytes, plus metadata and an 8,000,000-byte exact score array. These are still too large to routinely shuttle through AI APIs. Keep all payloads local or in a runner-side cache, never commit them, never base64-paste them, never retrieve them into a model context. Keep tracked reports small (counts, cutoffs, validation statistics, hashes, top rolls). The current all-badge cache is possible because it is not transmitted to the model. If a runner is unavailable, use the already established portable exact rank cache from the recipes; don't pretend a local membership cache exists.

## Start here (including for future AI sessions)

1. Read developer-handoff.md, the live backlog and this document. Inspect the current index.html and the actual change, not only the commit message.
2. Establish a persistent checkout with Node and a writable cache directory. Run:
   ```sh
   node tools/test-adaptive-cache.mjs
   node tools/test-incremental.mjs
   node tools/calibrate.mjs --status
   ```
3. If there is no valid baseline, establish one **before editing** when possible:
   ```sh
   node tools/calibrate.mjs --full --bake --prune
   ```
   On the first run this must evaluate all predicates. Subsequent runs reuse memberships. It writes the exact scores, source snapshot, manifest and report; only index.html and docs/calibration-vVERSION.json should be committed. If starting with already edited source and no old baseline, a full calculation of the current source is correct; incremental history cannot be reconstructed from cutoffs/counts alone.
4. Make the requested edits. For scoring/qualification changes bump CALC_VERSION, set DEFER_ROLL_CALIBRATION=true and leave BAKED_VERSION at the prior calibrated version until bake. Do not change stable IDs casually; a rename is display-only. Inspect the complete baseline-to-current diff:
   ```sh
   git diff --no-index .rngdle-cache/baseline.html index.html
   node tools/calibrate.mjs --status
   ```
   git diff exit code 1 means differences, not failure. Review all intervening changes, not just your last edit. Status shows source hashes and whether shared helpers, badge declarations, graph rules or scoring core changed.
5. Use the change table below. For reviewed changes produce a source-bound manifest:
   ```sh
   node tools/review-calibration.mjs --changed NEW_ID,MODIFIED_ID,DELETED_ID
   node tools/calibrate.mjs --review .rngdle-cache/review.json --bake --prune
   ```
   Use actual stable IDs; use --changed none for a proven scoring-only/family-only or display-only declaration edit. Add --review-graph to the **review-calibration** command when the graph source changes and you have confirmed that only edges/witness rules (not scoring algorithm or unrelated helper behavior) changed. Add --review-helpers only after tracing *every* affected predicate through shared helper dependencies, including closure parameters and initialization tables. When uncertain, do not create a review; the default rebuilds potentially stale memberships. Never label unknown changes as reviewed.
6. Read the report. Check counts, EP, cap, cutoffs, top count, reuse/rescored counts, sample reference parity and strict/active-cycle checks. If risk or uncertainty warrants, run --compare-full and/or --verify-cache before baking (see below). Verify syntax, stable IDs and browser behavior, update handoff/backlog with version and report, commit index and report together. Never commit .rngdle-cache/.

## Complete change → required calculation table

| Change | Membership cache | Scores to recalculate | Review/command |
| --- | --- | --- | --- |
| Display name, credit, help, description, evidence/animation, CSS/UI only | None | None | No version bump, no calibration. If a later edit includes changed declaration/helper source, review the complete diff to reuse old memberships. |
| New badge | Evaluate new predicate over all rolls | New membership; new graph/family effects; cap boundary | --changed new_id; include helper/graph flags only if appropriate. |
| Deleted badge | No new predicate; retain old membership until scoring succeeds | Old membership, removed edge co-earnings, cap boundary | --changed deleted_id. Remove all dangling edges; prune only after success. |
| Modified predicate, unchanged count | Reevaluate modified predicate | Union of old and new membership (conservative, includes unchanged hits) | --changed id. Equal counts alone do not prove unchanged membership. |
| Modified predicate, changed count | Reevaluate modified predicate | Union of old/new memberships, including all retained hits because EP changed | --changed id. Reprice before scoring, not after. |
| ID change | Treat as deletion + addition | Union of old/new memberships; affected edges/families | --changed old_id,new_id. Review saved progress migration. |
| Family assignment/move/merge/split | None, if predicates unchanged | Old/new memberships of moved members; changed family-relative order; cap boundary | --changed none if no predicates changed. Graph changes may need --review-graph. |
| Badge declaration reorder | None | All surviving members of any reordered family (EP ties depend on relative order) | --changed none after checking predicates/captures. |
| Add/delete strict supersession | None | Old/new intersection of source and target memberships; validate strict implication | --review-graph; for strict additions also verify source membership is a subset of target membership. |
| Add/delete conditional supersession | None | Old/new intersection of both endpoints | --review-graph. |
| Add/delete/modify witness supersession | None if membership predicates unchanged | Old/new endpoint intersections; if rule/qualification source changed, all witness-edge intersections conservatively | --review-graph; include affected predicate IDs if helper shared. |
| Generated edge rules (divisors/exponents etc.) | Only if membership changes | Diff resolved edges, not just source text; old/new endpoint intersections | --review-graph after reviewing generator. |
| Pure scoring refactor proved equivalent (e.g. strict edge to family) | None | Moved-member/edge candidates; compare old/new score arrays, suppression/evidence separately | --changed none --review-graph; no rarity change if scores identical. |
| Shared helper, table, captured parameters, factory, reference inventory | Every dependent badge, including indirect closure captures | Union of affected old/new memberships; all witness intersections when qualification source changes | Default safe rebuild of all badges; selective reuse only with --review-helpers and complete changed ID list. |
| EP formula, tie-break policy, cap, scorer, rarity cutoff algorithm | Memberships can be reused if qualification unchanged | Full score pass for core changes (cutoff-only could theoretically sort existing scores; tool conservatively scores all) | --full --bake; no review necessary if qualification unchanged. |
| Roll universe/representation changes | All | All | New compatible baseline, --rebuild --full; review game assumptions and save compatibility. |
| Missing/corrupt old score array or manifest | Reuse valid current-key memberships where possible | Full | Automatic fallback; --rebuild --full if membership integrity uncertain. |
| Missing/corrupt old membership needed for delta | Rebuild current missing entries | Full | Automatic fallback. |
| Unclear, mixed, or unreviewed source changes | Rebuild all potentially stale memberships | Conservative union or full, depending on scoring changes | Omit --review; --full --rebuild if uncertain. |

For every incremental score update, rolls 0–9 are checked because the single-digit cap depends on 2–9 and applies to 0/1. A changed member can affect which other badge wins its family, or suppression of other badges; rescoring the *entire earned graph* for each candidate handles this without manually propagating score deltas. All earned vertices contribute outgoing edges, including suppressed ones; no weaker-family fallback. Edge changes use intersections only because edges can activate only when both endpoints are earned. **Exception:** a new strict rule with a source-only witness is invalid even if no endpoint intersection exists. The indexed scorer checks strict inclusion over the complete bitsets before scoring any candidates, so source-only invalid rolls cannot escape a delta. Do not use EP-descending edges as a cycle test: reference priority can intentionally override higher EP.

## Commands and files

| Command | Purpose |
| --- | --- |
| node tools/calibrate.mjs --status | Check baseline, target and change categories; no writes. |
| node tools/calibrate.mjs --cache-only | Build/reuse membership entries without changing score baseline. |
| node tools/calibrate.mjs | Calculate exact scores/report; no browser bake. |
| node tools/calibrate.mjs --bake | Calculate and atomically replace PRECALC, CUTS, BAKED_VERSION, DEFER_ROLL_CALIBRATION; write versioned report. |
| node tools/calibrate.mjs --review .rngdle-cache/review.json --bake | Reviewed incremental route. |
| node tools/calibrate.mjs --full --bake | Full score pass with valid reusable memberships. |
| node tools/calibrate.mjs --rebuild --full --bake | Force all current memberships and scores; ignores review. |
| node tools/calibrate.mjs --compare-full | Compare every incremental score with a full indexed pass over the same memberships. |
| node tools/calibrate.mjs --verify-cache | Compare every loaded membership against actual predicate on every roll; expensive, use for audit. |
| node tools/calibrate.mjs --prune | After successful scoring only, remove obsolete membership payloads, preserving active baseline. |
| node tools/calibrate.mjs --source PATH --cache-dir PATH --report PATH | Separate source/cache/report locations; avoid parallel writers to same directory. |

Cache directory:
- members/ID/HASH.bin + .json: content-addressed adaptive membership files. Membership signature binds universe, source, ID and predicate metadata. Reuse across source changes requires a source-bound explicit dependency review; automatic function fingerprint mismatches force regeneration. The helper hash includes shared definitions before BADGES; declaration hash includes BADGES and captured expressions. **This is conservative reviewed invalidation, not an automatic complete JS dependency analyzer.** New/deleted IDs detected automatically. Payload SHA-256, shape, count, ordering, zero-padding verified.
- scores.f64le: exact total for each roll, little-endian Float64 safe integers.
- baseline.html + baseline.json: exact source snapshot, semantic fingerprints, resolved graph, family/order, membership keys and score hash. Manifest written last; interrupted commits fail integrity checks and safely rebuild. No arbitrary cross-version reuse.
- report.json: small result summary; versioned report tracked on --bake.
- review.json: explicit source hashes, changed IDs, reviewHelpers/reviewGraph flags; regenerated after any source change. Do not reuse stale review.
- Batches of 24 memberships checkpoint independently. Resume by rerunning the same command on unchanged source; completed payloads reuse. --prune after successful score pass avoids unbounded old revisions. Never run concurrent cache writers.

## Validation / performance

Memberships use the smaller of 125 KB dense bitsets, sorted 24-bit lists, inverse 24-bit lists. During scoring expand to in-memory bitsets for constant-time membership lookup, not stored or transferred. The indexed scorer visits earned edges and families, compares sampled actual predicates and reference score/suppression, checks strict implications and actual active graph cycles. The candidate union is exact as a conservative superset given correct dependency review. Recompute cap and sort exact complete score array for cutoffs; don't estimate percentiles or merge top lists with unknown ranges.

First cold build remains expensive: all predicates must be evaluated once; batches checkpoint. Warm updates avoid unnecessary predicates and scores. Full score pass is much cheaper than reevaluating all predicates. --compare-full checks delta correctness against full cached scoring, not independently every predicate; --verify-cache supplies that independent membership audit. Both together are strongest, but not required for a routine well-reviewed change. If a validation fails, do not bake stale values: investigate and use --rebuild --full. A full source/hash-bound report is required, not just a count table.

Tests: tools/test-adaptive-cache.mjs (codec), tools/test-incremental.mjs (temporary real filesystem fixture, additions/deletions/modifications, family/order/rules, shared helper review, corruption, baking and full comparison). Run before modifying the CLI. Connector-runtime mock integration and sampled production scoring checks are recorded in handoff; actual Node checkout/CI execution must still be verified.

## Connector-only fallback and transfer constraints

GitHub connector file APIs do not give a Node checkout or preserve local cache bytes. Do not fetch 14.8 MB of memberships or an 8 MB score array through the connector. Prefer a persistent local checkout or GitHub Actions runner with restored cache. If the only tool is connector JS, enumerate changed predicates to get counts, then calibrate bounded disjoint chunks using the current indexed scorer and exact counts. Return compact histogram/check statistics per chunk, not raw membership or score arrays; if needed store compact checkpoint files separately with source hash, range, count/EP identity and validation. Merge only complete non-overlapping ranges from the same source and EP inputs; verify top tails and cap, then bake. Historical tools/calibrate-chunk.mjs and merge-calibration.mjs were written for v28 and assume descending edges and a fixed top threshold; **do not use them unchanged for current gameplay**. If a baseline is absent, connector-only cannot honestly claim incremental scores from counts/cutoffs alone. Explicitly defer rarity if full verified calibration cannot finish. A runner is preferable to reconstructing ad-hoc scripts every turn.

## Optional GitHub Actions runner (no large API transfers)
Open Actions → RNGdle+ calibration → Run workflow on main. The workflow runs the codec/incremental integration tests, restores a server-side cache, runs the standard CLI, prunes obsolete entries and uploads only the baked index.html and small report.json. It has read-only repository permissions and does not publish commits automatically. Default empty review uses conservative invalidation. For a reviewed delta, provide the exact review JSON described above, with hashes of the previously cached baked baseline and current target; compare the actual source diff first. The run logs print hashes/status, counts/cutoffs and validation summary. If the cache was evicted or a review is stale, rerun without review (safe full fallback). Do not download the cache archive into the AI context. Retrieve the small output artifact or report/logs, confirm target source is still current, commit baked index and versioned report, update docs. The connector can now request a run by editing `.github/calibration-request.txt` on main (change its contents to a new request/version). The push trigger runs only for that path, with default conservative settings; manual dispatch remains available for review inputs. Find the run by request commit SHA and event `push`, inspect job steps/logs, then fetch the small report/artifact. Do not infer success from a commit or a queued run. No runner cache has yet been established.

## When Actions checkout fails
The first push-triggered run ([47217693211](https://github.com/icecream17/rngdle-extended/actions/runs/47217693211)) reached the runner but checkout failed on all retries: couldn't find remote ref for the event SHA. No Node tests or calibration ran. Keep the checkout pinned to the event revision; do not silently substitute main. Try manual dispatch on a revision visible on GitHub, or re-request from a normal verified Git checkout. If checkout is still blocked, use a GitHub Code → Download ZIP of the intended main snapshot (or clone on a network-enabled machine); extract/upload the source ZIP to the terminal environment. No large cache needs to be transferred. From the extracted repository root, with Node 18+:

```sh
node tools/test-adaptive-cache.mjs
node tools/test-incremental.mjs
node tools/calibrate.mjs --status
node tools/calibrate.mjs --full --bake --prune
node tools/calibrate.mjs --status
```

Compare the snapshot's index.html against current repository source before publishing. Commit only baked index.html and the small versioned report if changed. Preserve the checkout and .rngdle-cache locally; a temporary ZIP/session is not persistent unless retained. To validate a subsequent reviewed graph-only delta, use the normal reviewed manifest and --compare-full. Browser checklist still requires actual browser access.

## Exact rank-invariance fallback (narrow scoring-only cases)
If a previously exact calibrated source is available but the full score array is not, a small proven affected-set change can sometimes preserve all existing rarity cutoffs exactly. This is not the usual incremental cache workflow. Requirements:
1. Bind prior exact report and current source identity, review complete source diff and prove unchanged predicates/counts/EP, scoring algorithm, cutoff ranks, and cap (or explicitly recalculate cap and include every impacted boundary roll).
2. Prove affected-set completeness (for added/deleted co-earned edges, the union of endpoint intersections; a proven superset such as all qualifying source rolls is fine). Enumerate the full universe for the relevant sources; compute both complete earned-graph scores for every candidate, compare independent suppression/score and validate strict edges and active cycles on the checked graphs. Unchanged graphs inherit prior validation.
3. For each old cutoff c compute sum(1[new<c]-1[old<c]) and sum(1[new<=c]-1[old<=c]) across candidates. If both are exactly zero, the number of rolls strictly below and at-or-below c is unchanged, so its original order-statistic rank is still valid even with ties. If either delta is nonzero, this simple proof is insufficient: do not bake that cutoff; use the full exact score workflow or an independently proven exact rank calculation.
4. Verify the exact top tail: no changed roll crosses or alters the old top set for an unchanged top report, and verify all prior top scores. If top scores change, recompute affected top entries and membership exactly. Confirm the cap and counts. Save source-bound report with old report provenance, both deltas per cutoff, affected scores/checks, top, counts, cap and bake identity; label it as an affected-set proof rather than a million-score recomputation.
5. This proof does not establish an adaptive membership cache or score array. Do not fabricate .rngdle-cache or use the proof as an incremental CLI baseline. Next local/runner run still needs the full cold build.

v37 is the first successful application: all 405 Zipper rolls evaluated, 162 changed, both rank deltas zero at all seven cutoffs, all 100 prior top scores matched, 910 independent graph/reference checks. See [calibration-v37.json](calibration-v37.json). The published rarity is exact given the validated v36 baseline; actual Node tests and browser checks remain pending.

## 2026-12-04 update
The full exact histogram is initialized and verified (642062 bytes, 114297 distinct scores, 10001 tail roll identities, source-bound SHA-256). Connector-native incremental updates now recalculate exact changed cutoff values, not merely prove invariance. See [rank-cache-release.md](rank-cache-release.md) for the required staged release process, full recovery, production tests, and one-command wrapper. The runner's mismatched cache save/restore namespace was fixed; its checkout remains unverified/blocked. No persistent filesystem membership cache has been established. The former rank-invariance proof is historical; do not substitute that narrow proof for the complete current histogram.
