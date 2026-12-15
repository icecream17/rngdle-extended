# OEIS boundary extensions and possible supersessions

Proposal only. No qualification, EP, supersession or cap changes have been made. See the [OEIS badge inventory](oeis-badge-status.md) for the current state and links. The numerical experiment uses the source and baked counts before the OEIS-only release (same scoring engine). Recompute it after any scoring change; do not treat the values here as live calibration.

## Candidate boundary extensions

The first 18 missing-boundary candidates; see the separate base-palindrome section below for eight more. Counts and per-badge EP below assume only the listed missing values are added. EP is the existing rounded 100,000,000/count formula, before suppression and the single-digit cap. Adding even one value to a rare badge reprices every existing qualifying roll.

| Badge | Add | Count before → after | EP before → after |
|---|---|---:|---:|
| Square Pyramidal Number (`squarepyramidal`) | 0 | 143 → 144 | 699,301 → 694,444 |
| Consecutive Integer Product (`threefactors`) | 0 | 99 → 100 | 1,010,101 → 1,000,000 |
| Octahedral Number (`octahedral`) | 0, 1 | 113 → 115 | 884,956 → 869,565 |
| Dodecahedral Number (`dodecahedral`) | 0, 1 | 59 → 61 | 1,694,915 → 1,639,344 |
| Icosahedral Number (`icosahedral`) | 0, 1 | 73 → 75 | 1,369,863 → 1,333,333 |
| Subfactorial (`subfactorial`) | 0 | 8 → 9 | 12,500,000 → 11,111,111 |
| Harmonic Divisor Number (`harmonicdivisor`) | 1 | 30 → 31 | 3,333,333 → 3,225,806 |
| Kaprekar Fixed Point (`kaprekarfixed`) | 0 | 4 → 5 | 25,000,000 → 20,000,000 |
| Disarium (`disarium`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 8 → 18 | 12,500,000 → 5,555,556 |
| Homogeneous (`homog`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 45 → 55 | 2,222,222 → 1,818,182 |
| Heterogeneous (`hetero`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 168561 → 168571 | 593 → 593 |
| Ascension (`asc`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 456 → 466 | 219,298 → 214,592 |
| Decay (`dec`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 837 → 847 | 119,474 → 118,064 |
| Steps (`steps`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 4995 → 5005 | 20,020 → 19,980 |
| Slopes (`slopes`) | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 | 7992 → 8002 | 12,513 → 12,497 |
| Zuckerman Number (`zuckerman`) | 1, 2, 3, 4, 5, 6, 7, 8, 9 | 467 → 476 | 214,133 → 210,084 |
| Munchausen (`munchausen`) | 0, 1 | 1 → 3 | 100,000,000 → 33,333,333 |
| Kaprekar Number (`kaprekarnumber`) | 1 | 49 → 50 | 2,040,816 → 2,000,000 |

## Proposed rule design

The strongest conceptual approach is to distinguish nontrivial achievements from vacuous or degenerate witnesses. Keep every badge discoverable at the boundary but allow an existing more general boundary badge to cover the trivial payout. Do not create a cross-family edge on the basis of a coincidental finite intersection alone. Treat any intentional boundary balancing exception as a witness-scoped rule, with explicit UI explanation. Options:

- **Single Digit (`len1`) → Homogeneous, Heterogeneous, Ascension, Decay, Steps, Slopes, Disarium** on 0–9. A one-digit number is simultaneously constant, distinct, increasing, decreasing, and equal to its first digit to the first power. These are vacuous or tautological witnesses. This is the most coherent set of new covers. Mathematically the implication becomes strict after extension, but a witness-scoped rule is easier to review and explain. **Single Digit → Zuckerman** only on 1–9: division by the one positive digit is tautological; 0 remains invalid. A broad strict Single Digit → Zuckerman edge would be false.
- **Idempotent (`idempotent`) → Munchausen, Octahedral, Dodecahedral, Icosahedral** at 0 and 1; **→ Square Pyramidal, Consecutive Integer Product, Subfactorial, Kaprekar Fixed Point** at 0 only; **→ Kaprekar Number, Harmonic Divisor** at 1 only. These are explicit optional degenerate-boundary payout rules, not evidence that idempotence is the same mathematical property as all of these. For figurate numbers the witness is an empty or unit construction; for the other badges the explanation must describe the actual boundary identity. Prefer limiting this bundle to the rarest degeneracies if broad boundary covers feel artificial.
- **More selective alternative:** Munchausen → Disarium on 0/1 only, because both digit-power identities reduce to the same one-digit witness there; no global edge (3435 is a counterexample). Homogeneous → Ascension/Decay on single digits only, or a dedicated single-digit witness group rather than several reciprocal edges. Do not introduce cycles. The existing Homogeneous → Steps relationship can already cover trivial Steps; avoid redundant new edges if choosing a narrower policy.
- Consider extending only mathematically natural boundary terms first, especially zero-index figurate numbers and derangements, and retaining deliberate minimum-length restrictions for gameplay-oriented digit patterns. Linking does not require changing predicates: missing-boundary references may instead be implemented later with a visible qualification note.

### Existing strict edges requiring repair if all these extensions are made

- `homog → cpair`: fails on 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
- `homog → turtle`: fails on 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
- `asc → groundedextreme`: fails on 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
- `dec → liftoffextreme`: fails on 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.

The source-only strict implication check must pass for every roll after extension. In particular, single-digit Homogeneous has no adjacent pair; single-digit Ascension and Decay do not establish distinct endpoints. Preserve the nontrivial relationship by replacing invalid strict edges with co-earned or witness-conditioned coverage where mathematically justified. The existing game scorer ignores unearned targets, but the strict graph contract and explanations still need repair. Recheck incoming edges, family priority, witness functions, and potential/active cycles. No new graph rule is approved merely by this document.

## Illustrative boundary-roll EP impact

Actual production scoring function evaluated on the ten single-digit rolls with hypothetical added memberships and recomputed EP weights. Guarded column adds all of the Single Digit and Idempotent witness-scoped options above, not the alternate overlapping suggestions. Existing graph retained for calculation only; the listed strict failures would need fixing before release. This is not full rank recalibration or proof of a safe graph.

| Roll | Current raw EP | Expanded raw EP | Expanded + guards raw EP | Current capped EP | Expanded capped EP | Expanded + guards capped EP |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 201960745 | 278557324 | 200987864 | 201960745 | 278557324 | 200987864 |
| 1 | 376222529 | 422604546 | 374222933 | 376222529 | 422604546 | 374222933 |
| 2 | 250212538 | 256248354 | 248449940 | 250212538 | 256248354 | 248449940 |
| 3 | 166940337 | 174365042 | 166566628 | 166940337 | 174365042 | 166566628 |
| 4 | 163548683 | 170923363 | 163124949 | 163548683 | 170923363 | 163124949 |
| 5 | 197297885 | 204717733 | 196919319 | 197297885 | 204717733 | 196919319 |
| 6 | 208944123 | 216293311 | 208494897 | 208944123 | 216293311 | 208494897 |
| 7 | 156129454 | 163554159 | 155755745 | 156129454 | 163554159 | 155755745 |
| 8 | 142525693 | 149900373 | 142101959 | 142525693 | 149900373 | 142101959 |
| 9 | 141926770 | 147871745 | 140073331 | 141926770 | 147871745 | 140073331 |

Single-digit cap in each scenario: 500425076, 512496708, 496899880 respectively. The cap for 0 and 1 depends on the maximum score of 2–9, so nerfing trivial single-digit rolls also indirectly lowers that cap. Do not rely on this small experiment for release cutoffs: recalibrate the entire affected membership union and score histogram, including all rolls repriced by count changes.

## Additional boundary family: base palindromes

These eight badges deliberately require at least two digits in their respective bases. OEIS permits one-digit representations; do not confuse a single hexadecimal digit (0–15) with a single decimal digit (0–9). All nontrivial members were generated independently and checked against the baked counts.

| Badge | Add | Count before → after | EP before → after |
|---|---|---:|---:|
| Base 3 Palindrome | 0–2 | 2097 → 2100 | 47687 → 47619 |
| Base 4 Palindrome | 0–3 | 1996 → 2000 | 50100 → 50000 |
| Base 5 Palindrome | 0–4 | 2219 → 2224 | 45065 → 44964 |
| Base 6 Palindrome | 0–5 | 2061 → 2067 | 48520 → 48379 |
| Base 7 Palindrome | 0–6 | 2809 → 2816 | 35600 → 35511 |
| Base 8 Palindrome | 0–7 | 2456 → 2464 | 40717 → 40584 |
| Base 9 Palindrome | 0–8 | 2090 → 2099 | 47847 → 47642 |
| Hex Palindrome | 0–15 | 4145 → 4161 | 24125 → 24033 |

For bases 3–9, Single Digit → corresponding Base Palindrome only when n < base. For Hex Palindrome, use Single Digit at 0–9 and, optionally, All-Letter Hex → Hex Palindrome at 10–15 only, where A–F are one-digit hexadecimal palindromes. No unrestricted edge from Single Digit: e.g. 3 is not a base-3 palindrome. Avoid automatically broadening Base-N Palindrome or Base-N Repdigit: their multi-digit requirements intentionally prevent trivial membership in many large bases. The earlier numerical experiment does not include these eight extensions. Recompute scores including 10–15 if considered.

## Follow-up review

- Decide which boundary extensions are genuinely useful for badge identity, then which payout exceptions are desired.
- Update evidence for new 0/1 witnesses (figurate index tables, empty sum/product, derangement base cases, digit-length assumptions, Kaprekar split and fixed point, harmonic divisor). Update the OEIS registry only when the actual predicate changes and the sequence match is verified.
- Verify graph contracts, scoring changes and rank/score caches using the [developer handoff](developer-handoff.md). Preserve the save key, stable badge IDs and independent discovery recording.
