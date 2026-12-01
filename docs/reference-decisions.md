# Reference decisions — promotion-only review

This is the decision ledger, separate from [subjective tiers and provenance](exact-reference-review.md). Initial placement is a floor, not a final quality judgment. No gameplay migration or scoring approved yet.

## Starting policy

- Existing S reference: retain current standalone placement (including current pooled membership where applicable).
- New S reference, or existing A/B reference: Selective.
- Everything else: Slop, including existing C/D references, as a proposed destination only. Explicitly rejected proposals stay excluded, not silently reintroduced.
- Promote Slop → Selective → Standalone; never require a demotion during review. Existing gameplay stays intact until migration is approved.
- Review reference families/chunks, not individual variants unless necessary. Exact and contains are separate decisions; slice prefixes reviewed as a family with minimum lengths. No automatic promotion of repeats. A pool counts unique qualifying rolls, not aliases; overlap/scoring/migration still need design.

Initial tables use token-level existing-reference matching against source families as a conservative review aid, not proof that every alias or proposed matching mode already exists. Verify reference identity and exact/contains mode before implementation. Existing mathematical predicates alone (e.g. Taxicab) do not make a proposed cultural reference existing. Blank matching remains unresolved; leading zeros never become padded exact. Existing non-reference badges and divisibility are outside scope.

## Retain current placement

| Number | Reference | Tier | Matching | Existing token family |
| --- | --- | --- | --- | --- |
| 42 | Meaning | S | exact, contains | meaning |
| 69 | Nice | S | exact, contains | nice |
| 273 | Absolute zero | S | exact | abszero |
| 360 | No-Scope | S | exact | 360 |
| 404 | Error | S | exact, contains | error |
| 420 | Botanist | S | exact, contains | botanist |
| 451 | Fahrenheit | S | exact | f451 |
| 666 | Devil | S | exact, contains | devil |
| 727 | WYSI | S | exact, contains | wysi |
| 777 | Jackpot | S | exact, contains | jackpot |
| 1337 | Leet | S | exact, contains | leet |
| 1969 | Year of Love / Moon Landing | S | exact | moon |
| 1984 | Big Brother | S | exact, contains | brother |
| 27182 | Euler slice | S | exact, contains | e |
| 31415 | Pi slice | S | exact, contains | pi |
| 69420 | Funny Numbers | S | exact | ultimeme |
| 112358 | Fibonacci Run | S | exact | fibslice |
| 112358 | Fibonacci slice | S | exact | fibslice |
| 142857 | Cyclic | S | exact | cyclic |
| 142857 | Cyclic slice | S | exact | cyclic |
| 161803 | Golden Ratio slice | S | exact | phi |
| 271828 | Euler slice | S | exact | e |
| 299792 | Speed of Light | S | exact | lightspeed |
| 299792 | Light slice | S | exact | lightspeed |
| 314159 | Pi slice | S | exact | pi |
| 602214 | Avogadro | S | exact | avogadro |

## Selective — starting candidates

| Number | Reference | Tier | Matching | Existing token family |
| --- | --- | --- | --- | --- |
| 13 | Unlucky | S | exact |  |
| 39 | Miku | S | exact, contains |  |
| 0401 | Teto | S | contains |  |
| 1729 | Ramanujan number | S | exact |  |
| 9001 | Over 9000 | S | exact |  |
| 390401 | Mesmerized, Miku + Teto | S | exact |  |
| 2000 | Y2K | A | exact, contains | y2k |
| 007 | Secret Agent | A | contains | agent |
| 51 | Area | A | exact, contains | area51 |
| 67 | Six-Seven | A | exact, contains | sixseven |
| 271 | Euler slice | A | exact, contains | e |
| 273 | Absolute zero | A | contains | abszero |
| 314 | Pi slice | A | exact, contains | pi |
| 360 | Xbox | A | contains | 360 |
| 365 | Calendar | A | exact, contains | calendar |
| 451 | Fahrenheit | A | contains | f451 |
| 911 | Emergency | A | exact, contains | emergency |
| 1123 | Fibonacci slice | A | exact, contains | fibslice |
| 1414 | Sqrt(2) slice | A | exact, contains | root2 |
| 1618 | Golden Ratio slice | A | exact, contains | phi |
| 1969 | Year of Love / Moon Landing | A | contains | moon |
| 2718 | Euler slice | A | exact, contains | e |
| 3141 | Pi slice | A | exact, contains | pi |
| 4242 | Meaning | A | exact | meaning |
| 6022 | Avogadro | A | exact, contains | avogadro |
| 6022 | Molar slice | A | exact, contains | avogadro |
| 6283 | Tau slice | A | exact, contains | tau |
| 6626 | Planck slice | A | exact, contains | planck |
| 6674 | Gravitational slice | A | exact, contains | grav |
| 6931 | ln(2) slice | A | exact, contains | ln2 |
| 6969 | Nice | A | exact | nice |
| 7777 | Jackpot | A | exact | jackpot |
| 8822 | Konami | A | exact, contains | konami |
| 11235 | Fibonacci slice | A | exact, contains | fibslice |
| 14142 | Sqrt(2) slice | A | exact, contains | root2 |
| 16180 | Golden Ratio slice | A | exact, contains | phi |
| 21474 | 32-bit Limit slice | A | exact, contains | limit32 |
| 42069 | Funny Numbers | A | exact | ultimeme |
| 60221 | Molar slice | A | exact, contains | avogadro |
| 62831 | Tau slice | A | exact, contains | tau |
| 66260 | Planck slice | A | exact, contains | planck |
| 66743 | Gravitational slice | A | exact, contains | grav |
| 69314 | ln(2) slice | A | exact, contains | ln2 |
| 86400 | Seconds/day | A | exact | exactmeme |
| 141421 | Sqrt(2) slice | A | exact | root2 |
| 214748 | 32-bit Limit slice | A | exact | limit32 |
| 420420 | Botanist | A | exact | botanist |
| 602214 | Molar slice | A | exact | avogadro |
| 628318 | Tau slice | A | exact | tau |
| 662607 | Planck slice | A | exact | planck |
| 666666 | Devil | A | exact | devil |
| 667430 | Gravitational slice | A | exact | grav |
| 693147 | ln(2) slice | A | exact | ln2 |
| 86 | Eighty-Six | B | exact, contains | eightysix |
| 101 | Orientation | B | exact, contains | orientation |
| 451 | Pop cadence | B | exact | f451 |
| 2727 | WYSI | B | contains | wysi |
| 6767 | Six-Seven | B | exact | sixseven |
| 7272 | WYSI | B | contains | wysi |
| 7734 | Hell | B | exact, contains | hell |
| 8008 | Boob | B | exact, contains | boob |
| 17776 | Football | B | exact | exactmeme |
| 36787 | Anti-Fallacy slice | B | exact, contains | antifallacy |
| 57721 | Gamma slice | B | exact, contains | gamma |
| 60221 | Avogadro | B | exact | avogadro |
| 77777 | Jackpot | B | exact | jackpot |
| 365365 | Calendar | B | exact | calendar |
| 367879 | Anti-Fallacy slice | B | exact | antifallacy |
| 424242 | Meaning | B | exact | meaning |
| 577215 | Gamma slice | B | exact | gamma |
| 696969 | Nice | B | exact | nice |
| 727727 | When You See It | B | exact | wysi |
| 777777 | Jackpot | B | exact | jackpot |
| 882246 | Konami | B | exact | konami |
| 911911 | Emergency | B | exact | emergency |

## Slop — promotion queue

| Number | Reference | Tier | Matching | Existing token family |
| --- | --- | --- | --- | --- |
| 7 | Lucky Seven | A | contains |  |
| 21 | 9+10; Blackjack | A | exact |  |
| 25 | SpongeBob funnier than 24 | A | exact |  |
| 60 | Seconds/minutes | A | exact |  |
| 64 | Minecraft stack | A | exact |  |
| 66 | Order 66 | A | exact |  |
| 112 | Phone code | A | exact |  |
| 117 | Master Chief | A | exact |  |
| 127 | Integer limits | A | exact |  |
| 137 | C-137 Rick & Morty | A | exact |  |
| 144 | Gross | A | exact |  |
| 151 | Kanto; original Pokémon count | A | exact |  |
| 247 | 24/7 | A | exact |  |
| 255 | Integer limits | A | exact |  |
| 300 | This is SPARTA | A | exact |  |
| 350 | Tree Fiddy | A | exact |  |
| 366 | Leap year | A | exact |  |
| 418 | Teapot | A | exact |  |
| 602 | Avogadro | A | exact |  |
| 616 | Marvel Earth | A | exact |  |
| 626 | Stitch | A | exact |  |
| 711 | Convenience store | A | exact |  |
| 737 | Boeing | A | exact |  |
| 789 | Why was 6 afraid of 7 | A | exact |  |
| 808 | Music | A | exact |  |
| 925 | Job | A | exact |  |
| 958 | Usain Bolt | A | exact |  |
| 999 | Emergency number | A | exact |  |
| 1225 | December holiday / Deltarune | A | exact |  |
| 1428 | Cyclic slice | A | exact, contains |  |
| 1440 | Minutes/day | A | exact |  |
| 1776 | Independence | A | exact |  |
| 1789 | French Revolution | A | exact |  |
| 1914 | WWI start | A | exact |  |
| 1918 | WWI end | A | exact |  |
| 1939 | WWII start | A | exact |  |
| 1945 | WWII end | A | exact |  |
| 1970 | Unix | A | exact |  |
| 1987 | Bite of '87 | A | exact |  |
| 2012 | Doomsday | A | exact |  |
| 2020 | COVID | A | exact |  |
| 2038 | y2k38 | A | exact |  |
| 2048 | Mobile game | A | exact |  |
| 2077 | Cyberpunk | A | exact |  |
| 2147 | 32-bit Limit slice | A | exact, contains |  |
| 2512 | Christmas | A | exact |  |
| 2653 | Pi (2) slice | A | exact, contains |  |
| 2997 | Light slice | A | exact, contains |  |
| 3301 | Cicada | A | exact |  |
| 3939 | Double Miku | A | exact |  |
| 4096 | Shiny Pokémon | A | exact |  |
| 5280 | Feet/mile | A | exact |  |
| 8192 | Shiny Pokémon | A | exact |  |
| 12525 | RNGdle Creation | A | exact |  |
| 14285 | Cyclic slice | A | exact, contains |  |
| 24601 | Les Misérables | A | exact |  |
| 25125 | RNGdle Creation | A | exact |  |
| 26535 | Pi (2) slice | A | exact, contains |  |
| 27315 | 0 Kelvin | A | exact |  |
| 29979 | Light slice | A | exact, contains |  |
| 32767 | Integer limit | A | exact |  |
| 51225 | RNGdle Creation | A | exact |  |
| 90210 | Beverly Hills | A | exact |  |
| 91021 | 9+10=21 | A | exact |  |
| 111111 | Skyrim release | A | exact |  |
| 120525 | RNGdle Anniversary | A | exact |  |
| 179769 | Number.MAX_VALUE | A | exact |  |
| 192168 | IP | A | exact |  |
| 251205 | RNGdle Anniversary | A | exact |  |
| 265358 | Pi (2) slice | A | exact |  |
| 393939 | Triple Miku | A | exact |  |
| 436879 | GRIEF | A | exact |  |
| 451984 | Orwellian Arson | A | exact |  |
| 666777 | Through Heaven or Hell | A | exact |  |
| 777666 | Through Heaven or Hell | A | exact |  |
| 922337 | Integer limit | A | exact |  |
| 07 | Salute | B | contains |  |
| 23 | Impending Doom; Michael Jordan | B | exact |  |
| 27 | 27 Club; worst poker hand | B | exact |  |
| 34 | Rule | B | exact |  |
| 47 | Star Trek; Hitman | B | exact |  |
| 52 | Arrowverse; Solitaire | B | exact |  |
| 55 | KingSammelot | B | exact |  |
| 68 | Standard deviation | B | exact |  |
| 72 | Worst poker hand | B | exact |  |
| 77 | Jackpot Two | B | exact |  |
| 89 | Mihailescu's theorem | B | exact |  |
| 95 | McQueen | B | exact |  |
| 0101 | Happy New Year | B | contains |  |
| 104 | 10-4 trucker code | B | exact |  |
| 115 | Black Ops Zombies | B | exact |  |
| 118 | Oganesson; UK directory enquiry | B | exact |  |
| 143 | I love you | B | exact |  |
| 238 | Uranium | B | exact |  |
| 251 | Jazz cadence | B | exact |  |
| 303 | Entity 303 | B | exact |  |
| 322 | Dota 2 meme | B | exact |  |
| 333 | Angel number | B | exact |  |
| 343 | Guilty Spark | B | exact |  |
| 411 | Phone code | B | exact |  |
| 413 | SBURB | B | exact |  |
| 456 | Gi-Hun | B | exact |  |
| 505 | Arctic Monkeys | B | exact |  |
| 612 | SGRUB | B | exact |  |
| 618 | TON 618 | B | exact |  |
| 619 | Rey Mysterio | B | exact |  |
| 800 | Phone code; Boo | B | exact |  |
| 831 | I love you | B | exact |  |
| 867 | Jenny | B | exact |  |
| 909 | Daft Punk | B | exact |  |
| 981 | Gravitational acceleration (proposal says constant) | B | exact |  |
| 1273 | Rockefeller Street | B | exact |  |
| 1312 | ACAB | B | exact |  |
| 1413 | Reverse Pi slice | B | exact, contains |  |
| 1728 | Minecraft chest | B | exact |  |
| 1800 | Phone code | B | exact |  |
| 1942 | Arcade cabinet | B | exact |  |
| 1997 | Spamton | B | exact |  |
| 2112 | Rush | B | exact |  |
| 2137 | Polish funny number | B | exact |  |
| 2358 | 2 minutes to midnight | B | exact |  |
| 2425 | SpongeBob funnier than 24 | B | exact |  |
| 2763 | Dream Island BFDI | B | exact |  |
| 3456 | Minecraft double chest | B | exact |  |
| 3678 | Anti-Fallacy slice | B | exact, contains |  |
| 4040 | Tennis term | B | exact |  |
| 5309 | Jenny | B | exact |  |
| 5772 | Gamma slice | B | exact, contains |  |
| 20020 | Football | B | exact |  |
| 29032 | Mt. Everest | B | exact |  |
| 51413 | Reverse Pi slice | B | exact, contains |  |
| 112263 | JKF thriller series (as supplied) | B | exact |  |
| 118118 | UK directory enquiry | B | exact |  |
| 142143 | Valentines Date | B | exact |  |
| 143637 | Eternal Love | B | exact |  |
| 214143 | Valentines Date | B | exact |  |
| 308225 | Logarithmic Number.MAX_VALUE | B | exact |  |
| 318008 | Boobie | B | exact |  |
| 379009 | Google | B | exact |  |
| 401000 | Retirement 401K | B | exact |  |
| 456123 | Star Wars watch order | B | exact |  |
| 580085 | Stroboobgrammatic | B | exact |  |
| 600613 | Google | B | exact |  |
| 675309 | Jenny | B | exact |  |
| 800813 | Boobie | B | exact |  |
| 867530 | Jenny | B | exact |  |
| 951413 | Reverse Pi slice | B | exact |  |
| 005 | A Lovely Pear, Bull of Heaven | C | contains |  |
| 008 | Boo | C | contains |  |
| 14 | Hi | C | exact |  |
| 36 | Anti-Fallacy slice | C | exact |  |
| 37 | Most picked numbers | C | exact |  |
| 49 | San Francisco | C | exact |  |
| 53 | Gomi | C | exact |  |
| 55 | Five Five | C | contains |  |
| 61 | New Meme | C | exact |  |
| 71 | 7–1 loss | C | exact |  |
| 73 | Most picked numbers | C | exact |  |
| 83 | :3 | C | exact |  |
| 88 | Serious Shit | C | exact |  |
| 92 | vortrox | C | exact |  |
| 113 | French hip-hop group | C | exact |  |
| 141 | Sqrt(2) slice | C | exact |  |
| 142 | Cyclic slice | C | exact |  |
| 177 | Calendar emoji | C | exact |  |
| 214 | 32-bit Limit slice | C | exact |  |
| 227 | Sitcom | C | exact |  |
| 265 | Pi (2) slice | C | exact |  |
| 299 | Self-Traitor, Bull of Heaven | C | exact |  |
| 308 | Antimatter | C | exact |  |
| 310 | ΩΣPx0(2^18×5^18)p*k*k*k, Bull of Heaven | C | exact |  |
| 347 | Eat | C | exact |  |
| 348 | Farewell | C | exact |  |
| 353 | To Fill The Mouth Of Their Monster, Bull of Heaven | C | exact |  |
| 367 | Anti-Fallacy slice | C | exact |  |
| 387 | Karambit Blue Gem | C | exact |  |
| 413 | Reverse Pi slice | C | exact |  |
| 455 | Ass | C | exact |  |
| 521 | Geometry Dash list challenge | C | exact |  |
| 577 | Gamma slice | C | exact |  |
| 602 | Molar slice | C | exact |  |
| 615 | @everyone | C | exact |  |
| 617 | Mili | C | exact |  |
| 628 | Tau slice | C | exact |  |
| 662 | Planck slice | C | exact |  |
| 667 | Gravitational slice | C | exact |  |
| 693 | ln(2) slice | C | exact |  |
| 707 | LOL | C | exact |  |
| 717 | Calendar emoji | C | exact |  |
| 776 | Fire Emblem Thracia | C | exact |  |
| 800 | Boo | C | exact |  |
| 833 | :33 | C | exact |  |
| 993 | Egg | C | exact |  |
| 1212 | Colorless Rainbow | C | exact |  |
| 1300 | Reading Writing Hotline | C | exact |  |
| 1313 | Cancelled Star Wars game | C | exact |  |
| 1414 | Hi hi | C | exact | root2 |
| 1707 | Calendar emoji | C | exact |  |
| 1738 | Trap Queen | C | exact |  |
| 1759 | Trash | C | exact |  |
| 2121 | No I'm Not | C | exact |  |
| 3308 | e308 | C | exact |  |
| 3343 | ΩΣPx0(2^18×5^18)p*k*k*k, Bull of Heaven | C | exact |  |
| 3475 | Eats | C | exact |  |
| 4126 | Super Sonic | C | exact |  |
| 5252 | Two of Spades | C | exact |  |
| 5353 | Double Gomi | C | exact |  |
| 5555 | KingSammelot | C | exact |  |
| 5555 | Four Fives | C | contains |  |
| 6161 | Double New Meme | C | exact |  |
| 7143 | The Evil One | C | exact |  |
| 07734 | Hell | C | contains | hell |
| 8333 | Kitty Power | C | exact |  |
| 8383 | Kitty Power | C | exact |  |
| 8686 | Restaurant's Closed | C | exact | eightysix |
| 8686 | Eighty-Six | C | exact | eightysix |
| 9595 | Kachow | C | exact |  |
| 12359 | Self-Traitor, Bull of Heaven | C | exact |  |
| 18308 | Infinity | C | exact |  |
| 31718 | Baldi's basics | C | exact |  |
| 55555 | KingSammelot | C | exact |  |
| 55555 | Five Fives | C | contains |  |
| 58008 | Boob | C | exact | boob |
| 80085 | Boob | C | exact | boob |
| 83333 | :3333 | C | exact |  |
| 114514 | Asian meme number | C | exact |  |
| 121212 | Hawaii | C | exact |  |
| 141414 | Eager Greeting | C | exact |  |
| 144144 | Super Gross | C | exact |  |
| 179308 | Big Crunch | C | exact |  |
| 183308 | Big Crunch | C | exact |  |
| 212121 | You stupid | C | exact |  |
| 247365 | Calendar | C | exact | calendar |
| 251331 | YMCA | C | exact |  |
| 251451 | Double Cadence | C | exact |  |
| 331144 | Doubled Pi | C | exact |  |
| 337402 | Pastaslop | C | exact |  |
| 348348 | Bye Bye | C | exact |  |
| 365247 | Calendar | C | exact | calendar |
| 451251 | Double Cadence | C | exact |  |
| 451451 | Double Fahrenheit | C | exact |  |
| 525252 | King of Hearts | C | exact |  |
| 535353 | Triple Gomi | C | exact |  |
| 555555 | KingSammelot | C | exact |  |
| 616161 | Triple New Meme | C | exact |  |
| 618618 | Gargantua | C | exact |  |
| 676767 | Six-Seven | C | exact | sixseven |
| 707707 | LMAO | C | exact |  |
| 833333 | Felis Catus | C | exact |  |
| 838383 | Felis Catus | C | exact |  |
| 868686 | Ruby Tuesdays | C | exact | eightysix |
| 868686 | Eighty-Six | C | exact | eightysix |
| 959595 | Piston Cup | C | exact |  |
| 993993 | Double Yolk | C | exact |  |
| 250 | Alpha slice | D |  |  |
| 299 | Light slice | D |  |  |
| 500 | Call me it | D |  |  |
| 2502 | Alpha slice | D |  |  |
| 25029 | Alpha slice | D |  |  |
| 250291 | Alpha slice | D |  |  |
| 602223 | Avogadro | D |  |  |

## Excluded — explicit rejection

| Number | Reference | Tier | Matching | Existing token family |
| --- | --- | --- | --- | --- |
| 112 | Fibonacci slice | Rejected |  |  |
| 999999 | Hexa Nine | Rejected |  |  |

## Review chunks

1. Constants and slices: review each constant once, decide exact/contains minimum lengths and destination.
2. Repeated and combined references: review underlying families, promote variants only where warranted.
3. Units, integer limits and mathematical references: avoid duplicate divisibility achievements.
4. History, dates and widely recognized culture.
5. Games, music, vocal synth and community references.
6. Calculator words, obscure media and unexplained references: default Slop; promote exceptions only.

## Migration safeguards

Keep existing IDs, saved discoveries and current predicates until a separate migration plan is approved. Preserve all credits in tier inventory; no claim of causal adoption from token matching. Existing predicates missing from tier inventory (e.g. Boiling Point, compound Funny Numbers, and some repeat/slice modes) must be reconciled before migration; no deletion by omission. Explicitly rejected 999999 proposal does not remove Maximum; rejected Fibonacci 112 does not alter current Fibonacci family.
