# Archived handoff through the original v61 release

Historical text preserved verbatim below. Historical “current”, “not yet approved”, and “next” statements apply to that checkpoint only; use the [current handoff](developer-handoff.md) and manifests for present status.

# RNGdle+ developer handoff

## Keep the next conversation able to resume

Always update the relevant repository documentation as work proceeds, including design-only conversations. Record decisions, holds and rejected options when they happen. Leave a durable checkpoint after each meaningful milestone, before long operations or context pressure, and before ending the session. A conversation may hit its limit without another turn.

Put details in the owning document and link it from here when needed. For unfinished work record the last verified state, relevant branch and commit or checkpoint, outstanding checks or blockers, and the next concrete action. Distinguish proposals from approved changes and staged work from published work. Save partial work on a work branch when needed. Keep main calibrated and never rely on chat history or a local scratch file as the only handoff.

## Start here

- Source of truth: [main branch](https://github.com/icecream17/rngdle-extended/blob/main/index.html). Live: https://icecream17.github.io/rngdle-extended/. Do not edit the old personal-site redirect.
- **Current release:** read [rank-cache-current.json](rank-cache-current.json) for version, badge count, cuts, cap, source identity, exact histogram location and tail coverage. Read [score-cache-current.json](score-cache-current.json) for the matching roll-to-EP shard manifest. Do not copy these values into prose.
- The immutable release report is named `rank-release-v{version}-{first 12 characters of sourceHash}.json` in this directory. Verify the live index blob, rank manifest and score manifest before beginning calibration.
- [Live evidence backlog](../RNGDLE-EVIDENCE-PLAN.md), [supersession guidelines](../RNGDLE-SUPERSESSION-GUIDELINES.md), [badge ideas](../RNGDLE-IDEAS.md), [gameplay design and decisions](gameplay-depth-ideas.md), [visual audit](visual-audit-v40.md).
- [Tangential audit and proposals (2026-12-17)](tangential-audit-2026-12-17.md): small site/tooling fixes, exact score extrema utility, and scoped quality-of-life proposals. Gameplay design stays P1.
- [Historical development log](developer-history.md) preserves earlier decisions and release evidence; it is not the task queue.

## Priorities and authorization

P0: correctness and save integrity. P1: gameplay expansion and progression, the highest active design priority. P2: layout/usability/accessibility evaluation. P3: mathematical evidence and explanations. P4: minor presentation and supersession review. P5: remaining Discord idea evaluation. Calibration and regression checks are cross-cutting obligations. Preserve held/rejected decisions and do not infer approval of mathematically valid edges or new modes from exploratory notes.

Current gameplay direction and unresolved decisions belong in the gameplay design checkpoint, not duplicated here. Preserve uniform Classic RNG, independently recording discoveries even when EP is suppressed, and separate Lab/puzzle/assisted records. Family winner is chosen before external suppression; all earned badges propagate outgoing edges. Preserve witness parity in scoring and evidence, and stable IDs/save key.

## Calibration and release workflow

1. Read [rank change recipes](rank-change-recipes.md), [rank cache release guide](rank-cache-release.md), and [score cache workflow](score-cache-workflow.md) before changing index.html. Obtain the pinned source and exact cache, review the full diff and dependencies; diagnostic flags do not constitute approval.
2. For scoring changes stage a bumped CALC_VERSION and deferred rarity outside main. Presentation/gameplay-only changes outside scoring markers still require source rebind, but do not bump scoring version or rebuild unchanged shards. Use the exact affected-set proof, or full fallback when dependencies or scorer semantics cannot be proven.
3. Persist and verify immutable rank source/cache and matching score manifest. Stage baked index, report and both pointers together. Verify staged head, then fast-forward the reviewed base only; never force-push. Do not publish deferred or stale scoring on main.
4. Run `node tools/run-rank-tests.mjs`, `node tools/test-adaptive-cache.mjs`, and `node tools/test-incremental.mjs` where Node is available; use the documented connector route otherwise. Verify counts, cap, cutoffs, top identities, graph safety, reference parity and hashes. Browser validation is separate. Keep large raw cache payloads out of model-visible context.
5. Verify public rarity examples against the actual scoring engine using `node tools/check-public-info.mjs`; refresh the table during scoring releases. Do not expose secret Transcendent examples in the public table.

## Gameplay and browser verification

The [OEIS badge inventory](oeis-badge-status.md) tracks exact, boundary, candidate, no-suitable-match and unreviewed links for every stable badge ID. See [boundary extension proposals](oeis-boundary-proposals.md) before changing any qualifying boundary or cover. Run `node tools/test-oeis-inventory.mjs` to check the registry IDs, status totals and exact-only footer mapping. An isolated footer change needs a presentation-only source rebind. The [third audit](oeis-badge-status.md) checked the remaining predicates, including provisional search misses.

The [Missing Digit deduction notebook](missing-digit-deductions.md) collects hand-picked, verified puzzle examples.

The [gameplay design checkpoint](gameplay-depth-ideas.md) records current design decisions and experiments. For browser coverage see [browser regression checklist](browser-regression.md); historical checklists and audit results are in the historical log. Record testing scope and limitations per release; a mock DOM test is not a visual or real-browser test.

## Badge changes checklist

Use [the full badge introduction/change checklist](badge-introduction-checklist.md) for every new or changed badge. It covers authorization, exact predicate and witness, boundary/duplicate/series/supersession review, credits and OEIS inventory, evidence colors and accessibility, Collection direct examples and hidden policy, gameplay/levels and puzzle verification, save/record/achievement compatibility, exact calibration, public percentiles, promotion and testing. It replaces the former short list; do not treat any new badge as a one-line declaration or manually bake browser counts.

## Classic records and hidden discoveries

Read the [design checkpoint](gameplay-depth-ideas.md) for shipped behavior, deferred Lab concealment, duplicate policy discussion and record presentation ideas. Run `node tools/test-records.mjs` and `node tools/test-roll-surprises.mjs`. The former runs real handlers with a simulated DOM and storage. See the [v54 calibration report](rank-release-v54-5c7cc0704219.json). Eleven rolls changed. Four new OEIS rows await review.

The [current browser checklist](browser-regression.md) tracks unresolved work. The author closed the old v29 checklist. The [records presentation release](rank-release-v54-8ca9710752cb.json) adds bottom-ten tracking and placement notices with no score changes. 
[v55 calibration](rank-release-v55-6c854f0be013.json) adds [Collatz Record](gameplay-depth-ideas.md#collatz-records), conditional 500+ coverage and Tricenturion at 300 ordinary discoveries. The champion shipped in v56. Run `node tools/test-collatz.mjs` for full-range record membership and payout checks and `node tools/test-records.mjs` for simulated DOM evidence and achievement boundaries. Check actual narrow-screen wrapping and achievement display in a browser separately.

[v56 calibration](rank-release-v56-6779a16bf36a.json) includes 1, The 524-athlon, and revised 300+/400+ coverage. See [Collatz records and reveal design](gameplay-depth-ideas.md#collatz-records). The records suite drives digit timers and checks signed placement changes. Actual browser timing and chart layout remain open.

## Public guide

The [v57 guide update](rank-release-v57-8eaff45081ed.json) keeps scoring unchanged. The static info page explains series, the 0/1 cap and reveal modes. Run `node tools/check-public-info.mjs --write` after calibration to refresh the visible rarity table. The check also verifies the cap rule and Repeated digits example. The public guide intentionally omits the hidden rarity name and revealing numeric cap examples; never reintroduce them. With scripting disabled, index.html hides the game and links to the guide and credits. Check the fallback in a browser with scripting disabled.

## Coverage display

The [v57 presentation update](rank-release-v57-f12227d39102.json) preserves scoring and all shard references. Classic and Lab show one shortest active path from the displayed winner through any intermediate badges. On 1, Bit covers Odd via Star Number. The one-point star qualifies and 6k(k−1)+1 is always odd. The shared coverage explanation occupies a full flex row. Run `node tools/test-records.mjs` for direct and indirect coverage checks.

## Power and boundary checks

[v57 calibration](rank-release-v57-a00b84cb5632.json) adds [Bit and Single Digit coverage](oeis-boundary-proposals.md#bit-and-single-digit-coverage-v57). The records suite checks the [connected-term palette](gameplay-depth-ideas.md#classic-reveal-and-digit-colors) in rendered HTML. Check visual contrast separately.

Run `node tools/test-power-boundaries.mjs` with the rank tests. See the [v53 decisions and verification](power-coverage-v53.md) for the family cutoff, original-game credits, active-path checks and the equal-sum cycle. Release versions and cache identities always come from the manifests.

## Historical verification record (2026-12-10)

Node 24: 48 rank and 174 score tests, adaptive codec and ten incremental filesystem integration scenarios passed. All 512 badge examples qualified on the audited v50 source; cap and six of seven public examples matched, with the Mythic example corrected to 3,818,734 EP for 100001. Live Chrome smoke test: 512 badges, Lab scoring, Binary Soul coverage, target and Max EP puzzle answer reveal, Max EP Lab inspection, and unchanged Classic progress passed; no game-origin errors observed. Full animation, mobile, reduced-motion, persistence and migration regression still outstanding. This is a dated test record, not a promise about subsequent releases.

## Exact percentiles and usability

See [v57 quality-of-life design and verification](qol-v57-percentiles-settings.md) for the Classic/Lab percentiles, Settings, collection ordering/Example layout, Lab deep links and input, and record inspection. The exact histogram-only public asset is versioned separately: regenerate on scoring changes as described in the rank recipes. Export/import, cross-tab protection, badge tree, actual historical replay and badge-update changelog are explicitly deferred; the four accepted OEIS audits and witness work remain open. Do not infer new scoring rules from these changes.

## Arithmetic evidence — v57

Equation and Power Equation now link the three contiguous operands/results to distinct accents using the actual witness. Balanced, Balanced Pairs, Half Divisor, Interleaved Sequence, Pitch-shifted Echo, Two-Digit Consecutive, 2 Consecutive (Nearby), Right Angle, Pythagorean Triple, Sum Pairs and Complement share the same term-link pattern. In Right Angle the computed hypotenuse stays neutral; in Nearby only the witnessed substrings are tinted. No scoring predicates or layout of decimal digit rows changed. See `tools/test-records.mjs` for term-color regression tests; actual browser contrast and wrapping remain unverified. See [mechanics and narrative exploration](mechanics-and-narrative.md) for the new design discussion, not an approval to add game modes.

## Deduction level design and Zipper decision

See [level design and experiment discipline](mechanics-and-narrative.md#level-design-and-experiment-discipline--2026-12-18), the [deduction notebook](missing-digit-deductions.md#authored-deduction-levels--2026-12-18), and `node tools/test-deduction-puzzles.mjs`. Fixed level progression is a recommendation, not an implemented mode; candidate solutions are verified but not human-playtested. The [Zipper → Absolute Spacing decision](../RNGDLE-EVIDENCE-PLAN.md#zipper--even-spacing-absolute-decision--2026-12-18) favors a conditional edge, with exact overlap and hypothetical local score impact calculated; this discussion did not publish a scoring edit. Read current manifests before any later release.

## v58 Zipper spacing and authored chapter design

The prior Zipper decision is now implemented in v58. See [release report](rank-release-v58-2cd2f14fe9f0.json) and [backlog decision](../RNGDLE-EVIDENCE-PLAN.md#v58-zipper--even-spacing-absolute--implemented); both exact manifests and public frequency data updated. Predicate counts remain unchanged. Tests: rank/score, adaptive/incremental cache, examples (refresh + exhaustive check), public info/percentiles, puzzle seeds, mock DOM coverage and separate discovery, 15 deduction fixtures. Browser visual checks separate.

The new [level design checkpoint](level-design.md) separates the goal of mathematical appreciation from deduction as one mechanism, describes badge introduction/progression, the authored first chapter and per-badge review/evaluation. No level UI or unlock system was added. The author-proposed four-hole Deep Void + Complement puzzle is verified as 9900. Continue badge review as a deliberate design process, not mandatory random-roll gates.

## 2026-12-18 focused badge references and length audit

- Current v58 presentation-only refinement: remove Zipper → Even Spacing (Absolute) explanation without changing coverage. Focused Collection URL `#collection/<stable-id>` shows one badge and links back to the Collection, restores search/filter state and uses the ordinary card/example. Missing Digit's ordinary target has a direct link and focused view can return to the same puzzle without awarding anything. Hidden/unavailable badge IDs do not reveal hidden definitions. Max-EP has no target link. No new savings or score versions.
- Source identities changed, exact scoring unchanged; refreshed pinned rank baseline and score manifest (0 changed roll scores, all 12 shard hashes unchanged). See current manifests and rank release report. Records, 17 deduction fixtures, rank, codec, incremental, percentiles, and public-info checks passed; focused-view checks run in the existing simulated UI, not a real browser.
- [Digit-length exact audit](digit-length-coverage.md) is reproducible with `tools/audit-digit-length-coverage.mjs`; 14 structural candidates were proposals in v58; all three candidate categories are now implemented in v59. [Level design](level-design.md) updated with faster progression, one tutorial then combinations, on-demand badge references, new checked deductions. User has not approved building authored level mode.

## v59 digit-length coverage (2026-12-18)

Author approved Recommend, Consider, and Secondary size consequence candidates from the [audit](digit-length-coverage.md). Twenty strict edges cover all 28 candidates using eight existing directed paths, each verified exhaustively; all qualification counts/cap unchanged. 291,195 rolls lose 111 EP each. [Exact release report](rank-release-v59-45d53d1b37e9.json), current manifests, and public percentile asset updated atomically. Ten changed score shards verified by readback, two reused; exact graph delta checks all strict-source memberships and 2,026 sampled old/new reference scores and rejects potential new cycles. Six Digits retains discovery, paying Collection example and appropriate Lab evidence. Public Rare example revised and checked. Run `node tools/test-digit-length-coverage.mjs` (all 28 memberships, path and direct-edge necessity), `node tools/test-records.mjs`, and usual release checks. Browser visuals not tested separately. Author has not approved building authored level mode.

## v59 evidence color consistency (2026-12-18)

Both Strobogrammatic variants now reuse the decimal mirror-row palette for both glyph copies. Juggler and Perpetual Motion use one color per throw position across chips/timeline/animation. Direction graphs use each digit's incoming direction (first digit inherits first outgoing move; singleton uses primary) across chips, edges and vertices. RGB-based badges use RGB channel colors on actual decimal digits and padded pairs. Alternate-fang factor evidence uses stable digit-value accents across the distinct witnesses. No change to scoring, badge counts, save or example identities.

The [source rebind report](rank-release-v59-9733c7acac3a.json) confirms zero score changes and all 12 existing score shards reused. `node tools/test-records.mjs` exhaustively checks the chip and SVG color attributes on 786 qualifying strobogrammatic renderings, direction/juggling/RGB and alternative-fang mapping, and malformed color values on all 519 Collection example renderings. Rank/codec/incremental/percentile/public-info/deduction checks passed. Local Chromium launch could not run because the system browser binary was absent; computed colors/visual appearance in a real browser are not established by the mock-DOM checks.

## v59 perceptual ordered evidence gradients (2026-12-19)

User approved the fifth gradient preview for appropriate badge families. See [design checkpoint](gameplay-depth-ideas.md#v59-perceptual-ordered-evidence-gradients--approved-and-implemented) for exact scope, dimensional changes, maintained categorical semantics and numerical checks. Shared cached gamut-safe border/fill palette uses equal RMS OKLab steps, per-theme endpoints, and witness-preserving rank/depth/position. Scramble/Mini Scramble include the sorted witness. `node tools/test-records.mjs` also checks 120 numerical ramps, the approved palette, chip/term/diagram matches and categorical exceptions. [Source rebind report](rank-release-v59-d970ecc6fe84.json) verifies unchanged scoring and all 12 score shard refs retained. Browser rendering and user perception are separate; local Chromium binary missing.

Follow-up: ordinary `con2` and contained `con2c` also use the same numeric-term palette (e.g. 1213 and the contained 45 on 362745), completing the consecutive-number family. Full records suite rerun passed, including two-consecutive-number witness checks; exact score delta remained zero and all original shards reused. [Final source rebind](rank-release-v59-93b25986b873.json). At the first live-page check GitHub Pages still served the earlier uniform Scramble, so no live visual verification was possible yet.

## v59 solid digit-height graph points (2026-12-24)

Digit height graph vertices now use the corresponding digit accent as both fill and stroke (closed solid points), preserving the ordered/directional palettes and line-to-destination mapping. Juggling zero-throw markers retain an intentional hollow marker for absence of a throw. No predicate/evidence witness, scores, records, examples or save changes. The full records suite checks vertex fill/stroke identity and chip/line parity; rank/score, adaptive, incremental and public guide tests passed. [Exact source rebind](rank-release-v59-4b9b018c05c7.json) verifies zero changed roll scores and all 12 shards reused. Actual browser visual verification is separate.

The author requested [surprising badge ideas and tasteful design principles](surprising-badge-design.md), with five independently counted candidate rules (not approved implementations). The same note explicitly restates the actual non-sideline P1 backlog: authored opening chapter prototype and human playtesting; badge-by-badge mathematical affordance review; then a focused alternative mechanic and broader progression decision. No mode or new badge was added.


## v60 authored chapter + Perfect Ten coverage (2026-12-24)

Author approved the first playable sequence and Perfect Ten → Feather. Games now defaults to a level-selection screen with five numbered construction/deduction challenges and optional bonus; local previous/next/all-level navigation, inline rule and choice definitions, optional hints, reveal (no completion), retry, and stable completion save/reset. Random puzzles remain available; Classic, Lab, achievements, random activity stats and discovery are untouched by chapter play. See [level design](level-design.md#v60-first-playable-chapter-2026-12-24). Test `node tools/test-authored-levels.mjs` verifies the exact legal completion sets and simulated browser flow; real browser visual and human playtesting remain separate.

Perfect Ten implies Feather strictly: sum 10 is less than 15. All 2,997 Perfect Ten rolls retain both badge discoveries but lose 2,667 duplicate EP; qualification counts, cap and Collection example choices remain unchanged. Eleven cache shards patched, one unchanged; v60 rank and score cache pointers/percentiles and public rarity guide bind the exact recalibrated source. The author favors Double Reading, holds Square Portrait, and suggested split questions; exact explorations are documented in [surprising badge design](surprising-badge-design.md#follow-up--123-and-split-relationships-2026-12-24). No proposed surprise badge implemented. Actual P1 remaining: playtest and refine the first chapter for appreciation (deduction, comprehension, transfer, curiosity), systematically review badge affordances, then compare a focused alternative mechanic if needed and decide broader chapter/game progression. 

## Approved surprise badges and self-reconstruction research (2026-12-24)

Author approved Double Reading and Inverted Echo and asked to focus this prompt on the self-reconstructing expression candidate. [Exact design and proof](orderly-friedman-design.md), [648 orderly numbers](orderly-friedman-numbers.json), [verified broad/flat witnesses](orderly-friedman-witnesses.tsv). The broad completeness is published; the flat 91-roll count was independently proven by exhaustive modular filtering of 4,266,450 gap fillings plus exact verification of all 177 survivors. Reproduce with the C++ audit and Python verifier linked in the note. No new Friedman badge approved. The two prior badge approvals are recorded, with Equation/Double Reading shared series and Halfwise Echo series recommendation, exact overlaps and conditional Homogeneous consideration. Next scoring release may implement Double Reading and Inverted Echo with full witness/registry/family/score verification; main remains v60 and no runtime code changed this pass. Core P1 gameplay work remains as stated above.


## v61 badge authorization and checklist review (2026-12-24)

Author approved Self-Expression (broad orderly Friedman rule) only; Direct Expression standalone is rejected. Research established 24 direct-expression rolls with multiple syntactic solutions, three with different decimal partitions, and one with different largest nontrivial power values. Author allowed a hidden badge for multiple solutions; choose the uniquely interesting latter criterion for Alter Ego rather than trivial algebraic rewrites, and cover Self-Expression. This narrowly defined secret is based on the independently verified direct-expression subset, not a claim to enumerate all inequivalent parenthesized solutions. The [full badge checklist](badge-introduction-checklist.md) is updated after comparing current source, evidence/registry/Collection, gameplay/activity and exact release workflows. The earlier approved Double Reading and Inverted Echo are included in the same calibrated release. The new badges do not expand the authored or random puzzle pools automatically. Read current manifests for release status.

Release verification: [v61 rank report](rank-release-v61-ce719b83c02f.json), current rank and score manifests, 523 badges, exact counts 648/32/5280/1 for the four new predicates, 5,778 changed scores out of 22,887 candidates, unchanged cap, all 12 score shards patched. New expression tests exhaustively checked membership, graph and family overlaps, and simulated witness and secret-discovery behavior. The complete rank, cache, incremental, OEIS, records, surprise, public-info, percentile, deduction, authored-level, seed and example checks passed. Real-browser visual testing and human playtesting remain separate.
