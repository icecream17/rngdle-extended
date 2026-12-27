# Calibration change recipes — read before editing RNGdle+

Historical release checkpoints are preserved in the [development log](developer-history.md) and immutable reports; current status comes only from the manifests.

Canonical entry point for **every source change**. The current exact rank and score pointers are the live release authority. Other held proposals remain on hold; [next-agent calibration trial](next-agent-calibration-trial.md) is historical. This is tooling guidance, not permission to implement proposals. Read [handoff](developer-handoff.md), [current pinned cache](rank-cache-current.json), and [release procedure](rank-cache-release.md). Use the portable rank cache first; the adaptive membership/score-array CLI is an optional separate local path, not a prerequisite. Do not use historical v28/v35 chunk scripts.

## 1. Choose the route, not the tool by habit

The mandatory rank cache holds the complete exact EP histogram and an identified high-score tail; the optional score manifest holds compact per-roll EP shards. Do not cache all membership bits. For a reviewed local scoring change, compute the old and new membership union, including **every** roll earning a changed badge (even if membership still qualifies, or the total count is unchanged), any family/order effects, changed edge overlaps, affected witness intersections, and the 0–9 cap boundary. Compute new counts before calculating EP, then complete old/new scores for the union. Modify frequencies, derive exact cutoffs and top tail, bake. A new count can change EP on every surviving member; never score only the symmetric difference. Counts/cutoffs alone cannot recover the histogram.

| Intended change | Review / route | What is recalculated | Bump CALC_VERSION? |
|---|---|---|---|
| Docs, tooling, tests, CI only; index.html unchanged | No game cache update. Verify manifest remains pinned to same live source. | Nothing | No |
| CSS/layout, evidence rendering, credits outside calibration markers, labels outside scoring code | changed: [] | Only 0–9 guard checks; rebind source, identical histogram. No million scan. | No |
| Badge display name, description, or presentation metadata within BADGES | changed: [], reviewQualifications: true; reviewWitnessDependencies: true **only after proof**; helper/graph flags if their text changes | No predicate recount if proven display-only; otherwise conservatively include relevant witnesses. Stable ID and family unchanged. | No if genuinely presentation-only |
| New or removed badge | changed: ['new-or-deleted-id'], reviewQualifications: true | Entire old/new membership of ID; count, EP, family, generated/explicit edges; cap | Yes |
| Change badge predicate (including same count with different membership) | changed: ['id'], reviewQualifications: true | Recount and rescore whole old/new union | Yes |
| Captured constant, table, set, regex factory, common helper, shared context | changed: every transitively dependent predicate ID, reviewQualifications: true, reviewHelpers: true; graph flag if needed | Recount all affected IDs; union and conservative witness intersections. Unknown dependency list → full rebuild. | Yes if semantic |
| Change fixed divisor, zero policy, generated power/exponent/set | Changed IDs, declaration/helper flags as applicable; inspect generated strict edges | Recount affected IDs; validate new/affected strict edges on all source hits, not just co-earned rolls | Yes |
| Move references between exact/contains pools, add/remove token, edit recognition pattern | Every affected concrete badge ID and aggregate pool ID, helper/declaration flags; audit resolved edges | Recount every dependent pool, not merely the token badge | Yes |
| Reference token caption/credit only | If in referenceEntries fingerprint, list affected ID(s) conservatively; if purely outside qualifiers, presentation route | Count may be unchanged; verify rather than guess | No if no semantic change; connector version guard may conservatively require a bump for metadata flagged as a changed predicate; prefer separate display metadata |
| Family assignment, split/merge family, reorder declarations | changed: [] if predicate definitions unchanged; reviewQualifications: true; inspect generated edges | Union of memberships of affected family/order IDs; exact EP tie order checked | Yes (even if current totals match) |
| Add/delete/change strict supersession | changed: [], reviewGraph: true; qualifications flag if source declarations also changed | Old/new edge intersections; validate every source roll for newly strict implications | Yes |
| Add/delete/change co-earned conditional edge | changed: [], reviewGraph: true | Old/new endpoint intersections; current simple conditional-list edit fast path avoids unrelated witness union | Yes |
| Witness-conditioned edge, rule predicate or witness helper | changed: [] for witness-only edit; reviewGraph: true if rule block changed; reviewHelpers + reviewQualifications if helper block edited | Old/new endpoint intersections plus conservative witness dependency union; actual witness evaluated while scoring | Yes |
| Badge qualification count/EP changes as a consequence of new membership | Use predicate route, **not** EP policy flag | Reprice every old/new member, including unchanged members | Yes |
| EP formula/weight adjustment only, all qualifiers unchanged (nonnegative safe integer EP, same graph semantics) | changed: [], reviewEPPolicy: true; helper/declaration/graph flags if their text changed | Compare weights on all IDs using verified counts, mark full memberships of changed weights, cap. Broad weights may cover most rolls: use full score pass with verified count reuse instead. | Yes |
| EP formula plus qualification changes together | Full recount/score or two reviewed staged deltas using intermediate exact cache (never publish intermediate) | All required counts first, then weights; do not use combined EP review with changed IDs | Yes |
| Change only singleDigitCap calculation, still apply cap only to 0 and 1 with existing cappedTotal | changed: [], reviewCapPolicy: true | Ten boundary rolls only if no other changes; exact histogram delta | Yes |
| Change which rolls are capped, suppression semantics, family leader algorithm, BADGE_ORDER implementation, score arithmetic/core | Update/audit planner and indexed scorer, then full rebuild and exhaustive reference parity | Full score pass; reuse verified counts only if qualifications unchanged. Do not assume existing incremental proof applies to new semantics. | Yes |
| Change seven order-independent percentile cutoffs (cutsOf) only | changed: [], reviewRankPolicy: true; requires full histogram | Derive exact new cuts directly from histogram; only ten boundary checks, no changed scores. Top count can change. | Yes |
| Change count of tiers, tie semantics (currently total > cutoff), score-dependent labels or non-order-independent cut policy | Update rank-cache/verification/UI mapping and tests first; full histogram may still suffice for a reviewed compatible policy, otherwise full rebuild | Do not use existing seven-cut helper blindly; top identity and tie rules need explicit agreement | Yes if scoring/tier semantics |
| Roll universe/range, distribution or probability weighting | Full redesign/rebuild; audit all fixed N, EP, cap, rarity and runtime assumptions | All counts and scores, new rank/weight logic | Yes |
| Manually modify PRECALC, CUTS or BAKED_VERSION | **Never** as an ordinary change. Generated outputs only. | Restore from verified bake; if inconsistent recover by full verified calculation | As required by real scoring changes |
| Stale/missing cache, ambiguous helper dependency, incompatible core, too-broad delta | Full exact recovery below | Recount unless verified counts can safely be reused; full score pass | As required |

Use actual stable IDs from the source. Examples only (do not implement while on hold):
- An approved Zipper conditional edge edit: changed: [], reviewGraph: true. Prior two-edge v37 test selected 253 rolls, not one million.
- A Zipper minimum-length change: changed: ['zipper'], reviewQualifications: true. A sandbox 405→324 count test rescored 415 candidates and changed 405 totals.
- An edit to a factory such as isSet/sequence generation: enumerate every produced badge depending on it, including unchanged fn.toString() closures. If unsure, full.
- For reference data H/L/S and Q/T, inspect referenceBadges: H flows into refhigh/reflow/refslopx; L into reflow/refslopx; S into refslopx; Q into refselectivec/refslopc; T into refslopc. Also inspect exact/contains token lists E/C and special 8008 aliases; verify actual generated IDs and all graph changes in the current source. This is an example dependency audit, not an exhaustive permanent list.
- A caption change in a badge declaration may change the declaration text without changing its predicate. A helper called by evidence **and** scoring must be reviewed as a scoring helper until proven otherwise.

## 2. Review flags explained

Use describeRankChange(baseHtml,targetHtml) before constructing the review. It reports source hashes, changed source sections, added/removed badges, changed function/metadata fingerprints, families, relative declaration order, resolved graph-edge additions/removals, minimum detectable IDs and suggested flag names. **This is a diagnostic, not a completed dependency review.** A closure's text may be unchanged even when its captured set, regex, reference pool or shared helper has changed. Read the actual baseline-to-target diff (all intervening edits, not just the last commit), trace predicates and witnesses, and supply every changed ID. Reference rank influences generated edges; the graph is compared after expansion. Explicit review flags are intentionally not auto-filled.

| Flag | Required proof |
|---|---|
| reviewQualifications | Every affected predicate and captured dependency accounted for; nonlisted predicates are identical in membership. Needed when qualification/declaration source text changes. |
| reviewHelpers | Full transitive dependency audit for helper/initialization changes. Also set reviewQualifications. |
| reviewGraph | Graph block change reviewed as graph/witness/presentation code, not changed scoring semantics. Inspect actual resolved edges and UI coverage. |
| reviewWitnessDependencies | Optional performance hint, **not** default: all unchanged witness functions' captured dependencies are proven unchanged. If uncertain, omit; engine includes conservative witness intersections. |
| reviewEPPolicy | Same badge IDs and qualification counts, weights only; engine derives changed EP IDs. No combined changed qualification IDs. |
| reviewCapPolicy | Only singleDigitCap policy differs; cappedTotal and all scoring semantics remain unchanged. |
| reviewRankPolicy | Seven-cut, order-independent cutsOf policy; complete full-rank histogram, same total-score/tie semantics. |
| reviewLiveDiff | Only connector wrapper, if live source differs from pinned source due to intervening presentation edits; explicitly review the complete difference before release. |

Section markers are intentional calibration interfaces: BADGES_START → helpers → const BADGES= → const rarity= → graph/rules and one-line const epOf= → function familyPrecedes → score → function singleDigitCap → const cappedTotal= → scoreRange → function cutsOf → BADGES_END → PRECALC/CUTS → CALC_VERSION. Do not casually move/rename markers. Update engine/tests if changing this structure.

## 3. Connector recipe (no terminal or Actions needed)

All computations use the existing modules; never paste hundreds of KB of cache into chat. Load the modules at a single known tooling commit (current main when starting; retain its SHA for resumed chunks). The tool runtime does not preserve JS variables between calls. Copy only the **small** returned snapshot/stage metadata or save it as a JSON file on the cache branch. Each phase is a separate invocation; do not combine every phase because connector calls have a per-invocation limit. Use the same loader in each phase.

```js
const r="icecream17/rngdle-extended";
const toolRef=(await tools.mcp__GitHub__fetch_commit({repo_full_name:r,commit_sha:"main"})).result.commit.sha;
// For a resumed job replace toolRef with the previously recorded exact tooling commit.
const fetch=(path,ref=toolRef)=>tools.mcp__GitHub__fetch_file({repository_full_name:r,path,ref}).then(x=>x.result);
const names=["rank-identity","rank-cache","calibration-core","rank-bootstrap","rank-update","rank-connector"];
const src=(await Promise.all(names.map(n=>fetch("tools/"+n+".mjs")))).map(f=>f.content
 .replace(/^import .*;\s*$/gm,"")
 .replace(/\bexport\s+(?=(?:async\s+)?(?:function|const|class|let)\b)/g,"")).join("\n");
const api=new Function(src+"\nreturn {rankDigest,describeRankChange,loadConnectorRankContext,calculateConnectorRankRelease,persistConnectorRankCache,writeConnectorPromotion,verifyConnectorPromotion,promoteConnectorRelease,prepareRankUpdate,rankCandidateChunk,mergeRankCandidates,rankScoreCandidates,finishRankUpdate,finalizeRankRelease,gameFromSource,recountRankChunk,mergeRankCounts,fullRankChunk,mergeFullRankChunks};")();
```

**Review step:** read staged index.html from a unique development branch/ref; inspect actual changes. Use describeRankChange. Example for a graph-only edit after approval:

```js
const c=await api.loadConnectorRankContext(tools,r);
const target=(await fetch("index.html","calibration/your-staged-edit")).content;
text({toolRef,baseSha:c.mainSha,liveMatchesPinned:c.liveMatchesPinned,diagnosis:api.describeRankChange(c.source,target)});
```

For a real scoring change stage CALC_VERSION=current+1, DEFER_ROLL_CALIBRATION=true, BAKED_VERSION still old. For presentation-only keep version. Never commit deferred index.html to main.

**Calculate + persist** (small changes): after the complete diff is reviewed, use the same context and exact staged source, verify target hash matches the reviewed hash, then choose explicit flags from table. Use a unique lowercase label. The adapter creates a new dedicated cache branch, writes baked source and cache, reads both back at the immutable commit and creates a verified manifest. This is not publishing.

```js
const c=await api.loadConnectorRankContext(tools,r);
const target=(await fetch("index.html","calibration/your-staged-edit")).content;
// Check c.mainSha and target hash match your previously reviewed values before continuing.
const review={base:c.baseline.sourceIdentity,target:api.rankDigest(target),
 targetHash:api.rankDigest(target),changed:[],reviewGraph:true};
const release=api.calculateConnectorRankRelease(c,target,review);
const snapshot=await api.persistConnectorRankCache(tools,c,target,release,"unique-v38-label");
text({toolRef,snapshot,candidates:release.baseline.candidates,changed:release.baseline.changedScores});
```

**Stage final release** in a separate invocation, with snapshot copied exactly from the previous small result. Use writeConnectorPromotion, not the convenience combined function if tool-call budget is tight.

```js
const snapshot=/* small exact object returned above */;
text(await api.writeConnectorPromotion(tools,snapshot));
```

**Verify staged commit** in another invocation (also the recovery route if write succeeded but tool timed out):

```js
const snapshot=/* exact same object */;
const staged=await api.verifyConnectorPromotion(tools,snapshot,/* staged head SHA, or null for recovery */);
text(staged);
```

**Promote** only after author authorization for the actual gameplay change, after inspecting release diff, and after verifying the report and branch. Do not run this during hold. The helper requires main/base and release heads to still equal the reviewed SHAs; uses a fast-forward ref update with expected_sha and force:false, so calibrated source, pointer and report become visible together. It checks the final ref. If protections reject direct fast-forward, use a PR from the verified release branch, check both base and expected head, merge only the calibrated commit set, and verify main afterward. Never force-push or bypass protection.

```js
const staged=/* exact verified staged object */;
text(await api.promoteConnectorRelease(tools,staged));
```

The same process was exercised against calibration/smoke-base-v37 and used successfully for the v38 live update on main. Do not merge the smoke branches (they contain a test comment and smoke metadata), or the dedicated large-cache branches. The release branch changes only the baked source, small versioned report and pointer; no deferred source or raw membership arrays.

## 4. Big changes, resume, full fallback

For a larger incremental change, use prepareRankUpdate once per invocation with the same pinned source/cache/target/review and tooling SHA. Candidate scans: rankCandidateChunk(plan,from,to), e.g. disjoint 100,000-roll ranges covering exactly [0,N). Persist each returned JSON on a staging branch with source/review hash and range in filename/metadata. mergeRankCandidates(plan,allCandidateChunks) yields complete new counts and selection. Persist the selection with selectionHash; if too large, keep disjoint candidate chunks and reconstruct the same selection in each call. Score by **candidate-list index** (not numeric roll range), e.g. rankScoreCandidates(plan,selection,0,10000), then 10000..20000, etc. Persist each score part. finishRankUpdate(plan,selection,allScoreParts), then finalizeRankRelease. Every candidate/score part carries the exact reviewHash, selectionHash where appropriate, and checkpointHash. Merge rejects gaps, overlaps, stale review/selection, mismatched hashes, missing validation; if tooling or review changes discard incompatible chunks. Never reuse a chunk simply because its range matches. For candidate unions approaching most of N, a full new-source score pass is often cheaper than scoring both old and new.

Full fallback in connector:
1. gameFromSource(target); use sourceHash as identity. recountRankChunk(game,identity,from,to) for disjoint full ranges; mergeRankCounts. If all qualifiers verified unchanged, reuse pinned exact counts and skip the separate recount pass (the score pass will independently verify all counts).
2. Replace PRECALC in the **staged** source with those exact counts; use gameFromSource again and its new hash. The qualification inputs and EP must be identical in every score chunk.
3. fullRankChunk(game,game.sourceHash,from,to,tailFloor,{verifyAll:true}) over the full universe. For normal unchanged scorer semantics sampled parity is sufficient; use verifyAll:true when changing core/priority/score semantics, and revise indexedScorer/planner if reference parity or graph assumptions fail. Tail floor normally old 99th percentile (CUTS[5]). Persist each chunk and mergeFullRankChunks(game,identity,allChunks,tailFloor). All counts, complete histogram mass, top identities, strict subsets and active graph cycles must validate. Changed cutoff policy uses actual game cutsOf on complete histogram. Preserve current seven-cut order-independent and strict-greater-than top policy unless tools/UI updated together.
4. If top cutoff falls below stored identity floor, engine exposes exact cutoffs and a suggested new floor. Rebuild the top identity coverage with full score chunks at that floor; no guessed top list. If cache file grows too large for connector, use a terminal/runner or store ordered bounded JSON text shards with per-part and whole-file SHA-256, verify concatenation before use; current single-file connector adapter is not yet a sharded-cache writer. Never print raw arrays or discard histogram frequencies to fit transfer limits.
5. finalizeRankRelease(stagedSource,report), persist, stage, verify, promote as above. For an incompatible scoring-core change, full rebuild is not a license to silently keep an incompatible indexed scorer: compare every roll to actual reference and update candidate assumptions before future incremental use.

For a lost call after branch creation: inspect actual branch head and file existence before retrying; a completed cache commit is immutable. Recover the manifest using makeRankManifest with the exact fetched source/cache and blob IDs, or verify existing final staged commit using verifyConnectorPromotion. If partial writes or conflicting head remain, use a fresh unique label; do not overwrite a pinned baseline. Main remains untouched until the last step.

## 5. Local equivalents

After reviewing full source diff, use the same portable engine with Node 18+:
```sh
node tools/run-rank-tests.mjs
# reviewed co-earned/strict/witness edge edit
node tools/prepare-rank-release.mjs --base-source BASE.html --baseline BASE.json --target STAGED.html --changed none --review-graph --out rank-release-v38
# single changed qualification (add/delete/modify)
node tools/prepare-rank-release.mjs --base-source BASE.html --baseline BASE.json --target STAGED.html --changed zipper --review-qualifications --out rank-release-v38
# cutoff-only, cap-only or weights-only: use changed none and the matching flag
# --review-rank-policy / --review-cap-policy / --review-ep-policy
# broad/unknown changes, full exact recovery
node tools/prepare-rank-release.mjs --full --target STAGED.html --verify-all --out rank-release-v38
# broad weights/core change with reviewed unchanged qualifications: skip recount
node tools/prepare-rank-release.mjs --full --reuse-counts --base-source BASE.html --baseline BASE.json --target STAGED.html --verify-all --out rank-release-v38
```
Add --review-helpers, --review-graph or --review-witness-dependencies as applicable; unknown options are rejected. Each output directory is fresh, with baked index.html, complete baseline.json and compact report.json. Store cache separately and publish baked source/report/pointer together. The portable Node wrapper and old adaptive-cache filesystem runner have not been executed in this environment (GitHub checkout DNS blocked; Actions checkout failed). Pure engine and actual connector persistence/promotion **have** been exercised; do not claim Node/browser success.

## 6. End-of-change checklist

- Author approved the specific gameplay change; unapproved ideas remain held. Stable badge IDs and save key preserved; no unintended predicate/coverage changes.
- Pinned manifest/source/cache integrity checks passed, full baseline-to-target diff reviewed, correct flags/IDs selected.
- Correct version bump for any scoring/qualification/rank-policy change, exact PRECALC/CUTS and BAKED_VERSION; DEFER_ROLL_CALIBRATION=false in the final source.
- Counts, cap, strict implications, active cycles, old/new reference scorer comparisons, exact histogram mass/cuts/top and syntax checked. Changed top count is allowed when policy/ties imply it; don't hardcode 100 for future releases.
- Durable immutable new cache exists, verified manifest links to it, staged source/report/pointer verified at final commit; no stale base/head.
- Main is calibrated before and after publication. Update handoff's current version/report link and live backlog. Browser visual/regression testing is separate; no mock or pure scorer test claims browser validation.

## Performance follow-up — v46 (2026-12-08)
The one-shot Nearby→Neighbors edit timed out despite using the portable exact histogram. The histogram does not retain per-roll scores outside the tail or membership bits. Generic rankScoreCandidates computes old and new membership bitsets independently and checks both scorers; 63491 candidates × 510 × 2 ≈64.8m predicate calls. The actual 28764 score changes needed only ~14.7m calls with one shared earned set. Four 250k-range checkpoints succeeded. See v46 report and calibration/work-v46-nearby; the exact payout proof was specialized, not a replacement for the indexed scorer.
Proposed next tooling step: implement and test a graph-only fast path when qualification functions, captured dependencies, counts, EP, families/order, scoring core and cap policy are identical. For each affected target, evaluate only old/new incoming edge endpoints and witness predicates plus family precedence; compute the exact payout-state difference. Only fully score rolls where payout changes, reuse one complete earned set for both independent scorers, verify changed totals and suppressed sets, check cap boundary and validate new strict edges globally. Potential-graph acyclicity can prove cycle safety; if a cycle is possible, check active graphs or fall back. Persist source/review-hash-bound range checkpoints independently of scoring slices. Regression-test against existing generic route for additions/removals, witness edges, already-covered targets, simultaneous edits, and cap changes. Do not infer desirability from mathematical implication.
Earlier proposal (superseded for AI sessions by the strategy below): persist content-addressed per-badge membership bitsets (125000 bytes each uncompressed, ~63.75 MB for 510), plus exact per-roll scores (4 MB Uint32Array at current cap, or 8 MB Float64Array with safe integer range checks). Use sparse lists for rare predicates or compressed bitsets, shard durable cache storage, key by full captured dependencies and source hashes, and patch changed memberships and score entries with immutable checkpoints. Existing adaptive-cache local implementation is a starting point, not established portable cache. Keep histogram for percentile lookup and top identities; avoid repeated million-element expansion for the verified standard seven quantile policy by deriving order statistics from cumulative frequencies, falling back to actual cutPolicy when changed. Measure stages separately before attributing timeouts to a particular bottleneck; tool-call/network overhead was not instrumented in v46. No new tooling implemented by this documentation update.

## Established score cache — current procedure
Use the [score cache workflow](score-cache-workflow.md) for reviewed graph-only edits; the complete score cache is built and verified. The strategy below is historical motivation, not pending implementation of the graph-only path. The rank histogram remains mandatory, score manifest optional and fails closed on stale binding.

## AI-sized cache strategy (2026-12-08)
Do not make a ~60 MB all-badge membership cache the default for AI/connector sessions. 510 dense bitsets cost 63.75 MB before encoding, far too large to handle reliably in the AI context or routine connector transfers. Many predicates (divisibility, digit counts, simple patterns) are cheaper to calculate directly than to fetch/decode cached membership. Cache only measured expensive predicates if beneficial; a persistent local machine is a separate case.
Prefer a roll→EP array indexed by roll number (no keys): 4 MB raw Uint32 if ALL scores fit, 8 MB Float64 otherwise, with safe-integer checks; current single-digit cap alone does not prove the maximum score fits. Base64 adds ~33%; use independently hashed range shards, e.g. 10k–50k scores (40–200 KB raw for Uint32), or a tested compact text codec; never emit raw arrays to model context. Keep the ~0.68 MB histogram for exact percentiles and top identities. Build and validate array shards against the pinned histogram once, then use old scores directly; for graph-only edits compute target payout differences from affected incoming rules and family precedence, with direct predicates and witnesses. Reuse one earned set for complex changes and fall back to full recalculation when proof is incomplete. Benchmark transfer/decode against recomputation before choosing shard size or selective expensive-predicate caches. Avoid fetching all shards on each update; immutable manifest references unchanged shards and hashes changed shards. 
Implemented low-risk tooling optimizations: fullRankAccumulator uses direct cumulative frequencies for the exact recognized standard cutsOf function; custom policy still expands and calls actual function. rankScoreCandidates shares the initial membership bitsets when helper and badge declaration source are identical and no changed IDs; independent indexed/reference verification still runs for both games (and still reevaluates predicates). 48 pure regression checks and an additional production cutoff parity fixture passed in connector V8; no Node/browser integration test. No change to live index.html, v46 scores, or current manifest. Next implement the small score-shard codec/manifest and graph payout fast path, with source-bound checkpoints and exact parity tests, before building a whole score array.

Cache cleanup: removed ten obsolete v37 rank-window part files (938346 bytes) from the tip of calibration/rank-bootstrap-v37, retaining its merged baseline and immutable history at cd72efea7b0837faef61cb273ff6c6d1d7b91c3d2a1cbc692eb4e1f4c43c69ce. No active or released snapshot was removed; this is branch-tip cleanup, not Git history size reduction. Optimized verifier also passed the actual pinned v46 manifest, with live source identical.

## v47 general candidate patch path — implemented
The graph no-op cleanup released v47 with both rank and score manifest verified at the same immutable staged head and promoted via non-force fast-forward; all 12 score shard refs reused, zero shard transfer. The normal sequential staging adapter hit the connector call budget when combined with module loading and manifest construction; recovered by constructing a single tree/commit with the baked index, exact rank report and both pointers, then separately running verifyConnectorPromotion/loadConnectorScoreManifest and promoteConnectorRelease. Do not combine too many connector phases into one invocation.
For predicate add/delete/modify, family/order, EP/cap or presentation changes, keep the existing exact rank candidate route (prepareRankUpdate → rankCandidateChunk/mergeRankCandidates → rankScoreCandidates slices). When complete, call `const p=prepareRankScorePatch(plan,selection,parts,scoreManifest)`. This independently runs finishRankUpdate and partitions the verified old/new score triples by manifest range. Persist p.identity and p.shardParts (sealed with review, source, selection, summary and shard hashes); do not print raw score data. In small batches use `await persistConnectorRankScorePatch(tools,scoreManifest,part,p.identity,newScoreBranch)`, which fetches only changed shards and checks cached old scores against exact candidate triples, writes and reads back a verified replacement; unchanged descriptors are retained without a fetch. Save receipts. Finalize p.report with finalizeRankRelease; persist exact rank cache; construct matching score manifest using makePatchedScoreManifest with generic receipts (checks old/new source identity and target input hash as well as full histogram). Persist and stage both pointers using the same release workflow as graph delta. For presentation-only changes with unchanged scoring, generic path selects cap boundary only and all shard descriptors can be reused, even when source hash changes. A matching histogram alone is insufficient to rebind. If stale/missing optional score cache, mandatory rank update still works; rebuild optional score cache only when needed.
174 new score-cache checks and 48 existing rank checks pass in connector V8; general fixture tests independently cold-rebuild all 1000 roll scores for seven edit types, verify shard/manifest parity and tamper rejection. See [v53 verification](power-coverage-v53.md) for the nonzero general patch and Node tests. Browser verification is separate.

## Public exact percentile data

Starting v57, Classic and Lab use a lazy, versioned frequency-only file `percentiles-v{CALC_VERSION}.json`. For every scoring version change, generate this file from the finalized verified rank baseline and matching source/manifest (`node tools/generate-percentiles.mjs /path/to/baseline.json`, or produce the identical JSON in the connector from the verified baseline's version, N, cuts and summary.hist). Stage the new payload alongside index and both cache pointers, and run `node tools/test-percentiles.mjs`; never include tail roll identities. Presentation-only rebinds with exactly unchanged summary and version may reuse the existing payload. See [v57 quality-of-life design](qol-v57-percentiles-settings.md).

The author also approved explicit exact tie identities (not an automatic leaderboard). Generate the optional `ep-ties-v{CALC_VERSION}/0.json` through `9.json` buckets from the **same** finalized rank baseline and matching score manifest/shards with `node tools/generate-ep-ties.mjs /path/to/baseline.json /path/to/score-shards`. The generator verifies both source/manifest bindings, shard identities and the complete histogram; it only indexes scores shared by at least two rolls and publishes no badge metadata. Stage the ten files with the new version, then run `node tools/test-ep-ties.mjs` plus `node tools/generate-ep-ties.mjs /path/to/baseline.json /path/to/score-shards --check` for exact reproduction. Fetch score shards using each descriptor's immutable ref and basename into the input directory; never infer identities from histogram alone. During a presentation-only rebind with unchanged score histogram/version, retain existing tie bytes. If exact score shards are unavailable, do not copy or rename stale tie data: the versioned, opt-in identity lookup safely fails while ordinary exact frequency comparison and gameplay remain available. When convenient, omit the retired tie directory on the next scoring release (older cached clients fail closed) rather than accumulating one full identity index per scoring version. The histogram is still frequency-only and remains independent of tie identities.
