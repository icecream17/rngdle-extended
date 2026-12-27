# Reference decisions — promotion-only review

This is the decision ledger, separate from [subjective tiers and provenance](exact-reference-review.md). Initial placement is a floor, not a final quality judgment. No gameplay migration or scoring approved yet.

## Starting policy

- Existing S reference: retain current standalone placement (including current pooled membership where applicable).
- New S reference, or existing A/B reference: Selective.
- Everything else: Slop, including existing C/D references, as a proposed destination only. Explicitly rejected proposals stay excluded, not silently reintroduced.
- Promote Slop → Selective → Standalone; never require a demotion during review. Existing gameplay stays intact until migration is approved.
- Review reference families/chunks, not individual variants unless necessary. Exact and contains are separate decisions; slice prefixes reviewed as a family with minimum lengths. No automatic promotion of repeats. A pool counts unique qualifying rolls, not aliases; overlap/scoring/migration still need design.

Initial tables use token-level existing-reference matching against source families as a conservative review aid, not proof that every alias or proposed matching mode already exists. Verify reference identity and exact/contains mode before implementation. Existing mathematical predicates alone (e.g. Taxicab) do not make a proposed cultural reference existing. Blank matching remains unresolved; leading zeros never become padded exact. Existing non-reference badges and divisibility are outside scope.

## Matching categories

Exact = whole token; Contains = fixed substring; Slice = progressive canonical sequence (internally exact prefixes and/or embedded prefixes). Split matching modes before assigning starting placement. Slice rows use existing progressive family membership, not merely an existing exact endpoint. Existing identity checks are provisional; aliases can share a token without sharing a reference. Explicit rejections remain excluded.

## Exact

### Retain

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 42 | Meaning | S | yes |
| 69 | Nice | S | yes |
| 273 | Absolute zero | S | yes |
| 360 | No-Scope | S | yes |
| 404 | Error | S | yes |
| 420 | Botanist | S | yes |
| 451 | Fahrenheit | S | yes |
| 666 | Devil | S | yes |
| 727 | WYSI | S | yes |
| 777 | Jackpot | S | yes |
| 1337 | Leet | S | yes |
| 1969 | Year of Love / Moon Landing | S | yes |
| 1984 | Big Brother | S | yes |
| 69420 | Funny Numbers | S | yes |
| 112358 | Fibonacci Run | S | yes |
| 142857 | Cyclic | S | yes |
| 299792 | Speed of Light | S | yes |
| 13 | Unlucky | S | no |
| 39 | Miku | S | no |
| 1729 | Ramanujan number | S | no |
| 9001 | Over 9000 | S | no |
| 2000 | Y2K | A | yes |
| 51 | Area | A | yes |
| 67 | Six-Seven | A | yes |
| 911 | Emergency | A | yes |
| 42069 | Funny Numbers | A | yes |
| 8008 | Boob | B | yes |
| 255 | Integer limits | A | no |
| 21 | 9+10; Blackjack | A | no |
| 2048 | Mobile game | A | no |

### Selective

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 390401 | Mesmerized, Miku + Teto | S | no |
| 365 | Calendar | A | yes |
| 4242 | Meaning | A | yes |
| 6022 | Avogadro | A | yes |
| 6969 | Nice | A | yes |
| 86400 | Seconds/day | A | yes |
| 420420 | Botanist | A | yes |
| 666666 | Devil | A | yes |
| 86 | Eighty-Six | B | yes |
| 101 | Orientation | B | yes |
| 6767 | Six-Seven | B | yes |
| 7734 | Hell | B | yes |
| 60221 | Avogadro | B | yes |
| 424242 | Meaning | B | yes |
| 696969 | Nice | B | yes |
| 777777 | Jackpot | B | yes |
| 882246 | Konami | B | yes |
| 91021 | 9+10=21 | A | no |
| 451984 | Orwellian Arson | A | no |
| 666777 | Through Heaven or Hell | A | no |
| 777666 | Through Heaven or Hell | A | no |
| 580085 | Stroboobgrammatic | B | no |
| 58008 | Boob | C | yes |
| 80085 | Boob | C | yes |
| 602214 | Avogadro | S | yes |
| 7777 | Jackpot | A | no |
| 77777 | Jackpot | B | no |
| 64 | Minecraft stack | A | no |
| 127 | Integer limits | A | no |
| 366 | Leap year | A | no |
| 27315 | 0 Kelvin | A | no |
| 32767 | Integer limit | A | no |
| 192168 | IP | A | no |
| 981 | Gravitational acceleration (proposal says constant) | B | no |
| 676767 | Six-Seven | C | yes |
| 1225 | December holiday / Deltarune | A | no |
| 1776 | Independence | A | no |
| 1789 | French Revolution | A | no |
| 1914 | WWI start | A | no |
| 1918 | WWI end | A | no |
| 1939 | WWII start | A | no |
| 1945 | WWII end | A | no |
| 1970 | Unix | A | no |
| 1987 | Bite of '87 | A | no |
| 2012 | Doomsday | A | no |
| 2020 | COVID | A | no |
| 2038 | y2k38 | A | no |
| 2512 | Christmas | A | no |
| 12525 | RNGdle Creation | A | no |
| 25125 | RNGdle Creation | A | no |
| 51225 | RNGdle Creation | A | no |
| 120525 | RNGdle Anniversary | A | no |
| 251205 | RNGdle Anniversary | A | no |
| 112 | Phone code | A | no |
| 247 | 24/7 | A | no |
| 350 | Tree Fiddy | A | no |
| 418 | Teapot | A | no |
| 711 | Convenience store | A | no |
| 737 | Boeing | A | no |
| 789 | Why was 6 afraid of 7 | A | no |
| 999 | Emergency number | A | no |
| 3301 | Cicada | A | no |
| 436879 | GRIEF | A | no |
| 34 | Rule | B | no |
| 143 | I love you | B | no |
| 1312 | ACAB | B | no |
| 379009 | Google | B | no |
| 600613 | Google | B | no |
| 37 | Most picked numbers | C | no |
| 71 | 7–1 loss | C | no |
| 73 | Most picked numbers | C | no |
| 707 | LOL | C | no |
| 66 | Order 66 | A | no |
| 117 | Master Chief | A | no |
| 137 | C-137 Rick & Morty | A | no |
| 151 | Kanto; original Pokémon count | A | no |
| 300 | This is SPARTA | A | no |
| 616 | Marvel Earth | A | no |
| 626 | Stitch | A | no |
| 808 | Music | A | no |
| 2077 | Cyberpunk | A | no |
| 24601 | Les Misérables | A | no |
| 90210 | Beverly Hills | A | no |
| 95 | McQueen | B | no |
| 456 | Gi-Hun | B | no |
| 505 | Arctic Monkeys | B | no |
| 25 | SpongeBob funnier than 24 | A | no |
| 23 | Impending Doom; Michael Jordan | B | no |
| 27 | 27 Club; worst poker hand | B | no |
| 238 | Uranium | B | no |
| 618 | TON 618 | B | no |
| 247365 | Calendar | C | yes |
| 365247 | Calendar | C | yes |

### Slop

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 365365 | Calendar | B | yes |
| 911911 | Emergency | B | yes |
| 689599 | Empirical 68–95–99.7 rule (abbreviated) | — | no |
| 17776 | Football | B | yes |
| 8822 | Konami | A | no |
| 60 | Seconds/minutes | A | no |
| 144 | Gross | A | no |
| 602 | Avogadro | A | no |
| 925 | Job | A | no |
| 958 | Usain Bolt | A | no |
| 1440 | Minutes/day | A | no |
| 3939 | Double Miku | A | no |
| 4096 | Shiny Pokémon | A | no |
| 5280 | Feet/mile | A | no |
| 8192 | Shiny Pokémon | A | no |
| 111111 | Skyrim release | A | no |
| 179769 | Number.MAX_VALUE | A | no |
| 393939 | Triple Miku | A | no |
| 922337 | Integer limit | A | no |
| 47 | Star Trek; Hitman | B | no |
| 52 | Arrowverse; Solitaire | B | no |
| 55 | KingSammelot | B | no |
| 72 | Worst poker hand | B | no |
| 77 | Jackpot Two | B | no |
| 89 | Mihailescu's theorem | B | no |
| 104 | 10-4 trucker code | B | no |
| 115 | Black Ops Zombies | B | no |
| 118 | Oganesson; UK directory enquiry | B | no |
| 251 | Jazz cadence | B | no |
| 303 | Entity 303 | B | no |
| 322 | Dota 2 meme | B | no |
| 333 | Angel number | B | no |
| 343 | Guilty Spark | B | no |
| 411 | Phone code | B | no |
| 413 | SBURB | B | no |
| 612 | SGRUB | B | no |
| 619 | Rey Mysterio | B | no |
| 800 | Phone code; Boo | B | no |
| 831 | I love you | B | no |
| 867 | Jenny | B | no |
| 909 | Daft Punk | B | no |
| 1273 | Rockefeller Street | B | no |
| 1728 | Minecraft chest | B | no |
| 1800 | Phone code | B | no |
| 1942 | Arcade cabinet | B | no |
| 1997 | Spamton | B | no |
| 2112 | Rush | B | no |
| 2137 | Polish funny number | B | no |
| 2358 | 2 minutes to midnight | B | no |
| 2425 | SpongeBob funnier than 24 | B | no |
| 2763 | Dream Island BFDI | B | no |
| 3456 | Minecraft double chest | B | no |
| 4040 | Tennis term | B | no |
| 5309 | Jenny | B | no |
| 20020 | Football | B | no |
| 29032 | Mt. Everest | B | no |
| 112263 | JKF thriller series (as supplied) | B | no |
| 118118 | UK directory enquiry | B | no |
| 142143 | Valentines Date | B | no |
| 143637 | Eternal Love | B | no |
| 214143 | Valentines Date | B | no |
| 308225 | Logarithmic Number.MAX_VALUE | B | no |
| 318008 | Boobie | B | no |
| 401000 | Retirement 401K | B | no |
| 456123 | Star Wars watch order | B | no |
| 675309 | Jenny | B | no |
| 800813 | Boobie | B | no |
| 867530 | Jenny | B | no |
| 14 | Hi | C | no |
| 49 | San Francisco | C | no |
| 53 | Gomi | C | no |
| 61 | New Meme | C | no |
| 83 | :3 | C | no |
| 88 | Serious Shit | C | no |
| 92 | vortrox | C | no |
| 113 | French hip-hop group | C | no |
| 177 | Calendar emoji | C | no |
| 227 | Sitcom | C | no |
| 299 | Self-Traitor, Bull of Heaven | C | no |
| 308 | Antimatter | C | no |
| 310 | ΩΣPx0(2^18×5^18)p*k*k*k, Bull of Heaven | C | no |
| 347 | Eat | C | no |
| 348 | Farewell | C | no |
| 353 | To Fill The Mouth Of Their Monster, Bull of Heaven | C | no |
| 387 | Karambit Blue Gem | C | no |
| 455 | Ass | C | no |
| 521 | Geometry Dash list challenge | C | no |
| 615 | @everyone | C | no |
| 617 | Mili | C | no |
| 717 | Calendar emoji | C | no |
| 776 | Fire Emblem Thracia | C | no |
| 800 | Boo | C | no |
| 833 | :33 | C | no |
| 993 | Egg | C | no |
| 1212 | Colorless Rainbow | C | no |
| 1300 | Reading Writing Hotline | C | no |
| 1313 | Cancelled Star Wars game | C | no |
| 1414 | Hi hi | C | yes |
| 1707 | Calendar emoji | C | no |
| 1738 | Trap Queen | C | no |
| 1759 | Trash | C | no |
| 2121 | No I'm Not | C | no |
| 3308 | e308 | C | no |
| 3343 | ΩΣPx0(2^18×5^18)p*k*k*k, Bull of Heaven | C | no |
| 3475 | Eats | C | no |
| 4126 | Super Sonic | C | no |
| 5252 | Two of Spades | C | no |
| 5353 | Double Gomi | C | no |
| 5555 | KingSammelot | C | no |
| 6161 | Double New Meme | C | no |
| 7143 | The Evil One | C | no |
| 8333 | Kitty Power | C | no |
| 8383 | Kitty Power | C | no |
| 8686 | Restaurant's Closed | C | yes |
| 8686 | Eighty-Six | C | yes |
| 9595 | Kachow | C | no |
| 12359 | Self-Traitor, Bull of Heaven | C | no |
| 18308 | Infinity | C | no |
| 31718 | Baldi's basics | C | no |
| 55555 | KingSammelot | C | no |
| 83333 | :3333 | C | no |
| 114514 | Asian meme number | C | no |
| 121212 | Hawaii | C | no |
| 141414 | Eager Greeting | C | no |
| 144144 | Super Gross | C | no |
| 179308 | Big Crunch | C | no |
| 183308 | Big Crunch | C | no |
| 212121 | You stupid | C | no |
| 251331 | YMCA | C | no |
| 251451 | Double Cadence | C | no |
| 331144 | Doubled Pi | C | no |
| 337402 | Pastaslop | C | no |
| 348348 | Bye Bye | C | no |
| 451251 | Double Cadence | C | no |
| 451451 | Double Fahrenheit | C | no |
| 525252 | King of Hearts | C | no |
| 535353 | Triple Gomi | C | no |
| 555555 | KingSammelot | C | no |
| 616161 | Triple New Meme | C | no |
| 618618 | Gargantua | C | no |
| 707707 | LMAO | C | no |
| 833333 | Felis Catus | C | no |
| 838383 | Felis Catus | C | no |
| 868686 | Ruby Tuesdays | C | yes |
| 868686 | Eighty-Six | C | yes |
| 959595 | Piston Cup | C | no |
| 993993 | Double Yolk | C | no |

## Contains

### Retain

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 42 | Meaning | S | yes |
| 69 | Nice | S | yes |
| 404 | Error | S | yes |
| 420 | Botanist | S | yes |
| 666 | Devil | S | yes |
| 727 | WYSI | S | yes |
| 777 | Jackpot | S | yes |
| 1337 | Leet | S | yes |
| 1984 | Big Brother | S | yes |
| 007 | Secret Agent | A | yes |
| 67 | Six-Seven | A | yes |
| 911 | Emergency | A | yes |
| 8008 | Boob | B | yes |
| 07734 | Hello | C | yes |
| 39 | Miku | S | no |

### Selective

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 0401 | Teto | S | no |
| 2000 | Y2K | A | yes |
| 51 | Area | A | yes |
| 273 | Absolute zero | A | yes |
| 360 | Xbox | A | yes |
| 365 | Calendar | A | yes |
| 451 | Fahrenheit | A | yes |
| 1969 | Year of Love / Moon Landing | A | yes |
| 6022 | Avogadro | A | yes |
| 8822 | Konami | A | yes |
| 86 | Eighty-Six | B | yes |
| 101 | Orientation | B | yes |
| 7734 | Hell | B | yes |
| 07 | Salute | B | no |
| 112 | Emergency | A | no |
| 999 | Emergency | A | no |
| 727727 | WYSI repetition | B | no |
| 72727 | WYSI overlapping repetition | — | no |

### Slop

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 7 | Lucky Seven | A | no |
| 0101 | Happy New Year | B | no |
| 005 | A Lovely Pear, Bull of Heaven | C | no |
| 008 | Boo | C | no |
| 55 | Five Five | C | no |
| 5555 | Four Fives | C | no |
| 55555 | Five Fives | C | no |
| 2727 | WYSI | B | yes |
| 7272 | WYSI | B | yes |
| 000 | Emergency (Australia) | — | no |
| 119 | Fire/ambulance emergency | — | no |
| 110 | Police emergency | — | no |

## Slice

### Retain

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 27182 | Euler slice | S | yes |
| 31415 | Pi slice | S | yes |
| 112358 | Fibonacci slice | S | yes |
| 161803 | Golden Ratio slice | S | yes |
| 271828 | Euler slice | S | yes |
| 314159 | Pi slice | S | yes |

### Selective

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 142857 | Cyclic slice | S | no |
| 299792 | Light slice | S | no |
| 271 | Euler slice | A | yes |
| 314 | Pi slice | A | yes |
| 1123 | Fibonacci slice | A | yes |
| 1414 | Sqrt(2) slice | A | yes |
| 1618 | Golden Ratio slice | A | yes |
| 2718 | Euler slice | A | yes |
| 3141 | Pi slice | A | yes |
| 6022 | Molar slice | A | yes |
| 6283 | Tau slice | A | yes |
| 6626 | Planck slice | A | yes |
| 6674 | Gravitational slice | A | yes |
| 6931 | ln(2) slice | A | yes |
| 11235 | Fibonacci slice | A | yes |
| 14142 | Sqrt(2) slice | A | yes |
| 16180 | Golden Ratio slice | A | yes |
| 21474 | 32-bit Limit slice | A | yes |
| 60221 | Molar slice | A | yes |
| 62831 | Tau slice | A | yes |
| 66260 | Planck slice | A | yes |
| 66743 | Gravitational slice | A | yes |
| 69314 | ln(2) slice | A | yes |
| 141421 | Sqrt(2) slice | A | yes |
| 214748 | 32-bit Limit slice | A | yes |
| 602214 | Molar slice | A | yes |
| 628318 | Tau slice | A | yes |
| 662607 | Planck slice | A | yes |
| 667430 | Gravitational slice | A | yes |
| 693147 | ln(2) slice | A | yes |
| 36787 | Anti-Fallacy slice | B | yes |
| 57721 | Gamma slice | B | yes |
| 367879 | Anti-Fallacy slice | B | yes |
| 577215 | Gamma slice | B | yes |

### Slop

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 1428 | Cyclic slice | A | no |
| 2147 | 32-bit Limit slice | A | no |
| 2653 | Pi (2) slice | A | no |
| 2997 | Light slice | A | no |
| 14285 | Cyclic slice | A | no |
| 26535 | Pi (2) slice | A | no |
| 29979 | Light slice | A | no |
| 265358 | Pi (2) slice | A | no |
| 1413 | Reverse Pi slice | B | no |
| 3678 | Anti-Fallacy slice | B | no |
| 5772 | Gamma slice | B | no |
| 51413 | Reverse Pi slice | B | no |
| 951413 | Reverse Pi slice | B | no |
| 36 | Anti-Fallacy slice | C | no |
| 141 | Sqrt(2) slice | C | no |
| 142 | Cyclic slice | C | no |
| 214 | 32-bit Limit slice | C | no |
| 265 | Pi (2) slice | C | no |
| 367 | Anti-Fallacy slice | C | no |
| 413 | Reverse Pi slice | C | no |
| 577 | Gamma slice | C | no |
| 602 | Molar slice | C | no |
| 628 | Tau slice | C | no |
| 662 | Planck slice | C | no |
| 667 | Gravitational slice | C | no |
| 693 | ln(2) slice | C | no |
| 250 | Alpha slice | D | no |
| 299 | Light slice | D | no |
| 2502 | Alpha slice | D | no |
| 25029 | Alpha slice | D | no |
| 250291 | Alpha slice | D | no |

### Excluded

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 112 | Fibonacci slice | Rejected | no |

## Unresolved

### Slop

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 500 | Call me it | D | no |
| 602223 | Avogadro | D | no |

### Excluded

| Number | Reference | Tier | Existing matching type |
| --- | --- | --- | --- |
| 999999 | Hexa Nine | Rejected | no |

## Slice family review — recommendations only

Minimum lengths below are proposed, not applied. — means no proposed slice matching (7 is outside roll range). Existing exact endpoints remain independent of new slice proposals. Longer prefixes strengthen canonical representation, but not necessarily recognition; do not automatically promote every prefix.

| Family | Sequence | Exact min | Contains min | Recommendation |
| --- | --- | --- | --- | --- |
| Pi | 314159 | 3 | 3 | Retain standalone |
| Euler | 271828 | 3 | 3 | Promote whole family to standalone |
| Golden Ratio | 161803 | 4 | 4 | Promote whole family to standalone |
| Fibonacci | 112358 | 4 | 4 | Promote whole family to standalone; exclude 112 |
| Sqrt(2) | 141421 | 4 | 4 | Approved standalone |
| Tau | 628318 | 4 | 4 | Approved standalone |
| 32-bit Limit | 214748 | 5 | 5 | Keep Selective |
| Anti-Fallacy | 367879 | 5 | 5 | Promote existing lengths to Selective |
| Gamma | 577215 | 5 | 5 | Promote existing lengths to Selective |
| Gravitational | 667430 | 4 | 4 | Keep Selective |
| ln(2) | 693147 | 4 | 4 | Keep Selective |
| Planck | 662607 | 4 | 4 | Keep Selective |
| Molar / Avogadro | 6022 | — | — | Selective fixed reference; not a slice family |
| Light | 299792 | 6 | — | Keep exact standalone; do not promote shorter slices |
| Cyclic | 142857 | 6 | — | Keep exact standalone; do not promote shorter slices |
| Pi (2) | 265358 | — | — | Keep Slop; continuation not a prefix |
| Reverse Pi | 951413 | — | — | Keep Slop; reversed prefixes, not canonical forward prefixes |
| Alpha | 250291 | — | — | Keep Slop; meaning unverified |

Pi (2) is a continuation (265358), Reverse Pi reverses prefixes, and Alpha has no verified meaning; these are borderline/noncanonical rather than true forward slices. Avogadro/Molar is one reference; merge aliases in eventual migration. Existing standalone endpoints for Light and Cyclic are not evidence that shorter prefixes exist. Root Two and Tau promotions approved; other recommendations remain pending.

## Review chunks

1. Constants and slices: review each constant once, decide exact/contains minimum lengths and destination.
2. Repeated and combined references: review underlying families, promote variants only where warranted.
3. Units, integer limits and mathematical references: avoid duplicate divisibility achievements.
4. History, dates and widely recognized culture.
5. Games, music, vocal synth and community references.
6. Calculator words, obscure media and unexplained references: default Slop; promote exceptions only.

## Migration safeguards

Keep existing IDs, saved discoveries and current predicates until a separate migration plan is approved. Preserve all credits in tier inventory; no claim of causal adoption from token matching. Existing predicates missing from tier inventory (e.g. Boiling Point, compound Funny Numbers, and some repeat/slice modes) must be reconciled before migration; no deletion by omission. Explicitly rejected 999999 proposal does not remove Maximum; rejected Fibonacci 112 does not alter current Fibonacci family.

## Author decision: Avogadro and shortest-slice recognition
Avogadro/Molar is Selective, not a progressive slice family. The recognizable fixed token is 6022 (exact and contains); retain longer existing exact values 60221 and 602214 in Selective pending migration, not as progressive slice rewards. Do not promote based on additional precision. The modern SI value is exactly 6.02214076×10^23; 6.022 is the familiar rounded teaching value. This decision overrides the initial Molar slice rows and any retain/standalone recommendation for Avogadro. Root Two (1414) and Tau (6283) are approved standalone. 32-bit Limit remains Selective. Judge recognition at the shortest qualifying prefix, not the full six-digit endpoint. No audience recognition survey is available.

## 32-bit Limit recognition (2026-12-02)
Developer reports an informal Discord poll: 3 of 7 respondents recognized `21474...` as the 2^31 limit (43%). Small, nonrepresentative sample; the signed maximum is 2^31−1. Developer leans Selective, so retain Selective placement for the signed 32-bit slice family, with current five-digit minimum; no standalone promotion. No gameplay change.

## Approved standalone promotions (2026-12-02)
Root Two and Tau retain their existing standalone slice families, minimum four digits, unchanged IDs and predicates. This is a placement decision only: the live code already implements both families independently, so no cache invalidation or recalibration is needed for these promotions. Future gameplay changes must update qualification counts, scoring/cache signatures and full rarity calibration as applicable; do not publish stale cutoffs. v31 full rarity calibration remains outstanding from earlier scoring changes.

## v31 calibration and slice review status (2026-12-02)
Exhaustive calibration completed: 1,000,000 rolls, all 508 cached counts matched, 10,319 sampled reference score/suppression comparisons, 4,722,191 strict implication checks, 100 Transcendant, cap 477465312. CUTS=[3344,12262,24351,49238,91112,364739,33367743], BAKED_VERSION=31, DEFER_ROLL_CALIBRATION=false. Report docs/calibration-v31.json; bake commit a15da753bd81b0ec452a3b9dd9005b06e766083c0599e5fdd16d12334f637dcf. Direct predicates and independent indexed scorer used; Node filesystem/adaptive-cache integration and browser regression not run. Slice review established for now; preserve approved Root Two/Tau standalone, 32-bit Selective, Avogadro fixed Selective. Other slice recommendations are baseline pending migration, no new gameplay predicates approved here. Next review fixed contains patterns before exact pool promotions; evaluate frequency and overlap. 

## Contains chunk 1 decisions
Standalone approved: 007 Secret Agent, 67 Six-Seven, 911 Emergency, 8008 Boob, 07734 Hello (direct promotion from Slop). Hell 7734 remains Selective. Hello is a familiar calculator spelling and the leading zero is integral to its visual reference. Other entries retain starting placement. Review other emergency codes separately if present in exact proposals; no automatic promotion by analogy. Existing live predicates unchanged; no cache changes needed.

## Contains chunk 2 decisions
Miku (39) approved Standalone; Teto (0401) remains Selective. New predicates not implemented pending reference migration. Emergency extensions 112 and 999 remain under review; no approval inferred.

## Contains chunk 3 decisions
07 Salute promoted to Selective. 112 and 999 emergency Contains start Selective; moderate-recognition emergency codes 000, 119 and 110 start Slop (interpretation of prior recognition table). WYSI variants 2727 and 7272 explicitly moved to Slop, overriding promotion-only baseline. All other chunk 3 recommendations accepted. Contains review established for now; next review Exact by reference families, beginning with new S and existing A/B Selective candidates, then Slop exceptions. No gameplay migration or cache change yet.

## Selective pool sizing and EP (design proposal, not approved)
A single Selective pool may become too frequent relative to Slop, especially if exact and contains predicates are mixed. Consider separate matching-mode pools first, then split Selective by meaningful recognition bands (High/Low, or themed groups) rather than arbitrary Part 1/Part 2 unless equal-sized parts are explicitly desired. For disjoint exact values, k distinct rolls qualify with probability k/1,000,000; smaller pools have higher EP under the existing rarity formula. Contains pools require exact union counts, not summed counts, and can overwhelm exact rarity. Splitting changes scoring and discovery: multiple pools can co-earn, so review family and supersession rules, overlap, and whether individual references remain collectible. Prefer a small High Selective exact pool and a larger Low Selective exact pool, with Slop larger still, if the final inventory supports those bands. Do not force equal counts or promote obscure references merely to balance sizes. Alternative: themed pools of comparable union frequency; numbered parts are mechanically transparent but arbitrary and less expressive. Before implementation compute union counts, EP, overlaps, and full roll distribution; compare candidate designs and preserve save compatibility. No pool architecture or scoring change approved yet.

## Exact chunk 1 decisions
Standalone approved: 13 Unlucky (positive author bias for name), 39 Miku, 1729 Ramanujan number, 9001 Over 9000, 67 Six-Seven, 911 Emergency, 8008 Boob, 42069 Funny Numbers, 51 Area 51, 2000 Y2K. Mesmerized 390401 stays Selective. 17776 Football explicitly moved to Slop; duplicate 451 Pop cadence deleted (Fahrenheit remains). Other recommendations accepted. No gameplay changes.

## Exact chunk 2 review
Approved combinations: 451984, 666777, 777666, 58008, 80085, 580085, 91021 to Selective; other combination recommendations accepted. Boobie 318008/800813 reconsideration suggested but not approved. Repetition can deepen an iconic reference rather than automatically being Slop. Revised recommendations pending approval: Selective 4242/424242, 6969/696969, 420420, 666666, 6767/676767, 7777/77777/777777, 3939/393939; Slop 365365, 727727, 911911 and other weaker repeats. No gameplay changes.

## Exact chunks 2–3 decisions
Revised repeats accepted except Miku repeats remain Slop. WYSI 727727 and 72727 approved Selective Contains; remove duplicate 727727 Exact row (six-digit Contains is identical). 2727/7272 remain Slop. 255 Standalone; 127, 32767, 192168, 64, 366, 981, 27315 Selective. Avogadro exact 602214 reconciled to Selective. Replace 68 standard deviation with 689599 in Slop: mnemonic is abbreviated and less recognizable than the actual 68–95–99.7 rule. Other chunk 3 recommendations accepted. Boobie variants remain Slop under the accepted combination decisions; no separate promotion inferred. No gameplay changes.

## Exact chunk 4 decisions
All 18 recommended historical/date promotions approved to Selective. Verify original RNGdle dates before implementation. Other dates remain at prior placements. No gameplay changes.

## Exact chunk 5 decisions
Interpreted user's repeated chunk numbering as acceptance of memes/internet culture batch except 25 and 958, pending recognition review. 21 Standalone; 19 other recommended entries Selective. 25 and 958 remain Slop pending decision. No representative bare-number recognition survey found; SpongeBob meme circulation and Bolt's official 9.58 record establish reference validity, not recognition rates. Next batch games/music/media.

## Exact games/music/media decisions
2048 Standalone; 117,151,2077,66,137,300,616,626,95,24601,90210,456,808,505 Selective. Shiny odds 4096/8192 explicitly remain Slop. Other recommendations accepted. 25/958 recognition exceptions not explicitly resolved in this message. No gameplay changes.

## Final exact decisions
23,27,238,618,247365,365247,25 Selective; 958 Slop. All remaining review recommendations accepted. Inventory reconciliation and pool design precede migration.

## v32 reference migration — implemented
Author authorized fresh save if needed; key rngdle+v3 isolates old progress (not deleted). REFERENCE_DATA in index.html is the implemented inventory. Exact High 38 (2,631,579 EP), Low 70 (1,428,571 EP), Slop 143 (699,301 EP); Selective Contains 166,997 (599 EP), Slop Contains 62,119 (1,610 EP). Note Contains Slop is rarer than Selective, so raw EP hierarchy is inverted; explicit priority still favors Selective. Exact overrides all curated Contains on the roll; within mode standalone > selective > slop, including independent witnesses, as interpreted from author decision. All earned discoveries remain visible; a selective repeat embedded in a standalone pattern cannot score separately. Standalone slice families retain original predicates and family scoring; selective slice prefixes merged into Low Exact and Selective Contains, no progressive rewards there. Existing Lucky Seven retained, removed duplicate Slop 7; removed redundant 5555/55555 within Slop Contains, 1414 greeting exact duplicates Root Two, 112358 exact duplicates Fibonacci family. Boob variants merged into standalone Contains; compound Funny Numbers retained standalone. High/Low assignment editorial, not separately reviewed. No new arbitrary slice prefixes introduced. Existing unrelated mathematical badges preserved; 360 reference now separate from Full Circle family (independent reference scoring). Six-digit 727727 stays Contains by explicit decision. Full calibration all 1m rolls, 477 counts matched, 10,319 sampled reference scoring checks, 4,722,062 strict checks; 100 Transcendant. CUTS=[3399,11907,22749,47012,83013,347701,25600767], cap477465312. See docs/calibration-v32.json. Browser and Node filesystem adaptive cache integration not run. Browser cache signature includes reference entries/mode/rank; adaptive source invalidation expected. Remaining review: inverted Contains EP, global priority vs independent witnesses, original date/credit accuracy and legacy slice row discrepancies. Historical review tables above are not authoritative runtime inventory.

### 2026-12-26: 413 / Homestuck

Author asked where to add 413. It already qualified as Exact Slop (SBURB),
a B-grade new reference that inherited the default Slop starting placement.
The original listed SBURB suggestion was by gremlin; a separate Reverse Pi
suggestion for 413 by Milo The Protogen remains held, not implemented or
credited as the SBURB suggestion. April 13 is the comic's opening date and
John's birthday ([official Homestuck recap](https://homestuck.com/003574)).
Promote **413 to Low Selective Exact**, not High, standalone or Contains:
recognizable to a substantial specific fandom, not an immediate general
recognition number. Keep the runtime token caption SBURB and explain its
Homestuck/April 13 connection on the evidence line, preserving exact
credit-label matching. Do not move 612/SGRUB or add Reverse Pi or Contains.
Low inclusive pool 108→109, High 38 and Exact Slop inclusive union 251
unchanged. Only 413's qualification changes; the recalibration also
reprices existing Low-only matches. No badge IDs, family or graph
changes.

Calibrated v66: 119 affected-union/cap-guard rolls scored independently
(old 108 plus new 413 plus ten digit guards), 238 reference comparisons;
71 credited totals changed. The 38 High matches pay the same, the 70
previous Low-only matches each lose 8,495 EP (Low reward
925,926→917,431); 413 gains 519,025 EP (805,192→1,324,217).
All other qualifications, seven cutoffs, cap and top 100 identities
unchanged. Eleven score shards patched and the final 950000 shard reused,
versioned histogram and opt-in tie groups regenerated from verified
score data. See [exact release report](rank-release-v66-8b438193b2bd.json).
