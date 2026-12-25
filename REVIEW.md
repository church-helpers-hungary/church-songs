# Review notes

The gaps and checks below are for Dicséretek unless a section says otherwise.

## Size
- `docs/`: 109 MB (web-size images 86 MB, decks 19 MB, `songs.json` 4 MB). The largest image is 250 KB.
- Original scans: 314 MB, not in this repo.

## Gaps in the data
- **Text added later from a separate JSON update, not compared with the scans:** 516, 517.
- **No scan on the source site:** 482, 498. They have a deck and text but no image. 482's text could not be compared with any source here.
- **No author (62):** 10, 24, 35, 44, 50, 75, 91, 119, 125, 128, 175, 192, 195, 197, 203, 204, 206, 212, 215, 226, 228, 230, 243, 259, 260, 272, 310, 313, 314, 317, 329, 331, 351, 352, 353, 357, 363, 375, 385, 387, 389, 391, 396, 405, 416, 418, 423, 429, 443, 446, 459, 464, 465, 468, 485, 489, 490, 491, 494, 503, 506, 512.
- **No composer or melody (52):** 10, 35, 44, 63, 91, 136, 166, 192, 204, 206, 215, 228, 230, 234, 259, 260, 272, 273, 276, 289, 303, 310, 313, 314, 317, 329, 331, 348, 351, 352, 353, 375, 389, 391, 396, 405, 414, 416, 432, 444, 445, 451, 455, 463, 472, 474, 482, 485, 486, 503, 506, 511.
- **Neither, so no credit line on the title slide (31):** 10, 35, 44, 91, 192, 204, 206, 215, 228, 230, 259, 260, 272, 310, 313, 314, 317, 329, 331, 351, 352, 353, 375, 389, 391, 396, 405, 416, 485, 503, 506.

No values were invented.

## Text to check
- **Lines ending in an ellipsis (shortened refrains or verses?):** 38, 44, 49, 123, 174, 466.
- **Possible leftover hyphens or spaced dashes (some may be real dashes):** 17, 43, 53, 76, 129, 137, 142, 173, 176, 178, 185.
- **Site title differs from the song's opening:** 2, 159, 169, 178, 203, 211, 213, 236, 264, 290, 366, 423, 459.
- **Site title looks cut off:** 271 starts mid-phrase with a lower-case letter.
- **Verse lines run together, wrapping oddly on slides:** seen on the sheets in, for example, 26, 39, 178, 253, 457.

## Changes made during the build
- Removed stray backslashes from the site titles of 114, 139 and 381.
- Four songs had the category `Dicséret, hálaadás`; the site files them under `Dicséretek, könyörgések / Dicséret, hálaadás`. The JSON itself was not changed.
- English category names are my own translations and need checking.

## Deck decisions to confirm
- A refrain repeats on its own slide after every verse, with footer `N/R`.
- Text is 44 pt. A verse or refrain that would need a smaller size splits across two slides, at the line nearest the middle that ends in punctuation (`N/1a`, `N/1b`); this happens in 426 songs across all books. A half that still does not fit at 44 pt goes down to 32 pt.
- The title slide credits read `Szöveg:` and `Dallam:`. Where a song has both a composer and a melody source, both are shown.
- The "Melody" column combines the JSON's `composer` and `melody` fields.

## Other books
- MIKSZ 605, Baptista 559, Evangélikus 587, Református 1948 512, Új Református 2021 687 songs. They have text and decks, but no scores, authors or melodies.
- Song IDs come from the JSON, because numbers repeat in MIKSZ and include letters such as 119A in Új Református.
- Categories come from the JSON, classified outside this repo. Their English names are my own translations and need checking.
- Stray `\I \i \U \u` formatting marks are stripped at build time, mostly from Evangélikus. The JSON itself was not changed.
- The lyrics were not compared with any printed book.

## Rights, for you to decide
- The other books come from several publishers, some recent (2017, 2021), and their full texts are published here.
Being on the church's site does not settle this. It is not legal advice.
- 63 songs name an author or composer who is living or died in 1956 or later, so they are probably still in copyright (life + 70 years).
- Many Hungarian translators are not named, so an old author does not make the Hungarian text free. The translation can have its own copyright.
- The scans reproduce the hymnal's typeset music and text, and the publisher may hold rights in them.
- Full-text search makes the whole hymnal text easy to copy, which is a bigger step than the source site, where most songs are images.

Suggested step: get written permission from the church or hymnal publisher, then add a licence or notice. The repo has no licence yet.
