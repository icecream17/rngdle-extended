# RNGdle+ developer handoff

## Current state
- Source of truth: this repository, `index.html`, main branch. Live: https://icecream17.github.io/rngdle-extended/. The old personal-site URL redirects; do not edit its old source.
- Version 34, 478 badges, BAKED_VERSION=34, DEFER_ROLL_CALIBRATION=false. CUTS=[3395,11851,22687,46983,83088,348349,25600767], 100 Transcendant, cap477465312. Save key rngdle+v3 unchanged.
- [Live backlog](../RNGDLE-EVIDENCE-PLAN.md), [supersession guidelines](../RNGDLE-SUPERSESSION-GUIDELINES.md), [badge ideas](../RNGDLE-IDEAS.md). Historical audits are snapshots, not live tasks. Current P4 batch closed; latest change routes Two Pair through Pocket Mirror when its witness supplies both distinct pairs, with Palindrome fallback for 81 exceptions.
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
See [v29 browser regression checklist](browser-regression-v29.md) and [historical v28 checklist](browser-regression-v28.md). Mock DOM results are not visual tests. Current priority: P1 browser regressions, P3 explanations/evidence, P4 scoring (closed). Juggler static timeline and optional animation, Rotational, Cyclic Shift, Digit Quine, Four Squares and Vampire formatting implemented. E1 redundant consecutive term equations rejected. E6 repdigit exception Note implemented. P3.40 explanation decision batch completed; see live backlog for accepted/rejected/held items. Preserve current UI and accessibility; no new badge or scoring changes unless approved.

## Latest calibration and workflow notes
v29 used exact histogram delta on v28 baseline: all million rolls scanned for distinct-pair pocket witnesses, 42849 candidates scored before/after, 23976 changed by −377 EP. Counts unchanged; rarity baked and available. Do not assume old unattached histogram blobs persist. Full CLI can regenerate exact distribution. Source-description edits may conservatively invalidate qualification cache even when predicates unchanged. User prefers direct GitHub commits, logically separated; read current source first; disclose untested browser/Node integration; no stale rarity labels. Link to this document when starting a new conversation.

P3.40 final decisions: A1, A2 and C4 approved and implemented (commit 484cd049b828195b3fbc50b84b469d6b8603b42590ba1f2fb059f097558e7040). This closes the current explanation decision batch. Syntax and isolated positive/negative coverageWhy checks passed; browser regression remains. Test 65, 28, 1024. Remaining: P1 browser checks, small figurate refinements, held P3 items, P4 consecutive-number conditional audit. New badge idea review may proceed; no scoring changes approved by this pass.

## Adding badges checklist
- Check existing predicates and stable IDs; specify family, exact predicate, description, boundary cases (0/1), positive/negative examples and credits.
- Review explicit, conditional and witness supersession, family precedence, coverageWhy, discovery independence and cycle safety. Do not add implications automatically.
- Review badgeEvidence, badgeDetail, evidenceHTML, UI and saved progress; preserve IDs and save key.
- Review adaptive cache dependencies and browser cache signature. Bump CALC_VERSION; recount PRECALC, EP, cap and CUTS; validate full score distribution and graph. Bake BAKED_VERSION only after calibration; explicitly defer rarity otherwise.
- Run cache tests, CLI calibration and browser regression; update handoff/backlog and report limitations.

v30 adds eleven approved positive-multiple badges (div52, div60, div64, div144, div256, div365, div1440, div1728, div3456, div5280, div86400). Independent families, no new supersession edges pending review; exact counts verified by enumeration, JS syntax checked, browser and full calibration pending. Existing zero behavior unchanged. See [divisibility review](divisibility-review.md).

## v31 nested supersession refactor
Fixed-divisor badges use D(fam,id,name,desc,divisor,includeZero=false), sharing predicate metadata, multiplication evidence and automatic strict edges. A covers B when A's divisor is a proper multiple of B's and A's zero policy implies B's. Generate immediate edges only; intermediate badges are guaranteed earned, and all earned badges propagate outgoing edges even when suppressed. Incomparable divisors stack; no blanket family grouping. Never transitively reduce conditional/witness edges through potentially unearned intermediates. Full Circle→Clean remains explicit. Perfect powers, sums of powers (exponents 3–18 only; no square-sum edge), and power anagrams now share the same nested-edge generator; existing sum/anagram edges verified identical. No unrelated mathematical implications automated. Browser cache signature includes divisor metadata; adaptive qualification source changes conservatively invalidate cache. All 19 fixed-divisor counts re-enumerated and matched PRECALC; strict closure completeness, IDs, cycle check and sample scoring passed. Full calibration and browser regression pending; rarity remains deferred. Commit 3ff52091a53e3c09eddff41fa4b21f88346d1005fef10207faaf1f58e029575d.

## Promotion-only reference review
Final placement decisions are tracked separately in [Reference Decisions](reference-decisions.md). Tiers remain subjective assessment and provenance. Existing S stays in current placement; new S and existing A/B start Selective; other non-rejected proposals start Slop. Review by chunks and promote only. No gameplay migration or scoring changes yet.

## v31 calibration and slice review status (2026-12-02)
Exhaustive calibration completed: 1,000,000 rolls, all 508 cached counts matched, 10,319 sampled reference score/suppression comparisons, 4,722,191 strict implication checks, 100 Transcendant, cap 477465312. CUTS=[3344,12262,24351,49238,91112,364739,33367743], BAKED_VERSION=31, DEFER_ROLL_CALIBRATION=false. Report docs/calibration-v31.json; bake commit a15da753bd81b0ec452a3b9dd9005b06e766083c0599e5fdd16d12334f637dcf. Direct predicates and independent indexed scorer used; Node filesystem/adaptive-cache integration and browser regression not run. Slice review established for now; preserve approved Root Two/Tau standalone, 32-bit Selective, Avogadro fixed Selective. Other slice recommendations are baseline pending migration, no new gameplay predicates approved here. Next review fixed contains patterns before exact pool promotions; evaluate frequency and overlap. 

## Reference migration review gate
Exact/Contains placement review complete. [Migration audit](reference-migration-audit.md) records provisional exhaustive union counts, omitted live predicates, slice and save migration blockers, and proposed witness-aware supersession. Stop before gameplay migration pending author review. Routine divisor-to-divisor coverageWhy removed in de1f828a271fcdf6427a85ccdf04db46a4f69ca61551b5f7c9040ae2d0ca2b33; syntax checked, browser not run. No scoring or predicate changes; v31 calibration remains valid.

## v32 reference migration — implemented
Author authorized fresh save if needed; key rngdle+v3 isolates old progress (not deleted). REFERENCE_DATA in index.html is the implemented inventory. Exact High 38 (2,631,579 EP), Low 70 (1,428,571 EP), Slop 143 (699,301 EP); Selective Contains 166,997 (599 EP), Slop Contains 62,119 (1,610 EP). Note Contains Slop is rarer than Selective, so raw EP hierarchy is inverted; explicit priority still favors Selective. Exact overrides all curated Contains on the roll; within mode standalone > selective > slop, including independent witnesses, as interpreted from author decision. All earned discoveries remain visible; a selective repeat embedded in a standalone pattern cannot score separately. Standalone slice families retain original predicates and family scoring; selective slice prefixes merged into Low Exact and Selective Contains, no progressive rewards there. Existing Lucky Seven retained, removed duplicate Slop 7; removed redundant 5555/55555 within Slop Contains, 1414 greeting exact duplicates Root Two, 112358 exact duplicates Fibonacci family. Boob variants merged into standalone Contains; compound Funny Numbers retained standalone. High/Low assignment editorial, not separately reviewed. No new arbitrary slice prefixes introduced. Existing unrelated mathematical badges preserved; 360 reference now separate from Full Circle family (independent reference scoring). Six-digit 727727 stays Contains by explicit decision. Full calibration all 1m rolls, 477 counts matched, 10,319 sampled reference scoring checks, 4,722,062 strict checks; 100 Transcendant. CUTS=[3399,11907,22749,47012,83013,347701,25600767], cap477465312. See docs/calibration-v32.json. Browser and Node filesystem adaptive cache integration not run. Browser cache signature includes reference entries/mode/rank; adaptive source invalidation expected. Remaining review: inverted Contains EP, global priority vs independent witnesses, original date/credit accuracy and legacy slice row discrepancies. Historical review tables above are not authoritative runtime inventory.

## v33 cumulative reference pools
High Exact 38, Low Exact union High 108, Exact Slop union both 251; Selective Contains 166997, Contains Slop union Selective 218931. EP 2631579,925926,398406,599,457 respectively. Full 1m calibration passed, 10319 score comparisons, 4722062 strict checks, zero count mismatches. Browser and local adaptive integration not run. Proposed Carousel: nonconstant Juggler with every absolute landing in [L,2L) and one permutation orbit (86 rolls); next-period bijection alone 530, uniform shift 12. Pending approval, no new badge or name changes yet.

## Approved next work
v33 cumulative pools accepted. Perpetual Motion approved (86-roll single-orbit next-period Juggler refinement); implementation/calibration pending. Nine approved display renames applied with stable IDs. Credit original RNGdle for every overlapping badge; see [credit plan](credit-plan.md). Original inventory and individual credits require verification.

## v34 implementation
Perpetual Motion implemented (86 rolls, 1162791 EP), strict Juggler supersession, shared animation and cyclic text only. Fixed accidental Takeoff/Touchdown ID changes from prior rename; old transient discoveries may need reset. Full calibration passed 1m rolls, 10319 score comparisons, 4722148 strict checks, zero mismatches. Credits page and initial per-badge/token notes implemented using third-party 230-badge extracted snapshot; 223 original entries mapped, 7 unmatched, 172 current nonpool badge IDs and 58 token/mode entries. Name/alias matching is provisional shared-concept comparison, not full predicate equivalence; verify partial overlaps, newer original inventory and Discord credits. Browser/local cache integration untested; see docs/browser-regression-v34.md. Credit-only changes do not change scoring.
