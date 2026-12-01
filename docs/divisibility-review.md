# Divisibility reference review

Accepted strong candidates, checked against current index.html. Existing rules retained; new candidates implemented in v30; full calibration pending. Positive-roll counts exclude zero; existing div7/div11/div12/div13 include zero, Full Circle excludes it. New badges exclude zero and use independent families; v31 generates strict nested divisibility supersession automatically.

## Accepted

| Divisor | Name | Status | Positive rolls |
| --- | --- | --- | ---: |
| 7 | Week | Existing: Lucky Seven (Divisible), div7 | 142857 |
| 11 | Eleven | Existing: Eleven, div11 | 90909 |
| 12 | Dozen | Existing: Dozen, div12 | 83333 |
| 13 | Baker's Dozen | Existing: Baker’s Dozen, div13 | 76923 |
| 52 | Full Deck | Implemented v30 | 19230 |
| 60 | Sexagesimal | Implemented v30 | 16666 |
| 64 | Full Stack | Implemented v30 | 15624 |
| 144 | Gross | Implemented v30 | 6944 |
| 360 | Full Circle | Existing: Full Circle, fullcircle | 2777 |
| 365 | Annual | Implemented v30 | 2739 |
| 1440 | Full Day | Implemented v30 | 694 |
| 1728 | Full Chest | Implemented v30 | 578 |
| 3456 | Double Chest | Implemented v30 | 289 |
| 5280 | Mile | Implemented v30 | 189 |
| 86400 | Daily | Implemented v30 | 11 |
| 256 | Byte boundary | Implemented v30 | 3906 |

## Divideslop — rejected or not selected

Consolidated archive, not approved for implementation. Includes all other reviewed divisibility candidates and original divideslop proposals not accepted above.

| Divisor / condition | Reference | Reason / provenance |
| --- | --- | --- |
| 21 | Blackjack | Multiples of target score, not actual blackjack hands |
| 42 | Scattered Meaning | Original divideslop proposal |
| 55 | Fived Fives | Original divideslop proposal |
| 67 | Over Six Seven | Original divideslop proposal |
| 69 | Slice | Original divideslop proposal |
| 101 | Classes | Original divideslop proposal |
| 255 | Byte maximum | Multiples of maximum, not byte boundaries |
| 366 | Leap Year | Whole leap-year lengths, not calendar dates |
| 404 | Glitch | Original divideslop proposal |
| 420 | Smuggled | Original divideslop proposal |
| 618 | Collapse | Original divideslop proposal |
| 666 | Hidden Devil | Original divideslop proposal |
| 727 and <100000 | Spinal Zenith | Original divideslop proposal |
| 727 and >100000 | Body Zenith | Original divideslop proposal |
| 777 | Jackpot | Thematic family extension only |
| 911 | Hidden Alert | Original divideslop proposal |
| 1337 | Deciphered | Original divideslop proposal |
| 1984 | Is Watching | Original divideslop proposal |
| 4096 | Shiny Pokémon | Expected rate denominator, not guarantee |
| 7734 | Crumbling Hell | Original divideslop proposal |
| 8008 | Over 8008 | Original divideslop proposal |
| 8192 | Shiny Pokémon | Older expected rate denominator |
| 9660 | Hidden Funny Numbers | LCM(420,69), joint divisibility |
| 32768 | 16-bit boundary | Whole signed range half-blocks; related new candidate |
| 56789 | Fool's Royal Flush | Original divideslop proposal |
| 69420 | Hidden Funny Number | Thematic family extension only |
| 80085 | Over 80085 | Original divideslop proposal |
| 142857 | Cyclic | Multipliers 1–6 rotate digits; seventh is 999999 |

## v31 nested supersession refactor
Fixed-divisor badges use D(fam,id,name,desc,divisor,includeZero=false), sharing predicate metadata, multiplication evidence and automatic strict edges. A covers B when A's divisor is a proper multiple of B's and A's zero policy implies B's. Generate immediate edges only; intermediate badges are guaranteed earned, and all earned badges propagate outgoing edges even when suppressed. Incomparable divisors stack; no blanket family grouping. Never transitively reduce conditional/witness edges through potentially unearned intermediates. Full Circle→Clean remains explicit. Perfect powers, sums of powers (exponents 3–18 only; no square-sum edge), and power anagrams now share the same nested-edge generator; existing sum/anagram edges verified identical. No unrelated mathematical implications automated. Browser cache signature includes divisor metadata; adaptive qualification source changes conservatively invalidate cache. All 19 fixed-divisor counts re-enumerated and matched PRECALC; strict closure completeness, IDs, cycle check and sample scoring passed. Full calibration and browser regression pending; rarity remains deferred. Commit 3ff52091a53e3c09eddff41fa4b21f88346d1005fef10207faaf1f58e029575d.
