# RNGdle+ — gameplay depth and interest ideas

## Current route

For active work, read [current priorities in the handoff](developer-handoff.md#current-focus) and [the implemented chapters and evaluation plan](level-design.md). This document is an idea/decision notebook; earlier proposals and implementation status below are dated, not an independent queue. See [surprising badges](surprising-badge-design.md) for the latest badge-specific decisions.

## Number manipulation as play, independent of badges — 2026-12-26

**Author direction (after Chapter 2 was implemented):** games need not be closely connected to Classic EP or badges. This opens a much wider design space of actually manipulating numbers. The author proposed a square grid of colored, possibly rounded e-bits where a player competes against a computer for the larger color total; alternatively, moves could create higher-value spatial patterns while the opponent disrupts them. These are examples, not a fixed specification. The specific hurdle is making manipulation visually intuitive while preserving enough freedom and strategic depth to be fun, especially when big numbers cannot readily be held in one's head.

### Design implications

- Start with the **play verb** and the competing incentives, not the badge catalogue. Move, rotate, split, merge, carry, exchange and block positions can create an interesting state space even if the player already understands every mathematical rule. Appreciation may come from noticing an invariant or exploiting a surprising strategy; no comprehension quiz, Classic reward, badge dependency, or numeric calculation exercise is required.
- Big integer arithmetic should be exact internally if needed, but externalize state into place-value bands, colored pieces, grouped digits and summaries. A move preview should show the local consequence, newly made/broken patterns, and exact signed change to each score. Avoid requiring a player to memorize several six-digit values or mentally add a board full of astronomical integers. Keep an exact total available, rather than substituting a visually convenient but mathematically wrong estimate.
- A board of all distinct weights growing as \(e^k\) is a caution, if that is the intended meaning of e-bits. Since \(e>2\), every power outweighs the sum of smaller powers. Even rounded small powers (1, 3, 7, 20, …) show the dominance. A simple unopposed claim-the-biggest-game would be degenerate; repeat weights symmetrically, let small cells support valuable moves, choose a different weight progression, use overlapping groups, or make the objective pattern-based. This is a design question, not a rejection of e-bits.
- The opponent needs to produce decisions, not simply make the current puzzle harder: competing goals, interactions, forecasts, and tradeoffs. A competent simple opponent and a bounded number of turns permit quick replay. Measure whether the same obvious greedy move wins every time, whether the starting position/first-turn advantage dominates, and whether moves are reversible in ways that lead to boring loops. Compare against random, greedy and shallow-search opponents; play both sides. Do not add meta-economy or player leveling to compensate for an uninteresting game.
- A mode can be judged by whether the player wants to try a different move or rematch, whether they can explain why a move was good, and whether a familiar player still has strategic choices. The authored chapters remain a separate educational/construction experiment. The useful target is voluntary experimentation, not more completed tasks or necessarily more badges discovered.

### Small prototypes to compare (design only)

1. **Bitshift duel (first choice):** 5×5 fixed grid of weighted places, symmetric distribution of repeated weights, equal or nearly equal initial colored bits. Select a contiguous 2×2 square and rotate it a quarter-turn. Rotation changes who controls each weight while conserving the number of bits of each color. Show the predicted score delta, the newly controlled places, and the opponent's potential reply. A fixed short match and no immediate reversal/same-square reply are candidate rules, only if playtests show cycles. Vary setup or let players swap sides. Test the weighted objective first.
2. **Pattern clash:** reuse just the grid and rotate/swap actions, but score spatial formations (e.g. connected runs, loops or symmetric arrangements). Highlight completed/broken motifs, with exact point contribution and a clear policy on overlaps. This creates constructive and defensive decisions without relying on Classic badge meanings. Test as a separate objective rather than mixing two score systems immediately.
3. **Carry workshop:** use a visual positional accumulator where two same-rank tokens merge into one next-rank token and a split reverses it. Players seek a shape or positional target under limited space/moves; carries propagate visibly. Conservation of numerical value and usability of space create tradeoffs. A later competitive variation could contest space or formations, not compare totals that are conserved by construction.

Prototype only one loop at a time. Small UI with selected-move preview, undo while planning (not after opponent response), replay, and exact state invariants; no Classic progress or game rewards. Verify legality and termination, symmetry, exact scoring, and real mobile play. Then let author/new-player enjoyment determine whether it earns a permanent place in Games. No new mode, specific board rules, opponent policy, or integration has been approved in this discussion.

## Appreciation-led chapter design — 2026-12-18

The author clarifies that the goal is appreciating mathematical properties, not deduction as an end in itself. See [level design for mathematical appreciation](level-design.md) for the proposed progression, first chapter (including the author's all-unknown Deep Void + Complement puzzle), initial badge-by-badge interaction worklist and evaluation ideas. Fixed levels introduce badges in a pedagogically useful order, with separate puzzle exposure rather than Classic discoveries. No levels/UI, progression gates or new currencies shipped by this design discussion. The [notebook](missing-digit-deductions.md#mirrors-and-complements--first-chapter-fixtures) and fixture test record exact solutions.

## Authored levels and design discipline — 2026-12-18

The author proposes levels instead of randomness in suitable minigames and flags the haphazard design/experiment cycle. Recommended direction: design fixed, progressively composed deduction levels first, preserve RNG for Classic and adaptation-focused modes. Establish a coherent desired experience and test one hypothesis at a time. See [level design and experiment discipline](mechanics-and-narrative.md#level-design-and-experiment-discipline--2026-12-18) and [the verified authored fixtures](missing-digit-deductions.md#authored-deduction-levels--2026-12-18). No actual level mode, progression or game mechanic has been added.

## Deduction as a game mechanic — 2026-12-18

See [mechanics and narrative exploration](mechanics-and-narrative.md) for game-design research, the distinction between badge rules and player actions, connected deduction encounters, alternative action verbs, and a small playtest proposal. The author asks for possibilities; these are exploratory ideas and not a new mode or progression decision.

## Return to core gameplay — 2026-12-18

The December quality-of-life sidetrack (exact percentiles, settings, collection/Lab navigation, direct badge examples and spoiler-free public guide) is complete for this pass; see [quality-of-life decisions](qol-v57-percentiles-settings.md) and [badge examples](badge-examples.md). The author asks what comes next. No new mode or overarching progression plan has been authorized here.

**Recommended immediate experiment:** curate and playtest a small set (roughly 6–10) of hand-picked two-hole, two-constraint number-construction puzzles from actual badge rules, rather than making a large random generator or adding progression gates. A good puzzle should have a reasoning chain: one condition forces a structural feature, another narrows the remaining possibilities. Use forbidden conditions only if they genuinely eliminate candidates. Check all legal completions; show the whole solution set and the intended reasoning after the attempt. A single unique answer is not necessary, but the choice should feel deducible rather than blind. Try a few distinct deduction types (mirror/rotation, arithmetic/divisibility, digit-count/adjacency, base representation) in the [deduction notebook](missing-digit-deductions.md).

Compare this with one small Number Draft/contract experiment (three visible candidates per round, one meaningful multi-round objective, clear tradeoffs between EP and contract progress). The earlier one-hole challenge improved only to mildly interesting, and Max EP felt random; do not equate higher difficulty with improved agency. If reasoning puzzles are enjoyable, expand them into a reusable challenge library; if strategic selection is stronger, prototype Draft/Forge. Expedition/chapter progression can then connect proven activities through multiple routes instead of adding gates around unproven mechanics. Keep basic modes accessible and preserve separate assisted-mode state and uniform Classic RNG.

## 2026-12-16 — secret discoveries and personal records

**Implemented.** [Cursed cards](https://github.com/icecream17/rngdle-extended/commit/c8d9af777a602eee105412575a76cce01610199c552a0860d37891a432e1adb3) appear only on the completed Classic reveal. They leave no discovery or achievement record and add no EP. Run `node tools/test-roll-surprises.mjs`. Visual verification is outstanding. Keep the triggers out of player-facing notes.

**Implemented in v54.** Transcendent discoveries award ordinary rarity-derived EP. Classic unlocks their own collection section, with no undiscovered slots or denominator. The ordinary collection and achievement thresholds exclude them. Existing discoveries of Munchausen, Digit Quine, Reverse Engineer and Exact Cyclic migrate via stable IDs. Cyclic now shows the rotations under multiplication by 2 through 6. The overall roll tier remains score-based. A roll can unlock two secrets together, as 2178 does.

**Lab concealment remains on hold.** Lab previews accurate EP and ordinary badge details without unlocking secrets. It withholds Transcendent badge styling until discovered. Hiding the identity altogether is still open. Consider how to reconcile an unexplained EP amount with Lab's role in checking results. Cursed cards are separate and absent from Lab.

**Four new scoring discoveries.** Exhaustive enumeration over 0–999999 and the new calibrated counts agree.

- Second Bite (1). Under the existing Vampire rules, 125460 alone has two unordered fang pairs, 204 × 615 and 246 × 510. Show the same six digits regrouping. The second witness is stored separately. Second Bite covers Vampire.
- Return Address (1). For a multi-digit number ending in d > 1, multiplication by d moves precisely that digit to the front. Only 102564 × 4 = 410256. It covers Turntable.
- Closed Circuit (3). Exact period three under the sum of digit factorials, starting on the cycle. 169 → 363601 → 1454 → 169. Entering later does not qualify.
- Mutual Admiration (6). Two distinct k-digit numbers map to each other by summing kth powers of digits. Pairs are 136 ↔ 244, 2178 ↔ 6514 and 58618 ↔ 76438. The partner can be shown as evidence without granting a second discovery.

### Personal records in v54

Achievements → Personal records ranks the ten highest-scoring Classic roll events by credited EP. Each stores the rolled number, lifetime roll ordinal, credited EP after the cap, original roll tier and calculation version. Recording happens in the same save as the award, before the animation. Equal EP sorts by earlier roll. Lab, puzzle answers and previews never enter the list. Old aggregate saves start with an empty list. Reset clears it. The original award stays fixed across balance updates. Cursed metadata is never stored.

**Lowest EP and placements shipped.** The bottom ten use the same event format, lowest first. A top-only save starts the bottom list on its next Classic roll. Each list starts announcing new placements after 99 tracked rolls. Older saves lack an exact tracking start, so the earliest retained roll is a conservative starting point. First place shows how many rolls the prior record stood. Places 2–10 show an ordinal and signed EP change against the previous occupant of that slot. A lower score shows a minus sign. Notices belong to the completed reveal and do not replay on reload. A tie can enter below an earlier equal score.

**Duplicates undecided.** Both lists still rank events. A possible distinct-number view would show an occurrence count, the highest original credited EP for the top list and the lowest for the bottom list. Keep the version, tier and ordinal of each extreme separately, retaining the earliest tie. A buff can replace the high and a nerf can replace the low. Only a new placement or improvement merits a notice. Repeat counts alone should update quietly. Never infer lifetime counts from the ten retained events. For true counts from a known start, maintain a separate per-number store even after eviction, consider IndexedDB and reset behavior, and avoid rewriting a growing history on each roll. A bounded alternative can only promise counts while tracked. Keep this decision open.

### Future presentation and Museum ideas (discussion only)

- Consider “First Mythic in 8,214 rolls”, “Your first Transcendent roll” and “Highest-scoring roll since v54”. These need explicit milestone tracking or a known start date. A truncated list cannot establish a lifetime first or a dry spell.
- Expand a row to revisit the number, original circumstances, badges and math. Keep the old EP and rarity visible beside an explicitly labeled current Lab valuation. For example, 524288 earned 88,376,888 in v52 and 33,339,228 in v53. Store timestamps, new discoveries, individual payouts or versioned evidence only if historical reconstruction is wanted. Never persist rendered HTML. Replaying evidence should not roll, unlock, award EP or reproduce Cursed surprises.
- Expand the lowest EP entry to show what little it qualified for. Consider longest-standing best, most earned badges, most independently scoring badges, most covered badges and most first discoveries on one roll. Specify whether a record measures a single event or the span before it was beaten.
- A manual shelf of perhaps ten favorites with optional nicknames and notes can preserve low-scoring numbers, first discoveries, beautiful overlaps and multiple witnesses. Keep this independent of automatic displacement. Distinguish origins if expanded beyond Classic. See the Museum section below.
- Suggested order after the initial records list is expandable evidence, then favorites, then secondary records. No additional features are approved by this ordering.

## Collatz records

Rank counts all starts from 1 through n with at least as many steps as n. It is always at least one, so rank × 7,000 ≤ n already requires n ≥ 7,000. The first hit is 10,971 (267 steps), with 356 hits below one million.

The full positive range has 44 strict records including the trivial 1. Ten further rolls tie the standing maximum. v56 includes the initial record at 1 and requires a strict increase thereafter. Filtering the candidate roll never resets the comparison pool.

| Eligible starts | Strict records | Base EP | Also top 1% | Also top 1 in 7,000 |
|---|---:|---:|---:|---:|
| ≥ 2 | 43 | 2,325,581 | 32 | 18 |
| ≥ 100 | 32 | 3,125,000 | 32 | 18 |
| ≥ 7,000 | 18 | 5,555,556 | 18 | 18 |

v56 pays 2,272,727 EP for 44 records. The initial record has no predecessor or trajectory segment. Later holders see the previous holder, total and margin. All 5,617 starts over 300 steps reach Top 1%, and all 101 over 400 reach Top 1 in 7,000. Pair these by conditional coverage because these implications depend on the range. The 500+ path now goes through 400+. Both absolute and relative families retain their own discovery evidence. Of non-records, 5,269 lose the 1% payout and 94 lose the 1-in-7,000 payout. The 238 over 300 but under the next threshold with the stronger relative award retain it.

### Absolute champion

The 524-athlon is a hidden scoring discovery for 837799. The range stays fixed below one million. It covers 500+ and Record, reaching both lower families through them. The log chart highlights the peak at step 58 and marks the final 16 steps beyond the previous record. The roll ranks #40 at 100,033,858 EP, displacing 28 from the top 100. Nine hidden badges span 22 numbers, 12 of which make that tier.

### Classic reveal and digit colors

During animated reveals only, each leading zero already locked increases the next digit's tick interval (80, 92, 116, 152, 200, 260 ms). Resume 80 ms after locking a nonzero. Preserve Skip, reduced motion and instant reveals.

v57 uses the palindrome OKLCH hue shift for three and four consecutive terms (whole, contained and scrambled). Palindromes move inward from both ends. Consecutive terms move from the smallest to the largest, with one hue per integer even across a change of width. Scrambled and sorted rows share colors by value. Independent pairs like 11|77|33 retain categorical colors. No other family changed.

## Active exploration — badge-first construction and meaningful choices

The immediate design work is to curate and playtest multi-hole deductions in the [Missing Digit deduction notebook](missing-digit-deductions.md). The concepts below are future directions. An overarching progression goal is still open.

Target-badge Missing Digit selects a category and target first, then chooses a qualifying number from a deterministic offline seed pool (up to 128 per target, or every qualifying multi-digit seed when fewer exist). It hides a digit and enumerates legal completions live, rejecting trivial all-valid masks. No Classic scoring changes. Regenerate when target predicates change. This removes rare-target fallback repetition without making the puzzles inherently deeper.

Next experiments (design only, not an approved roadmap):

1. **Reverse Engineering / Badge Builder:** Build a number from two requirements, with optional forbidden badge (e.g. palindrome + divisible by 7, without repeated adjacent digits). Start from a partially filled number or allow two edits. Give exact feedback about satisfied objectives, not just right/wrong. Generate from actual qualifying witnesses; enumerate all legal completions and reject impossible/trivial objectives. Difficulty should reflect deduction and reachable solution count, not badge EP.
2. **Number Draft:** Three revealed numbers, choose one to satisfy a persistent contract over five rounds (e.g. acquire three distinct pattern badges or maximize distinct families). Show scores and overlapping badges before choice so tradeoffs are comprehensible. Draft tests strategy rather than guessing a hidden EP value.
3. **Digit Forge:** A source number, two edits, and a target badge set. Preview exact changes, show newly earned/lost badges and explain conflicts. Reward completion and minimal edits separately; do not count crafted numbers as Classic discoveries.
4. **Mathematical Detective:** Reveal three positive examples and one negative example; identify the shared badge from plausible choices. Show evidence after answering, favor badges with understandable witnesses, and disambiguate equivalent predicates.
5. **Adventure framework:** If the small mechanics prove enjoyable, use optional branching challenges in thematic chambers. A Mirror Chamber might combine palindrome construction, a symmetry detective puzzle and a choice of Classic discovery or Forge mastery as an optional completion route. Basic activities remain accessible; advanced challenge variants can unlock through multiple paths. No mandatory rare-roll grind or permanent odds upgrades.

### Verified construction experiments

Using the actual current predicates, exhaustively enumerated the legal completions of these example two-hole masks (no leading zero). These are possible prototype fixtures, not live content or proposed badge supersessions.

| Mask | Required badges | Forbidden badge | Valid completions |
|---|---|---|---|
| 1??01 | Palindrome, Divisible by 7 | Contiguous Pair | 10101, 10801 |
| 1??4 | Equation, Sequence (3) | Palindrome | 1234 |
| 1??1 | Binary Palindrome, Harshad | Palindrome | 1161, 1651 |

The first condition alone permits 10, 6 and 8 legal completions respectively; the added conditions narrow them to two, one and two. A player can reason about the individual constraints, unlike blind maximum-EP guessing. A two-hole mask has at most 100 legal completions, so this experiment can use exhaustive checks without needing rank-cache access. Difficulty and enjoyment still require playtesting; solution count alone is not a difficulty measure.

Evaluate each prototype on decision quality, learning/insight, replayability, feedback and integration. A successful number construction should feel explainable, not like a lucky guess; Max EP can remain a discovery-oriented experiment rather than the main skill test. Keep the current Classic RNG, EP, badges and achievements separate from experimental scores.


## Playtest and keypad review (2026-12-09)
Playtest feedback: curated Missing Digit improved from very boring to mildly interesting; Max EP feels random. Before expanding constraints, investigate insight, deduction, discovery, agency, mastery and surprise; avoid difficulty that merely rewards guessing among ten digits. Max EP may deliberately embrace random opportunities and post-choice mathematical discovery. Implemented ranked legal completions after submission/reveal, with chosen/best markers and direct Lab inspection; no Classic progress. Broadened white core of Transcendent sweep, preserving duration and preview options. Proposed (not yet approved or applied): keypadclosed -> sandwich. Exhaustive audit: 960 closed shapes, all among 66,420 Sandwiches; four-digit Sandwiches 729 = 588 triangles + 81 repeated middle + 60 collinear. Existing sandwich -> pair edge retained. Requires scoring delta calibration and release promotion if approved. Browser regression and presentation manifest rebind remain pending.

## Gameplay and presentation update (2026-12-09)
Target-badge Missing Digit now chooses one of five categories then a target among 15 curated badges, searches qualifying seeds with verified example fallback, and enumerates legal digits; rejects all-valid puzzles and avoids immediate repeated target where possible. Max EP is a separate experimental variant, scores all legal completions with the actual capped scoring engine, accepts ties and reports chosen/best EP; no achievement or Classic progress. Public rarity examples and inclusive minima (CUTS + 1) are maintained in info.html; validate the table with the release check. Adaptive familiar group delay restored to 80 ms; slow delays remain 450/750 ms. Dark label AL provisional; Madoka pink #ffb6bb retained as named CSS accent and light label. Softer wider Transcendent sweep; corrected public spelling without changing achievement IDs. Preview options preserved. Presentation-only source changes still require rank/score manifest rebind; browser regression pending.

## 2026-12-09 — reveal and gameplay exploration
Adaptive is the default for new settings; explicit saved preferences retained. Familiar rolls through Anomaly resolve instantly, new discoveries and Mythic/Transcendent animate. Standard badge groups wait 450 ms familiar / 750 ms new; slow Adaptive 180 / 750 ms; final pause 350 ms. Single draw/save, skip and reduced motion unchanged. Presentation-only source change; v47 score distribution unchanged, pinned source manifests need presentation rebind before next scoring release. Browser timing not yet verified.
Nearby and Contains already share the Consecutive numbers family; Nearby is rarer (63,491 vs 387,897) and wins over Contains when both qualify. Exhaustive predicate scan: 25,256 both, 38,235 Nearby only, 362,641 Contains only; 1019 both, 1009 Nearby only, 12 Contains only. No strict implication or new edge needed; family precedence already nullifies Contains EP. Both remain discoveries.
Light-mode preview now includes 30 variants: A–V original border, W/Y/Z/X dark-to-exact border-matched digit gradient, AA–AD adjusted borders for O/A/R/B designs. Dark comparison: [dark labels](transcendent-label-dark-preview.html). No live style selection.
P1 exploration: first test badge-first Missing Digit with a curated varied target pool and exact enumeration of all legal digits; avoid divisibility dominance, trivial all/none solutions and leading zero. Then test two compatible constraints, including optional forbidden badge, with difficulty based on number of solutions and reasoning rather than EP alone. Compare all-solutions and maximize-EP as separate variants; limited edits belong to a later Forge-like experiment. Keep puzzle records separate from Classic. These are design recommendations, not implementation authorization.

## Current design checkpoint — imported conversation reconciliation (2026-12-09)

This checkpoint supersedes stale next-step statements in historical sections below. For the current scoring baseline, consult [rank-cache-current.json](rank-cache-current.json) and [score-cache-current.json](score-cache-current.json), not conversational release summaries.

**Author decisions:** C+D (branching progression and accessible basic activities with advanced unlocks) agreed; starting experience and overarching adventure remain undecided. Tabs are preliminary, not a permanent design. Scoring families are not mathematical browsing categories; many badges are standalone. Lab examples are useful primarily for exploring badges, must remain non-recording, and should avoid exposing Transcendent when alternatives exist. Standard/Instant/Adaptive are available without achievement gates for now. First Fifty is feasible (median four rolls in the v43 simulation), not an approved gate. Achievements describe player accomplishments, distinct from badges describing numbers. Exact-tier achievements include Trash and secret Transcendent; 200 discoveries milestone added. No mandatory unlocks approved.

**P1 problem:** author found the first Missing Digit boring because divisibility dominated; curated targets improved it only to mildly interesting. Badge-specific pools now address seed diversity. No overarching redesign or replacement is chosen. Compare badge-first generation (select interesting target then construct and exhaustively verify solutions), multiple required/forbidden badges, all solutions, maximize EP, and limited edits against Draft with competing objectives and Forge with limited transformations. Do not assume a roguelike or Draft-first roadmap is approved. Other recoverable ideas: Number Mosaic (relationships between collected numbers), inventory/fusion, badge-triggered temporary abilities, auction, blind draft, odd one out, connections, memory, chain reaction. Reusable objectives/challenges/achievements/unlocks may support chapters, quests, arcade, research journal or expeditions later. Normalized mode points such as 100*log10(1+EP/1000) are exploratory only; never change Classic EP for this purpose.

**Presentation constraints:** preserve independently random cosmetic digits, left-to-right resolution with disappearing leading zeros, common-to-rare group reveal with rarer groups above, skip/reduced motion and one actual uniform draw/save. Author liked Transcendent dark-mode white text and existing shadow particularly strongly; light-mode digits remain an open choice. Keep Mythic primarily red, Trash dirty amber/brown, Anomaly subtle gradient border, Mythic gradient background and distinctive text, pink-yellow Transcendent identity, one-shot pulses/glows and diagonal sweeps, shared Lab/Classic rarity treatment. See v47 handoff for restored total-label style and 14-option light-mode digit preview; no option selected. Strobogrammatic zero was a visual misunderstanding, not a predicate bug; gaps increased. Mobile evidence should scale or scroll locally rather than widen the page. User confirmed earlier presentation fixes other than the then-misunderstood zero; later changes still need browser verification.

**Next decision (recommendation, not authorization):** prioritize a small skill/strategy gameplay experiment and evaluate it with the author before adding progression gates. P2 layout/palette and mobile testing can accompany it. P0 correctness as necessary; P3/P4/P5 remain as in live backlog. v45 zero-inclusive divisibility and Clean conditional Touchdown cover are completed, v46 Nearby cover and v47 redundant-edge cleanup are completed; do not redo them. Balanced Pairs→Divisible by 3 is a proposal only. No runtime or scoring changes in this reconciliation.

| Idea | Player agency | Replayability | Development effort |
|---|---|---|---|
| Number Draft | High | High | Low |
| Digit Forge | Very high | Very high | Medium |
| Contracts | Medium | High | Low |
| Badge Bingo | Medium | High | Low |
| Expeditions | Very high | Very high | High |
| Daily Mathematical Puzzle | Very high | High | Medium |
| Badge Mastery and Collections | Medium | Very high | Medium |
| Number Prediction | High | High | Medium |
| Mathematical Detective | High | High | Medium–high |
| Museum of Interesting Rolls | Low | Medium | Low |

Design discussion, 2026-12-05. These are ideas, not authorization to implement or change the live scoring system.

## Current direction and priority (2026-12-06)

Author feedback: the overall direction is not decided yet. Achievements, minigames, chapters or other ways to incorporate varied mechanics, and some form of progression or adventure, are promising. Gameplay expansion/design is the highest active priority. Only obvious, very small, low-risk existing tasks may precede it; this is not permission to reopen held/rejected proposals or change scoring.

### A flexible game structure

- Classic remains independently playable and uniform.
- Achievements describe player accomplishments; badges describe numbers. Consider luck, skill, discovery, unusual overlaps, minimal-move solutions, and cross-mode accomplishments, not just grind counters.
- Minigames can be short standalone challenges, recurring activities, or chapter encounters; they need not each support a full economy or leaderboard.
- Chapters can introduce mathematical themes and mechanics, with optional branches and multiple available goals. Adventure, quest board, world map, laboratory, research journal, arcade, achievement tree and expeditions are alternative or complementary structures, not selected commitments.
- Progression can combine discovery, mastery, content unlocks and adventure milestones. Consider currencies, XP, shops and skill trees only if they create meaningful choices; no permanent Classic luck upgrades.

Illustrative chapters: The Beginning (Classic/discovery), Patterns in Chaos (draft), Number Workshop (forge), Beyond Decimal (bases), Mathematical Mysteries (detective), Expedition (combined challenges). A Mirror Chamber could combine symmetry discoveries, palindrome construction, strobogrammatic hunts and puzzles, with optional mastery rewards or assisted-mode tools. Names, requirements, rewards and ordering are provisional.

### Additional minigame candidates

Higher or Lower (predict EP), Odd One Out (shared property), Missing Digit, Number Connections (group by property), Number Mosaic (relationships between numbers), Badge Auction (limited budget), Blind Draft, Badge Builder (multiple constraints), Number Memory, Reverse Engineering (construct from required badges), Survival, and Chain Reaction (successive transformations). Number Inventory (save/sacrifice/combine numbers) and badge-family synergies are further strategic candidates. Explore small prototypes before committing to a flagship mode.

### Reusable design concepts

Objectives (conditions), achievements (persistent recognition), challenges (rules and completion), unlocks (content/capabilities), progression (dependencies). The same objective could serve a chapter, quest, contract or expedition encounter. Distinguish earned badges from paid EP, and natural rolls from selected/crafted/puzzle outcomes. Previewed, rejected and intermediate numbers must not become Classic discoveries or records. Keep assisted-mode scores and progression separate from Classic calibration and save state.

Next design work: compare small mechanics for fun, agency, replayability, feasibility and how they fit together; explore achievement and progression structures in parallel. Draft/Contracts and Forge are promising early experiments, not an approved implementation sequence. Calibrate objective difficulty and verify solvability before committing requirements. No runtime implementation authorized by this documentation update.

## First prototype and access/progression discussion (2026-12-06)

Provisional recommendation, not implementation authorization: a minimal five-round Number Draft with three candidates per round and one optional objective, alongside a small initial achievement set. Reuse full existing badge/EP/evidence evaluation; record only accepted outcomes in separate mode state. Missing Digit, Higher or Lower and Contracts are other low-complexity experiments. Test objective difficulty against actual mode odds; curated examples are not production balance.

Access models to compare: everything unlocked; Classic-first achievement gates; short introduction followed by branching progression; basic modes unlocked with advanced content gated; alternative unlock routes; temporary previews; discovery-driven challenges; world progression; unrestricted sandbox/practice separate from adventure. Provisional preference: branching progression plus accessible basic modes, potentially after a short Classic introduction. Avoid mandatory rare natural-roll gates or grind before players can try enjoyable mechanics. Rare discoveries can unlock optional secrets or prestige rewards. Recognize existing saved Classic discoveries where feasible; do not alter Classic odds or records. No final access policy selected.

## Author direction and layout evaluation (2026-12-07)

Author agrees on a mixture of branching progression (C) and accessible basic modes with advanced unlocks (D). Starting point remains undecided. A possible introduction is a very easy 50-distinct-badge achievement, followed by access to more activities; measure actual time/roll distribution before selecting threshold. Author suggests suspenseful roll and badge reveal at the start, with faster reveal available later. Consider immediate access, short guided introduction, optional tutorial, achievement gate, or parallel starting paths; preserve reduced-motion/skip accessibility and existing-player progress. No mandatory gate or timing policy approved.

Source-based layout review of v41: current single 720px column contains stats, roll/results, entire collection, Test a number, reset/credits. Strengths: central number, consistent cards, evidence and nested covered badges, responsive sizing/themes. Weaknesses: long page, buried testing/settings, no primary navigation, limited collection filters, narrow desktop layout, little progression visibility. Candidate subpages: Play/Classic, Games, Collection, Achievements/Goals, Lab (non-recording preview), optional Adventure, Settings/help. Search/filter/sort collection; compact versus detailed results; accessible Roll Again; recent history/favorites; visible objective; preserve evidence. Evaluate tab navigation (mobile), sidebar/dashboard (desktop), arcade hub, adventure map, research journal theme; these can coexist. No browser screenshot or visual regression performed.

First implementation candidates: small achievements and reveal experience, minimal Draft, Missing Digit, Higher or Lower, or short contracts. Prefer a small reversible prototype with separate mode state and no mandatory content locks until the start is chosen. No runtime changes authorized by this discussion.

## Design goal

RNGdle+ already has a deep system for evaluating numbers — 485 badges as of v40, mathematical witnesses, evidence rendering, EP families and supersession. Its interaction loop is much shallower: roll a number and see what happens. Give players choices about discovering, selecting, manipulating and understanding numbers, rather than adding badges solely to make a random roll more interesting.

## 1. Number Draft — top initial recommendation

Roll three numbers and choose one to keep. The best choice need not be the one with the highest EP.

A ten-round draft could include a limited reroll budget, objectives for particular badges, bonuses for collecting different badge families, and a choice between raw EP, new discoveries or contract progress. Show enough evidence and preview information to make the choice meaningful.

Example: select from 123321 (Palindrome / Mirror Bookends), 176057 (Right Angle), and 345 (Pythagorean Triple). A geometry objective may favor either of the latter, regardless of which number has the highest total score.

## 2. Digit Forge — most strategic

Start with a random number and a limited move budget. Construct an interesting or high-scoring number using actions such as:

- Swap two digits, reverse the digits, or rotate the number.
- Increment or decrement a single digit (define boundary behavior explicitly).
- Reroll one digit, or lock a digit while rerolling others.
- Choose which move to spend, and when to stop.

For example, start at 354 and swap 5 and 4 to obtain 345, with 3² + 4² = 5², Pythagorean Triple. This becomes much richer for six-digit numbers with multiple overlapping badges. Decide whether leading zeroes are dropped, whether move budgets are shared or action-specific, and what happens when no legal change is possible. Never count a crafted number as a natural Classic roll.

## 3. Contracts

Offer a choice of optional objectives at the beginning of a session. Examples:

- **Geometer:** earn three distinct geometry badges.
- **Across the Bases:** discover patterns in three different numeral bases.
- **Against the Odds:** obtain an Anomaly-or-higher Classic score band without a reroll.

Contracts give a reason to value badges other than the highest-scoring badge. Pair with Number Draft or Digit Forge. Scale difficulty to expected attempts, move limits and actual odds; avoid slow or impossible tasks. Count earned badges, including ones whose EP is covered, where the objective is discovery rather than scoring.

## 4. Badge Bingo

Generate a 3×3 board of badge objectives; fill a line or the entire board across selected rolls. Example:

| Palindrome | Prime | Right Angle |
|---|---|---|
| Balanced | Fibonacci | Neighbors |
| Juggler | Square | Harshad |

Use exact qualification probabilities and overlap information to build boards appropriate to the mode and intended session length. Easy boards feature common badges; advanced boards can use alternative objectives for especially rare badges. The example is illustrative, not a balanced production board.

## 5. Expeditions — best long-term combined mode

A short roguelike-style run (roughly 10–15 minutes) with branches between draft, forge, badge hunts, puzzles, upgrades and a finale. Choose objectives and routes, earn temporary abilities, and build toward an end-of-run challenge.

Possible upgrades: additional draft option, one free digit swap, an extra locked digit, an extra action for completing a new badge family, or the ability to choose between two contracts. Temporary abilities must not alter Classic odds. Distinct combinations and choices should produce different sessions, not merely higher EP. Start small and combine mechanics only after each is enjoyable independently.

## 6. Daily Mathematical Puzzle

Every player gets the same starting number, actions and goals for the day. Examples:

| Start | Tools | Goal |
|---|---|---|
| 354 | One swap | Pythagorean Triple (345) |
| 4312 | Three swaps | Sequence (4) (1234) |
| 136321 | Two replacements | Palindrome (123321) |
| 176075 | One swap | Right Angle (176057) |

Advanced puzzles could maximize achievable EP, achieve several compatible badges, or find the minimum number of moves. Generate backwards from a known solution using reversible actions and verify solvability under the exact allowed moves. Seed and version daily challenges so the same puzzle remains reproducible; keep daily puzzle results separate from naturally rolled records.

## 7. Badge Mastery and Collections

Once a player has first discovered a badge, provide interesting longer-term goals instead of only repeat counts:

- Find different rolls with that badge.
- Find it at different digit lengths, when the predicate permits.
- Find different mathematical witnesses (e.g. distinct leg pairs for Right Angle).
- Discover unusual overlaps with other badge families.
- Complete a themed collection, such as geometry, numeral bases, primes or sequences.

Illustrative geometry collection progress: Pythagorean 12/20 distinct rolls, Primitive Pythagorean 5/10, Right Angle 3/10, Pythagorean Triple 1/5. Track distinct rolls or verified witnesses rather than incentivizing endless duplicates. Targets must be feasible for badge membership and clearly distinguish Classic from assisted discovery where that matters.

## 8. Number Prediction

Reveal part of a random roll (e.g. 123???) and ask the player to predict a badge before revealing the rest. Options could include Palindrome, Harshad Number, Prime Number or Pair. Reward harder correct predictions using exact conditional probabilities over eligible completions, not unconditional badge odds. Ensure impossible predictions are not presented as targets without explanation. Prediction points are separate from Classic EP. This encourages mathematical knowledge and risk/reward reasoning rather than blindly selecting rare labels.

## 9. Mathematical Detective

After a roll, optionally ask the player to identify a badge or its witness before revealing evidence. Example: 12513 splits into 12 | 5 | 13, with 12² + 5² = 13². Ask the player to select split points, factors, pattern positions or an equation.

Works naturally with Equation, Fibonacci Chain, Metronome, Prime Mosaic, siteswap/Juggler and many existing badges. Reuse the same qualification/witness helpers so accepted answers are consistent with scoring and multiple valid witnesses are recognized. Hints and solution reveal should be accessible and optional. Knowledge/puzzle points separate from EP; the game still discovers all earned badges.

## 10. Museum of Interesting Rolls

Let players curate numbers rather than only track the largest EP totals. Preserve favorites, first discovery rolls, aesthetically interesting combinations, rare overlaps, numbers with many earned-but-covered badges, and numbers with multiple distinct mathematical witnesses. Support labels or notes, sorting and filtering, and indicate origin (Classic, Draft, Forge, Puzzle). A low-scoring but beautiful number can still matter.

## Earlier suggested implementation order (provisional; superseded as a commitment by current direction)

1. **Number Draft + Contracts:** immediate meaningful choices using existing score and evidence.
2. **Digit Forge:** number-manipulation strategy and solvable puzzles, with limited tools.
3. **Badge Mastery and Collections:** distinct discovery goals and long-term progression.
4. **Expeditions:** combine proven mechanics into a repeatable run.
5. Explore Daily Puzzle, Prediction, Detective, Bingo and Museum alongside these as suitable.

## Balance and calibration guardrails

Preserve Classic RNGdle+ as a separate uniform-random mode with its existing exact odds, counts, EP, saved discoveries and rarity calibration. Assisted modes may display intrinsic Classic badge EP and Classic score bands, but should distinguish score bands from their actual mode-specific occurrence probabilities, and keep records, mode rewards and natural-roll achievements separate.

For example, if a player always keeps the highest score from three independent uniform rolls, a Classic threshold exceeded with probability p is exceeded with probability 1 − (1 − p)^3 in the draft:

| Score band | Nominal Classic probability | Best of three |
|---|---:|---:|
| Rare+ | 25% | 57.8125% |
| Epic+ | 10% | 27.1% |
| Anomaly+ | 5% | 14.2625% |
| Mythic+ | 1% | 2.9701% |

These are illustrative nominal percentile probabilities; actual probabilities must account for ties and the precise cutoffs. Forge transformations, contract choices and upgrades can change probabilities further. Do not reuse uniform-roll rarity as a claim about assisted-mode odds.

Separate mode state from the existing Classic save key and cache signature; avoid accidentally recording previewed, rejected or manipulated numbers as Classic rolls. If a later design changes scoring or the roll universe, use the [calibration change recipes](rank-change-recipes.md) and publish only fully calibrated source. Keep the existing Classic roll experience available.

**Overall recommendation:** make RNGdle+ a game about discovering, selecting, manipulating and understanding numbers, not just generating them.

## Step 1 implemented (2026-12-07)
Preliminary Classic/Collection/Lab tabs with hash navigation and preserved in-page results; collection search and discovery fraction; generated smallest qualifying integer examples for all 510 badges, linked to Lab with target highlighting and covered details opened. Standard (12 cosmetic ticks, staged groups), Instant, Adaptive (instant familiar rolls at or below 95th percentile, otherwise staged), persisted speed, skip/reduced-motion, reset confirmation and Roll again. Single uniform random draw; save immediately once, animation presentation only. No achievements or locks. Exact v43 cache rebound, no scoring changes; [release report](rank-release-v43-840cef00ed15.json). All 510 example predicates and preview card presence verified; mock DOM tests for navigation, preview isolation, single-draw instant/standard/adaptive, busy guard, skip, save/reset passed. Real browser animation, scrolling, back/forward and visual testing remain outstanding. First Fifty simulation: 2,000 fresh sessions, seeded LCG 20261207, all earned badges including covered; min 2, p10 3, median 4, mean 4.3265, p90 5, p95 6, max 8 rolls. No unlock threshold approved. Next: browser feedback and choose achievements/first minigame design.

## Step 1 reveal feedback and next design choices (2026-12-07)
Author requests longer original-RNGdle-like reveal: independently random cosmetic digits, resolve positions digit by digit, leading zero positions disappear (interior zeros retained), common-to-rare badge reveal with rarer groups inserted above earlier groups, consider tier coloring/gradient around number. Preserve Instant, skip, reduced motion, single uniform outcome and save isolation. Exact original timing not verified; proposed timing is provisional. Keep covered relationships. Next design options: achievements/First Fifty, Missing Digit, Draft, or small contracts; no mandatory locks selected. Perpetual Motion review: current positive single orbit modulo L (3206) ignores alternating hands for odd L; single orbit modulo lcm(L,2) yields 2802 qualifying rolls (114 excluded, 117 retained). This is a proposed physical-path refinement, not approved scoring change. No runtime changes in this documentation pass.

## Step 2 initial implementation (2026-12-07)
v44 Perpetual Motion accounts for alternating hands: 2802 vs 3206 rolls, 114 excluded, 117 retained; exact calibration report rank-release-v44-8c78b9477a82.json. UI: independent cosmetic random digits, 4.4s left-to-right resolution, leading zeros disappear, reverse group reveal with prepend, final tier gradient. Instant/Adaptive/skip retained. Achievements tab, queued bottom-right 3s notifications after reveal; First Roll, First Fifty, Centurion, Halfway There, exact first roll of each tier including hidden Transcendent, First Solution, Pattern Recognition (10 solves), Flawless (5 first-try solves), Explorer. Existing Classic milestones backfilled silently; historical tiers cannot be reconstructed. Missing Digit in Games tab, random target from small predicate pool, all valid digits accepted, no leading zero, retry/reveal/new, separate persisted solved/first-try counters; no unlock gates. Examples prefer non-Transcendent, 307 to 71, all 510 verified. Mock DOM 100 generated puzzles exhaustive answer checks, secret hidden, puzzle isolation and instant achievement passed. Browser animation and layout untested. UI-only commits after v44 calibration leave cache pinned to earlier source; rebind required before next scoring release. No scoring changes after v44. 

## Step 2.1 feedback
Author requests Clean cover Touchdown (conditional because zero is Clean but not Touchdown), Even already covered; all fixed-divisor badges include zero, with recalibration. Initial UI fixes committed: valid color-mix rarity gradient, colored digits, lighter dark accent, link consistency, zero glyph fallback, responsive evidence width, 200-badge milestone. Browser validation pending. Scoring release not completed: strict implication rejected at zero, corrected conditional attempt timed out; main retains v44 scoring. Missing Digit feedback: divisibility-heavy generation is boring; consider badge-first balanced generation, multiple goals, forbidden badges, maximum EP, all solutions, limited edits, or replace with Draft/Forge/Detective. Request screenshot of original RNGdle for palette review. Mobile evidence: responsive scaling or local horizontal scrolling, avoid whole-page overflow.

## v45 — zero-inclusive divisibility and rarity polish (2026-12-07)
Author explicitly approved every fixed-divisor badge including zero, even themed multiples; 12 counts increased by one and all 19 qualify at 0. Clean→Touchdown is co-earned conditional (0 is Clean but not Touchdown); existing strict Clean→Even retained. Divisible by Nine covered at 0. No other scoring changes. Complete 1m candidate scan in four checkpoints, 132148 candidate rolls in nine 15000-index score slices, 99874 changed scores, 264296 reference/cycle checks, 1534758 strict checks, 4068 strict subset checks, exact histogram and top identities verified. CUTS=[3453,12555,24691,51202,92059,366476,26346074], cap500084360, 100 Transcendent, 510 badges. [Scoring release](rank-release-v45-3cf20f072e35.json); source-only [rarity presentation rebind](rank-release-v45-dc6d2c921f74.json) kept identical histogram/cuts and zero changed scores. Both promoted atomically; live manifest pinned to final source. All 510 badge examples still qualify; 71 expose Transcendent (unchanged).
Author-approved presentation: Trash muted amber/brown and short settling motion; Anomaly subtle orange gradient border; Mythic primarily red with ruby gradient border/background, distinctive light/dark text, soft glow and pulse; Transcendent pink-yellow border, existing dark text shadow preserved, deep rose light-mode text, soft surrounding glow, pulse. Mythic/Transcendent one-shot diagonal sweeps (no continuous animation); reduced motion suppresses effects; shared Classic/Lab styling. Browser visual verification outstanding; original timing not verified. Strobogrammatic zero was not a bug, author mistook digital zero for an empty cell; segment gaps increased. No new mode or unlock changes. Next active design issue: Missing Digit too divisibility-heavy, investigate badge-first construction or another skill/strategy mode. Do not reopen held ideas.

## 2026-12-18 refinement: authored-level pacing and references

Prefer one concise introductory level and start combining badge properties at level 2. A badge definition should be readily available even if undiscovered in Classic; the new focused ordinary-badge Collection route can support this, while inline short definitions keep solving in context. See the revised opening chapter in [level-design.md](level-design.md) for verified examples, including the user-authored 9900 puzzle, divisibility/zipper reasoning, an inevitable Echo, an interleaved-sequence combo and impossibility. No authored chapter mode or new economy has been approved or shipped.

### v59 evidence color consistency

Both Strobogrammatic variants now reuse the decimal mirror-row palette for both glyph copies. Juggler and Perpetual Motion use one color per throw position across chips/timeline/animation. Direction graphs use each digit's incoming direction (first digit inherits first outgoing move; singleton uses primary) across chips, edges and vertices. RGB-based badges use RGB channel colors on actual decimal digits and padded pairs. Alternate-fang factor evidence uses stable digit-value accents across the distinct witnesses. No change to scoring, badge counts, save or example identities. Keep the existing rarity-based mirroring gradient for Strobogrammatic, not a separate set of categorical glyph colors. A diagram may have its own palette only where its marks denote independent objects rather than the same digits or terms. See the developer handoff for test scope.

### Evidence gradient experiment — 2026-12-19 (proposal only)

Author is exploring whether hue, chroma, saturation and lightness can communicate ordered mathematical evidence better. Scramble (362745, sorted 234567) remains uniformly colored in the live source; previous mockup assigned the existing palindrome hue shift by numeric digit rank instead of position. No runtime approval yet. Tier-2 preview uses the existing light/dark blue base and -85° hue shift. Current evidenceHue holds OKLCH L and C constant except tier 0; chip fill is 23% accent mixed in sRGB with the card. Some rotated colors exceed the available sRGB gamut (e.g. light blue anchor L≈0.586 C≈0.159; at the middle cyan hue the maximum in-gamut chroma at that lightness is only ≈0.10).

Compare uniform baseline, hue-only preview, hue with monotone contrast change (L moves 0.09 away from card lightness over range), and the recommended exploratory restrained multi-channel ramp (L moves 0.06 away from card, requested C increases by up to 15% but is limited to available sRGB gamut with a small margin, chip tint increases from 23% to 33%). Treat C/Cmax as relative gamut occupancy, not a measurement of perceived saturation. Preview sRGB values use constant-L/h chroma reduction; browser gamut mapping can differ. The tint ramp makes value ordering visible even in small pastel chips and gives a secondary lightness cue, rather than requiring hue discrimination alone. Evaluate adjacent OKLab distances of the rendered fills and borders, contrast against the actual theme/card and text, color vision deficiencies, very different rarity anchors, and equality of mirrored/paired/reordered witnesses. Consider resampling by perceptual distance along a gamut-safe path, not equal hue increments. Keep categorical evidence for independent roles, preserve the same accent for a given witness across rows/diagrams, and use one base-color anchor per rarity. Only test-palette candidates; no Scramble, Mini Scramble, palindrome, other gradient or scoring changes shipped. References: CSS Color 4 gamut mapping and Björn Ottosson's Okhsl/Okhsv color-picker notes (https://bottosson.github.io/posts/colorpicker/).


Follow-up preview: add equal-perceptual-step variant to the multi-channel ramp, keeping its two endpoints fixed. For each rendered border and sRGB-mixed fill, convert to OKLab; treat their paired RMS Euclidean distance as an approximate chip difference metric (equal weight, not a measured human-response model). Choose the four interior gradient positions by solving for five equal consecutive distances along the existing ramp. For six digits, the normalized positions are light [0, .1289, .2976, .5250, .7770, 1] and dark [0, .2009, .4069, .6319, .8340, 1]. Before 8-bit quantization, previous light step distances in thousandths were [43.21,29.86,24.31,23.54,26.82], equalized 29.60 each; dark [35.00,34.21,31.16,33.73,41.55], equalized 35.13 each. The light ramp shows the more meaningful correction; dark is already fairly even. Same endpoints, different interior colors, no runtime change or approval.

### v59 perceptual ordered evidence gradients — approved and implemented

The author approved the fifth preview (hue + lightness + stronger tint + approximately equal step distances) for relevant badge evidence. A cached, theme-aware sRGB palette preserves each rarity's existing base, hue direction and the tier-0 chroma boost; toward the other endpoint, lightness moves 0.06 away from the card, chroma is gamut-limited and card tint moves from 23% to 33%. Numerical equalization uses RMS OKLab distance of border and mixed fill with fixed endpoints. The game uses explicit sRGB colors selected via CSS light-dark() in the evidence's theme, so browser-specific gamut clipping is not needed.

Applied by digit value to Scramble/Mini Scramble (also a sorted witness row), the digit-sequence and spacing badges, neighbors/neighbor chain, Turtle, Double Staircase, Royal/Straight Flush, base staircases and monotone digit graphs; equal values share an accent, untouched digits remain neutral. Consecutive number terms (including nearby and scrambled) use numeric rank, while metronome/crescendo, acceleration/deceleration and Fibonacci Chain use sequence order. Mirror-based evidence uses depth, with matching Mirror Bookends pairs and glyphs/reversed or other-base rows; cumulative polydivisibility and Disarium use position. Independent roles remain categorical: arithmetic operands, Prime Mosaic, interleaved sequences, paired groups, direction-changing graphs, RGB, juggling and unrelated factor/identity associations. The numeric preview exactly matches the approved Scramble palette. Diagram edges on monotone graphs inherit their destination chip; Fibonacci links/sequence labels and inline consecutive number terms retain chip colors.

Numerical checks of 120 tier/theme/step-count combinations (1–10 stops): maximum unrounded adjacent-step spread 0.87%, minimum text/fill contrast 6.04:1 and border/card 3.45:1. These are calculated metrics, not measured perceptions or a color-vision-deficiency test. The mock-DOM record suite covers 519 example renderings, all 786 strobogrammatic cases, sorted/reordered/partial witnesses and linked term/diagram colors. Real-browser computed color/layout validation is separate; local Chromium executable is missing. No badge, scoring, discovery, save or example changes. Exact release [report](rank-release-v59-d970ecc6fe84.json) confirms zero changed rolls and all 12 score shards reused.

Follow-up: ordinary `con2` and contained `con2c` also use the same numeric-term palette (e.g. 1213 and the contained 45 on 362745), completing the consecutive-number family. Full records suite rerun passed, including two-consecutive-number witness checks; exact score delta remained zero and all original shards reused. [Final source rebind](rank-release-v59-93b25986b873.json). At the first live-page check GitHub Pages still served the earlier uniform Scramble, so no live visual verification was possible yet.
