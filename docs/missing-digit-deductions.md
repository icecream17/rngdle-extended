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
