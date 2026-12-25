# Level design for mathematical appreciation — 2026-12-18

## Current chapter

The first six authored challenges are implemented; see [the playable chapter checkpoint](#v60-first-playable-chapter-2026-12-24). The earlier design and proposals below are retained for rationale. [Current priorities](developer-handoff.md#current-focus) are maintained in the handoff, not duplicated here.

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

## Chapter 1 refinement and next experiment (2026-12-25)

**Direction:** make each solved challenge a little laboratory for the property, not a worksheet. The opening chapter remains the same six challenges, order, stable IDs and legal solutions. The player's action is still explicit Check/choice (not an autoplay solver); typed digits appear progressively, checked clues report which rules hold, and subsequent edits clear stale judgments. Two optional hints move from noticing a relationship to narrowing the reasoning. Answer reveal still does not grant completion. Explanations now show production badge evidence for the actual solution. In the implication level, wrong choices receive a checked counterexample and the nine valid numbers can be explored with the same Complement, Balanced and Echo witnesses. This is a tiny comparison affordance, not a claim that selecting examples is a good new game mechanic by itself.

### What each level is for, and what to watch in play

| Level | Intended action and insight | Quality risk / next observation |
|---|---|---|
| Across the mirror | Use the opposite position to reconstruct a partner. The input preview makes the relationship concrete. | Teach the notation quickly; don't force a long tutorial if the player already understands. Can they explain the pair rather than guess digits? |
| The hidden zeroes | Eliminate impossible positions for a run of two zeros; use a global rule to force both other digits. | The most interesting early challenge is the *position* deduction. Watch whether the two-stage hint leads to it without simply revealing 9900. |
| A repeating constraint | Combine Zipper and Complement into an equal repeated block; apply divisibility to the smaller block. | This could feel like arithmetic homework if the player has no insight into 101. Compare whether the second hint helps them reduce the search, rather than just listing seven multiples. |
| An inevitable badge | Shift from solving a specimen to reasoning about all possible specimens. Compare the grouping in three different witnesses, with any of nine numbers. | Guessing among three choices still counts as success; the choice alone is not evidence of understanding. Ask whether the player can explain why changing the example never changes the implication. |
| Two interleaved tracks | Separate positions into two lanes and use the mirror to fix the second lane. | The difference between consecutive digits and consecutive positions may be confusing. Observe whether a visual track hint (rather than prose) would help; don't make the UI reveal the sequence automatically. |
| Is it possible? | Transfer the previous digit-sum argument from four to six digits, finding a contradiction. | Check if the player can predict 27 versus an even total before seeing the proof. A bonus is optional, not a blocker. |

### First systematic badge-review batch

This is a review of the *actual* ordinary predicates relevant to this chapter and the most promising adjacent chapters, not a claim to have reviewed every badge. Examples are verified by `node tools/test-game-design-fixtures.mjs`; the counterexample in each row fails that badge only, not necessarily every other badge. Existing construction fixtures are separately verified by `tools/test-deduction-puzzles.mjs`. Candidate interactions remain proposals unless already present in Chapter 1.

| Stable ID | Actual rule / witness | Positive / negative | Appreciable action and chapter | Status |
|---|---|---|---|---|
| `complement` | Even length; opposite digits sum to 9 | 1278 / 1221 | Complete, change a mirrored pair, show incompatible equality | Shipped, interactions checked |
| `pal` | Identical forward and backward, including length 1 | 1221 / 1278 | Contrast equal and complementary mirrored digits; prove they cannot coincide at even length | Counterexample in L4; other proposals |
| `sumpairs` | 4+ digits; every mirrored pair has the same sum | 1234 / 1235 | Change the common sum while preserving the mirror relationship; Complement is one special sum | Proposed |
| `void2` | Contains 00, not necessarily at the end | 9900 / 9090 | Locate a substring under a global constraint; repair after changing a pair | Shipped L2 |
| `zipper` | Two distinct digits strictly alternate | 6363 / 9900 | Repeat a motif; recover it from alternating movement | Shipped L3; motion follow-up |
| `div7` | Roll divisible by 7 (includes zero) | 6363 / 1818 | Factor a repeated block to reduce a divisibility constraint; don't assign rote multiplication | Shipped L3; counterexample L4 |
| `balanced` | Even length; equal half digit sums | 1818 / 1278 | Balance two groups, compare total sum parity | Shipped L4/bonus |
| `echo` | Even length; identical halves | 1818 / 1278 | Compare witnesses or create an echo by preserving Complement | Shipped implication; transform proposed |
| `interleavedseq` | Exactly six digits; odd/even lanes each step consistently by ±1 | 162738 / 162739 | Trace two lanes, then reconstruct using mirrored constraints | Shipped L5 |
| `hills` | 3+ digits; successive differences alternate strictly in sign | 2828 / 2468 | Trace rises/falls; compare paths with equal absolute steps | Checked motion fixture |
| `evenabs` | 3+ digits; each adjacent difference has the same magnitude (zero allowed) | 2828 / 2469 | Contrast signed and unsigned steps; combine with Hills to recover Zipper | Checked motion fixture |
| `evensp` | 3+ digits; each adjacent signed difference equals the first (zero allowed) | 2468 / 2828 | Compare straight movement with equal-size alternating movement | Proposed motion comparison |
| `neighborchain` | 2+ digits; adjacent digits differ by exactly 1 | 1212 / 2828 | Route with unit steps, contrast global sequence versus local neighbors | Proposed |
| `alternator` | 2+ digits; adjacent parity differs | 1212 / 2424 | Use parity to distinguish valid repeated blocks; don't confuse parity with equal spacing | Checked motion fixture |
| `div3` | Roll divisible by 3 (includes zero) | 1212 / 3232 | Use digit sums to narrow alternations; accept both answers | Checked motion fixture |
| `balancedpairs` | Six digits; three adjacent pairs have the same sum | 174426 / 174425 | Combine pair balance and half balance to infer equal middle digits | Checked balance fixture |
| `pitchshiftecho` | Four or six digits; corresponding half digits differ by one common nonzero signed shift | 2053 / 2054 | Transform a block by a uniform shift, then constrain the digit total | Checked balance fixture |
| `tenner` | Digit sum exactly 10 | 2053 / 2054 | Use the total to determine a parameter, not an isolated find-the-sum exercise | Checked balance fixture |
| `invertedecho` | Four or six digits; every corresponding half-pair has the same sum | 1298 / 1278 | Contrast mirrored positions versus same-offset half positions | Proposed, balance chapter |

Recommended next review batches: (1) finish motion/sequence interactions (signed vs unsigned step, path and term witnesses); (2) sums and halfwise relationships; (3) representation/geometry. Treat badges with no interesting player action as optional exhibits/discoveries rather than forced levels. The 19 examples above are checked, not 19 new levels.

### One alternative action worth comparing: mirrored-pair repair

Keep the four-digit number visible. A move selects one opposite pair and changes both digits to a different pair whose sum is still 9. No leading zero. The untouched pair stays unchanged. Goal: keep Complement and create Echo (equivalently here, Balanced).

- Starting from 1278, exactly two out of 17 legal one-move outcomes satisfy the goal: 1818 and 7272. Both should count. Trying to find both can make the choice of pair meaningful.
- Starting from 9900, exactly one out of 17 legal moves works: 9090. The other pair would require a leading 0. Deep Void disappears while Complement is preserved and Echo appears: a meaningful consequence rather than a score change.
- A single-digit substitution cannot preserve Complement because its partner is unchanged. This is why editing a *pair*, rather than arbitrary digits, is the natural action.

The fixture runner exhaustively checks these legal moves and a single-digit substitution search on 1278, 9900 and 6363. This is a focused prototype rule, **not implemented** in the playable chapter. Compare it to "construct a complementary Echo from scratch": does preserving and trading properties give players more useful agency, or just add interaction overhead? If the player can predict the consequences before the move, and wants to explore other pair edits, it may justify a small next experiment. If not, keep the simpler construction/explanation loop. Do not add rewards, a generator, a badge tree or a larger adventure around it yet.

### Quality evidence and remaining limits

The exact v62 source rebind [report](rank-release-v62-b469d9848d76.json) selected 10 guard rolls, changed zero scores, retained all 12 score shards and the previous histogram/cutoffs/top identities. The UI changes are an authored-level presentation/interaction change only; Classic predicates, graph, score, RNG, random puzzle modes and save keys are unchanged. See [browser regression](browser-regression.md) for exact browser coverage. Automated validity/interaction checks cannot establish felt appreciation, genuine transfer or difficulty. The next step is a human session, especially levels 2–4 and the optional transfer bonus. Ask the player to narrate what they notice before using a hint, and after level 4 ask whether any other example could break the implication. Record specific friction, then decide between a focused chapter revision, the repair experiment or a second motion chapter.
