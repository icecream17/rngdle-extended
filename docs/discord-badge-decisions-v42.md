# Discord badge decisions and v42 audit (2026-12-07)

Author approved the twelve badges below after duplicate review, plus credit for Second Derivative on the existing Acceleration/Deceleration badges. Preserve Classic uniform RNG, save key, existing predicates, family/order semantics and previously held/rejected decisions. Gameplay expansion is assigned elsewhere. The original [Discord compilation](discord-suggestions.md) is unchanged.

## Approved and implemented in calibrated v42 source

Counts are exact over 0–999999, not sampled. Equal-count candidates for every new badge were checked for exact membership equivalence against all existing badges and one another; no duplicates. Related overlaps were also measured separately. The new helpers are isolated and existing qualification and witness dependencies are unchanged. No new supersession edges were authorized; review meaningful overlaps separately, do not automatically suppress.

| ID / display name | Count | Definition / evidence fixture | Related badges / decisions |
|---|---:|---|---|
| centeredsquare / Centered Square Number | 707 | k²+(k−1)², k≥1; 25=4²+3² | 5 squares, 1 triangular; distinct |
| betrothed / Betrothed Number | 33 | Distinct positive n,p with s(n)=p+1, s(p)=n+1; 48 and 75 | 0 Amicable overlap; partners beyond roll range checked by exact divisor-pair enumeration |
| lookandsay / Look and Say | 6 | Standard seed 1; 111221 → 31 22 11 → 312211 | 2 Repunit, 1 eighth power, 1 power of ten; not equivalent |
| tribonacci / Tribonacci Number | 24 | Seeds 0,1,1; 7+13+24=44 | 4 Fibonacci and 4 Lucas overlaps |
| squarepyramidal / Square Pyramidal Number | 143 | k(k+1)(2k+1)/6, k≥1; 55=1²+…+5² | Distinct from tetrahedral/other figurate families |
| doublefactorial / Double Factorial | 14 | k!!, k≥0; 945=9×7×5×3×1 | 2 Factorial overlaps; 0!!=1, 1!!=1 |
| brilliant2 / 2-Brilliant | 10537 | Two primes of equal decimal digit length, repeated primes allowed; 143=11×13 | All 10537 Semiprime; 168 Prime Power; 10369 Square-Free. Strict Semiprime overlap is a future supersession review, not an approved edge |
| threefactors / Three Consecutive Factors | 99 | k(k+1)(k+2), k≥1; 120=4×5×6 | 2 Pronic overlaps |
| powerequation / Power Equation | 59 | Whole roll a\|b\|c, a^b=c, a,b>1, no leading zeros; 152225 | 4 Equation overlaps; may have separate witnesses |
| balancedpairs / Balanced Pairs | 4665 | Six digits, equal sums of the three adjacent digit pairs; 182736 | 305 Balanced, 615 Sum Pairs (mirrored, not adjacent), 90 Complement overlaps; four-digit version omitted as length-restricted Balanced |
| interleavedseq / Interleaved Sequence | 240 | Six digits, both alternating-position subsequences have three digits with step +1 or −1; 394857 | 0 Sequence (3), 147 Hills and Rollercoaster, 0 Even Spacing; display name chosen over Interlocked Sequence |
| pitchshiftecho / Pitch-shifted Echo | 4290 | Four/six digits, corresponding digits in halves shift by the same nonzero signed integer, no carries/borrowing across digit positions; 316538 | 0 Echo, Almost Echo, Cyclic Shift; 30 Even Spacing and 127 Even Spacing (Absolute) |

Standard sequence seeds and positive index conventions above are explicit design choices. Existing ordinary arithmetic Equation is unchanged. Triangular Square was not approved. Credit in badge detail uses the compilation: Trèste (Centered Square and Look and Say), aloe! (Betrothed), friskamura (Pyramidal proposal adapted to square pyramidal), dshfis8nyod (Double Factorial), OneSevenTwo (Three Consecutive Factors; linked thread definition not retrieved), kinship (Power Equation), chye3mc (Balanced Pairs), Arai (Interleaved Sequence), miss maisy (Pitch-shifted Echo). Tribonacci and 2-Brilliant are in the existing ideas backlog but not individually attributed in the visible compilation; no guessed names. Direct author handles are provisional compilation attribution, not authoritative original-game inventory verification.

Second Derivative (Pixel, TEON) is already represented by Acceleration (ladder) and Deceleration (ladderdown); credit both; preserve predicates and independent families.

## Investigations, not implementation authorization

- Collatz Badges — [A_name's original Discord thread](https://discord.com/channels/1475004197723181146/1539359540154470440) required; compilation contains no definition. No current Collatz predicate. Independent finite scan of all 999999 positive starting rolls using one step n→n/2 if even, n→3n+1 if odd, stopping at 1: all reach 1, largest intermediate 56,991,483,520 (safe integer), longest 524 steps from 837799; 11781 take exactly 100 steps, 3331 exactly 200. 43 strict successive stopping-time records (excluding the zero-step starting record 1), e.g. 27 takes 111 steps. A record badge or a specific trajectory property may be more interesting than broad stopping-time thresholds. These are exploration metrics, not the original proposal; do not claim global Collatz proof.
- Polyomino Permutation — RandomStuff's compilation entry links generic [Polyomino](https://en.wikipedia.org/wiki/Polyomino), not an actual proposal definition. Existing Pentomino requires five edge-connected 1-bits in the diagonal binary grid. Independent scan reproduces its 304 rolls and all 12 free pentomino shape classes (mod translation, reflection, rotation). Connected binary shapes with exactly 3,4,6,7,8 occupied cells have 63,138,652,1323,2494 rolls, respectively. Possible separate shape-size badges or shape-equivalence/permutation witnesses; do not invent a predicate for the original name until the author's meaning is recovered. A generic connected-polyomino badge would overlap Pentomino.
- Keypad Shapes — [Jaden's original Discord thread](https://discord.com/channels/1475004197723181146/1506820100496425110) required; no definition supplied. No current keypad-shape predicate. Need keypad layout (phone/calculator), whether sequence order matters, whether repeated points or jumps count, and what shapes qualify. Original message text/screenshots requested.
- [Three Consecutive Factor Number thread](https://discord.com/channels/1475004197723181146/1546213577357131966) not retrieved; implemented the standard product definition explicitly approved by the author, confirm original proposal wording/credit when available.

## Rejected / not planned (author agreed)

Fermat Number (all in-range Fermat numbers are already Fermat Primes), prime square/cube as additional standalone badges (existing Prime Power and powers), score-relative Near-Miss/Fumble/Consolation Prize, broad Unhappy complement, mutable EP-dependent Meta, further Colossal threshold variants and arbitrary digit-sum thresholds, Wikipedia/ZIP Code dataset badges. Poker-pattern proposals are **unreviewed, not rejected**; preserve for later assessment. Previous held/rejected decisions remain unchanged.

## Validation and release

Baseline v41 manifest, immutable tool ref bdb6608eac6495f333311235ce417161c5aeac35b02f775ef007b9c258308fea. All 12 added stable IDs listed in changed; reviewQualifications and reviewHelpers true; reviewWitnessDependencies true because only new isolated helper names were added, all existing witness conditions and captures retained. Graph unchanged. Candidate enumeration includes whole new memberships and 0–9 guard; exact incremental histogram update rescored 20,548 candidates (20,548 scores changed), 41,096 indexed/reference and cycle checks, 248,522 strict checks. All prior counts unchanged. v42 exact cutoffs [3459,12309,23795,48975,85509,357748,26346274]; cap 500084360; top count 100. All 497 counts baked and persisted in dedicated immutable cache snapshot. No adaptive local cache was manufactured or required. Save key rngdle+v3 retained. See [release report](rank-release-v42-904d2369ee3b.json), [manifest](rank-cache-current.json), [change recipes](rank-change-recipes.md), and [developer handoff](developer-handoff.md).

Independent membership scan checked all twelve counts and same-count intersections; zero duplicates. Isolated qualification and evidence checks: positive/negative fixtures 25/26, 48/49, 312211/312212, 44/45, 55/56, 945/946, 143/142, 120/121, 152225/152226, 182736/182735, 394857/394858, 316538/316539; all passed, valid nonempty digit groups and detail lines. Browser rendering, real save migration, Node filesystem/adaptive cache integration and original Discord thread verification remain untested. No new gameplay modes or unrelated scoring changes.
