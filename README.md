# UMC Hungary songs

A static site for Hungarian church hymnals: number, title, author, melody, score image, PPTX and plain text, with a book selector, search, filters and sorting in Hungarian and English. Every song with text has a deck; only Dicséretek has scores. No backend. GitHub Pages can serve the `docs/` folder as it is.

## View locally

    python3 -m http.server 8765 --bind 127.0.0.1 --directory docs

Then open http://127.0.0.1:8765/

## Rebuild

Needs `python-pptx` and Pillow, plus macOS Arial for measuring text.

    python tools/images.py <folder-of-original-scans>
    python tools/build.py <folder-of-song-json> --decks

The JSON folder holds Dicséretek's `D-NNN.json` files plus a subfolder per other book, listed in `OTHER_BOOKS` in `tools/build.py`. `data/titles.json` holds the Dicséretek titles. `tools/template.pptx` is the deck template; all deck text is Arial.
