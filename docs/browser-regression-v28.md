# Browser regression checklist — v28

Use Test a number; no rolls, EP or discovery counters should change. Run in both themes. Expected values calculated from current reference scorer; not browser observations.

| Roll | EP | Rarity | Check |
|---:|---:|---|---|
| 1260 | 6,738,211 | Mythic | Vampire evidence: original colored roll, then = 21×60 with colored fang digits; no Fangs label or duplicate multiplication line. |
| 108135 | 669,402 | Mythic | Vampire evidence: = 135×801; no duplicate line, check alignment. |
| 0 | 189,032,926 | Transcendant | Trimorphic under Idempotent; Named Color swatch without misleading RGB/lightness detail. |
| 1 | 347,567,182 | Transcendant | Trimorphic under Idempotent; single-digit cap behavior. |
| 999999 | 129,387,048 | Transcendant | Maximum covers Heaviest; expand all individual covered badges; no duplicate/missing discoveries. |
| 1001 | 2,963,778 | Mythic | Palindrome covers Two Pair; expanded evidence accessible. |
| 910 | 974,930 | Mythic | Neighbors remains independent of consecutive-number witness (descending adjacent pair only). |
| 124 | 2,468,293 | Mythic | Increasing adjacent digits support Neighbors suppression. |
| 15 | 4,341,602 | Mythic | Semiprime and Square-Free both score; Deficient covered. |
| 25 | 22,914,891 | Mythic | Semiprime, no Square-Free; Deficient covered. |
| 2047 | 1,130,426 | Mythic | Euler Pseudoprime covers Repdigit Factor; Odd independent. |
| 111 | 17,801,419 | Mythic | Base-N Repdigit remains independent (nondecimal witness). |
| 1111 | 19,192,670 | Mythic | Base-N Repdigit is covered (check actual attribution). |
| 65 | 8,482,787 | Mythic | Twice Squared and covered Pythagorean evidence. |
| 1357 | 1,121,045 | Mythic | Flush and Odd independently score. |
| 2468 | 1,126,077 | Mythic | Flush and Even independently score. |

## Rarity ladder examples (reference scorer)
| Roll | EP | Rarity |
|---:|---:|---|
| 596528 | 3,219 | Trash |
| 880812 | 10,609 | Common |
| 937662 | 22,150 | Uncommon |
| 544224 | 30,377 | Rare |
| 410404 | 76,122 | Epic |
| 277185 | 96,005 | Anomaly |
| 771714 | 1,337,362 | Mythic |
| 214748 | 50,007,321 | Transcendant |

## Additional regression
- 10403 and 10201: expand covered Deficient and read the Why: Rough Number explanation. Check contrast, wrapping and collapsed behavior in both themes.
- 1221, 12321, 123321: Palindrome scores, Pocket Mirror is covered. 122134: Pocket Mirror scores without Palindrome.

## Interactions
- Open old URL and confirm redirect and existing saved progress; reload new page, test both themes.
- Test numbers without recording; invalid values -1, 1000000, decimal and blank should not record.
- Roll normally and check counters, rarity, and discoveries; reload to check persistence.
- Reset during roll animation (only if willing to erase progress); no delayed roll should appear afterward.
- Check covered disclosures keyboard/touch, long evidence wrapping, color contrast, ASCII/Unicode spaces (␠ for actual encoded space; ordinary separator spaces remain ordinary).
