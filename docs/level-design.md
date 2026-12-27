# Level design for mathematical appreciation — 2026-12-18

## Current chapter

Two chapters are implemented: the first six authored challenges ([Relationships](#v60-first-playable-chapter-2026-12-24)) and five new [Rearrangements](#chapter-2-rearrangements-and-a-stronger-engagement-test--2026-12-26) challenges. The earlier design and proposals below are retained for rationale. [Current priorities](developer-handoff.md#current-focus) are maintained in the handoff, not duplicated here.

## Original design checkpoint (2026-12-18)

The author's refined goal is **appreciating mathematical properties**. Discovery, comprehension, beauty, surprise, construction and connections can all support that goal; deduction is one useful action, not the only one. Classic remains a uniform random discovery game, not a mandatory puzzle reward system. Fixed authored levels are the preferred initial vehicle for deliberate mathematical experiences. This conversation authorizes the Zipper supersession separately, not a shipped level mode, unlock system or new puzzle economy.

### Level craft

For each level name the intended insight and action first, then work backward from a mathematical witness, a relationship, or a meaningful choice. Introduce a new property with an obvious example, let the player do something with it, vary its context, then combine it with a familiar property or show an unexpected consequence. A level can have one answer, several intentionally accepted answers, or no answer if explicitly posed as a contradiction. Distinguish validity from optimality; the player should never need to guess an intended valid answer that the actual predicates reject or vice versa.

The [four-part level structure described by Koichi Hayashida](https://mcvuk.com/business-news/publishing/video-nintendos-level-design-secrets-in-four-steps/) is a useful practitioner example: introduce, develop, twist, resolve. [System-centric puzzle design](https://www.gdcvault.com/play/1034415/System-Centric-Puzzle-Design-in) similarly encourages levels to showcase the distinctive system, not arbitrary chores. A [GDC level-design roundtable](https://www.gamedeveloper.com/design/level-design-in-a-day-an-expert-roundtable-q-a) discusses working backward from intended solutions and playtesting accidental false paths. These are lenses, not binding formulas.

Make each individual level short and legible: current objective, relevant badge rules and evidence, input/action, progressive hints, explanation or comparison after solving. Start with one new concept per level when useful, but not every level must introduce a badge. Reveal the meaningful mathematical relationship, not merely "correct" or the EP score. Expose definitions without forcing external memorization or requiring a prior random Classic roll. Do not use difficulty measured solely by answer count, digit length or EP. Accept all valid answers for an ordinary construction level; validate impossible challenges explicitly. Enumerate candidate spaces when bounded, and verify intended deductions and alternative paths with actual game predicates including covered discoveries. A proof challenge can have a counterexample or a valid construction rather than requiring formal written proofs. Use computationally demanding properties with visual tools and supplied data when that is the point.

### Progression and meta-structure

- **Level:** one memorable insight, action, or combination. Optional hint/solution, replay and comparison; success need not require speed, no-hint perfection or arbitrary grinding.
- **Chapter:** a coherent cluster of related ideas, e.g. repetition and positions, symmetry/complements, sums and arithmetic, sequences, spatial patterns, representations, factors/number theory. Badge families/rarities are not chapter definitions. Teach the prerequisite relation first; introduce at most a few concepts in a small chapter; reuse old ones. A chapter can end with a surprising recombination or insight.
- **Map / branches:** initial linear onboarding to learn the notation, then optional branches by type of appreciation. Finales can bring earlier chapters together. Optional bonus levels can be harder witness/strategy challenges or all-solutions variants; a failed extra objective should not block ordinary progress. A neutral atlas/progress map is sufficient; no story or gating commitment.
- **Puzzle badge introduction progression:** distinguish a property shown in a puzzle, used successfully, and encountered again in a later context; those are instructional/content metadata, not additional Classic discoveries or a claim the player has mastered a concept. A prepared badge-rule reference grows naturally with chapters and cross-references earlier properties. All definitions may be inspected on demand; no need to lock the main Collection or Lab or disclose hidden badge identities. Introduce badges when they create good levels, not in EP order and not necessarily one new badge per level.
- **Beyond authored levels:** standalone Lab inspection, optional bonus construction challenges, later seeded/daily remix practice if a proven puzzle grammar exists. A broader expedition with choice and narrative can eventually link proven interactions. Do not add a currency, XP system, time gate, rare-roll requirement, stamina system or procedural-content generator merely to create progression.

## Proposed first chapter: Mirrors and complements

A short authored sequence deliberately starts easy before the insight. Each numbered level should explain the relevant badge only when introduced and only in context. The two first puzzles reuse exactly the same visible prefix so players notice the difference.

| Level | Task | New idea / payoff | Answer |
|---|---|---|---|
| 1 | `12??`, Palindrome | Mirror equality fills two positions | 1221 |
| 2 | `12??`, Complement | Mirrored positions instead sum to nine | 1278 |
| 3 | `120?`, Deep Void | A consecutive zero run can force the unknown | 1200 |
| 4 | `????`, Deep Void + Complement | No given digits; reason about possible zero placements | 9900 |
| Bonus | Four-digit number, Palindrome + Complement: possible? | Mirrored equal digits cannot sum to odd nine | No |

The first three are deliberately brief preparation, not the difficulty target. Level 4 is the intended surprise, authored by the user. The bonus asks about impossibility explicitly; do not present it as ordinary Missing Digit. Alternatives: put the same chapter into a choose-a-valid-number UI and compare it to construction; offer rule chips that expand to diagrams, neutral hints indicating possible positions, a post-solve explanation of why every alternative fails. No narrative is required to get a useful initial playtest. All five fixtures (including the four-digit 9900 challenge) were checked via the actual production badge predicates in `tools/test-deduction-puzzles.mjs`.

Potential follow-up chapters, not commitments:
- **Alternation / motion:** reuse the earlier `28??`, `2??8`, `?2?2` fixtures; combine with symmetry and parity. 
- **Balance / equalities:** mirrored sums, equal adjacent pair sums, balance across halves, shifted echoes, Equations.
- **Arithmetic / factors:** digit sums, divisibility, polydivisibility, constructive factorization, primes.
- **Space / representations:** keypad shape, Pythagorean witnesses, binary and other bases. 
- **Interactions:** remix badges already introduced across chapters rather than forget them after the chapter ends. Branching may allow multiple orders after foundational clues.

## Badge-by-badge design review (initial worklist)

Not every badge lends itself to missing decimal digits. Review each stable badge ID eventually, but avoid imposing a quota of levels per badge or declaring all rule combinations interesting. A review entry should record (1) badge and its exact rule/witness, (2) what makes it mathematically interesting, (3) a candidate player action/interaction, (4) a chapter or prerequisite relation, (5) known example, counterexample or proof and edge cases, (6) status: unreviewed, proposed, mathematically checked, playtested/retain, revise, hold. Start with representative rules; the rest remain unreviewed. Preserve secret-discovery policies; use non-secret specimens and tools in onboarding.

| Property / badge | Appreciable idea | Candidate action (design only unless already a checked fixture) |
|---|---|---|
| Palindrome / Complement | Different relationships across mirrored positions | Construct, contrast paired examples, prove incompatibility |
| Deep Void | Local substring constraint has global consequences | Position elimination in the four-hole Complement fixture |
| Zipper / Hills / Absolute Spacing | Alternating signs and fixed magnitude imply repetition | Trace / infer / compare; earlier checked fixtures |
| Balanced / Balanced Pairs | Equality of sums imposes a new equality in the middle | Construct and derive a rule, then reuse it |
| Equation / Power Equation | Same digits admit arithmetic partitions | Select witness split/operator; compare multiple legitimate witnesses |
| Interleaved Sequence | Two concurrent progressions | Color the two tracks; reconstruct unknowns |
| Polydivisible | Prefix constraints accumulate | Build prefix by prefix; use divisibility rather than brute-force test |
| Binary Palindrome / Fibbinary | Structure changes with the numeral system | Manipulate bits, compare decimal and binary invariants; provide an actual binary view |
| Triangular | Sum of growing rows; next difference | Arrange dots, add a row, infer index or next term |
| Pythagorean Triple | Integer geometry and arithmetic coincide | Drag or choose compatible sides, inspect square areas; not just memorize triples |
| Keypad Shape | Digits are a spatial path | Choose a closing vertex, trace or distinguish permissible shapes |
| Prime / Square-Free | Factorization determines classification | Eliminate candidate factors or construct examples from supplied primes; don't demand primality guesses |
| Harshad | Digit sum acts as divisor | Create/transform examples with a known sum, inspect the quotient |
| Collatz Record | Dynamic process and record comparison | Compare provided trajectories, see merging paths, trace a segment or identify a rank witness; avoid guessing an uncomputable trajectory |
| Juggler | Modular landing positions must be distinct | Visualize/repair a schedule with a collision, preview throws; not just recognize a digit string |
| Pure Hue | Representation maps numbers to visible color | Compare channels and swatches, construct a matching boundary witness; ensure non-color cues |
| Full Reptend Prime | Repetition in long division | Reveal remainder cycle, compare known examples with shorter cycles; avoid long calculations by hand |
| Narcissistic | Digit-power sums reproduce the original number | Find/check the actual arithmetic witness, compare nearby counterexample, give calculator or prepared terms |
| Exact singleton/reference properties | Sometimes interesting mainly as an object or fact | Discovery, interactive demonstration or optional contextual exhibit; no forced deduction if it adds no insight |

This is not a completed inventory of 519 badges and only the checked fixtures have exact puzzle answers. Themes are provisional; review each actual predicate and existing witness before making levels.

## Evaluating appreciation, not just correctness

Good authored levels are themselves a design response; experiment on the quality of the intended insight rather than repeatedly inventing minigames. Before building a level ask: what is the intended feeling (recognition, surprise, understanding, beauty, agency)? What action creates it? Why should this example be better than a random one? What knowledge can carry forward? What prevents blind brute force or tedious calculation? Then playtest to discover if the intended experience actually occurred.

Use a few complementary signals:
- **Comprehension**: can the player describe the relationship in their own words, or predict which of two examples qualifies?
- **Transfer**: can they apply the same idea to a fresh level after the example? Can they recognize the property in Classic or an optional Lab exploration?
- **Curiosity**: do they voluntarily inspect evidence, try a variant, ask a new question, compare a witness, or choose another chapter?
- **Felt appreciation**: brief optional qualitative feedback ("What surprised you?", "Which example was neat?", "Which felt like arithmetic drudgery?"). Do not force reflection after every level.
- **Friction**: observe guessing, misunderstanding of rules, wrong paths, hints and accessibility. Completion time and accuracy identify friction but are not direct appreciation scores. More deliberation is not necessarily worse.
- **Retained relationships**: occasional later cross-chapter revisit, not compulsory memorization or a new badge XP system.

For the first chapter, compare the contrast of levels 1–2, the preparation of level 3, and the surprise of level 4 with a shuffled or single-puzzle presentation of the same rules. Observe whether the player can explain 9900 and solve a new mirrored problem, and which part they find satisfying. A tiny sample gives directional evidence, not a statistical claim. No automated telemetry or difficulty ratings yet. Use a per-level decision record and make revisions accordingly.

## Revised opening chapter — faster development (2026-12-18)

The earlier three easy preparation levels are superseded as the preferred progression. One introductory level teaches the notation and clue interaction; level 2 already demands combination. Unknown ordinary badges should be immediately inspectable (inline short rule, optional focused Collection reference), not require random discovery, prior definitions memorized, or searching a 519-badge list. The exact direct route `#collection/<badge-id>` and a return-to-puzzle action now exist for the current Missing Digit activity; a future authored level can reuse them. Consider progressive inline expansion, and chapter branches or optional harder levels rather than making an expert replay all tutorials.

| Level | Task | Intended reasoning / payoff | Answer |
|---|---|---|---|
| 1 | `12??`, Complement | Brief notation and mirrored sum rule | 1278 |
| 2 | `????`, Deep Void (2) + Complement | The zero run's position is forced by complements and no leading zero | 9900 |
| 3 | `????`, Complement + Zipper + Divisible by Seven | Repeating two-digit blocks reduce the factor constraint to divisibility of the block | 6363 |
| 4 | `????`, Complement + Balanced; what additional badge is inevitable? | Equal half sums force echoed halves; proof/multiple solutions rather than search for one hidden answer | Echo; nine constructions |
| 5 | `1??7??`, Interleaved Sequence + Complement | Combine two sequences and mirrored conditions | 162738 |
| Bonus | Six-digit Complement + Balanced: possible? | Complement fixes total digit sum at 27; balanced halves require an even sum | Impossible |

All appearance predicates in the numbered challenges are verified with the existing fixture runner; the Echo consequence follows algebraically (details in [Missing Digit deductions](missing-digit-deductions.md)). This progression is now implemented as the first authored chapter in v60. Level 4 is an inevitability multiple-choice question, with the choice definitions inline; don't force unique-answer scoring on a construction or implication. Compare solving by arithmetic/structure against guess-and-check, not only completion time; get feedback from people who have not seen the badges, and offer optional hints to preserve curiosity without imposing lengthy basic preparation.


## v60 first playable chapter (2026-12-24)

Games opens the authored Levels selection with five numbered levels and an optional bonus. The player can select any challenge and navigate to the previous, next or all levels; there are no unlock gates. The separate Random puzzles view preserves both previous activities. Four construction levels accept missing digits from left to right or a complete matching number, and validate all actual badge predicates. The two proof levels use choices (inevitable badge and possible/impossible). Every necessary ordinary rule appears inline, including definitions for badge choices; this avoids taking the player away from the puzzle. Hints are optional and revealed solutions do not grant completion; a retry is always possible. Solving displays an explanation and saves stable completed IDs under `rngdle+v3-levels` (schema version 1), independently of Classic and random puzzle stats. Reset clears this save too. No EP, achievements, random generation, new badge discovery, story, or gating is attached to the chapter.

Automated test: `node tools/test-authored-levels.mjs` verifies all six legal solution sets using production predicates and simulated browser handlers for wrong and correct entries, navigation, hint, reveal, retry, reload/reset and Classic/random isolation. Mathematical and software verification is not a human playtest. Next non-sideline priority: observe appreciation, comprehension and transfer, make deliberate level revisions, then expand badge-by-badge through the strongest affordances.

## Chapter 2: Rearrangements and a stronger engagement test — 2026-12-26

The author played the opening chapter and found it pretty dull, with an important confound: he already knows the solutions. This is real evidence of a weak experience for an expert/author, not evidence that a newcomer finds it equally dull. A second chapter is authorized to test the difference; improving another game or building one more focused mechanic is also authorized. Do not simply make five harder missing-digit exercises or infer that a new meta-economy would help.

The second chapter changes the **action**: hold the digit multiset fixed and exchange adjacent positions. The live number and rule states respond to each legal move; short move budgets create a route problem even if the final target is already familiar. Wrong routes cost only an undo or restart, not an irreversible loss. A protected rule creates an actual movement restriction rather than another end-state check. There is one impossibility question that links two arithmetic invariants. No levels are gated, no scoring/EP or unlock changes, no automatic pools. Stable completed IDs remain in the same independent schema; the chapter map shows both chapters and their separate progress.

| Level | Start → objective | Intended insight | Minimum / accepted route outcomes |
|---|---|---|---|
| 1. A single crossing | 1324 → Sequence (4) | Order is the obstacle, not finding digits | 1 swap, 1234 |
| 2. Same sum, new shape | 1245 → Balanced + Divisible by Three | Digit sum is invariant while positional balance is not; multiple shortest endpoints | 2 swaps, 1524 or 2415 |
| 3. A surprisingly fragile rule | 1232, can one different adjacent swap preserve Eleven? | Alternating digit sum changes by twice a nonzero difference; no such change is a multiple of 11 | Impossible, also true generally for any different adjacent decimal digits |
| 4. Protect the pairs | 812763 → Interleaved Sequence + Even, maintain Balanced Pairs | An invariant constrains moves; swaps inside a pair preserve its sum and can commute | 2 swaps, 182736, two orders |
| 5. Two roads to symmetry | 724653 → Interleaved Sequence + Complement | A valid endpoint is not automatically the best route. Choose the tracks and use adjacent crossing distance. | 5 swaps to 746352 or 6 to 473625, both accepted; other targets need 9 or 10 |

All legal move endpoints within the move budgets, including alternatives and exact minimum distances, are checked by BFS over the actual production badge predicates in `tools/test-authored-levels.mjs`; all unequal adjacent swaps of all four-digit multiples of 11 are checked. The final level independently checks all 720 permutations, deriving exact minimum adjacent crossings by counting inversions relative to each qualifying endpoint. It treats the five-move solution as an optional challenge, not a mandatory optimality gate. After either endpoint, inspect both numbers' witnesses. Undo restores the previous state and move count; revealing a route does not count as completion. The two chapters are complementary tests, not claims of an empirically resolved design problem.

### What to measure next

- **Separate "I know the answer" from "there is nothing to do."** Ask an expert and a first-time player to try both chapters without reciting the definitions ahead of time; compare level 2 and finale on voluntary retries, whether either chooses a different route, and whether they understand which rule survives permutations. The designer should try the unfamiliar rearrangement chapter before seeing its fixtures. If knowing the destination still leaves interesting route decisions, the mechanic is less vulnerable to author bias.
- **Interest before difficulty.** Adding restrictions, calculation, larger inputs or time pressure does not make a level meaningful by itself. A good challenge asks a useful mathematical question and lets the player act on it; a brief prediction can be as valuable as a construction. Use at most one or two low-friction introductory exercises before richer decisions.
- **Replay should create something to explore.** Compare alternate valid endpoints and routes, not merely replay the exact same answer for a star. A possible follow-up is a free rearrangement experiment with chosen digits and a live comparison of structural properties; don't build an automatic generator or broader progression before seeing whether the action actually creates curiosity.
- **Respect expertise without punishing novices.** Inline badge rules and progressive hints stay optional; expert players can jump directly to a later level. A proof/explanation is a mathematical payoff, not a lecture or barrier.
- **Existing game improvement:** Target badge Missing Digit now shows evidence for every valid completion after solve/reveal (not only a list of digits), identifying the player's choice. This makes a potentially routine guess lead to comparison and a mathematical witness without exposing the answers before play or changing achievement logic. Max EP is an independent experimental activity; its scoring is unchanged.

Retain the author feedback as the only human playtest signal so far; the route enumeration and browser tests are verification, not a substitute for further human feedback.
