# Deduction as a game mechanic — design exploration (2026-12-18)

Discussion only; no new mode or story is authorized. Preserve Classic's uniform draw, independent discoveries, calibrated EP and separate assisted activity records.

## Design lenses

- Hunicke, LeBlanc and Zubek, [MDA (2004)](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/): distinguish the rules, the behavior they produce in play, and the felt experience. Start with curiosity, insight and mastery, not with adding badges or currencies for their own sake.
- Salen and Zimmerman, [Rules of Play, meaningful play](https://sites.cc.gatech.edu/classes/AY2006/cs4455_spring/documents/sz-unit11.pdf): make the outcome of an action perceptible and connect it to later play. Deduction should change something besides the score.
- Daniel Cook, [The Chemistry of Game Design](https://lostgarden.com/2021/03/13/the-chemistry-of-game-design-2/): skill atoms and chains are a practitioner lens for designing action, feedback, and acquired knowledge. Teach a useful inference, then reuse it in a novel situation.
- Ryan, Rigby and Przybylski, [The Motivational Pull of Video Games (2006)](https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf): in four studies autonomy, competence and relatedness independently predicted enjoyment and future play. This is evidence for supporting agency and mastery, not a formula for fun.
- Patrick Traynor, [System-Centric Puzzle Design (GDC 2024)](https://www.gdcvault.com/play/1034415/System-Centric-Puzzle-Design-in): build puzzles around a coherent interacting system. Reuse and combine rules instead of making hundreds of unrelated questions.
- Henry Jenkins, [Game Design as Narrative Architecture](https://www.anabiosispress.org/VM606/1stPerson_hjenkins.pdf): discoveries embedded in an explorable space and player-generated events can convey story. The story need not be a separate cutscene or reward.

Design distinction: a badge is a rule, not a player action. The deduction loop is perceive constraints → make an inference → express it (mark candidates, lock a digit, identify a witness, select a route) → see why it is valid → use that new knowledge. Like a jump, the action is straightforward; level design determines whether a series of actions is interesting. Design goals: clear feedback, low initial learning cost, depth via composition, useful consequences, diverse applications, and space for surprises. Avoid a sequence of disconnected arithmetic questions, trial-and-error over ten digits, or scoring optimization by guesswork. Do not equate rare predicates or fewer legal completions with puzzle quality.

## Possible dynamics

- **Deduce / move:** a partially visible number with two clues; locking a justified digit reveals a neighboring clue or opens alternative routes. The next node uses the inferred digits. Verified two-hole examples in [the notebook](missing-digit-deductions.md) and [construction experiments](gameplay-depth-ideas.md#verified-construction-experiments).
- **Transform / build:** limited swaps or substitutions, preserving an existing property and creating a new one. Choices have consequences because the same specimen must travel onward; legal previews explain exactly which badges are preserved or lost.
- **Investigate / spend information:** choose which of several useful constraints to inspect, compare positive and negative examples, narrow the candidate set. Make clues genuinely useful, do not punish lack of memorization; offer accessible rule/evidence reference.
- **Route / draft:** carry one of several visible specimens between connected goals, choosing for its reusable properties rather than largest EP. A different choice opens a different path and shapes future challenges.
- **Infer a rule / discovery:** identify a hidden badge from positive and negative examples with meaningful distinctions; apply the rule on a later number. Accept equivalent valid witnesses or distinguish competing rules with further examples, not arbitrary hidden answers.

An illustrative three-stage expedition: first a masked palindrome, then a divisibility constraint in the same number, then the chosen valid completion is a key whose properties determine which subsequent chamber can be visited. E.g. for 1??01, palindrome + divisible by 7, no adjacent repeat: 10101 and 10801 are legal. Both are legitimate solutions, not a right/wrong guess. A route can use the alternating pattern of 10101 or the digit structure of 10801; any actual route should be verified with the predicates and guaranteed solvable. This is a design sketch, not a new quest implementation.

## Story and larger structure

A number cartographer restoring an atlas of mathematical laws is one lightweight possibility: Classic rolls discover specimens; deduction repairs missing fragments; learned laws let players traverse different regions and interpret the next clue. Mirror, sequence, arithmetic and base-system regions give a natural progression, with unexpected overlaps and alternate routes. The player's concrete actions should resolve the world's problems (e.g. decipher a damaged record to reveal information used elsewhere), rather than unrelated worksheets followed by bits of lore. A neutral map or research notebook might work just as well; setting and tone remain open. Keep rare-roll collection optional and never gate progress on obtaining an improbable random badge.

## Small experiment

Try a three-to-five-encounter hand-authored chain, introducing one inference, varying it, combining it with a second rule, and carrying the result to a meaningful choice. Compare against the same constraints in standalone Missing Digit. A session should show whether players can explain their deductions, see their consequences, anticipate future possibilities, and want to experiment again; distinguish real reasoning from brute-force attempts. Observe hint use and failure paths, not only completion time. No new progression currencies, unlock gates, generators, or changes to Classic until a mechanic proves valuable. Difficulty, narrative, replayability and fun remain empirical questions.
