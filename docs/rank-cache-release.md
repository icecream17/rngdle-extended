# Exact rank-cache release workflow (current, 2026-12-04)

**Goal:** every scoring change and its exact calibration are one release. Never publish a deferred or stale rarity version to main. Approved Consecutive Numbers→Sequence was implemented and published with the portable cache in v38; other ideas remain held. See [next-agent calibration trial](next-agent-calibration-trial.md) for pending proposals.

**Start with [Calibration change recipes](rank-change-recipes.md).** That page supersedes older invocation examples below where they differ, covers the exact flags for each type of change, and provides the tested connector adapter for atomic promotion. The full histogram now supports reviewed cap-only, EP-weight-only and seven-cut policy edits; presentation-only changes avoid the full candidate scan. The staged release/promotion sequence is tested on an isolated branch.

## Established baseline — use this first

A complete optional roll-to-EP cache was established in v46 and both current pointers were atomically advanced in v47. Use [score-cache-workflow.md](score-cache-workflow.md) for the reviewed graph-only fast path and current score manifest; the older histogram-only examples below remain correct fallback routes. Do not create a dense all-membership cache for AI use.

Current source/version and exact incremental cache are defined by the current manifest, not historical examples. The v37 baseline statistics below are historical initialization details; see the [AI-sized cache strategy](rank-change-recipes.md#ai-sized-cache-strategy-2026-12-08) for current performance direction.

Read [rank-cache-current.json](rank-cache-current.json) for the pinned source and complete cache. The manifest names a commit on a separate cache branch, exact source and cache paths, content hashes, connector blob IDs, counts of validations and cutoffs. Historical v37 initial baseline: 483 badges, 1,000,000 rolls, 114,297 distinct EP scores, 10,001 high-score identities (floor 348,692), 642,062 bytes of JSON, all seven cutoffs and all 100 Transcendant scores unchanged. Two separate exhaustive indexed passes (rank-window then complete histogram) each evaluated every predicate on every roll, verified 483 counts, 1,013 sampled reference comparisons, 4,721,462 strict source-hit checks, 2,200 edge/chunk subset checks (220 distinct strict edges in ten chunks), and 1,000,000 active graphs for cycles. Full histogram projected into every prior rank window matched byte for byte. No raw per-roll score array or all-badge membership array is stored here.

The full histogram stores exact score-frequency pairs (sorted, base-36 score deltas and counts), plus identities of all rolls at or above a generous tail floor. It gives exact order statistics regardless of how far cutoffs move. The tail is needed for the exact top-roll report; if a future cutoff drops below the retained tail, the engine fails closed and returns an exact new floor for rebuilding. The old bounded rank-window baseline is archival backup, not the default. The full histogram is an independent portable developer cache; it is **not** a .rngdle-cache adaptive membership/score-array baseline.

Keep complete histograms on dedicated cache branches, never merge those branches into main or print their contents into the AI context. The connector can fetch and process the JSON inside a single tool script; emit only small validation summaries. Current checkpoint files are on calibration/rank-full-v37 and calibration/rank-bootstrap-v37. Initial checkpoints used connector identities; the merged baselines are also bound to portable UTF-8 SHA-256. Future checkpoints require both identities and source hashes.

## Normal change workflow

1. Fetch live main, the manifest, and the exact baseline source/cache at manifest.ref. Check source SHA-256, JSON file SHA-256 and summary SHA-256. Run verifyRankManifest (or verifyRankRelease plus manifest hash checks) on the pinned source and baseline. Inspect the *complete* baseline-to-target source diff, including intervening UI edits. Preserve save keys and stable badge IDs. Keep target changes on a staging branch or in memory, not main. For scoring changes bump CALC_VERSION, set DEFER_ROLL_CALIBRATION=true in the staged source, leave BAKED_VERSION unchanged until validation.
2. Review dependencies and resolved graph. Provide every new/deleted/modified qualification ID, even if its count will be unchanged. Declaration changes require reviewQualifications; shared helpers require reviewHelpers and a complete dependency audit; graph changes require reviewGraph. reviewWitnessDependencies is optional and only valid after tracing every unchanged witness condition and proving its dependencies are unchanged. Without it, qualification or rule-source changes conservatively include witness endpoint intersections, except the recognized simple co-earned-list-only edit. Unreviewed changes go through full recount/rebuild.
3. Run incrementalRankUpdate for small changes. It enumerates only relevant old/new predicates across the universe to obtain the exact affected union and new counts, then scores the whole earned graph for every candidate with old and new EP, including the single-digit cap boundary. New/affected strict edges are checked globally even on source-only rolls. Family/order effects and all relevant old/new graph intersections are included. Each rescored graph is independently compared with the reference scorer. Apply exact score frequency decrements/increments to the persisted histogram and sort distinct score keys for exact cutoffs. No estimated percentiles, stale labels or full all-badge qualification scan for typical small changes.
4. Run finalizeRankRelease(target, result). It bakes PRECALC/CUTS and version flags, binds the cache to the final source bytes and verifies exact counts, histogram mass/tail, cap, top scores and JS syntax. Run verifyRankRelease again on the retrieved staged files before publishing.
5. Persist the new baked source and complete baseline JSON first on a dedicated cache branch (new cache file/version; never overwrite a pinned historical snapshot). Fetch both by the resulting commit ref, verify SHA-256 and summary hash, and build the new small manifest using makeRankManifest(location, html, cacheText), supplying the actual pinned commit and fetched blob IDs. Keep the prior baseline intact if anything fails.
6. On a release branch from current main, commit baked index.html, versioned small report (omit summary), updated docs/rank-cache-current.json, and relevant documentation. Verify the main source and baseline pointer have not changed during work; if they did, redo the complete diff against the current state before promoting. Promote the verified release branch only after all checks pass; the tested rank-connector adapter performs a non-force fast-forward with expected base SHA, or use a PR with expected head SHA and verify base if branch protection requires it. Main must never receive the staged deferred source. Do not publish the gameplay source ahead of the cache or vice versa. The manifest must point to a durable, already verified snapshot. This is a release procedure, not installed branch protection; direct commits could bypass it, so future agents must follow it.
7. For pure presentation changes, no scoring version bump is needed. To keep the manifest's exact source binding current, use the same procedure with changed=[] and no qualification/graph flags if those sections are unchanged. The cap boundary is checked, and all histogram entries remain identical. Alternatively retain the old pinned source and review the entire intervening UI diff before the next scoring update; never falsely claim an exact source hash matches.

## Connector-only invocation

Use current modules from main, fetched through GitHub connector; keep the source/cache strings inside the invocation. Example (for an already reviewed small graph-only edit):

```js
const r="icecream17/rngdle-extended";
const fetch=(path,ref="main")=>tools.mcp__GitHub__fetch_file({repository_full_name:r,path,ref}).then(x=>x.result);
const m=JSON.parse((await fetch("docs/rank-cache-current.json")).content);
const source=(await fetch(m.sourcePath,m.ref)).content;
const file=(await fetch(m.baselinePath,m.ref)).content;
const baseline=JSON.parse(file);
const target=(await fetch("index.html","calibration/YOUR-STAGED-REF")).content;
const modules=["rank-identity","rank-cache","calibration-core","rank-bootstrap","rank-update"];
const code=(await Promise.all(modules.map(n=>fetch("tools/"+n+".mjs")))).map(f=>f.content
 .replace(/^import .*;\s*$/gm,"")
 .replace(/\bexport\s+(?=(?:function|const|class|let)\b)/g,"")).join("\n");
const api=new Function(code+"\nreturn {rankDigest,verifyRankRelease,incrementalRankUpdate,finalizeRankRelease};")();
if(api.rankDigest(file)!==m.fileHash || api.rankDigest(source)!==m.sourceHash ||
 baseline.summaryHash!==m.summaryHash)throw Error("Pinned cache mismatch");
api.verifyRankRelease(source,baseline);
const review={base:baseline.sourceIdentity,target:api.rankDigest(target),
 targetHash:api.rankDigest(target),changed:[],reviewGraph:true};
const result=api.incrementalRankUpdate(source,target,baseline,review);
const release=api.finalizeRankRelease(target,result);
// Save release.html and JSON.stringify(release.baseline) on staging/cache branches
// using GitHub create_file/update_file before this tool invocation ends.
// Output only compact statistics; do not text(release) or text(baseline).
text({candidates:result.candidates,changed:result.changedScores,cuts:result.cuts,
 cap:result.cap,top:result.top.length,sourceHash:release.baseline.sourceHash});
```

For changed badge declarations use changed:['stable-id'], reviewQualifications:true; for helper changes additionally reviewHelpers:true. A graph-only update can avoid predicate reenumeration except relevant endpoints. For large changes use prepareRankUpdate, rankCandidateChunk (disjoint 100k ranges), mergeRankCandidates, rankScoreCandidates (10k candidate slices), finishRankUpdate, finalizeRankRelease. Source-bound candidate/score chunks can be checkpointed to the staging branch; never merge partial or mismatched ranges. If a call times out, recover only durable completed files. If a resulting cache grows beyond the connector's file limit, split its serialized JSON into bounded text parts with ordered SHA-256 manifest, join inside the tool and verify the original full hash before use. Do not transfer arrays into the model context.

## Local Node wrapper

```sh
node tools/run-rank-tests.mjs
node tools/prepare-rank-release.mjs --base-source /path/to/pinned/index.html \
  --baseline /path/to/pinned/baseline-v37.json --target /path/to/staged/index.html \
  --changed none --review-graph --out rank-release-v38
```

The wrapper runs tests, verifies portable hashes against Node crypto, creates a source-bound review, scans candidate ranges and rescoring slices, bakes/validates, and writes a fresh output directory with index.html, baseline.json and report.json. It does not modify the live source or publish. Flags --review-qualifications, --review-helpers, --review-witness-dependencies, --review-rank-policy, --review-cap-policy and --review-ep-policy mirror the explicit review in the change recipes. Run only after examining the full diff. Use --full instead of reviewed incremental arguments for incompatible/unreviewed changes.

## Full recovery

For a changed scoring core, unknown dependencies, corrupt/missing histogram, or very broad candidate set, use the complete exact full calculation. A changed core requires auditing/updating indexedScorer and the affected-union proof; use verifyAll:true / --verify-all for exhaustive parity. If qualifications are proven unchanged, use --full --reuse-counts with verified baseline/source, and the full score pass still verifies all counts. With a terminal use prepare-rank-release.mjs --full --target PATH --out DIR or the existing adaptive CLI when its filesystem cache is available. In connector use recountRankChunk/mergeRankCounts to establish exact counts for the intended source, stage PRECALC, then use fullRankChunk/mergeFullRankChunks across the full universe with the staged source identity/hash. Use the old .99 cutoff as a generous tail floor; if the new top cutoff falls below the tail coverage, use the error's exact tailFloor and rerun the full score pass. Finalize only after all checks pass. Full histogram still yields exact rank values in this case, but the top identities cannot be inferred without rebuilding coverage. For millions of candidates a full new-source score pass can be cheaper than old+new candidate scoring. The adaptive CLI remains another valid path; keep its raw memberships and scores on disk/runner, never upload them through the connector.

## Verification performed

- v37 exhaustive baseline: all exact published counts/cuts/top/cap independently matched; complete frequency histogram and bounded window projection identical.
- Production reverse/forward Zipper graph change: 253 candidates each direction, 162 changed totals, 506 indexed/reference comparisons each, exact full histogram hash restored. This is an actual production comparison against the exhaustively rebuilt v37, not only a toy test.
- Temporary test-only 1,000-roll badge: 1,010 candidates, 1,000 changed scores, cutoffs [3456,12127,23151,47869,86263,348805,25600767]; delete restores full histogram/cutoffs/top byte for byte. Not committed to gameplay.
- Temporary Zipper predicate edit (sandbox only): count 405→324, 415 candidates including cap boundary, 405 score changes; reverse restored complete histogram exactly. Tests count changes and repricing surviving memberships.
- 23 pure regression checks passed in connector V8 (12 fixture transitions vs full indexed/direct calculation, actual cutoff shifts, strict source-only rejection, stale/corrupt hashes, incomplete ranges, bounded-window failure, full histogram parity).
- Real Node filesystem/Actions execution is still blocked by checkout (local DNS failure and two runner checkout failures). Fixed cache save/restore key mismatch and added Node rank tests to runner, but no claim of runner success or adaptive membership baseline. Browser regression separate and not run. The connector rank path is now actually operational without Actions or a terminal; future production scoring changes still require review, full verification and the atomic release procedure above.

Final verification: main source and pinned source are byte-identical; manifest hashes and blob IDs verified, all 23 regression checks rerun successfully. See [rank-cache-validation-v37.json](rank-cache-validation-v37.json) for the compact validation report.

## Follow-up validation (2026-12-04)
48 pure checks pass; production retier, cap-only, targeted EP-weight changes round-trip exactly. All checkpoints sealed by content hash and exact review/selection. Actual staged connector release and atomic non-force promotion succeeded on isolated calibration/smoke-base-v37; main untouched. See [change recipes](rank-change-recipes.md) and [follow-up validation](rank-cache-release-validation-v37.json). Do not merge smoke/cache branches. Actual Node/Actions/browser remain unverified; connector adapter writes one baseline JSON file, so if future size exceeds connector limits use documented sharding/local fallback.

## v47 general candidate patch path — implemented
The graph no-op cleanup released v47 with both rank and score manifest verified at the same immutable staged head and promoted via non-force fast-forward; all 12 score shard refs reused, zero shard transfer. The normal sequential staging adapter hit the connector call budget when combined with module loading and manifest construction; recovered by constructing a single tree/commit with the baked index, exact rank report and both pointers, then separately running verifyConnectorPromotion/loadConnectorScoreManifest and promoteConnectorRelease. Do not combine too many connector phases into one invocation.
For predicate add/delete/modify, family/order, EP/cap or presentation changes, keep the existing exact rank candidate route (prepareRankUpdate → rankCandidateChunk/mergeRankCandidates → rankScoreCandidates slices). When complete, call `const p=prepareRankScorePatch(plan,selection,parts,scoreManifest)`. This independently runs finishRankUpdate and partitions the verified old/new score triples by manifest range. Persist p.identity and p.shardParts (sealed with review, source, selection, summary and shard hashes); do not print raw score data. In small batches use `await persistConnectorRankScorePatch(tools,scoreManifest,part,p.identity,newScoreBranch)`, which fetches only changed shards and checks cached old scores against exact candidate triples, writes and reads back a verified replacement; unchanged descriptors are retained without a fetch. Save receipts. Finalize p.report with finalizeRankRelease; persist exact rank cache; construct matching score manifest using makePatchedScoreManifest with generic receipts (checks old/new source identity and target input hash as well as full histogram). Persist and stage both pointers using the same release workflow as graph delta. For presentation-only changes with unchanged scoring, generic path selects cap boundary only and all shard descriptors can be reused, even when source hash changes. A matching histogram alone is insufficient to rebind. If stale/missing optional score cache, mandatory rank update still works; rebuild optional score cache only when needed.
174 new score-cache checks and 48 existing rank checks pass in connector V8; general fixture tests independently cold-rebuild all 1000 roll scores for seven edit types, verify shard/manifest parity and tamper rejection. Actual nonzero general connector patch release remains to be exercised; graph-only v47 zero-delta atomic promotion is now real, not merely sandbox. Node filesystem integration and actual game browser regression remain outstanding.
