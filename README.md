# UMC Hungary songs

A static site for the Dicséretek hymnal: number, title, author, melody, score image, PPTX and plain text, with search, filters and sorting in Hungarian and English. No backend. GitHub Pages can serve the `docs/` folder as it is.

## View locally

    python3 -m http.server 8765 --bind 127.0.0.1 --directory docs

Then open http://127.0.0.1:8765/

## Rebuild

Needs `python-pptx` and Pillow, plus macOS Arial for measuring text.

    python tools/images.py <folder-of-original-scans>
    python tools/build.py <folder-of-song-json> --decks

`data/titles.json` holds the song titles. `tools/template.pptx` is the deck template.
