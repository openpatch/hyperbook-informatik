---
name: Web Components
hide: true
scripts:
  - /wc/asset-suche.js
  - /wc/binaer-addition.js
  - /wc/binaer-shift.js
  - /wc/binaer-stellenwert.js
  - /wc/binaer-zweierkomplement.js
  - /wc/binary-to-ascii.js
  - /wc/bit-rows.js
  - /wc/card-matching.js
  - /wc/category-drag.js
  - /wc/coin-rows.js
  - /wc/foto-gitter.js
  - /wc/ki-bigramm.js
  - /wc/ki-konfusionsmatrix.js
  - /wc/ki-neuron.js
  - /wc/ki-punktwolke.js
  - /wc/logik-schaltung.js
  - /wc/logik-simulator.js
  - /wc/memory-game.js
  - /wc/prozessor-modell.js
  - /wc/mini-prozessor.js
  - /wc/programm-laden.js
  - /wc/oop-aufrufbaum.js
  - /wc/oop-containerterminal.js
  - /wc/oop-dispatch.js
  - /wc/oop-kapselung.js
  - /wc/oop-kartenspiel.js
  - /wc/oop-klassendiagramm.js
  - /wc/oop-leihladen.js
  - /wc/oop-nebenlaeufig.js
  - /wc/oop-objektkarten.js
  - /wc/oop-rangierbahnhof.js
  - /wc/oop-sortierung.js
  - /wc/oop-stapel-schlange.js
  - /wc/oop-suchbaum.js
  - /wc/oop-testfaelle.js
  - /wc/oop-wachstum.js
  - /wc/oop-wahrheitstabelle.js
  - /wc/oop-wertetabelle.js
  - /wc/pixel-editor.js
  - /wc/pixel-magnifier.js
  - /wc/pixel-minifier.js
  - /wc/rock-paper-scissors.js
  - /wc/ki-entscheidungsbaum.js
  - /wc/ki-nim.js
  - /wc/ki-q-lernen.js
  - /wc/ki-trainingslabor.js
  - /wc/krypto-schluesseltausch.js
  - /wc/krypto-werkbank.js
  - /wc/netz-simulator.js
  - /wc/prompt-baukasten.js
  - /wc/protokoll-pruefer.js
  - /wc/graph-labor.js
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
  - /wc/regex-tester.js
  - /wc/sortier-karten.js
  - /wc/krypto-skytale.js
  - /wc/krypto-scheibe.js
  - /wc/datenspur-puzzle.js
  - /wc/zustands-automat.js
  - /wc/smart-home-regeln.js
  - /wc/ki-bildtrainer.js
  - /wc/grafik-vergleich.js
---

# Web Components

Auf dieser Seite findest du alle interaktiven Elemente des Buches mit ihren Attributen und einem Beispiel. Wie du selbst eine Komponente schreibst, steht unter [Mitmachen](/mitmachen#web-components).

## Auf der eigenen Seite nutzen

Du darfst die Komponenten auch außerhalb dieses Buches verwenden. Sie sind gewöhnliche HTML-Elemente und brauchen weder Hyperbook noch eine andere Bibliothek. Der Dateiname ist immer der Name des Elements: `<bit-rows>` steckt in `bit-rows.js`.

### Auf einer Webseite

Binde das Skript einmal ein und setze das Element an die gewünschte Stelle:

```html
<script src="https://informatik.openpatch.org/wc/bit-rows.js" defer></script>

<bit-rows id="meine-bits"></bit-rows>
```

- **`defer` gehört dazu.** Manche Komponenten lesen den Text, der im Element steht. Den gibt es erst, wenn die Seite geladen ist.
- **Eigene Kopie:** Unter der Adresse oben bekommst du immer die neueste Fassung, auch wenn sich dort etwas ändert. Soll alles so bleiben, wie es ist, oder sollen die Geräte deiner Klasse keine Verbindung zu unserer Seite aufbauen, lade die Datei herunter und lege sie zu deiner Seite.
- **Bilder und andere Dateien** in den Attributen musst du selbst bereitstellen. Die Adressen gelten für deine Seite.
- **Ausnahme:** Die [Asset-Suche](#asset-suche) braucht zusätzlich eine Dateiliste samt Bildern und ist nur für dieses Buch gedacht.

:::alert{info}
Manche Lernplattformen und Blogs entfernen `<script>` aus deinen Texten. Dann erscheint nichts. Verlinke in diesem Fall die passende Seite aus diesem Buch.
:::

### In einem eigenen Hyperbook

1. Lade die Datei herunter und lege sie in deinem Buch unter `public/wc/` ab.
2. Erlaube in der `hyperbook.json` eigenes HTML: `"allowDangerousHtml": true`.
3. Nenne das Skript im Frontmatter der Seite und schreibe das Element in den Text:

```md
---
name: Bits
scripts:
  - /wc/bit-rows.js
---

<bit-rows id="meine-bits"></bit-rows>
```

Farben, dunkler Modus und das Speichern funktionieren dort von selbst.

### Farben anpassen

Ohne Hyperbook erscheinen die Komponenten in hellen Standardfarben. Über CSS-Variablen passt du sie an deine Seite an, auch für den dunklen Modus:

```css
:root {
  --color-background: white;
  --color-text: black;
  --color-nav: #f5f5f5;
  --color-spacer: #a4a4a4;
  --color-brand: #9a621a;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-background: #1e1e1e;
    --color-text: #f5f5f5;
    --color-nav: #222222;
    --color-spacer: #3c3c3c;
    --color-brand: #f2dcaa;
  }
}
```

### Den Stand speichern

In einem Hyperbook merken sich viele Komponenten ihren Stand, sobald sie eine `id` haben. Auf einer anderen Seite fehlt dieser Speicher, und nach dem Neuladen beginnt alles von vorn. Mit diesem kleinen Ersatz merkt sich der Browser den Stand. Er muss **vor** den Skripten der Komponenten stehen:

```html
<script>
  window.hyperbook = {
    store: {
      db: {
        custom: {
          get: async (id) => JSON.parse(localStorage.getItem("wc-" + id)) ?? undefined,
          put: async (zeile) => localStorage.setItem("wc-" + zeile.id, JSON.stringify(zeile)),
        },
      },
    },
  };
</script>
```

Jede `id` darf auf deiner ganzen Website nur einmal vorkommen. In einem Hyperbook brauchst du diesen Ersatz nicht, dort würde er den echten Speicher stören.

### Lizenz

Die Komponenten stehen wie das ganze Buch unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de). Nenne „OpenPatch“ mit einem Link auf dieses Buch, und gib veränderte Fassungen unter derselben Lizenz weiter.

---

## Asset-Suche

Durchsuchbare Übersicht über die Grafiken und Klänge der Spielwerkstatt. Ein Klick auf eine Datei zeigt sie groß und darunter den Java-Code für Scratch for Java, mit dem sie geladen wird. Bei einem Kachelbild wählt ein Klick ins Bild die Kachel aus. Die Liste erzeugt `tools/spielwerkstatt/erzeuge_assetliste.py`; die Pfade darin gelten relativ zur Liste.

| Attribute | Type   | Description                                                    |
|-----------|--------|----------------------------------------------------------------|
| `liste`   | String | Adresse der Asset-Liste (JSON), relativ zur Seite. Standard: `assets-liste.json` |

**Beispiel:**
```html
<asset-suche liste="assets-liste.json"></asset-suche>
```

<asset-suche liste="/projekte/spielwerkstatt/assets-liste.json"></asset-suche>

---

## Binary to ASCII

Konvertiert Binärwerte in ASCII- oder Unicode-Zeichen. Die Komponente zeigt eine interaktive Bit-Darstellung, bei der Bits durch Klicken umgeschaltet werden können.

| Attribute | Type   | Description                                                    |
|-----------|--------|----------------------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands             |
| `mode`    | String | Modus: `"ascii"` (7 Bit, Standard) oder `"unicode"` (16 Bit)  |

**Beispiel:**
```html
<binary-to-ascii id="ascii-demo"></binary-to-ascii>
<binary-to-ascii id="unicode-demo" mode="unicode"></binary-to-ascii>
```

<binary-to-ascii id="wc-ascii-demo"></binary-to-ascii>

---

## Bit Rows

Zeigt interaktive Bit-Reihen an. Bits können zwischen 0 und 1 umgeschaltet werden. Reihen und Bits können dynamisch hinzugefügt oder entfernt werden.

| Attribute | Type   | Description                                    |
|-----------|--------|------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands |

**Beispiel:**
```html
<bit-rows id="bits-demo"></bit-rows>
```

<bit-rows id="wc-bits-demo"></bit-rows>

---

## Binär-Stellenwert

Stellenwertkarten für das Binärsystem. Jede Karte ist ein Bit, darüber steht ihr Stellenwert, darunter die Summe als Dezimalzahl. Mit `ziel` wird daraus ein Training.

| Attribute | Type   | Description |
|-----------|--------|-------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands |
| `bits`    | Number | Anzahl der Karten (1–16), Standard `8` |
| `ziel`    | String | Kommagetrennte Zielzahlen der Reihe nach, oder `zufall` für endlose Zufallsaufgaben |
| `summe`   | String | `nein` blendet die Umrechnung unter den Karten aus |
| `werte`   | String | `nein` blendet die Stellenwerte über den Karten aus |

**Beispiel:**
```html
<binaer-stellenwert id="stellen-frei" bits="8"></binaer-stellenwert>
<binaer-stellenwert id="stellen-ziel" bits="8" ziel="5, 12, 100"></binaer-stellenwert>
```

<binaer-stellenwert id="wc-stellenwert" bits="6" ziel="zufall"></binaer-stellenwert>

---

## Binär-Addition

Schriftliche Addition im Binärsystem zum Ausfüllen. Überträge und Ergebnisbits werden durch Anklicken gesetzt (leer → 0 → 1). Mit `register` hat das Ergebnis eine feste Breite; die Lernenden geben zusätzlich an, ob ein Überlauf entsteht.

| Attribute  | Type    | Description |
|------------|---------|-------------|
| `id`       | String  | Eindeutiger Bezeichner zum Speichern des Zustands |
| `bits`     | Number  | Stellen der Summanden (2–12), Standard `4` |
| `aufgaben` | String  | feste Aufgaben, z. B. `"0011+0101, 1011+0110"`; ohne Angabe Zufallsaufgaben |
| `register` | Boolean | feste Registerbreite mit Überlauf-Frage |

**Beispiel:**
```html
<binaer-addition id="add-fest" bits="4" aufgaben="0110+0111"></binaer-addition>
<binaer-addition id="add-register" bits="4" register></binaer-addition>
```

<binaer-addition id="wc-addition" bits="4" register></binaer-addition>

---

## Binär-Shift

Ein Register, dessen Bits sich um eine Stelle nach links (×2) oder rechts (÷2) schieben lassen. Zeigt den Wert und das Bit, das herausfällt. Im Zielmodus muss ein vorgegebener Wert nur durch Verschieben erreicht werden.

| Attribute | Type   | Description |
|-----------|--------|-------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands |
| `bits`    | Number | Anzahl der Stellen (2–16), Standard `8` |
| `wert`    | Number | Startwert im freien Modus, Standard `0` |
| `modus`   | String | `"ziel"` stellt Zufallsaufgaben; ohne Angabe freies Ausprobieren |

**Beispiel:**
```html
<binaer-shift id="shift-frei" bits="8" wert="22"></binaer-shift>
<binaer-shift id="shift-ziel" bits="8" modus="ziel"></binaer-shift>
```

<binaer-shift id="wc-shift" bits="8" modus="ziel"></binaer-shift>

---

## Binär-Zweierkomplement

Übt das Zweierkomplement in beide Richtungen: eine Dezimalzahl als Bitmuster einstellen oder den Wert eines Bitmusters angeben. Auf Wunsch erscheint der Rechenweg.

| Attribute  | Type   | Description |
|------------|--------|-------------|
| `id`       | String | Eindeutiger Bezeichner zum Speichern des Zustands |
| `bits`     | Number | Anzahl der Stellen (4–16), Standard `8` |
| `richtung` | String | `"darstellen"` (Standard) oder `"lesen"` |
| `aufgaben` | String | feste Zahlen für `"darstellen"`, z. B. `"-6,-10"`; ohne Angabe Zufallsaufgaben |

**Beispiel:**
```html
<binaer-zweierkomplement id="komplement-fest" bits="8" aufgaben="-6,-10,-1"></binaer-zweierkomplement>
<binaer-zweierkomplement id="komplement-lesen" bits="8" richtung="lesen"></binaer-zweierkomplement>
```

<binaer-zweierkomplement id="wc-zweierkomplement" bits="8" aufgaben="-6,-10,-1"></binaer-zweierkomplement>

---

## Logik-Schaltung

Simulator für logische Schaltungen mit Schaltzeichen nach DIN EN 60617. Die Schaltung wird als Text beschrieben, das Layout entsteht automatisch. Eingänge sind Schalter, Ausgänge Lampen, Leitungen mit Signal 1 sind hervorgehoben.

| Attribute   | Type    | Description |
|-------------|---------|-------------|
| `id`        | String  | Eindeutiger Bezeichner zum Speichern des Zustands |
| `eingaenge` | String  | Namen der Eingänge, kommagetrennt (höchstens 5) |
| `schaltung` | String  | Gatter, getrennt durch `;` oder Zeilenumbruch: `Name = art(Eingang, …)`. Arten: `und`, `oder`, `nicht`, `xor`, `nand`, `nor`, `?` (von den Lernenden festzulegen) |
| `ausgaenge` | String  | Gatter, die als Lampe erscheinen; ohne Angabe alle nicht weiterverwendeten |
| `waehlbar`  | String  | Gatter, deren Art die Lernenden per Klick festlegen (zusätzlich zu `?`) |
| `arten`     | String  | Auswahl beim Durchklicken wählbarer Gatter, Standard alle |
| `soll`      | String  | Soll-Tabelle, z. B. `"S: 0110; C: 0001"` (Zeilen von 00…0 bis 11…1); blendet „Schaltung prüfen“ ein |
| `tabelle`   | String  | `aus` (Standard), `zeigen` oder `ausfuellen` |
| `editierbar`| Boolean | Lernende können Eingänge und Schaltung selbst eingeben |
| `aufgabe`   | String  | Aufgabentext über der Schaltung |

**Beispiel:**
```html
<logik-schaltung id="ha" eingaenge="A, B" schaltung="S = xor(A, B); C = und(A, B)" tabelle="zeigen"></logik-schaltung>
<logik-schaltung id="ha-bauen" eingaenge="A, B" schaltung="S = ?(A, B); C = ?(A, B)" arten="und, oder, xor" soll="S: 0110; C: 0001"></logik-schaltung>
```

<logik-schaltung id="wc-logik" eingaenge="A, B, Cin" schaltung="X = xor(A, B); S = xor(X, Cin); U1 = und(A, B); U2 = und(X, Cin); Cout = oder(U1, U2)" ausgaenge="S, Cout" tabelle="zeigen"></logik-schaltung>

---

## Logiksimulator

Freier Logiksimulator: Bauteile (Schalter, LED, UND, ODER, NICHT, Takt, Zahlenanzeige) aus der Leiste ziehen, verdrahten, Wertetabelle anzeigen, Schaltungen als eigene Bausteine speichern, Teilen-Code erzeugen und einfügen. Der Zustand (Schaltung, eigene Bausteine) liegt im Hyperbook-Store. **Zurücksetzen** stellt die Vorlage wieder her, ohne Vorlage eine leere Fläche.

Die Komponente wird erzeugt: Quelle ist `quellen/logiksimulator/Logiksimulator.html`, Generator `python3 tools/logiksimulator/erzeuge_webcomponent.py`.

| Attribute | Type   | Description |
|-----------|--------|-------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands; ohne `id` wird nichts gespeichert |
| `vorlage` | String | Ausgangszustand als Teilen-Code (`LS1.…`, im Simulator über **Datei → Schaltung teilen**) – statt der Textform im Element |
| `hoehe`   | String | Höhe der Komponente, Zahl in Pixeln oder CSS-Länge, höchstens 85 % der Bildschirmhöhe. Standard: `600` |
| `dock`    | String | Lernende können den Simulator an den Bildschirmrand andocken (wie bei den Hyperbook-Direktiven). Der Wert ist der Reitername, Schema „Logiksimulator: Wofür“ |

**Vorlage in Textform:** Die Schaltung steht als Text im Element, eine Anweisung pro Zeile – dieselbe Schreibweise wie bei `logik-schaltung`. Die Anordnung entsteht automatisch, das Signal fließt von oben nach unten.

| Zeile | Bedeutung |
|-------|-----------|
| `eingaenge: A, B=1` | Schalter; `=1` heißt eingeschaltet |
| `Y = und(A, B)` | Gatter: `und`, `oder` (2–8 Eingänge), `nicht`, `xor`, `nand`, `nor` |
| `T = takt(2)` | Takt mit 0.5, 1, 2, 4 oder 8 Hz |
| `Zahl = anzeige(C, S)` | Zahlenanzeige, höchstwertiges Bit zuerst |
| `ausgaenge: S, C` | LEDs; ohne Angabe alle Gatter, die nichts weiter speisen |
| `# …` | Kommentar |

Ein Signal muss definiert sein, bevor es verwendet wird. XOR, NAND und NOR kennt der Simulator nicht als Gatter: Sie erscheinen als Bausteine aus UND, ODER und NICHT, die Lernende öffnen können. Im Element darf **keine Leerzeile** stehen, und das Öffnungs-Tag muss auf einer Zeile bleiben – sonst zerlegt Markdown den Block. Fehler in der Vorlage zeigt der Simulator beim Laden an.

Wird die Vorlage später geändert, behalten Lernende mit gespeichertem Stand ihre Fassung, bis sie **Zurücksetzen** drücken – eine neue `id` setzt alle zurück. Eine im Simulator gebaute Schaltung lässt sich auch als Teilen-Code ins Attribut `vorlage` übernehmen.

Farben und Schrift kommen aus dem Hyperbook-Thema (hell und dunkel). Auf schmalen Bildschirmen wird die Bauteilleiste schmaler.

**Beispiel:**
```html
<logik-simulator id="wc-volladdierer" hoehe="560" dock="Logiksimulator: Volladdierer">
eingaenge: A, B, Cin
# erster Halbaddierer
X = xor(A, B)
U1 = und(A, B)
# zweiter Halbaddierer
S = xor(X, Cin)
U2 = und(X, Cin)
Cout = oder(U1, U2)
Summe = anzeige(Cout, S)
ausgaenge: S, Cout
</logik-simulator>
```

<logik-simulator id="wc-volladdierer" hoehe="560" dock="Logiksimulator: Volladdierer">
eingaenge: A, B, Cin
# erster Halbaddierer
X = xor(A, B)
U1 = und(A, B)
# zweiter Halbaddierer
S = xor(X, Cin)
U2 = und(X, Cin)
Cout = oder(U1, U2)
Summe = anzeige(Cout, S)
ausgaenge: S, Cout
</logik-simulator>

Ohne Vorlage beginnt der Simulator mit einer leeren Fläche:

<logik-simulator id="wc-logiksimulator" hoehe="500"></logik-simulator>

---

## Prozessor-Modell

`<prozessor-modell></prozessor-modell>` zeigt den Befehlszyklus am Beispiel einer Addition. Die drei Phasen und die Erklärungen der Bauteile lassen sich einzeln anwählen.

<prozessor-modell></prozessor-modell>

---

## Programm laden

`<programm-laden></programm-laden>` zeigt das Übersetzen, das Laden in den RAM und das Holen des ersten Befehls. Lade `/wc/mini-prozessor.js` vor `/wc/programm-laden.js`, damit beide denselben Assembler verwenden.

<programm-laden></programm-laden>

---

## Mini-Prozessor

Stark vereinfachter Prozessor mit Befehlszähler, Befehlsregister, Akkumulator und gemeinsamem Speicher für Befehle und Daten. „Schritt“ führt jeweils eine Phase des Befehlszyklus aus (Holen, Dekodieren, Ausführen). Jede Zelle ist 8 Bit breit: 3 Bit Befehl, 5 Bit Adresse. Die Befehle heißen `STOPP`, `LADE`, `ADDIERE`, `SUBTRAHIERE`, `SPEICHERE`, `SPRINGE` und `SPRINGE BEI NULL`. Programm und RAM sind unabhängig voneinander scrollbar. „In RAM laden“ übersetzt das Programm ab Adresse 0. Nach dem letzten ausgeschriebenen Befehl in der Vorlage stehen die Anfangswerte für die Datenzellen. Im Editor beginnt ein Kommentar mit `;`. „Start“ führt die Phasen automatisch nacheinander aus. „Zurücksetzen“ behält eigene Eingaben, „Vorlage wiederherstellen“ lädt das Attribut `speicher` neu.

| Attribute  | Type   | Description |
|------------|--------|-------------|
| `speicher` | String | Zellinhalte, getrennt durch `;` – Befehl mit Adresse oder Zahl 0–255 |
| `zellen`   | Number | Anfangsgröße in Byte (4–32), ohne Angabe mindestens 8 Byte oder die Länge der Vorlage |

**Beispiel:**
```html
<mini-prozessor speicher="LADE 5; ADDIERE 6; SPEICHERE 7; STOPP; 0; 3; 4; 0"></mini-prozessor>
```

<mini-prozessor speicher="LADE 5; ADDIERE 6; SPEICHERE 7; STOPP; 0; 3; 4; 0"></mini-prozessor>

---

## Card Matching

Ein Zuordnungsspiel, bei dem Karten durch Ziehen miteinander verbunden werden. Die Verbindungen können durch Klicken auf das "Klebeband" wieder gelöst werden.

| Attribute | Type   | Description                                                                 |
|-----------|--------|-----------------------------------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands                          |
| `pairs`   | String | JSON-Array mit Kartenpaaren: `[{"blue": "text:...", "orange": "text:..."}]` |

**Format für `pairs`:**
- Text: `"text:Mein Text"`
- Bild: `"image:/pfad/zum/bild.png"`

**Beispiel:**
```html
<card-matching 
  id="matching-demo" 
  pairs='[
    {"blue": "text:Stein", "orange": "text:Rock"},
    {"blue": "text:Papier", "orange": "text:Paper"},
    {"blue": "image:/img/cat.png", "orange": "text:Katze"}
  ]'>
</card-matching>
```

---

## Category Drag

Drag-and-Drop-Spiel zum Zuordnen von Bildern zu Kategorien. Unterstützt bis zu 4 Kategorien und funktioniert auch auf Touch-Geräten.

| Attribute    | Type   | Description                                                           |
|--------------|--------|-----------------------------------------------------------------------|
| `id`         | String | Eindeutiger Bezeichner zum Speichern des Zustands                    |
| `items`      | String | Kommagetrennte Liste: `"bild1.png:kategorie1,bild2.png:kategorie2"`  |
| `categories` | String | Kategorien: `"id1:Label 1,id2:Label 2"`                               |

**Beispiel:**
```html
<category-drag 
  id="drag-demo"
  items="/img/apple.png:fruit,/img/carrot.png:vegetable"
  categories="fruit:Obst,vegetable:Gemüse">
</category-drag>
```

---

## Coin Rows

Zeigt Münzreihen an, die umgedreht werden können (Gold/Silber). Münzen und Reihen können dynamisch hinzugefügt oder entfernt werden.

| Attribute | Type   | Description                                    |
|-----------|--------|------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands |

**Beispiel:**
```html
<coin-rows id="coins-demo"></coin-rows>
```

<coin-rows id="wc-coins-demo"></coin-rows>

---

## Memory Game

Ein klassisches Memory-Spiel mit anpassbaren Bildern oder Standard-Emojis.

| Attribute | Type   | Description                                                                    |
|-----------|--------|--------------------------------------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands                             |
| `pairs`   | Number | Anzahl der Paare (nur für Emoji-Modus, Standard: 8)                           |
| `images`  | String | Kommagetrennte Bildliste: `"/img1.png,/img2.png,..."` (je 2 bilden ein Paar) |

**Beispiel:**
```html
<!-- Mit Emojis (Standard) -->
<memory-game id="memory-emoji" pairs="6"></memory-game>

<!-- Mit eigenen Bildern -->
<memory-game id="memory-custom" images="/img/cat1.png,/img/cat2.png,/img/dog1.png,/img/dog2.png"></memory-game>
```

---

## Pixel Editor

Interaktiver Editor für PBM/PGM/PPM-Bilddateien (Netpbm-Format). Unterstützt P1 (Bitmap), P2 (Graustufen) und P3 (RGB).

| Attribute  | Type   | Description                                             |
|------------|--------|---------------------------------------------------------|
| `id`       | String | Eindeutiger Bezeichner zum Speichern des Zustands      |
| `format`   | String | Bildformat: `"P1"`, `"P2"` oder `"P3"`                  |
| `data`     | String | Initiale Bilddaten im Netpbm-Format                     |
| `readonly` | Flag   | Deaktiviert das Anklicken von Pixeln (nur Anzeige)     |

**Beispiel:**
```html
<pixel-editor id="pixel-p1" format="P1"></pixel-editor>

<pixel-editor id="pixel-preset" data="P1
5 5
0 1 0 1 0
1 0 1 0 1
0 1 0 1 0
1 0 1 0 1
0 1 0 1 0"></pixel-editor>

<!-- Versteckte Header mit --- -->
<pixel-editor id="pixel-hidden" data="P1
5 5
---
0 1 0 1 0
1 0 1 0 1"></pixel-editor>
```

---

## Pixel Magnifier

Vergrößert ein Bild pixelgenau. Nützlich zur Demonstration von Pixelstrukturen.

| Attribute | Type   | Description                        |
|-----------|--------|------------------------------------|
| `src`     | String | Pfad zum zu vergrößernden Bild     |

**Beispiel:**
```html
<pixel-magnifier src="/img/small-icon.png"></pixel-magnifier>
```

---

## Pixel Minifier

Verkleinert ein Bild mit einem Schieberegler von 10% bis 100%.

| Attribute | Type   | Description                        |
|-----------|--------|------------------------------------|
| `src`     | String | Pfad zum zu verkleinernden Bild    |

**Beispiel:**
```html
<pixel-minifier src="/img/large-image.png"></pixel-minifier>
```

---

## Rock Paper Scissors

Schere-Stein-Papier-Brunnen-Spiel gegen den Computer mit optionalem Spielverlauf.

| Attribute       | Type   | Description                                          |
|----------------|--------|------------------------------------------------------|
| `id`           | String | Eindeutiger Bezeichner zum Speichern des Zustands   |
| `spielverlauf` | Flag   | Zeigt Spielverlauf-Panel an, wenn gesetzt           |

**Beispiel:**
```html
<!-- Ohne Spielverlauf -->
<rock-paper-scissors id="rps-simple"></rock-paper-scissors>

<!-- Mit Spielverlauf -->
<rock-paper-scissors id="rps-history" spielverlauf></rock-paper-scissors>
```

<rock-paper-scissors id="wc-rps-demo"></rock-paper-scissors>

---

## Foto-Gitter

Zeigt ein Graustufenbild als Gitter und dazu `bild[zeile][spalte]` für den Bildpunkt unter dem Zeiger. Filter wie „+40“ oder „Invertieren“ lassen sich ausprobieren, samt passendem Java-Code. Die Grauwerte (0 bis 255) stehen zeilenweise im Element.

| Attribute | Type   | Description |
|-----------|--------|-------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands |
| `aufgabe` | String | Aufgabentext |
| `zelle`   | Number | Größte Breite eines Bildpunkts in Pixeln (18–56), Standard `34` |

**Beispiel:**
```html
<foto-gitter id="foto-klein" aufgabe="Finde den hellsten Bildpunkt.">
 64  82 240 240
 72 244 236 236
101 174 236 232
</foto-gitter>
```

<foto-gitter id="wc-foto-gitter" aufgabe="Finde den hellsten Bildpunkt.">
 64  82 240 240
 72 244 236 236
101 174 236 232
</foto-gitter>

---

## KI Punktwolke

Zweidimensionale Punktwolke für die Verfahren des maschinellen Lernens. Im Modus `knn` klassifiziert ein Klick einen Testpunkt und zeigt die k nächsten Nachbarn samt Entscheidungsgrenze; im Modus `kmeans` lässt sich die Clusterbildung Schritt für Schritt verfolgen.

| Attribute     | Type   | Description                                                             |
|---------------|--------|-------------------------------------------------------------------------|
| `id`          | String | Eindeutiger Bezeichner zum Speichern des Zustands                       |
| `modus`       | String | `"knn"` (Standard) oder `"kmeans"`                                      |
| `punkte`      | String | Trainingsdaten: `"x,y,Label;x,y,Label;…"` (Standard: Äpfel und Birnen)   |
| `k`           | Number | Startwert für k (Standard: 3 bzw. 2 bei k-Means)                        |
| `testpunkt`   | String | Vorgesetzter Testpunkt: `"x,y"`                                         |
| `x-label`     | String | Beschriftung der x-Achse (Standard: `"Gewicht (g)"`)                    |
| `y-label`     | String | Beschriftung der y-Achse (Standard: `"Süßigkeit"`)                      |
| `x-min`, `x-max`, `y-min`, `y-max` | Number | Achsenbereich (Standard: automatisch aus den Daten) |
| `hoehe`       | Number | Höhe der Zeichenfläche in Pixeln (Standard: 340)                        |
| `grenze`      | String | `"aus"` blendet die Entscheidungsgrenze anfangs aus                     |
| `normiert`    | Flag   | Startet mit normierten Merkmalen                                        |
| `bearbeitbar` | Flag   | Erlaubt Hinzufügen, Verschieben und Löschen von Trainingspunkten        |

**Beispiel:**
```html
<ki-punktwolke id="knn-demo"></ki-punktwolke>

<ki-punktwolke id="knn-bias" bearbeitbar k="1"></ki-punktwolke>

<ki-punktwolke id="kmeans-demo" modus="kmeans" k="2"></ki-punktwolke>
```

<ki-punktwolke id="wc-knn-demo" bearbeitbar testpunkt="140,6"></ki-punktwolke>

<ki-punktwolke id="wc-kmeans-demo" modus="kmeans" k="2"></ki-punktwolke>

---

## KI Neuron

Zeigt ein einzelnes Neuron oder ein Netz aus drei Schichten. Gewichte, Bias und Eingaben sind einstellbar, die Rechnung lässt sich Schritt für Schritt nachvollziehen. Die Wahrheitstabelle prüft, ob die eingestellten Gewichte eine logische Funktion berechnen.

| Attribute     | Type   | Description                                                        |
|---------------|--------|--------------------------------------------------------------------|
| `modus`       | String | `"neuron"` (Standard) oder `"netz"` (2-3-1 wie im Buch)            |
| `aktivierung` | String | `"sigmoid"` (Standard), `"relu"`, `"stufe"` oder `"keine"` (nur die gewichtete Summe, wie in Lektion 4.1) |
| `gewichte`    | String | Startgewichte des Neurons: `"w1,w2"`                               |
| `bias`        | Number | Start-Bias des Neurons                                             |
| `eingabe`     | String | Startwerte der Eingaben: `"x1,x2"`                                 |
| `ziel`        | String | Zielfunktion für die Wahrheitstabelle: `"und"`, `"oder"`, `"xor"`. Ohne Angabe wird keine Wahrheitstabelle gezeigt. |

**Beispiel:**
```html
<ki-neuron gewichte="4,4" bias="-6" ziel="und"></ki-neuron>

<ki-neuron modus="netz"></ki-neuron>
```

<ki-neuron gewichte="4,4" bias="-6" ziel="und"></ki-neuron>

<ki-neuron modus="netz"></ki-neuron>

---

## KI Bigramm

Tokenisiert einen Korpus, zählt die Bigramme und erzeugt daraus neuen Text. Die Tokenisierung entspricht standardmäßig dem `split(" ")` aus dem Buch — leere Tokens werden sichtbar gemacht.

| Attribute | Type   | Description                                                                    |
|-----------|--------|--------------------------------------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern des Zustands                              |
| `korpus`  | String | Trainingstext (Standard: der Katzen-Korpus aus dem Buch)                        |
| `ansicht` | String | Kommaliste aus `"tokens"`, `"tabelle"`, `"erzeugen"` oder `"alle"` (Standard)   |
| `sauber`  | Flag   | Startet mit abgetrennten Satzzeichen und Kleinschreibung                        |

**Beispiel:**
```html
<ki-bigramm id="tokens-demo" ansicht="tokens"></ki-bigramm>

<ki-bigramm id="bigramm-demo" ansicht="tabelle,erzeugen"></ki-bigramm>
```

<ki-bigramm id="wc-bigramm-demo"></ki-bigramm>

---

## KI Konfusionsmatrix

Zeigt den Zusammenhang zwischen Schwellwert, Konfusionsmatrix und den Kennzahlen Präzision, Spezifität, Sensitivität und Trefferquote. Im Modus `eingabe` dient die Komponente als Rechner für eigene Zahlen.

| Attribute      | Type   | Description                                                             |
|----------------|--------|-------------------------------------------------------------------------|
| `modus`        | String | `"schwelle"` (Standard) oder `"eingabe"`                                |
| `daten`        | String | Beispiele als `"bewertung,label;…"` mit Label `1` (positiv) oder `0`    |
| `schwelle`     | Number | Startwert des Schwellwerts zwischen 0 und 1 (Standard: 0,5)             |
| `werte`        | String | Nur im Modus `eingabe`: Startwerte als `"TP,FP,FN,TN"`                  |
| `positiv-name` | String | Name der positiven Klasse (Standard: `"Spam"`)                          |
| `negativ-name` | String | Name der negativen Klasse (Standard: `"kein Spam"`)                     |
| `einheit`      | String | Bezeichnung der Datenpunkte in den Erklärungen (Standard: `"E-Mails"`)  |

**Beispiel:**
```html
<ki-konfusionsmatrix></ki-konfusionsmatrix>

<ki-konfusionsmatrix modus="eingabe" werte="90,10,10,990"
  positiv-name="krank" negativ-name="gesund" einheit="Personen">
</ki-konfusionsmatrix>
```

<ki-konfusionsmatrix></ki-konfusionsmatrix>

<ki-konfusionsmatrix modus="eingabe" werte="90,10,10,990" positiv-name="krank" negativ-name="gesund" einheit="Personen"></ki-konfusionsmatrix>

---

# OOP-Lernpfad

Die folgenden Komponenten gehören zum Lernpfad Objektorientierte Programmierung. Alle Attributnamen sind deutsch, alle Komponenten funktionieren ohne `id` – mit `id` merken sich diejenigen ihren Zustand, bei denen das sinnvoll ist.

---

## OOP Containerterminal

Ein Portalkran belädt Lkw mit Containern aus drei Stapeln. Nur der oberste Container ist erreichbar, jedes Umsetzen kostet Geld. Gesucht ist der günstigste Ablauf.

| Attribute   | Type    | Description |
|-------------|---------|-------------|
| `id`        | String  | Eindeutiger Bezeichner; speichert das beste Ergebnis und die eigene Aufstellung |
| `stapel`    | String  | Stapel 1 bis 3, getrennt durch `\|`, jeweils von unten nach oben, z. B. `"0815,4711 \| 1234 \| 5005"` |
| `auftrag`   | String  | Reihenfolge, in der die Lkw ihre Container abholen |
| `hoehe`     | Number  | Höchstzahl an Containern je Stapel, Standard `4` |
| `bestwert`  | Number  | günstigste mögliche Kosten (optional) |
| `abspielen` | Boolean | Eingabefeld für Kranbefehle wie `umsetzen(1,3); verladen(1)` |
| `eigene`    | Boolean | Lernende stellen Stapel und Auftrag selbst ein |

**Beispiel:**
```html
<oop-containerterminal id="terminal" stapel="0815,4711,2001 | 1234,3003 | 5005" auftrag="4711,1234,0815" hoehe="4" bestwert="160"></oop-containerterminal>
```

<oop-containerterminal id="wc-containerterminal" stapel="0815,4711,2001 | 1234,3003 | 5005" auftrag="4711,1234,0815" hoehe="4" bestwert="160"></oop-containerterminal>

---

## OOP Dispatch

Zeigt, wie Java einen Methodenaufruf auflöst: Der Compiler prüft am **statischen** Typ, die Laufzeit sucht ab dem **dynamischen** Typ die Klassenhierarchie nach oben. Jeder Schritt wird einzeln ausgelöst und erklärt.

| Attribute  | Type   | Description                                                                                  |
|------------|--------|----------------------------------------------------------------------------------------------|
| `klassen`  | String | Hierarchie als `"Ober: m1, m2 \| Unter < Ober: m1"`. Ein `*` hinter dem Namen macht die Klasse abstrakt |
| `methode`  | String | Vorausgewählte Methode                                                                        |
| `statisch` | String | Vorausgewählter statischer Typ                                                                |
| `objekt`   | String | Vorausgewählter dynamischer Typ (nur nicht-abstrakte Klassen)                                 |

**Beispiel:**
```html
<oop-dispatch klassen="Fahrzeug: maut, mautSumme | Pkw < Fahrzeug | Lkw < Fahrzeug: maut"
  statisch="Fahrzeug" objekt="Lkw" methode="maut"></oop-dispatch>
```

<oop-dispatch id="wc-dispatch" klassen="Fahrzeug*: mautSumme, fahre | Pkw < Fahrzeug: mautSumme | Lkw < Fahrzeug: mautSumme | Motorrad < Fahrzeug"></oop-dispatch>

---

## OOP Sortierung

Sortierverfahren zum Mitmachen: Die Lernenden wählen das nächste zu vergleichende Paar selbst und entscheiden über den Tausch. Quicksort und Mergesort laufen als Vorführung Schritt für Schritt ab. Vergleiche und Bewegungen werden mitgezählt.

| Attribute   | Type   | Description                                                                        |
|-------------|--------|------------------------------------------------------------------------------------|
| `verfahren` | String | `"bubblesort"` (Standard), `"auswahl"`, `"einfuegen"`, `"quicksort"`, `"mergesort"` |
| `werte`     | String | Startfeld als Kommaliste (Standard: `"5,3,8,1,9,2"`)                               |
| `modus`     | String | `"aktiv"` (Standard) oder `"vorfuehrung"`. Quicksort und Mergesort können nur vorführen |

**Beispiel:**
```html
<oop-sortierung verfahren="bubblesort" werte="5,2,4,1,8"></oop-sortierung>

<oop-sortierung verfahren="quicksort" werte="5,2,8,1,9,3,7"></oop-sortierung>
```

<oop-sortierung id="wc-sortierung" verfahren="bubblesort" werte="5,2,4,1,8"></oop-sortierung>

---

## OOP Suchbaum

Binärer Suchbaum zum Anfassen: einfügen, suchen, löschen. Bei der Suche wird der Weg eingefärbt. Im Modus `avl` zeigt die Komponente Balancefaktoren an und protokolliert jede Rotation.

| Attribute | Type   | Description                                             |
|-----------|--------|---------------------------------------------------------|
| `modus`   | String | `"bst"` (Standard) oder `"avl"`                         |
| `werte`   | String | Startwerte als Kommaliste, in Einfügereihenfolge        |

**Beispiel:**
```html
<oop-suchbaum modus="bst" werte="50,30,70,20,40"></oop-suchbaum>

<oop-suchbaum modus="avl" werte="100,90,80"></oop-suchbaum>
```

<oop-suchbaum id="wc-suchbaum" modus="avl" werte="100,90,80"></oop-suchbaum>

---

## OOP Wachstum

Vergleicht Wachstumsfunktionen als Kurven und als Wertetabelle. Der Regler für n zeigt, dass bei kleinen Eingaben die Vorfaktoren entscheiden und erst bei großen die Wachstumsklasse. Schnittpunkte werden automatisch bestimmt.

| Attribute    | Type   | Description                                                                     |
|--------------|--------|---------------------------------------------------------------------------------|
| `funktionen` | String | Bis zu fünf Terme, getrennt durch `\|`. Erlaubt: `n`, `+ - * / ^`, Klammern, `log2()`, `log()`, `ln()`, `sqrt()` |
| `nmax`       | Number | Obergrenze der x-Achse (Standard: 300)                                          |
| `n`          | Number | Startwert des Reglers                                                           |
| `skala`      | String | `"linear"` (Standard) oder `"log"` für eine logarithmische y-Achse              |

**Beispiel:**
```html
<oop-wachstum funktionen="100*n | n^2/2 | 5*n*log2(n)" nmax="400" n="50"></oop-wachstum>
```

<oop-wachstum id="wc-wachstum" funktionen="100*n | n^2/2 | 5*n*log2(n)" nmax="400" n="50"></oop-wachstum>

---

## OOP Objektkarten

Bauplan und Exemplare nebeneinander: Aus einer Klasse lassen sich mehrere Objekte erzeugen, die alle eigene Attributwerte haben. Methodenaufrufe wirken sichtbar nur auf ein Objekt.

| Attribute   | Type   | Description                                                                        |
|-------------|--------|------------------------------------------------------------------------------------|
| `klasse`    | String | Name der Klasse (Standard: `"Auto"`)                                               |
| `attribute` | String | `"name:Typ:Startwert, …"`. Alles außer `String` wird als Zahl behandelt            |
| `methoden`  | String | Aufträge als `"name(p:int) -> attribut = ausdruck"`, Anfragen als `"name():int = ausdruck"`, getrennt durch `\|` |
| `max`       | Number | Höchstzahl gleichzeitiger Objekte (Standard: 4)                                    |

**Beispiel:**
```html
<oop-objektkarten klasse="Auto" attribute="marke:String:VW, tank:int:20"
  methoden="tanken(menge:int) -> tank = tank + menge | gibTank():int = tank"></oop-objektkarten>
```

<oop-objektkarten id="wc-objektkarten" klasse="Auto" attribute="marke:String:VW, tank:int:20" methoden="tanken(menge:int) -> tank = tank + menge | fahren(km:int) -> tank = tank - km | gibTank():int = tank"></oop-objektkarten>

---

## OOP Kapselung

Dieselben Zugriffe auf ein gekapseltes und auf ein offenes Objekt. Die Komponente unterscheidet drei Ausgänge: Compilerfehler, Abweisung durch die Methode und erlaubte Änderung – und zeigt an, ob die **Invariante** des Objekts noch gilt.

| Attribute          | Type   | Description                                                                 |
|--------------------|--------|-----------------------------------------------------------------------------|
| `klasse`           | String | Name der Klasse (Standard: `"Konto"`)                                       |
| `objekt`           | String | Name der Objektvariablen                                                    |
| `attribut`         | String | `"name:Typ:Startwert"`                                                      |
| `invariante`       | String | Bedingung, etwa `"stand >= 0"`. Erlaubt sind `+ - * /`, Vergleiche, `&&`/`und`, `\|\|`/`oder` |
| `invariante-text`  | String | Erklärung der Invariante in Worten                                          |
| `methoden`         | String | `"name(param): attribut = ausdruck : bedingung"`, Anfragen mit `return`, getrennt durch `\|` |
| `versuche`         | String | Anklickbare Zugriffe, getrennt durch `\|`                                    |

**Beispiel:**
```html
<oop-kapselung klasse="Konto" attribut="stand:int:100" invariante="stand >= 0"
  invariante-text="Der Kontostand darf nie negativ werden."></oop-kapselung>
```

<oop-kapselung id="wc-kapselung" klasse="Konto" attribut="stand:int:100"></oop-kapselung>

---

## OOP Klassendiagramm

Klassendiagramm selbst bauen: Die Klassen sind vorgegeben, die Beziehungen müssen aus dem Quelltext erschlossen werden. Die Kästen lassen sich verschieben. Der Quelltext steht **als Inhalt** im Element.

| Attribute | Type   | Description                                                                              |
|-----------|--------|------------------------------------------------------------------------------------------|
| `id`      | String | Eindeutiger Bezeichner zum Speichern von Beziehungen und Positionen                      |
| `klassen` | String | `"Name: attribut:Typ, … \| Name2: …"`                                                    |
| `loesung` | String | Beziehungen, getrennt durch `;`. Assoziation: `"A -> B : bezeichnung : kardVon : kardNach"`, Vererbung: `"A --\|> B"` |
| `aufgabe` | String | Aufgabentext über dem Diagramm                                                           |

Leere Kardinalitäten in der Lösung werden beim Prüfen nicht verlangt.

**Beispiel:**
```html
<oop-klassendiagramm klassen="Kunde: name:String | Konto: nummer:int"
  loesung="Kunde -> Konto : besitzt : 1 : *">
public class Kunde { private Konto[] konten; }
</oop-klassendiagramm>
```

<oop-klassendiagramm id="wc-klassendiagramm" klassen="Kunde: name:String | Konto: nummer:int | Sparkonto: zins:double" loesung="Kunde -> Konto : besitzt : 1 : * ; Sparkonto --|> Konto">
public class Kunde {
    private String name;
    private Konto[] konten;
}
public class Sparkonto extends Konto {
    private double zins;
}
</oop-klassendiagramm>

---

## OOP Wertetabelle

Ablaufverfolgung von Hand: Die Lernenden füllen die Wertetabelle zu einem Programmstück aus und bekommen zellengenaue Rückmeldung. Der Quelltext steht **als Inhalt** im Element.

| Attribute        | Type   | Description                                                                |
|------------------|--------|----------------------------------------------------------------------------|
| `id`             | String | Eindeutiger Bezeichner zum Speichern der Eingaben                          |
| `spalten`        | String | Spaltenköpfe, getrennt durch `\|`                                          |
| `loesung`        | String | Zeilen getrennt durch `;`, Zellen durch `\|`. Leere Zelle heißt „bleibt leer“ |
| `zeilen`         | String | `"fest"` (Standard) oder `"frei"` – dann bestimmen die Lernenden die Zeilenzahl selbst |
| `aufgabe`        | String | Aufgabentext                                                               |
| `loesung-zeigen` | String | `"ja"` blendet einen Knopf ein, der die Lösung einträgt                     |

Beim Vergleich sind Leerzeichen, Groß-/Kleinschreibung und Komma statt Punkt egal.

**Beispiel:**
```html
<oop-wertetabelle spalten="i | summe" loesung="1|1; 2|3; 3|6">
int summe = 0;
for (int i = 1; i &lt;= 3; i++) { summe = summe + i; }
</oop-wertetabelle>
```

<oop-wertetabelle id="wc-wertetabelle" spalten="i | summe | Ausgabe" loesung="1|1|; 2|3|; 3|6|6">
int summe = 0;
for (int i = 1; i &lt;= 3; i++) {
    summe = summe + i;
}
IO.println(summe);
</oop-wertetabelle>

---

## OOP Wahrheitstabelle

Wahrheitstabelle zum Ausfüllen. Die letzte Spalte zeigt, welche Variablen Java wegen der **verkürzten Auswertung** gar nicht erst ansieht.

| Attribute     | Type   | Description                                                            |
|---------------|--------|------------------------------------------------------------------------|
| `id`          | String | Eindeutiger Bezeichner zum Speichern der Eingaben                      |
| `ausdruck`    | String | Boolescher Ausdruck mit `&&`/`und`, `\|\|`/`oder`, `!`/`nicht`, Klammern |
| `variablen`   | String | Reihenfolge der Spalten; ohne Angabe aus dem Ausdruck abgeleitet       |
| `modus`       | String | `"ausfuellen"` (Standard) oder `"zeigen"`                              |
| `kurzschluss` | String | `"ja"` (Standard) blendet die Spalte zur verkürzten Auswertung ein     |
| `aufgabe`     | String | Aufgabentext                                                           |

**Beispiel:**
```html
<oop-wahrheitstabelle ausdruck="a && (b || !c)"></oop-wahrheitstabelle>

<oop-wahrheitstabelle ausdruck="kino oder joggen" modus="zeigen" kurzschluss="nein"></oop-wahrheitstabelle>
```

<oop-wahrheitstabelle id="wc-wahrheitstabelle" ausdruck="a && (b || !c)"></oop-wahrheitstabelle>

---

## OOP Aufrufbaum

Der Aufrufbaum einer rekursiven Methode. Er zeigt, wie viele Aufrufe entstehen, wie tief der Kellerstapel wird und welche Teilaufrufe mehrfach berechnet werden.

| Attribute   | Type   | Description                                                              |
|-------------|--------|--------------------------------------------------------------------------|
| `verfahren` | String | `"fib"` (Standard), `"fakultaet"`, `"summe"`, `"hanoi"`                  |
| `argument`  | Number | Startwert für n; wird auf den sinnvollen Bereich des Verfahrens begrenzt |
| `mehrfach`  | String | `"nein"` schaltet die Hervorhebung mehrfach berechneter Aufrufe ab       |

**Beispiel:**
```html
<oop-aufrufbaum verfahren="fib" argument="5"></oop-aufrufbaum>
```

<oop-aufrufbaum id="wc-aufrufbaum" verfahren="fib" argument="5"></oop-aufrufbaum>

---

## OOP Stapel und Warteschlange

Stapel und Warteschlange mit den Methodennamen der Abiturklassen (`push`/`pop`/`top` bzw. `enqueue`/`dequeue`/`front`). Ist `folge` gesetzt, entsteht eine Vorhersageaufgabe: erst die erwartete Ausgabe notieren, dann ablaufen lassen.

| Attribute | Type   | Description                                                          |
|-----------|--------|----------------------------------------------------------------------|
| `modus`   | String | `"stapel"` (Standard) oder `"schlange"`                              |
| `inhalt`  | String | Startinhalt als Kommaliste, vom ältesten zum jüngsten Element        |
| `folge`   | String | Operationsfolge für den Vorhersagemodus, getrennt durch `;`. Zeichenketten wie in Java in Anführungszeichen (`push("Anna")`), das Attribut deshalb in einfache Anführungszeichen setzen |

**Beispiel:**
```html
<oop-stapel-schlange modus="stapel" folge='push("A"); push("B"); top(); pop(); isEmpty()'></oop-stapel-schlange>

<oop-stapel-schlange modus="schlange" inhalt="A,B"></oop-stapel-schlange>
```

<oop-stapel-schlange id="wc-stapel" modus="stapel" folge='push("Anna"); push("Ben"); top(); pop(); push("Cem"); top(); isEmpty()'></oop-stapel-schlange>

---

## OOP Rangierbahnhof

Gleisbild zur Knobelaufgabe „Rangierbahnhof“: Einfahrgleis und Ausfahrgleis (Schlangen) und ein Stumpfgleis als Abstellgleis (Stapel). Mit **A** kommt der vorderste Wagen des Einfahrgleises aufs Abstellgleis, mit **Z** der vordere Wagen des Abstellgleises ans Ausfahrgleis. Die Komponente markiert den nächsten gesuchten Wagen, zu früh ausgefahrene Wagen und Sackgassen.

| Attribute | Type    | Description                                                         |
|-----------|---------|---------------------------------------------------------------------|
| `zug`     | String  | Wagen auf dem Einfahrgleis, vorne zuerst: die Zahlen 1 bis n (n ≤ 8) je einmal. Standard: `3,1,2,5,4` |
| `eigene`  | Boolean | Eingabefeld, in dem Lernende eine eigene Reihenfolge einstellen     |

**Beispiel:**
```html
<oop-rangierbahnhof zug="3,1,2,5,4" eigene></oop-rangierbahnhof>
```

<oop-rangierbahnhof zug="2,3,1"></oop-rangierbahnhof>

---

## OOP Leihladen

Ausleihen, Vormerken und Zurückgeben zur Knobelaufgabe „Leihladen“: Gegenstände mit Ausleiher und Vormerkungen (in Reihenfolge), Mitglieder mit höchstens drei Gegenständen und ihren Rückgaben (zuletzt oben). Bei einer Rückgabe bekommt das erste vorgemerkte Mitglied den Gegenstand, das noch ausleihen darf; die Meldung erklärt, wer übersprungen wurde. Die Startlage ist fest und entspricht `Main` auf der Aufgabenseite. Keine Attribute.

**Beispiel:**
```html
<oop-leihladen></oop-leihladen>
```

<oop-leihladen></oop-leihladen>

---

## OOP Kartenspiel

Ablegespiel zur Knobelaufgabe „Kartenspiel reihum“, von Hand gespielt. Links der Tisch mit Sitzordnung, Spielrichtung und beiden Stapeln, rechts die Belegung von `reihe` (Schlange), `ablagestapel` und `nachziehstapel` (Stapel, aufdeckbar). Eine 7 kehrt die Richtung um wie `kehreUm()`, ein leerer Nachziehstapel wird wie `mischeNach()` aufgefüllt. Die Startlage ist fest und entspricht Teil b) der Aufgabe. Keine Attribute.

**Beispiel:**
```html
<oop-kartenspiel></oop-kartenspiel>
```

<oop-kartenspiel></oop-kartenspiel>

---

## OOP Testfälle

Testfälle auswählen statt raten. Nach dem Ausführen zeigt die Komponente, welche Tests fehlschlagen, welche Äquivalenzklassen abgedeckt sind und ob Grenzwerte dabei waren. Der Quelltext steht **als Inhalt** im Element.

| Attribute        | Type   | Description                                                                  |
|------------------|--------|------------------------------------------------------------------------------|
| `id`             | String | Eindeutiger Bezeichner zum Speichern der Auswahl                             |
| `faelle`         | String | Fälle getrennt durch `;`, Felder durch `\|`: `eingabe \| erwartet \| tatsächlich \| klasse \| grenzwert` |
| `spezifikation`  | String | Beschreibung der Methode                                                     |
| `aufgabe`        | String | Aufgabentext                                                                 |

Ein Fall deckt den Fehler auf, wenn `erwartet` und `tatsächlich` sich unterscheiden. `grenzwert` ist `ja` oder `nein`.

**Beispiel:**
```html
<oop-testfaelle faelle="5 | true | true | positiv | nein; 0 | false | true | null | ja"
  spezifikation="istPositiv(n) liefert true, wenn n größer als 0 ist."></oop-testfaelle>
```

<oop-testfaelle id="wc-testfaelle" spezifikation="istPositiv(n) liefert true, wenn n größer als 0 ist." faelle="5 | true | true | positiv | nein; 1 | true | true | positiv | ja; 0 | false | true | null | ja; -3 | false | false | negativ | nein"></oop-testfaelle>

---

## OOP Nebenläufigkeit

Zwei Fäden, eine gemeinsame Variable. Die Lernenden verschränken die Schritte selbst und erzeugen die Wettlaufsituation, statt sie erklärt zu bekommen. Ein Schalter sichert den kritischen Abschnitt ab.

| Attribute       | Type   | Description                                                                |
|-----------------|--------|----------------------------------------------------------------------------|
| `variable`      | String | Name der gemeinsamen Variablen (Standard: `"zaehler"`)                     |
| `start`         | Number | Startwert                                                                  |
| `faden-a`       | String | Schritte, getrennt durch `;`: `lies`, `+1`, `-1`, `schreib`, `sperre`, `entsperre` |
| `faden-b`       | String | dito                                                                       |
| `name-a`        | String | Beschriftung des ersten Fadens                                             |
| `name-b`        | String | Beschriftung des zweiten Fadens                                            |
| `ziel`          | Number | Gesuchtes Endergebnis; ohne Angabe wird nur das Ergebnis gemeldet          |
| `schalter-text` | String | Beschriftung des Absicherungsschalters                                     |
| `aufgabe`       | String | Aufgabentext                                                               |

**Beispiel:**
```html
<oop-nebenlaeufig variable="stand" start="0" ziel="1"
  faden-a="lies; +1; schreib" faden-b="lies; +1; schreib"></oop-nebenlaeufig>
```

<oop-nebenlaeufig id="wc-nebenlaeufig" variable="stand" start="0" ziel="1" faden-a="lies; +1; schreib" faden-b="lies; +1; schreib"></oop-nebenlaeufig>

---

## KI-Entscheidungsbaum

Aus einer Tabelle entsteht Frage für Frage ein Entscheidungsbaum. Die Fragen wählt man selbst oder lässt die Maschine suchen. Der fertige Baum lässt sich mit Testdaten prüfen und befragen.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel` | Überschrift | `Entscheidungsbaum bauen` |
| `daten` | Trainingsdaten. Zeilen durch `;`, Werte durch `,` getrennt. Die erste Zeile enthält die Überschriften, die letzte Spalte die Antwort. | – |
| `testdaten` | Testdaten im selben Format, aber ohne Überschriften | – |
| `namen` | Die erste Spalte ist ein Name und kein Merkmal. | aus |
| `automatik` | Die Maschine darf Fragen suchen. | aus |
| `eigene-daten` | zeigt ein Feld für eigene Tabellen | aus |

Höchstens 200 Zeilen, 8 Merkmale und 6 verschiedene Antworten.

**Beispiel:**

```md
<ki-entscheidungsbaum id="wc-ki-entscheidungsbaum" titel="Fahrrad oder Bus?" daten="Regen,Strecke (km),Antwort;nein,2,Fahrrad;ja,3,Bus;nein,12,Bus;nein,5,Fahrrad;ja,1,Fahrrad;nein,9,Bus" testdaten="nein,4,Fahrrad;ja,6,Bus" automatik></ki-entscheidungsbaum>
```

<ki-entscheidungsbaum id="wc-ki-entscheidungsbaum" titel="Fahrrad oder Bus?" daten="Regen,Strecke (km),Antwort;nein,2,Fahrrad;ja,3,Bus;nein,12,Bus;nein,5,Fahrrad;ja,1,Fahrrad;nein,9,Bus" testdaten="nein,4,Fahrrad;ja,6,Bus" automatik></ki-entscheidungsbaum>

---

## KI-NIM

Das Spiel NIM gegen eine Maschine, die mit Bechern und Perlen durch Belohnung und Bestrafung lernt.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel` | Überschrift | `NIM gegen die lernende Maschine` |
| `hoelzer` | Hölzer zu Beginn | `10` |
| `max-zug` | größter erlaubter Zug: `2` oder `3` | `3` |
| `letzter` | Wer das letzte Holz nimmt, `gewinnt` oder `verliert`. | `gewinnt` |
| `perlen` | Perlen je Zug am Anfang | `4` |
| `startwert` | bestimmt den Zufall | – |
| `belohnung`, `bestrafung` | Perlen, die dazukommen oder verschwinden | `1` |
| `gegner` | Trainingsgegner: `selbst`, `zufall` oder `perfekt` | `selbst` |
| `ohne-training` | Die Maschine lernt nicht und zieht zufällig. | aus |

**Beispiel:**

```md
<ki-nim id="wc-ki-nim" titel="NIM mit 8 Hölzern" hoelzer="8"></ki-nim>
```

<ki-nim id="wc-ki-nim" titel="NIM mit 8 Hölzern" hoelzer="8"></ki-nim>

---

## KI-Q-Lernen

Eine Figur lernt in einer Gitterwelt durch Belohnung (Q-Lernen). Sichtbar sind die Q-Tabelle, die vorgerechnete Aktualisierung nach jedem Schritt, der beste Weg als Pfeile und die Summe der Belohnungen je Episode. Der Zufall ist über den Startwert wiederholbar und stimmt mit `java.util.Random` überein: Ein Java-Programm mit derselben Regel und derselben Reihenfolge der Zufallszahlen liefert dieselbe Tabelle.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel`, `aufgabe` | Überschrift und Aufgabentext | `Eine Figur lernt ihren Weg`, – |
| `welt` | Zeilen von oben nach unten, getrennt durch `/`. Höchstens 6 Zeilen und 8 Spalten, genau ein `S` | `...Z/.#.F/S...` |
| `aktionen` | erlaubte Aktionen und ihre Reihenfolge | `hoch,rechts,runter,links` |
| `schritt`, `ziel`, `klein`, `falle`, `bonus` | Belohnungen der Feldarten | `-1`, `10`, `3`, `-10`, `2` |
| `lernrate`, `abzinsung`, `erkundungsrate` | Einstellungen am Anfang, 0 bis 1 | `0.5`, `0.9`, `0.2` |
| `startwert` | Startwert für den Zufall | `1` |
| `ansicht` | sichtbare Teile, durch Komma getrennt: `steuern`, `schritt`, `episoden`, `tabelle`, `rechnung`, `verlauf`, `einstellungen` | alle |
| `rechnen` | Lernende berechnen jeden neuen Q-Wert zuerst selbst (abschaltbar) | aus |
| `bearbeitbar` | Welt und Belohnungen lassen sich verändern | aus |

| Zeichen | Feld |
| --- | --- |
| `S` | Start |
| `.` | frei |
| `#` | Hindernis |
| `Z` | Ziel (Ende) |
| `z` | kleines Ziel (Ende) |
| `F` | Falle (Ende) |
| `B` | Bonus (kein Ende) |

Die Belohnung hängt nur vom Feld ab, auf dem die Figur nach der Aktion steht. Nach 100 Schritten wird eine Episode abgebrochen.

**Beispiel:**

```html
<ki-q-lernen id="meine-seite-flur" welt="S..Z" aktionen="rechts,links" rechnen ansicht="steuern,tabelle,rechnung" titel="Der Flur"></ki-q-lernen>
```

<ki-q-lernen id="wc-ki-q-lernen-demo"></ki-q-lernen>

---

## KI-Trainingslabor

Ein kleines neuronales Netz lernt aus Tabellendaten. Merkmale, Netzgröße, Lernrate und Durchläufe lassen sich verändern, Trainings- und Testergebnis stehen nebeneinander. Das Versuchsprotokoll lässt sich kopieren. Gleiche Einstellungen und gleicher Startwert liefern immer dasselbe Ergebnis.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel` | Überschrift | `Trainingslabor` |
| `datensatz` | `songs`, `pflanzen`, `wetter` oder `baelle` | `songs` |
| `daten` | eigener Datensatz: Zeilen durch `;`, Werte durch `,` getrennt, zuerst die Überschriften, letzte Spalte Klasse | – |
| `daten-name` | Name des eigenen Datensatzes | `Daten dieser Aufgabe` |
| `merkmale` | Nummern der anfangs gewählten Merkmale, etwa `1,3` | – |
| `schichten` | Zwischenschichten, 0 bis 3 | – |
| `neuronen` | Neuronen je Schicht: 2, 4, 8 oder 16 | – |
| `lernrate` | 0.001 bis 1 | – |
| `startwert` | bestimmt Anfangsgewichte und Aufteilung der Daten | `1` |
| `testanteil` | Anteil der Testdaten in Prozent, 10 bis 60 | `30` |
| `auswahl` | Der Datensatz lässt sich im Werkzeug wechseln. | aus |
| `eigene-daten` | zeigt ein Feld für eigene Tabellen | aus |

**Beispiel:**

```md
<ki-trainingslabor id="wc-ki-trainingslabor" datensatz="wetter" schichten="1" neuronen="4" auswahl></ki-trainingslabor>
```

<ki-trainingslabor id="wc-ki-trainingslabor" datensatz="wetter" schichten="1" neuronen="4" auswahl></ki-trainingslabor>

---

## Krypto-Schlüsseltausch

Alice und Bob verständigen sich Schritt für Schritt über eine Leitung, an der Eve mithört. Vor jedem wichtigen Schritt steht eine Frage, erst danach zeigt sich, was Eve weiß. Beim Schlüsselaustausch lassen sich die geheimen Farben oder Zahlen selbst wählen.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel` | Überschrift | `Was sieht Eve?` |
| `szenario` | ein oder mehrere Szenarien, durch Komma getrennt. Bei mehreren erscheint eine Auswahl. | alle |

| Szenario | Inhalt |
| --- | --- |
| `symmetrisch` | Der Schlüssel wird offen mitgeschickt. |
| `farben` | Schlüsselaustausch nach Diffie und Hellman als Farbmodell |
| `zahlen` | derselbe Austausch mit g = 5 und p = 23 |
| `asymmetrisch` | öffentlicher und privater Schlüssel |
| `hybrid` | Sitzungsschlüssel für ein großes Video |
| `mitte` | Eve greift als Mann in der Mitte ein. |

**Beispiel:**

```html
<krypto-schluesseltausch id="meine-seite-austausch" szenario="farben,zahlen" titel="Ein Geheimnis vor aller Augen"></krypto-schluesseltausch>
```

<krypto-schluesseltausch id="wc-krypto-schluesseltausch-demo"></krypto-schluesseltausch>

---

## Krypto-Werkbank

Ver- und entschlüsselt Texte mit einfachen Verfahren: Caesar, Buchstabentausch (monoalphabetisch), Vigenère und XOR (auch als Einmalschlüssel). Zählt Häufigkeiten im Geheimtext und probiert beim Caesar-Verfahren alle Schlüssel durch. Nur zum Lernen, nicht für echte Daten.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `id` | fester Name zum Speichern des Stands | – |
| `titel` | Überschrift | `Krypto-Werkbank` |
| `verfahren` | erlaubte Verfahren, durch Komma getrennt: `caesar`, `mono`, `vigenere`, `xor`. Das erste ist ausgewählt. | alle |
| `richtung` | `verschluesseln` oder `entschluesseln` | `verschluesseln` |
| `text` | Text am Anfang; bei `xor` zum Entschlüsseln hexadezimal | `TREFFEN UM ACHT` |
| `schluessel` | Schlüssel für das erste Verfahren: Zahl von 0 bis 25 (`caesar`), 26 Buchstaben, Punkt für „offen“ (`mono`), Wort (`vigenere`), Hexadezimalzahlen (`xor`) | je nach Verfahren |
| `werkzeuge` | `haeufigkeiten`, `durchprobieren` oder leer | beide |

„Durchprobieren“ erscheint nur beim Entschlüsseln mit Caesar.

**Beispiel:**

```html
<krypto-werkbank id="meine-seite-caesar" verfahren="caesar" richtung="entschluesseln" text="WUHIIHQ XP DFKW" schluessel="0" titel="Knacke den Geheimtext"></krypto-werkbank>
```

<krypto-werkbank id="wc-krypto-werkbank-demo"></krypto-werkbank>

---

## Netz-Simulator

Zwei oder mehr Clients und ein Server tauschen Nachrichten nach einem Protokoll aus. Der Verlauf erscheint als Sequenzdiagramm und als Text. Störungen lassen sich einschalten: Nachrichten verspäten, verlieren oder unerlaubt senden. Mit `id` bleibt der Stand gespeichert.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `titel` | Überschrift | `Netz-Simulator` |
| `aufgabe` | Text unter der Überschrift | – |
| `protokoll` | `spiel` (Schere, Stein, Papier ohne Fehlermeldungen), `spiel-fehler` (mit Fehlermeldungen), `raten`, `chat`, `echo` oder `eigen` | `spiel` |
| `clients` | Namen der Clients, durch Komma getrennt, höchstens vier | `Ada, Ben` |
| `stoerungen` | welche Schalter angeboten werden: `verspaetet`, `verloren`, `unerlaubt` oder `keine` | alle drei |
| `an` | welche Schalter am Anfang an sind | – |
| `geheim` | Geheimzahl bei `raten` | `37` |
| `quelle` | bei `eigen`: die `id` eines `protokoll-pruefer`, dessen Regeln gelten | – |
| `start`, `ende` | bei `eigen`: Startzustand und Endzustände | `NEU`, `BEENDET` |

Bei `eigen` bestimmt die Spalte Antwort auch den Empfänger: `TEXT` geht an den Absender, `andere: TEXT` an alle anderen, `alle: TEXT` an alle verbundenen Clients. Mehrere Antworten trennt `+`. Das Wort `ich` wird durch den Namen des Absenders ersetzt.

```html
<netz-simulator id="wc-netz-simulator" protokoll="spiel-fehler" clients="Ada, Ben" titel="Schere, Stein, Papier"></netz-simulator>
```

<netz-simulator id="wc-netz-simulator" protokoll="spiel-fehler" clients="Ada, Ben" titel="Schere, Stein, Papier"></netz-simulator>

---

## Prompt-Baukasten

Fünf Bausteine (Ziel, Vorgaben, Beispiele, Einschränkungen, Ausgabeform) füllen, zu einem Prompt zusammensetzen und kopieren. Es gibt **keine Verbindung zu einem Chatbot**. Die Hinweise prüfen nur, ob Felder leer sind, ob noch eine Lücke `___` darin steht und ob es mindestens zwei Zeilen mit Beispielen gibt. Das steht auch in der Komponente. Den Inhalt beurteilen die Lernenden mit der Liste „Das prüfst du selbst“.

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Eindeutiger Bezeichner zum Speichern des Stands |
| `aufgabe` | String | Aufgabentext über dem Baukasten |
| `ziel`, `vorgaben`, `beispiele`, `einschraenkungen`, `ausgabeform` | String | Starttext des Bausteins; mehrere Zeilen mit ` \| ` trennen (Standard: leer) |
| `vorschlaege-<baustein>` | String | Eigene Textbausteine für die Plus-Knöpfe, getrennt durch ` \| ` |
| `frage-<baustein>` | String | Eigene Leitfrage unter dem Namen des Bausteins |
| `selbstcheck` | String | Eigene Punkte für „Das prüfst du selbst“, getrennt durch ` \| ` |

Der Trennstrich braucht auf beiden Seiten ein Leerzeichen. Eine Lücke schreibst du als `___`; sie wird beim Einfügen gleich markiert.

**Beispiel:**
```html
<prompt-baukasten id="mein-baukasten" aufgabe="Vervollständige den Prompt."
  ziel="Schreibe eine Java-Methode, die das größere von zwei Ergebnissen liefert."
  vorgaben="Der Methodenkopf lautet: int maximum(int pA, int pB)"></prompt-baukasten>
```

<prompt-baukasten id="wc-prompt-baukasten" aufgabe="Vervollständige den Prompt." ziel="Schreibe eine Java-Methode, die das größere von zwei Ergebnissen liefert." vorgaben="Der Methodenkopf lautet: int maximum(int pA, int pB)"></prompt-baukasten>

---

## Protokoll-Prüfer

Lernende tragen Regeln in eine Tabelle ein: Zustand, Nachricht, Antwort, Folgezustand. Die Komponente zeigt Lücken, mehrdeutige Regeln, Sackgassen und nie erreichte Zustände und spielt Testabläufe durch. Regeln lassen sich als Text kopieren und einfügen. Mit `id` bleibt der Stand gespeichert.

| Attribut | Bedeutung | Standard |
| --- | --- | --- |
| `titel` | Überschrift | `Protokoll-Prüfer` |
| `aufgabe` | Text unter der Überschrift | – |
| `regeln` | vorgegebene Regeln: Spalten mit `\|`, Regeln mit `;;` getrennt | eine leere Regel |
| `nachrichten` | Nachrichten und Ereignisse, die in jedem Zustand geprüft werden, mit `;` getrennt | alle aus den Regeln |
| `tests` | vorgegebene Testabläufe: `Name: A > B > C`, mit `;;` getrennt | – |
| `start` | Startzustand | `NEU` |
| `ende` | Endzustände, mit Komma getrennt | `BEENDET` |

`GROSS` steht wörtlich da, `klein` ist ein Platzhalter für ein Wort, `text...` am Ende nimmt den ganzen Rest auf. Ereignisse auf dem Server stehen in eckigen Klammern. `*` steht für jeden anderen Zustand oder jede andere Nachricht, `GLEICH` lässt den Zustand unverändert. Genaue Regeln gehen vor.

```html
<protokoll-pruefer id="wc-protokoll-pruefer" titel="Ein Türschloss" nachrichten="KARTE nummer; ZU" regeln="NEU | KARTE nummer | OFFEN | OFFEN ;; OFFEN | ZU | TSCHUESS | BEENDET" tests="Rein und raus: KARTE 7 > ZU ;; Ohne Karte: ZU"></protokoll-pruefer>
```

<protokoll-pruefer id="wc-protokoll-pruefer" titel="Ein Türschloss" nachrichten="KARTE nummer; ZU" regeln="NEU | KARTE nummer | OFFEN | OFFEN ;; OFFEN | ZU | TSCHUESS | BEENDET" tests="Rein und raus: KARTE 7 > ZU ;; Ohne Karte: ZU"></protokoll-pruefer>

---

## Graph-Labor

Einen Graphen zeichnen und bearbeiten, ungerichtet oder gerichtet, mit oder ohne Gewichte. Adjazenzmatrix und Adjazenzliste laufen mit. Breitensuche, Tiefensuche und Dijkstra laufen schrittweise, mit sichtbarer Schlange, sichtbarem Stapel oder Entfernungstabelle. Mit **Vorhersagen** ist dieser Speicher verdeckt, und die Lernenden sagen den nächsten Knoten voraus.

**Reihenfolge:** Nachbarn werden immer **alphabetisch** besucht. Haben bei Dijkstra mehrere offene Knoten dieselbe Entfernung, kommt der alphabetisch erste zuerst. Bei gerichteten Graphen zählen nur die ausgehenden Kanten. Gewichte sind Zahlen von 0 bis 9999; negative werden abgelehnt.

**Bedienung per Tastatur:** Knoten (und Kanten beim Löschen und Verbinden) sind mit Tab erreichbar. Enter wählt aus, die Pfeiltasten verschieben, Entf löscht einen Knoten.

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Eindeutiger Bezeichner zum Speichern des Stands |
| `aufgabe` | String | Aufgabentext über der Zeichnung |
| `knoten` | String | Startknoten `Name x y`, getrennt durch `;`. x und y von 0 bis 100. Namen haben 1 bis 8 Buchstaben oder Ziffern; höchstens 14 Knoten |
| `kanten` | String | Startkanten `A-B 6`, getrennt durch `;`. Ohne Zahl ist das Gewicht 1. Bei `gerichtet` zeigt der Pfeil von A nach B |
| `gerichtet`, `gewichtet` | Schalter | Art des Startgraphen |
| `funktionen` | String | Was sichtbar ist, mit Komma getrennt: `bearbeiten`, `art` (gerichtet/gewichtet umschalten), `matrix`, `liste`, `breitensuche`, `tiefensuche`, `dijkstra`, `vorhersage`. Standard: alles. Leer: nur die Zeichnung |
| `start` | String | Startknoten der Verfahren (Standard: der alphabetisch erste) |
| `algorithmus` | String | Verfahren, das zuerst ausgewählt ist |
| `verdeckt` | Schalter | Matrix und Liste sind anfangs zugeklappt |
| `soll` | String | Zielgraph wie bei `kanten`; einzelne Knoten ohne Kante stehen allein. Zeigt den Knopf „Prüfen“ |

**Beispiel:**
```html
<graph-labor id="mein-graph" gewichtet start="A" algorithmus="dijkstra" knoten="A 5 50; B 50 5; C 50 95; D 95 50" kanten="A-B 4; A-C 1; B-C 2; B-D 5; C-D 8"></graph-labor>
```

<graph-labor id="wc-graph-labor" gewichtet start="A" algorithmus="dijkstra" knoten="A 5 50; B 50 5; C 50 95; D 95 50" kanten="A-B 4; A-C 1; B-C 2; B-D 5; C-D 8"></graph-labor>

---

## Automat-Labor

Endliche Automaten (DEA, NEA) und Kellerautomaten zeichnen, als Tabelle ansehen, Schritt für Schritt ausführen und gegen Testwörter prüfen. Bei NEAs und Kellerautomaten werden alle Wege gleichzeitig verfolgt. Der Stand wird nach der ersten Eingabe gespeichert.

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Eindeutiger Bezeichner zum Speichern des Stands |
| `typ` | String | `dea` (Standard), `nea` oder `ka` |
| `zustaende` | String | Zustände, getrennt durch Leerzeichen: `>` davor heißt Startzustand, `*` dahinter Endzustand, `@x,y` legt die Lage fest |
| `uebergaenge` | String | Übergänge, getrennt durch `;`: `z0 ab z1` (von, Zeichen, nach). Kellerautomat: `z0 a,#/A# z0`, das linke Zeichen liegt danach oben |
| `alphabet` | String | Eingabezeichen hintereinander, zum Beispiel `ab` |
| `kelleralphabet` | String | Kellerzeichen hintereinander, zum Beispiel `#A` |
| `tests` | String | Testwörter mit Erwartung: `ab:ja; ε:nein` |
| `wort` | String | Voreingestelltes Wort für den Lauf |
| `titel` | String | Überschrift |
| `aufgabe` | String | Aufgabentext darüber |
| `nur` | String | Sichtbare Teile, getrennt durch Leerzeichen: `diagramm tabelle lauf tests` (Standard: alle) |
| `max-zustaende` | Number | Höchstzahl der Zustände, etwa für „möglichst wenige Zustände“ |
| `fest` | Flag | Der Automat lässt sich nicht verändern |
| `frei` | Flag | Das Alphabet lässt sich ändern |

**Beispiel:**
```html
<automat-labor id="mein-automat-labor" titel="Endet auf a" alphabet="ab"
  zustaende=">z0@0,0 z1*@160,0" uebergaenge="z0 a z1; z0 b z0; z1 a z1; z1 b z0"
  tests="ε:nein; a:ja; ab:nein; ba:ja" wort="ba"></automat-labor>
```

<automat-labor id="wc-automat-labor" titel="Endet auf a" alphabet="ab" zustaende=">z0@0,0 z1*@160,0" uebergaenge="z0 a z1; z0 b z0; z1 a z1; z1 b z0" tests="ε:nein; a:ja; ab:nein; ba:ja" wort="ba"></automat-labor>

---

## Grammatik-Ableitung

Regeln einer Grammatik nacheinander anwenden und dabei Ableitung und Ableitungsbaum sehen. Auf Wunsch schreiben die Lernenden eigene Regeln und prüfen sie mit Testwörtern. Links steht immer genau ein Nichtterminal.

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Eindeutiger Bezeichner zum Speichern des Stands |
| `regeln` | String | Regeln, getrennt durch `;`: `S → aS \| ε; A → a`. Große Buchstaben sind Nichtterminale. Kommen Namen in spitzen Klammern vor (`<Satz>`), sind nur sie Nichtterminale. `_` steht für ein Leerzeichen |
| `start` | String | Startsymbol (Standard: linke Seite der ersten Regel) |
| `ziel` | String | Wort, das abgeleitet werden soll |
| `tests` | String | Testwörter mit Erwartung: `ab:ja; ε:nein` |
| `verlangt` | String | Verlangte Form: `rechtsregulaer`, `linksregulaer` oder `regulaer` |
| `woerter` | Number | Zeigt alle Wörter bis zu dieser Länge (höchstens 10) |
| `nur` | String | Sichtbare Teile: `ableitung baum` (Standard: beide) |
| `titel` | String | Überschrift |
| `aufgabe` | String | Aufgabentext darüber |
| `aendern` | Flag | Die Regeln lassen sich bearbeiten |
| `form-zeigen` | Flag | Zeigt, ob die Grammatik rechtsregulär, linksregulär oder keines davon ist |

**Beispiel:**
```html
<grammatik-ableitung id="mein-grammatik-ableitung" titel="Gleich viele a und b"
  regeln="S → aSb | ε" ziel="aabb"></grammatik-ableitung>
```

<grammatik-ableitung id="wc-grammatik-ableitung" titel="Gleich viele a und b" regeln="S → aSb | ε" ziel="aabb"></grammatik-ableitung>

---

## Regex-Tester

Einen regulären Ausdruck gegen Beispielwörter prüfen, in der Schreibweise des Unterrichts oder in Java. Geprüft wird immer das **ganze** Wort. Der Ausdruck wird als Automat ausgewertet, deshalb kann kein Ausdruck den Browser einfrieren.

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Eindeutiger Bezeichner zum Speichern des Stands |
| `ausdruck` | String | Regulärer Ausdruck am Anfang |
| `schreibweise` | String | `unterricht` (Standard, der Punkt steht für sich selbst) oder `java` |
| `tests` | String | Testwörter mit Erwartung: `ab:ja; ε:nein` |
| `titel` | String | Überschrift |
| `aufgabe` | String | Aufgabentext darüber |
| `fest` | Flag | Der Ausdruck lässt sich nicht verändern |
| `wechsel` | Flag | Zwischen beiden Schreibweisen umschalten |

**Beispiel:**
```html
<regex-tester id="mein-regex-tester" titel="Beliebig viele a, dann b"
  ausdruck="a*b" tests="b:ja; aab:ja; ε:nein; aba:nein"></regex-tester>
```

<regex-tester id="wc-regex-tester" titel="Beliebig viele a, dann b" ausdruck="a*b" tests="b:ja; aab:ja; ε:nein; aba:nein"></regex-tester>

---

## Sortier-Karten

Karten in zwei bis fünf Fächer einordnen, durch Auswählen oder Ziehen. Nach dem Prüfen erscheint zu jeder richtigen Karte ihre Begründung.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `kategorien` | Fächer, getrennt durch `\|` |
| `karten` | Karten, getrennt durch `;;`. Jede Karte: `Text => Fach => Begründung`. Mehrere richtige Fächer mit `+`: `A + B`. Die Begründung darf fehlen. |
| `offen` | keine Prüfung, nur eigene Einschätzung |

**Beispiel:**

```html
<sortier-karten id="meine-seite-karten" titel="Sensor oder Aktor?" kategorien="Sensor|Aktor" karten="Mikrofon => Sensor => Es misst Schall. ;; Motor => Aktor ;; Kamera => Sensor"></sortier-karten>
```

<sortier-karten id="wc-sortier-karten" titel="Sensor oder Aktor?" kategorien="Sensor|Aktor" karten="Mikrofon => Sensor => Es misst Schall. ;; Motor => Aktor ;; Kamera => Sensor"></sortier-karten>

---

## Krypto-Skytale

Eine Nachricht um einen Stab wickeln. Gleiche Buchstaben auf Stab und Band werden gemeinsam hervorgehoben.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `text` | Klartext oder Geheimtext |
| `umfang` | Buchstaben je Umwicklung am Anfang |
| `max` | größter einstellbarer Umfang |
| `richtung` | `entschluesseln` beginnt mit dem Band |

**Beispiel:**

```html
<krypto-skytale id="meine-seite-skytale" text="TREFFEN AM ALTEN TURM" umfang="4"></krypto-skytale>
```

<krypto-skytale id="wc-krypto-skytale" text="TREFFEN AM ALTEN TURM" umfang="4"></krypto-skytale>

---

## Krypto-Scheibe

Eine Caesar-Scheibe zum Drehen. Mit einem Schlüsselwort dreht sie sich Schritt für Schritt wie beim Vigenère-Verfahren.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `schluessel` | Verschiebung am Anfang, 0 bis 25 |
| `wort` | Schlüsselwort; schaltet auf Vigenère um |
| `text` | Text zum Schlüsselwort |
| `richtung` | `entschluesseln` für die Gegenrichtung |

**Beispiel:**

```html
<krypto-scheibe id="meine-seite-scheibe" wort="HUND" text="EEEEEE" titel="Sechsmal E"></krypto-scheibe>
```

<krypto-scheibe id="wc-krypto-scheibe" wort="HUND" text="EEEEEE" titel="Sechsmal E"></krypto-scheibe>

---

## Datenspur-Puzzle

Datenquellen einer erfundenen Person ein- und ausschalten und sehen, welche Schlüsse sich daraus ziehen lassen. Vermutungen lassen sich einschätzen und auflösen.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `fall` | `juna` oder `malik` |
| `alle` | alle Quellen sind am Anfang an |

**Beispiel:**

```html
<datenspur-puzzle id="meine-seite-puzzle" fall="juna"></datenspur-puzzle>
```

<datenspur-puzzle id="wc-datenspur-puzzle" fall="juna"></datenspur-puzzle>

---

## Zustands-Automat

Einen Automaten mit Aktionen bedienen, in einer Tabelle bauen und testen. Für Automaten, die Wörter prüfen, gibt es das [Automat-Labor](#automat-labor).

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel`, `aufgabe` | Überschrift und Aufgabentext |
| `eingaben` | mögliche Eingaben, getrennt durch `;` |
| `zustaende` | `Name@x,y`, getrennt durch `;`. `>` davor kennzeichnet den Startzustand. |
| `uebergaenge` | `von \| Eingabe \| nach \| Aktion`, getrennt durch `;;`. Die Aktion darf fehlen. |
| `aktionen` | auswählbare Aktionen, getrennt durch `;` |
| `tests` | `Eingabe, Eingabe => Zustand` oder `=> ! Aktion, Aktion`, getrennt durch `;;` |
| `bild` | Bild je Zustand: `an=lampe:1; rot=ampel:rot; zu=🔒` |
| `max-zustaende` | größte erlaubte Zahl von Zuständen |
| `fest` | nur bedienen, nicht verändern |
| `analyse` | zeigt fehlende Übergänge, Sackgassen und unerreichbare Zustände |

**Beispiel:**

```html
<zustands-automat id="meine-seite-automat" titel="Ein Lichtschalter" eingaben="Taster" zustaende=">aus@170,120; an@430,120" uebergaenge="aus | Taster | an ;; an | Taster | aus" bild="aus=lampe:0; an=lampe:1"></zustands-automat>
```

<zustands-automat id="wc-zustands-automat" titel="Ein Lichtschalter" eingaben="Taster" zustaende=">aus@170,120; an@430,120" uebergaenge="aus | Taster | an ;; an | Taster | aus" bild="aus=lampe:0; an=lampe:1"></zustands-automat>

---

## Smart-Home-Regeln

Wenn-dann-Regeln für ein Haus schreiben und an einem erfundenen Wintertag durchspielen. Zeigt Konflikte, Heizstunden und welche Daten das Haus verlassen.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `regeln` | `Sensor < Wert & Sensor = Wert -> Gerät = Zustand`, getrennt durch `;;`. Im HTML `<` als `&lt;` und `&` als `&amp;` schreiben. |
| `ziele` | `Gerät = Zustand @ von-bis`, getrennt durch `;;` |
| `auswertung` | `internet`: Die Regeln laufen anfangs beim Anbieter. |

Sensoren: `Uhrzeit`, `Helligkeit`, `Temperatur`, `Anwesend` (ja, nein), `Bewegung` (ja, nein), `Fenster` (offen, zu). Geräte: `Licht`, `Heizung`, `Alarm` (an, aus), `Rollladen` (zu, auf).

**Beispiel:**

```html
<smart-home-regeln id="meine-seite-regeln" regeln="Helligkeit &lt; 20 -> Licht = an" ziele="Licht = an @ 17-22"></smart-home-regeln>
```

<smart-home-regeln id="wc-smart-home-regeln" regeln="Helligkeit &lt; 20 -> Licht = an" ziele="Licht = an @ 17-22"></smart-home-regeln>

---

## KI-Bildtrainer

Kleine Schwarz-Weiß-Bilder zeichnen, benennen und damit ein Modell trainieren. Rechnet nur im Browser.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `klassen` | zwei oder drei Namen, getrennt durch `\|`. Vorlagen gibt es für `Kreis`, `Kreuz` und `Pfeil`. |
| `vorlage` | Trainingsbilder am Anfang: `gemischt`, `schief` (einseitig) oder `leer` |
| `eigene` | Die Lernenden benennen die Klassen selbst. Fertige Testbilder gibt es dann nicht. |

**Beispiel:**

```html
<ki-bildtrainer id="meine-seite-bildtrainer" klassen="Kreis|Kreuz" vorlage="gemischt"></ki-bildtrainer>
```

<ki-bildtrainer id="wc-ki-bildtrainer" klassen="Kreis|Kreuz" vorlage="gemischt"></ki-bildtrainer>

---

## Grafik-Vergleich

Dasselbe Bild als Pixel- und als Vektorgrafik vergrößern. Der Speicherbedarf beider Fassungen läuft mit.

| Attribut | Bedeutung |
| --- | --- |
| `id` | fester Name zum Speichern des Stands |
| `titel` | Überschrift |
| `motiv` | `boot` oder `gesicht` |
| `pixel` | Auflösung am Anfang: 8, 16, 32, 64, 128 oder 256 |

**Beispiel:**

```html
<grafik-vergleich id="meine-seite-vergleich" motiv="boot" pixel="32"></grafik-vergleich>
```

<grafik-vergleich id="wc-grafik-vergleich" motiv="boot" pixel="32"></grafik-vergleich>
