# RNGdle+ developer handoff

## Current state
- Source of truth: this repository, `index.html`, main branch. Live: https://icecream17.github.io/rngdle-extended/. The old personal-site URL redirects; do not edit its old source.
- Version 28, 497 badges, uniform integer rolls 0–999999. Exact counts and rarity calibrated; see [report](calibration-v28.json). Cutoffs 3342,11940,23410,47864,88212,358369,33367743; 100 Transcendant, cap 477465312. Save key rngdle+v2; preserve existing progress.
- [Live backlog](../RNGDLE-EVIDENCE-PLAN.md), [supersession guidelines](../RNGDLE-SUPERSESSION-GUIDELINES.md), [badge ideas](../RNGDLE-IDEAS.md). Historical audits are snapshots, not live tasks. Current P4 batch closed.
- Read current source before changes. Keep badge discovery independent of EP suppression; family winner chosen before external suppression; all earned badges propagate outgoing edges. Maintain conditional witness parity between scoring and evidence. Do not automatically add mathematically valid implications; consult guidelines and user decisions.

## Reproduce calculations
Node 18+, run at repo root, no dependencies:
```sh
node tools/test-adaptive-cache.mjs
node tools/calibrate.mjs --cache-only
node tools/calibrate.mjs
```
The reference CLI builds/loads 33 adaptive cache entries in ignored .rngdle-cache/; outputs report.json and scores.f64le. Recounts all badges; if counts differ, rescores with corrected EP. It does not bake. See [cache guide](adaptive-cache.md). Actual cache payloads are generated locally, not tracked; conservative source invalidation is intentional.
For a chunked calculation using the algorithm actually used for v28:
```sh
node tools/calibrate-chunk.mjs 0 100000
# Repeat for all ten disjoint ranges up to 1000000.
node tools/merge-calibration.mjs chunk-*.local.json
```
Chunk scorer assumes existing baked counts, checks strict implications, samples reference scores/suppression, and uses a v28-specific descending-edge invariant. For changed rules/EP that violate that invariant or changed counts, use reference CLI and review cycle safety independently. Do not trust partial chunks or mixed source hashes. Full reference CLI/Node filesystem run remains untested in connector environment. The original v28 intermediate histograms are referenced by blob IDs in the report, but these unattached objects are not guaranteed permanent; the report and reproducible code are tracked. When scoring changes, regenerate exact counts/cutoffs, validate, then bake PRECALC/CUTS and matching version, with DEFER_ROLL_CALIBRATION=false. Never present stale cutoff labels as current.

## Browser tests
See [browser regression checklist](browser-regression-v28.md). Mock DOM results are not visual tests. Current priority: complete remaining regressions, then P3 covered-badge mathematical explanations (Rough→Deficient implemented) and Juggler visualization (propose before implementing); scoring decisions are P4, lazy covered evidence and suspense animation later. Preserve current UI and accessibility; no new badge or scoring changes unless approved.
