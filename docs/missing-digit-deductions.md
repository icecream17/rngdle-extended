# Missing Digit deduction notebook

Collect hand-picked puzzles where one deduction makes the next possible. The immediate goal is to learn which deductions feel satisfying enough to build a mode around. Draft, Forge and adventure remain in [gameplay design](gameplay-depth-ideas.md).

## Tested puzzles

Digits in each hole are independent. The first digit cannot be zero. Badge conditions use the game's predicates. The last example also uses divisibility by 4 as a standalone rule.

### Mirror and narrow `1??01`

**Require:** Palindrome and Divisible by 7. **Forbid:** Contiguous Pair.

1. The palindrome forces the second digit to be zero, leaving `10?01`.
2. With middle digit \(d\), the number is \(10001+100d\). Modulo 7 this is \(5+2d\), so \(d=1\) or \(8\).
3. Both candidates avoid adjacent equal digits. The answers are **10101** and **10801**.

The forbidden badge rules out no candidate here. Treat it as an optional check when playtesting.

### Rotate, then rule out `?5?`

**Require:** Seven-Segment Strobogrammatic and Even. **Forbid:** Palindrome.

1. The middle 5 stays fixed under rotation. Matching outer digits would give a palindrome, so the outer digits must be the swapped pair 6 and 9.
2. Only **956** ends in an even digit.

### Two pairs of possibilities `2??2`

**Require:** Seven-Segment Strobogrammatic and Divisible by 4. **Forbid:** Palindrome.

1. The outer 2s stay fixed. To avoid a palindrome, the inner pair must be 69 or 96.
2. Divisibility by 4 depends on the last two digits. 92 works and 62 does not, so the answer is **2692**.

## Curation notes

- Record the intended deduction, all legal completions, and what each condition eliminates. A condition that removes no possibilities can be dropped or kept as an optional check.
- Look for different kinds of deductions: a forced digit, a short list of possibilities, and a final rule that distinguishes the survivors.
- Enumerate all legal completions as a correctness check. Then playtest whether a person can find the intended deduction without trying every digit.

## Authored deduction levels — 2026-12-18

Proposed fixtures, not shipped levels. The current v57 predicates were exhaustively evaluated for every legal filling of every mask at each successive clue. Run `node tools/test-deduction-puzzles.mjs` to reproduce the candidate counts and solutions. Counts measure narrowing, not difficulty or enjoyment.

| Mask | Successive required clues | Survivors after each clue | Answer(s) |
|---|---|---|---|
| `28??` | Zipper | 100 → 1 | 2828 |
| `2??8` | Even Spacing (Absolute), Hills | 100 → 2 → 1 | 2828 |
| `?2?2` | Zipper, Divisible by Three, Alternator | 90 → 8 → 3 → 2 | 1212, 7272 |
| `1?4?2?` | Balanced Pairs, Balanced | 1000 → 7 → 1 | 174426 |
| `2?5?` | Pitch-shifted Echo, Perfect Ten | 100 → 7 → 1 | 2053 |
| `1??7??` | Interleaved Sequence, Complement | 10000 → 2 → 1 | 162738 |
| `?4?` | Equation, Even Spacing, Takeoff | 90 → 14 → 2 → 1 | 246 |
| `12?4?` | Polydivisible (5), Void | 100 → 4 → 1 | 12645 |
| `1?0?0?1` (binary) | Binary Palindrome, Fibbinary, Prime | 8 → 4 → 2 → 1 | 1001001 in base 2 = 73 |
| `1????8` (contradiction example) | Complement, Balanced | 10000 → 100 → 0 | None |

### Intended reasoning

- **Equal-distance path:** In `2??8` the three steps of common absolute size have net displacement +6. The only possible sizes are 2 (three rises, 2468) or 6 (rise/fall/rise, 2828). Hills rejects the former. More generally Hills + Even Spacing (Absolute) forces Zipper: equal step sizes and alternating signs return to the same digit every other step.
- **Alternation and mod 3:** In `?2?2`, Zipper forces a2a2 (a from 1–9 except 2). Its digit sum 2a+4 is divisible by three only for a=1,4,7; Alternator requires odd a. Both 1212 and 7272 are valid. Do not require an arbitrary single solution. The different parity property has genuine information and remains an independent badge.
- **Balanced Pairs × Balanced:** For `1?4?2?`, let each adjacent pair sum to S. The first and last pairs each sum to S, so half-balance forces the middle two digits to be equal. Their sum is S=8; the remaining digits follow. This is a reusable inference: every six-digit roll earning both badges has equal middle digits.
- **Shift plus total:** In `2?5?`, Pitch-shifted Echo forces the shift +3. If the second digit is b, the fourth is b+3; digit sum is 10+2b. Perfect Ten gives b=0, yielding 2053.
- **Two interleaved lanes:** In `1??7??`, the odd lane must be 1,2,3, since a descending lane would go negative. The even lane centered at 7 can be 6,7,8 or 8,7,6. Complement needs 1+last digit=9, so choose 6,7,8. Four holes remain a two-option reasoning puzzle, not ten thousand manual trials.
- **Equation and spacing:** In `?4?`, signed spacing makes a+c=8. Equation requires one of a+4=c, a−4=c, a×4=c, a÷4=c. Addition/subtraction give 246 and 642; multiplication/division would require a or c to be 8/5. Takeoff selects 246. No operator ambiguity remains.
- **Prefixes plus zero restriction:** In `12?4?`, Polydivisible (5) requires d at position 3 divisible by 3 (sum 3+d), and even (last two digits d4 divisible by 4). Thus d=0 or 6. Fifth digit 0 or 5. Void chooses 6 and 5.
- **Binary representation:** Palindrome equates the second and sixth bits of `1?0?0?1`. Fibbinary forbids adjacency to the outer 1s, so both become 0. Center bit 0 gives 65=5×13; center bit 1 gives prime 73. This needs a base-specific puzzle view; not supported as a binary mask in the existing Missing Digit UI.
- **Prove impossibility:** A six-digit Complement always has digit sum 27, while Balanced forces an even total. No roll qualifies for both. A second contradiction worth teaching: positive Echo always writes n=a(10^h+1), with half sum 2a; n/(2a)=(10^h+1)/2 is never integral. Full-range scan verified all 999 Echo rolls and zero Half Divisor overlaps.

### Proposed leveling sequence

Start with the first three fixtures as one small authored chapter: complete alternation, derive alternation from movement rules, combine alternation with arithmetic and parity. In the third encounter accept both answers, or explicitly ask for all answers. Later chapters can introduce balance, simultaneous structural constraints, prefix arithmetic, and cross-base reasoning. Impossible combinations belong only in explicitly labeled proof/contradiction challenges, never an ordinary fill-the-holes prompt. No level names, reward system, difficulty ratings or unlock gates have been approved. These fixtures are mathematically verified, not playtested.

## Mirrors and complements — first chapter fixtures

Author-proposed four-hole puzzle: **Deep Void + Complement**, four digits, all four unknown. Deep Void has 171 of the 9,000 candidates, and only **9900** also earns Complement. Leading 00 is impossible; a middle 00 contradicts the mirrored sum of nine; hence the final two digits must be 00 and the first two 99. This is an especially attractive authored level because there are no visible digits and the reasoning yields a unique answer without a numerical search.

Additional opening fixtures, exhaustively checked in `tools/test-deduction-puzzles.mjs`: `12??` Palindrome (100→1: 1221); same mask Complement (100→1: 1278); `120?` Deep Void (10→1: 1200); explicit four-digit Palindrome + Complement impossibility (9000→90→0). The new [first chapter proposal](level-design.md#proposed-first-chapter-mirrors-and-complements) teaches the rules before the user's 9900 puzzle. The same logic proves Palindrome and Complement incompatible at every qualifying positive even length: matching digits cannot sum to nine.

## Two more checked complement interactions (2026-12-18)

- Four-digit `????`, Complement + Zipper + Divisible by Seven: 9000 → 90 → 9 → 1 candidates, answer 6363. Zipper is abab for this length, Complement gives a+b=9. The number is 101(10a+b); since 101 is coprime to 7, the block 10a+b=9(a+1) must be divisible by 7. Its sole admissible a is 6. This makes divisibility an actual deduction, not a random additional badge.
- Four-digit `????`, Complement + Balanced: 9000 → 90 → 9; answers 1818, 2727, 3636, 4545, 5454, 6363, 7272, 8181, 9090. Complement makes a+d=b+c=9; total digit sum 18. Balanced halves then each sum to 9. Thus a+b=9, c=a, d=b; every solution has Echo. A useful implication task, not a unique-answer task. In six digits, Complement instead fixes the total at 27 and Balanced is impossible (even total required). 
- Revised chapter order and design notes: [Level design](level-design.md). Both new fixtures pass the production-predicate runner; 17 curated cases in total.
