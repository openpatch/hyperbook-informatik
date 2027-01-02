# Werkzeuge

Wenige Generatoren – sie erzeugen Dateien, die im Buch eingecheckt sind. Der
Build selbst braucht keins davon: `npx hyperbook build` (Hyperbook Cloud baut
genauso, nur mit `--offline` in der Sandbox).

| Generator | Erzeugt |
| --- | --- |
| `python3 tools/spielwerkstatt/erzeuge_checkpoints.py` | `book/projekte/spielwerkstatt/checkpoints/*.zip` und die Studio-Einstellungen in `archives/spielwerkstatt/.scratch4j` |
| `python3 tools/spielwerkstatt/erzeuge_assetliste.py` | `book/projekte/spielwerkstatt/assets-liste.json` (Asset-Suche) |
| `python3 tools/datenbank-lernpfad/erzeuge_datenbanken.py` | die SQLite-Dateien unter `public/datenbanken/` |
| `python3 tools/logiksimulator/erzeuge_webcomponent.py` | `public/wc/logik-simulator.js` aus `quellen/logiksimulator/Logiksimulator.html` |
| `node tools/roboter/erzeuge_projekte.mjs` | die EV3-Programme (`main.blocks`) im Lernpfad `book/mittelstufe/roboter` aus `tools/roboter/projekte.mjs` |

`node tools/roboter/pruefe_projekte.mjs <codebude-ordner>` fährt alle EV3-Programme
und ihre Musterlösungen im Simulator von Codebude ab; mit `--text` gibt es sie in
Blockworten aus.

Nach Änderungen an den jeweiligen Quellen den Generator ausführen und die
erzeugten Dateien mit committen. `erzeuge_checkpoints.py --check` meldet
veraltete Checkpoints – `node tools/baue.js` ruft diesen Check vor jedem Build
auf und baut danach in ein frisches `.hyperbook/out`.
