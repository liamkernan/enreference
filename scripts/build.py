#!/usr/bin/env python3
"""Package the public site without uploading local settings or old drafts."""

from datetime import date
import json
from pathlib import Path
import shutil
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "dist"

catalog = (ROOT / "games/catalog.js").read_text(encoding="utf-8")
puzzles = json.loads(catalog.removeprefix("const puzzleCatalog = ").strip().removesuffix(";"))
date.fromisoformat(puzzles["epoch"])
ids = {}

for game in ("frame", "needle", "where", "final"):
    pool = puzzles["games"][game]
    ids[game] = {puzzle["id"] for puzzle in pool}
    if len(pool) < 2 or len(pool) != len(ids[game]):
        raise ValueError(f"{game} needs at least two puzzles with unique IDs")
    for puzzle in pool:
        if game == "frame" and (len(puzzle["descriptions"]) != 5 or len(puzzle["focus"]) != 2):
            raise ValueError(f"{puzzle['id']} needs five descriptions and a crop center")
        if game in ("needle", "final") and len(puzzle["hints"]) != {"needle": 5, "final": 2}[game]:
            raise ValueError(f"{puzzle['id']} has the wrong number of hints")
        if game == "where" and not (
            -90 <= puzzle["lat"] <= 90 and -180 <= puzzle["lon"] <= 180 and 1850 <= puzzle["year"] <= 2100
        ):
            raise ValueError(f"{puzzle['id']} has invalid coordinates or year")
        for field in ("image", "audio", "source"):
            if field not in puzzle:
                continue
            url = urlsplit(puzzle[field])
            if url.scheme != "https" and (url.scheme or not (ROOT / url.path).is_file()):
                raise ValueError(f"{puzzle['id']} has an invalid {field} URL: {puzzle[field]}")

for day, featured in puzzles["dates"].items():
    date.fromisoformat(day)
    for game, puzzle_id in featured.items():
        if puzzle_id not in ids[game]:
            raise ValueError(f"{day} schedules an unknown {game} puzzle: {puzzle_id}")

if OUTPUT.exists():
    shutil.rmtree(OUTPUT)
OUTPUT.mkdir()

for page in sorted(ROOT.glob("*.html")):
    shutil.copy2(page, OUTPUT / page.name)
for name in ("styles.css", "site.js"):
    shutil.copy2(ROOT / name, OUTPUT / name)
shutil.copytree(ROOT / "images", OUTPUT / "images")
shutil.copytree(ROOT / "games", OUTPUT / "games")
(OUTPUT / ".nojekyll").touch()

print(f"Packaged {sum(p.is_file() for p in OUTPUT.rglob('*'))} public files in dist/.")
