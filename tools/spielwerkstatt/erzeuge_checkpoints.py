#!/usr/bin/env python3
"""Erzeugt die Checkpoints der Spielwerkstatt als Projekt-ZIP.

Aufruf aus dem Repository-Wurzelverzeichnis:

    python3 tools/spielwerkstatt/erzeuge_checkpoints.py

Ein Checkpoint ist ein Stand des Referenzspiels, mit dem man wieder einsteigen
kann, wenn man laenger gefehlt hat. Seine Quellen liegen in
quellen/spielwerkstatt/<name>, im Buch steht er als ZIP:
book/projekte/spielwerkstatt/checkpoints/<name>.zip

Das ZIP oeffnet man in der Werkstatt (Codebude) ueber "Projekt oeffnen (ZIP)".
Es ersetzt dann alle Dateien des Arbeitsbereichs. Scratch for Java Studio
oeffnet dasselbe ZIP. Das Startgeruest liegt zusaetzlich als vollstaendiges
Archiv in archives/spielwerkstatt (eingebunden mit ::archive, fuer VS Code).

Im ZIP liegen die Java-Dateien mit ihren Importen, die Abiturklassen, die
benutzten Assets und in .scratch4j/ die Einstellungen und Verhaltenstests fuer
Studio. Codebude uebergeht Ordner, die mit einem Punkt beginnen.

Die ZIPs sind reproduzierbar: feste Reihenfolge, fester Zeitstempel. --check
vergleicht die Inhalte und nicht die Bytes, weil verschiedene zlib-Fassungen
unterschiedlich packen.
"""

from __future__ import annotations

import argparse
import io
import json
import pathlib
import re
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "archives"
QUELLEN = ROOT / "quellen" / "spielwerkstatt"
ZIEL = ROOT / "book" / "projekte" / "spielwerkstatt" / "checkpoints"

# Ordnername -> Name des Stands (Kommentar im ZIP). Die Reihenfolge ist die der Lernpfade.
CHECKPOINTS = {
    "spielwerkstatt": "Spielwerkstatt: Start",
    "spielwerkstatt-ef-02-variablen": "Spielwerkstatt: nach Variablen und Datentypen",
    "spielwerkstatt-ef-03-kontrollstrukturen": "Spielwerkstatt: nach Kontrollstrukturen",
    "spielwerkstatt-ef-04-methoden": "Spielwerkstatt: nach Methoden",
    "spielwerkstatt-ef-05-felder": "Spielwerkstatt: nach Feldern",
    "spielwerkstatt-ef-06-objektorientierung": "Spielwerkstatt: nach Objektorientierung",
    "spielwerkstatt-ef-07-suchen-und-sortieren": "Spielwerkstatt: nach Suchen und Sortieren",
    "spielwerkstatt-q-01-objektorientierung": "Spielwerkstatt: nach Vertiefter Objektorientierung",
    "spielwerkstatt-q-02-felder-und-referenzen": "Spielwerkstatt: nach Feldern, Referenzen und Generik",
    "spielwerkstatt-q-03-rekursion": "Spielwerkstatt: nach Rekursion",
    "spielwerkstatt-q-04-lineare-datenstrukturen": "Spielwerkstatt: nach Linearen Datenstrukturen",
    "spielwerkstatt-q-05-baeume": "Spielwerkstatt: nach Nichtlinearen Datenstrukturen",
    "spielwerkstatt-q-06-sortieren": "Spielwerkstatt: nach Suchen und Sortieren (Q)",
    "spielwerkstatt-q-07-testen": "Spielwerkstatt: nach Testen und Laufzeit",
}

ABITURKLASSEN = {"List", "Queue", "Stack", "BinaryTree", "BinarySearchTree",
                 "ComparableContent", "Graph", "Vertex", "Edge"}
# Diese Dateien stehen vorn, der Rest folgt alphabetisch.
ZUERST = ["Welt.java", "Main.java"]

# Fester Zeitstempel, damit derselbe Stand immer dasselbe ZIP ergibt.
ZEIT = (2026, 1, 1, 0, 0, 0)


def assets(archiv: pathlib.Path) -> list[pathlib.Path]:
    """Only referenced files plus the selectable characters, without preview images."""
    selected = {ROOT / "book/projekte/spielwerkstatt/assets/lizenz.txt"}
    for source in archiv.glob("*.java"):
        for name in re.findall(r'"(assets/[^"\n]+)"', source.read_text(encoding="utf-8")):
            path = ROOT / "book/projekte/spielwerkstatt" / name
            if path.is_file():
                selected.add(path)
            elif path.is_dir():
                selected.update(path.glob("*/sprite-sheet.png"))
    return sorted(selected)


def ordner(archivname: str) -> pathlib.Path:
    """Nur das Startgeruest ist ein Archiv, die uebrigen Staende sind Quellen."""
    archiv = ARCHIVE / archivname
    return archiv if archiv.is_dir() else QUELLEN / archivname


def einstellungen(archivname: str) -> dict[str, str]:
    """Die Dateien in .scratch4j/, die Studio liest."""
    archiv = ordner(archivname)
    metadata = {
        "version": 1, "portableVersion": 1, "flavour": "nrw", "libraryVersion": "7.1.1",
        "startStage": "Main", "startFile": "Main.java", "pixelArt": True,
        "lesson": "spielwerkstatt", "checkpoint": archivname, "sourceEnvironment": "studio",
        "browserFeatures": [], "externalDependencies": [],
        "desktopFiles": sorted(p.name for p in archiv.glob("*.java") if p.stem in ABITURKLASSEN),
    }
    files = {".scratch4j/project.json": json.dumps(metadata, ensure_ascii=False, indent=2) + "\n"}
    checks = [p.stem for p in sorted(archiv.glob("*.java")) if re.search(r"@Test\b", p.read_text(encoding="utf-8"))]
    if checks:
        files[".scratch4j/checks.json"] = json.dumps({
            "schemaVersion": 1, "mode": "logic", "classes": checks}, indent=2) + "\n"
    return files


def inhalt(archivname: str) -> dict[str, bytes]:
    """Alle Dateien eines Checkpoints, Pfad im ZIP -> Inhalt."""
    archiv = ordner(archivname)
    sources = sorted(archiv.glob("*.java"), key=lambda p: (
        ZUERST.index(p.name) if p.name in ZUERST else len(ZUERST), p.name))
    files = {p.name: p.read_bytes() for p in sources}
    werkstatt = ROOT / "book/projekte/spielwerkstatt"
    files.update({p.relative_to(werkstatt).as_posix(): p.read_bytes() for p in assets(archiv)})
    files.update({name: text.encode("utf-8") for name, text in einstellungen(archivname).items()})
    return files


def packe(files: dict[str, bytes], name: str) -> bytes:
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        archive.comment = name.encode("utf-8")
        for path, data in files.items():
            info = zipfile.ZipInfo(path, ZEIT)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
    return buffer.getvalue()


def lies(target: pathlib.Path) -> dict[str, bytes] | None:
    try:
        with zipfile.ZipFile(target) as archive:
            return {entry.filename: archive.read(entry) for entry in archive.infolist()}
    except (OSError, zipfile.BadZipFile):
        return None


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check committed checkpoints and archive settings without writing files")
    args = parser.parse_args()
    stale = []
    for archivname, name in CHECKPOINTS.items():
        files = inhalt(archivname)
        target = ZIEL / f"{archivname}.zip"
        if lies(target) != files:
            if args.check:
                stale.append(target)
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(packe(files, name))
        if ordner(archivname).parent == ARCHIVE:
            for path, text in einstellungen(archivname).items():
                target = ARCHIVE / archivname / path
                if not target.exists() or target.read_text(encoding="utf-8") != text:
                    if args.check:
                        stale.append(target)
                    else:
                        target.parent.mkdir(parents=True, exist_ok=True)
                        target.write_text(text, encoding="utf-8")
        if not args.check:
            print(f"[ok] {archivname}: ZIP und Archiveinstellungen")
    for target in stale:
        print(f"[stale] {target.relative_to(ROOT)}; run {pathlib.Path(__file__).relative_to(ROOT)}")
    return 1 if stale else 0


if __name__ == "__main__":
    sys.exit(main())
