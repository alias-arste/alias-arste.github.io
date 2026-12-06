"""Genera l'elenco delle ispirazioni dai .txt nella cartella inspo/."""

import json
from pathlib import Path


folder = Path(__file__).resolve().parents[1] / "inspo"
names = sorted(
    file.name for file in folder.glob("*.txt")
    if file.name.casefold() != "esempio.txt"
)
(folder / "files.json").write_text(
    json.dumps(names, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
)
print(f"Ispirazioni pubblicate: {len(names)}")
