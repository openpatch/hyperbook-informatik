---
name: Mitmachen
hide: true
permaid: mitmachen
---

# Mitmachen

Du hast Lust, bei diesem Projekt mitzumachen? Super! Wir freuen uns über jede Unterstützung.

Du findest den Quellcode auf [GitHub](https://github.com/openpatch/hyperbook-informatik).

Auf jeder Seite findest du unten links ein Stiftsymbol. Darüber kannst du Korrekturen und Ergänzungen vorschlagen.

## Gliederung des Buches

- Die Themen sind nach Kategorien gegliedert.
- Jedes Thema setzt sich aus mehreren Kapitel zusammen.
- Jedes Kapitel besteht aus mehreren Seiten.

## Gliederung der Übersichtsseite

- Jedes Thema sollte eine Übersichtsseite haben und folgende Struktur:
    - Worum geht es hier? (thematische Orientierung)
    - Für dieses Thema musst du ... (Vorwissen mit Links zu den passenden Zusammenfassungsseiten)
    - Hier lernst du ... (Lernziele)

## Banner

- Banner sollten immer **1024x280 Pixel** oder in diesem Verhältnis (ca. 3,66:1) groß sein
- Das Banner wird **über der Überschrift** der Seite platziert
- Achte auf gute Lesbarkeit und passende Kontraste

## Absprachen zur einhaltlichen Gestaltung

:::alert{info}
Snippet ist hier großgeschreiben, damit es nicht angewahlt wird. Im echten Code bitte kleinschreiben.
:::

```md
:::Snippet{#aufgabe}

Meine Aufgabe

:::
```

:::snippet{#aufgabe}

Hier sollte die Aufgabenstellung oder Problemstellung stehen. Unteraufgaben sollten außerhalb Snippets stehen.

:::

```md
:::Snippet{#beispiel}

Ein Beispiel

:::
```

:::snippet{#beispiel}

für Beispiele und Musteraufgaben

:::

```md
:::Snippet{#merken}

Zum Merken

:::
```

:::snippet{#merken}

für Merksätze oder Regeln.

:::

```md
:::Snippet{#brain}

Für Sachen zum Weiterdenken

:::
```

:::snippet{#brain}

Für Sachen zum Weiterdenken, zum Knoblen. Also für anspruchsvollere Probleme.

:::

## Permaids

Ein `permaid:` im Frontmatter ist die **kurze, dauerhafte Adresse** einer Seite oder einer Sektion. Sie steht hinter dem QR-Code und lässt sich diktieren, an die Tafel schreiben und auf ein Arbeitsblatt drucken. Weil sie das tut, muss sie eines aushalten: dass das Buch sich darunter bewegt.

:::snippet{#merken}
**Ein Permaid benennt, worum es geht – nie, an welcher Stelle es steht.**

Deshalb steht in einem Permaid **keine Ordnungszahl und keine Stellenangabe**: keine `01-`, kein `kapitel-3`, kein `teil-2`, kein `lektion-4`. Sonst zeigt der QR-Code auf dem ausgeteilten Blatt ins Leere, sobald eine Lektion nach vorne rutscht oder ein Kapitel dazwischenkommt.

Ordnungswörter, die zur **Sache** gehören, sind etwas anderes und bleiben: `datenbanken-erste-normalform` heißt so, weil die Normalform so heißt.
:::

### Der Aufbau

```
permaid: <bereich>-<thema>
```

| Was | Muster | Beispiel |
| --- | --- | --- |
| Buchseite außerhalb der Bereiche | `<thema>` | `loesungen`, `spiele` |
| Lernpfad oder Projekt (Sektion) | `<bereich>` | `3d-druck`, `java-grundlagen` |
| Kapitel (Sektion) | `<bereich>-<kapitel>` | `java-kontrollstrukturen` |
| Lektion (Seite) | `<bereich>-<thema>` | `java-zaehlschleifen` |

Kapitel und Lektionen teilen sich damit **einen** Namensraum je Bereich. Das ist Absicht: Wer den Permaid liest, muss nicht wissen, ob er eine Sektion oder eine Seite vor sich hat. Kollidieren Kapitel und Lektion, bekommt die Lektion den engeren Begriff – das Kapitel heißt `java-rekursion`, die Lektion darin `java-rekursive-methoden`.

### Die Bereichskürzel

Genau **ein** Kürzel je Bereich, und es wird nicht verschachtelt: `java-liste-anhaengen`, nicht `java-erweiterungen-datenstrukturen-liste-anhaengen`.

| Bereich | Kürzel |
| --- | --- |
| Unterstufe · Daten und Netze | `daten` |
| Unterstufe · Spieleentwicklung | `scratch` |
| Mittelstufe · Turtle-Grafiken | `turtle` |
| Mittelstufe · Webentwicklung | `web` |
| Mittelstufe · 3D-Druck | `3d-druck` |
| Mittelstufe · Kryptographie | `geheim` |
| Mittelstufe · Digitaler Fußabdruck | `datenspuren` |
| Mittelstufe · Automaten | `zustaende` |
| Mittelstufe · Roboter und Internet der Dinge | `roboter` |
| Mittelstufe · Künstliche Intelligenz | `maschinen` |
| Mittelstufe · Innenansichten des Computers | `rechner` |
| Oberstufe · KI entdecken | `ki` |
| Oberstufe · Datenbanken | `datenbanken` |
| Oberstufe · Programmierung mit Java | `java` |
| Oberstufe · Objektorientierte Modellierung | `oom` |
| Oberstufe · Künstliche Intelligenz und maschinelles Lernen | `ai` |
| Oberstufe · Automaten und formale Sprachen | `automaten` |
| Oberstufe · Verschlüsselung | `krypto` |
| Oberstufe · Netzwerke und Protokolle | `netzwerke` |
| Projekte | je Projekt eines: `amsterdam`, `autorennen`, `donut-io`, `evolution`, `fangspiel`, `genkunst`, `messenger`, `smart-home`, `spielwerkstatt` |

Die beiden Java-Lernpfade teilen sich das Kürzel `java`; nur ihre Startseiten unterscheiden sich (`java-grundlagen`, `java-erweiterungen`). Eine Lektion, die aus der Einführungs- in die Qualifikationsphase wandert, behält so ihren Permaid.

Die Startseite eines Bereichs trägt das Kürzel allein: `web`, `datenbanken`, `3d-druck`, `donut-io`. Dasselbe gilt für die vier Stufenseiten (`unterstufe`, `mittelstufe`, `oberstufe`, `projekte`) und die Buchseiten daneben (`glossar`, `loesungen`, `lesezeichen`, `spieleecke`, `mitmachen`).

### Die Kapitelmarke

Steht ein Kapitelname vor einer Seite, wird nicht der ganze Ordnername genommen, sondern eine **kurze Marke**: aus `03-rekursion-und-problemloesestrategien` wird `problemloesen`, aus `02-felder-referenzen-generik` wird `generik`. Sonst wächst jeder Rückblick auf über vierzig Zeichen.

Die Marke steht auch im Permaid der Kapitelseite selbst. Sie ist so gewählt, dass sie der **Lektion** nicht den schlichteren Namen wegnimmt: das Kapitel heißt `java-problemloesen`, die Lektion darin `java-rekursion`.

### Den Thementeil wählen

- **Der Inhalt, nicht der Platz.** `java-zaehlschleifen` – nicht `java-lektion-4`.
- **Mehrere Lektionen zu einem Thema** unterscheidet ein Wort, keine Zahl: `java-liste-aufbau`, `java-liste-implementierung`, `java-liste-uebungen`.
- **Wiederkehrende Seitenarten** hängen hinten an: `-uebungen`, `-rueckblick`, `-referenz`, `-projekt`. Weil es sie in jedem Kapitel gibt, steht das Kapitelthema davor: `java-rekursion-rueckblick`.
- Das **Kapitelthema** darf also vorkommen – es ist ein Thema. Die **Kapitelnummer** nie.
- Kleinbuchstaben, Ziffern und Bindestriche. Umlaute werden zu `ae`, `oe`, `ue`, `ss`. Ziffern nur, wenn sie zur Sache gehören (`3d-druck`, `daten-2er-komplement`).
- Möglichst unter 35 Zeichen und höchstens vier Wortteile – der Permaid soll sich vorlesen lassen. Bei langen Fachwörtern (`datenbanken-integritaetsbedingungen`) geht es nicht kürzer, das ist in Ordnung.

### Beispiele

| Datei | permaid |
| --- | --- |
| `book/loesungen.md` | `loesungen` |
| `book/oberstufe/oop/01-grundlagen/index.md` | `java-grundlagen` |
| `book/oberstufe/oop/01-grundlagen/03-kontrollstrukturen/index.md` | `java-kontrollstrukturen` |
| `book/oberstufe/oop/01-grundlagen/03-kontrollstrukturen/04-zaehlschleifen.md` | `java-zaehlschleifen` |
| `book/oberstufe/oop/01-grundlagen/03-kontrollstrukturen/08-rueckblick.md` | `java-kontrollstrukturen-rueckblick` |
| `book/oberstufe/oop/02-erweiterungen/03-rekursion-und-problemloesestrategien/04-rueckblick.md` | `java-problemloesen-rueckblick` |
| `book/oberstufe/oop/02-erweiterungen/04-lineare-datenstrukturen/liste/implementierung.md` | `java-liste-implementierung` |
| `book/mittelstufe/3d-druck/04-parameter-und-wiederholung/03-schleifen.md` | `3d-druck-schleifen` |
| `book/projekte/messenger/feature-nachrichten/index.md` | `messenger-nachrichten` |

### Zwei Regeln, die nicht verhandelbar sind

1. **Buchweit eindeutig.** Zwei Seiten mit demselben Permaid sind ein Fehler, kein Streitfall.
2. **Einmal veröffentlicht, nie geändert.** Ein Permaid steht auf ausgedruckten Blättern, die niemand mehr einsammelt. Wird eine Seite verschoben oder umbenannt, **wandert der Permaid mit** – er wird nicht an den neuen Dateinamen angepasst. Passt er inhaltlich nicht mehr, ist das der Preis dafür, dass der alte QR-Code weiter funktioniert.

Was kein Werkzeug prüfen kann, ist Regel 2: Ob ein Permaid gegenüber früher geändert wurde, müsste man wissen, was schon im Umlauf ist. Da bist du allein verantwortlich.

Zwei bereits veröffentlichte Adressen bleiben trotz ihrer Länge erhalten:
`mittelstufe-calc-zwischencheck-mittelwerte` und
`mittelstufe-calc-zwischencheck-gruppenrabatt`. Neue Adressen dürfen höchstens 40 Zeichen haben.

Regel 2 gilt ab jetzt. Im September 2026 wurden alle Permaids einmalig nach diesem Schema neu vergeben – das ging, weil noch keiner von ihnen im Umlauf war. Ein zweites Mal geht es nicht.

Einen Permaid bekommen alle Sektionen und alle Lektionen – 821 sind es zurzeit. Hilfsseiten ohne eigenen Zweck – `404`, `impressum`, `wc`, die Startseite des Buches, alles unter `_probe` – bekommen keinen, leere Platzhalterseiten erst, wenn sie Inhalt haben.

## Lernpfade

Ein **Lernpfad** ist mehr als eine Sammlung von Seiten: eine durchgehende Strecke, die man von vorne bis hinten durcharbeiten kann. Dazu gehören zum Beispiel [Turtle-Grafiken](/mittelstufe/python/einfuehrung-mit-turtle), [Webentwicklung](/mittelstufe/web), [3D-Druck](/mittelstufe/3d-druck), [Geheim ist geheim?](/mittelstufe/kryptographie), [Mein digitaler Fußabdruck](/mittelstufe/digitaler-fussabdruck), [Automaten](/mittelstufe/automaten), [Helfer im Alltag](/mittelstufe/roboter), [Lernende Maschinen](/mittelstufe/kuenstliche-intelligenz), [KI entdecken](/oberstufe/ki-entdecken), [Programmierung mit Java](/oberstufe/oop), [Datenbanken](/oberstufe/datenbanken), [Künstliche Intelligenz](/oberstufe/ai), [Automaten und formale Sprachen](/oberstufe/automaten), [Verschlüsselung](/oberstufe/verschluesselung) und [Netzwerke und Protokolle](/oberstufe/netzwerke). Alle sind gleich gebaut. Wer einen neuen anlegt oder an einem bestehenden weiterarbeitet, hält sich an diesen Aufbau.

### Der Aufbau im Überblick

```
lernpfad/
├── index.md                     Startseite: Worum geht es, wie arbeitet man damit
├── 01-kapitel/
│   ├── index.md                 Kapitelseite: Voraussetzungen und Lernziele
│   ├── 01-lektion.md            Lektion
│   ├── 02-lektion.md
│   └── 03-rueckblick.md         Kapitelabschluss
├── 02-kapitel/
│   └── …
├── 08-projekt/                  freies Arbeiten, kein Rückblick
└── 09-referenz/                 Nachschlagewerk, kein Rückblick
```

Die **Zahlenpräfixe** im Dateinamen stimmen mit dem `index:` im Frontmatter überein. Kapitelseiten tragen `name:`, Lektionen `title:`.

:::alert{warn}
**Der `index:` muss innerhalb eines Ordners eindeutig sein – auch zwischen Seiten und Sektionen.**

Seit Hyperbook 0.101 werden beide in **einer** Reihenfolge sortiert. Früher hatten Seiten und Sektionen getrennte Reihenfolgen, weshalb eine Übersichtsseite mit `index: 0` und ein Kapitel mit `index: 0` nebeneinander bestehen konnten. Heute konkurrieren sie, und welche zuerst kommt, entscheidet dann nicht mehr die Absicht.

Dasselbe gilt für Einträge **ohne** `index:`: Sie rutschen ans Ende, auch wenn der Dateiname etwas anderes nahelegt.
:::

### Die Startseite

Sie beantwortet drei Fragen und nicht mehr:

1. **Worum geht es hier?** Zwei bis drei Sätze, die sagen, was am Ende herauskommt.
2. **Wie du mit diesem Lernpfad arbeitest** – als `:::snippet{#merken}`: Programmierbereiche laufen im Browser, Beispiele soll man verändern, Tipps sind gestuft, Lösungen sind geschützt, jede Lektion endet mit einem Selbsttest.
3. **Die Kapitel** als Tabelle mit einer Zeile je Kapitel.

Dazu gehören ein `permaid:` für den QR-Code – nach dem Schema unter [Permaids](#permaids) – und `keywords:` für die Suche.

### Die Kapitelseite

Auch sie folgt einem festen Muster:

- **Worum geht es hier?** – der Zweck des Kapitels in zwei Sätzen.
- **Für dieses Kapitel musst du …** – die Voraussetzungen, mit Link auf das Kapitel, in dem sie stehen. Beim ersten Kapitel entfällt der Abschnitt.
- **Hier lernst du …** – eine Liste der Lernziele, in der Sprache der Lernenden formuliert, nicht in der des Lehrplans.

### Die Lektion

Eine Lektion behandelt **einen** Gedanken und ist in einer Unterrichtsstunde zu schaffen. Ihr Aufbau:

1. **Einstieg** – ein bis zwei Sätze, die das Problem aufwerfen. Keine Inhaltsangabe.
2. **Erarbeitung** im Wechsel aus Erklärung, `:::snippet{#definition}` beziehungsweise `{#merken}` und einem **Übungsbereich** (`codebude`), in dem etwas läuft, das man verändern kann.
3. **Aufgaben** als `:::snippet{#aufgabe}` – möglichst mit einer **Vorhersage** vor dem Ausprobieren.
4. **Gestufte Tipps** als `:::collapsible{title="Tipp 1: …"}`. Der erste gibt einen Denkanstoß, der letzte ein Gerüst. Sie ersetzen die Lehrkraft für den Moment, in dem sie gerade woanders steht.
5. **Lösung** in einem `:::protect`-Block.
6. **Selbsttest** – nach einem `---` die Überschrift `## Selbsttest` und ein `::::multievent`-Block mit fünf bis acht Fragen über die Lektion.

Zusätzlich: `:::snippet{#brain}` für Vertiefungen, die niemand braucht, um weiterzukommen, und `:::alert{info}` für Hinweise zum Werkzeug.

### Der Kapitelabschluss

Jedes Inhaltskapitel endet mit `NN-rueckblick.md`. Der Selbsttest einer Lektion prüft nur, was zwei Bildschirmseiten vorher stand – der Rückblick ist die Stelle, an der sich zeigt, ob es auch **zusammen** trägt. Er besteht aus:

- **Das kann ich jetzt** – eine Checkliste (`- [ ]`) mit einem Punkt je Lernziel und einem Link auf die zugehörige Lektion.
- **Gemischte Aufgaben** – zwei bis drei Aufgaben, die **mehrere** Lektionen zugleich verlangen, mit Tipps und geschützter Lösung. Genau das wird in einer Klassenarbeit gefordert.
- **Selbsttest** über das ganze Kapitel.

Projekt- und Referenzkapitel brauchen keinen Rückblick.

### Lösungen und Passwörter

Lösungen stehen in `:::protect{password="…" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}`.

Das Passwort folgt dem Schema `<pfad>-<kapitel>-<lektion>-<nummer>`, etwa `db-4-3-2` oder `web-2-6-1`, und ist **im ganzen Buch eindeutig**.

Die Seite [Lösungspasswörter](/loesungen) verwendet die eingebaute `passwordlist`-Direktive von Hyperbook ab Version 0.108.0. Sie wird bei jedem Build automatisch aus den aktuellen `protect`-Blöcken zusammengestellt. Bei ungewöhnlichen Seitenstrukturen kannst du mit `name="…"` am `protect`-Block die Aufgabenbezeichnung für die Liste festlegen.

### Weitere Absprachen

- **Bezüge zum Kernlehrplan** stehen in HTML-Kommentaren, damit sie im Buch nicht erscheinen. Sie sind für Lehrkräfte gedacht, nicht für Lernende.
- **Fachbegriffe** werden beim ersten Auftreten als `:t[Begriff]{#glossar-id}` verlinkt – aber nicht in Überschriften, nicht in Code und nicht in `multievent`-Blöcken.
- **Bilder** liegen neben der Markdown-Datei und heißen `<lektionsnummer>-<motiv>.png`.
- **Erzeugte Dateien** – Datenbanken, Referenzbilder – werden nie von Hand bearbeitet. Wer sie ändern will, ändert das Skript.

:::alert{info}
Im `multievent`-Block darf **kein Inline-Code** mit Backticks stehen – die Syntaxhervorhebung zerlegt sonst die Antwortoptionen. Auch `{a{…}}`-Dropdowns funktionieren nicht; nimm stattdessen `{S1{…}}` oder Radiobuttons.
:::

:::snippet{#merken}
**„Finde den Fehler“ funktioniert nicht in einem Editor mit Fehleranzeige.** Codebude markiert Syntaxfehler schon beim Tippen – eine Aufgabe, bei der Lernende genau diese Fehler suchen sollen, ist damit erledigt, bevor sie beginnt.

Zwei Wege führen daran vorbei:

1. Den fehlerhaften Quelltext als **normalen Code-Block** zeigen und auf Papier analysieren lassen. Erst danach kommt derselbe Code in einen `codebude`-Block, wo die Vorhersage mit den Meldungen verglichen und repariert wird.
2. **Logikfehler** statt Syntaxfehler einbauen – falsche Grenzen, fehlende Sonderfälle, vertauschte Operatoren. Die findet kein Übersetzer, sondern nur ein Test oder ein Durchspielen von Hand.
:::

### Prüfen

Gebaut wird das Buch mit `npx hyperbook build`, lokal angesehen mit `npx hyperbook dev`. Erzeugte Dateien (Checkpoints, Asset-Liste, Datenbanken) regenerierst du mit den Generatoren in `tools/` – siehe `tools/README.md`.

### Web-Lernpfad

Der Lernpfad [Webentwicklung](/mittelstufe/web) nutzt [Codebude](https://hyperbook.openpatch.org/elements/codebude) mit einer HTML- und einer CSS-Datei.

Zwei Regeln sind dort besonders wichtig:

- **Jeder Block braucht eine feste `id`.** Darunter wird die Arbeit der Lernenden gespeichert. Ändert sich die `id`, ist sie weg – also nie nachträglich anfassen.
- **JavaScript wird nicht verwendet.** Im Unterrichtsvorhaben ist es nicht vorgesehen.

:::snippet{#merken}
**Auch bei HTML und CSS verrät der Editor viele Fehler.**

Der Browser zeigt weder für fehlerhaftes HTML noch für ungültiges CSS eine Meldung an. Er repariert still und verwirft still. Codebude unterstreicht dagegen offene Endtags, unbekannte Eigenschaften und Links auf fehlende Dateien.

Für „Finde den Fehler“ gilt deshalb dieselbe Regel wie bei Java: den Quelltext zuerst als normalen Code-Block zeigen, erst danach als Übungsbereich. Gut sind Fehler, deren Wirkung man in der Vorschau **sieht** – ein vergessenes `</ul>` mitten in einer verschachtelten Liste taugt, ein fehlendes Semikolon in einer unsichtbaren Regel nicht. Dazu gehört immer eine **Vorhersage** („Wie sollte es aussehen?“).

Verlinkt ein Beispiel auf eine weitere Seite, leg sie als versteckte Datei dazu (`html file="impressum.html" hidden`). Sonst steht beim Start eine rote Meldung in der Ausgabe.
:::

### Datenbank-Lernpfad

Der Lernpfad [Datenbanken](/oberstufe/datenbanken) nutzt [Codebude](https://hyperbook.openpatch.org/elements/codebude) mit dem Attribut `db` und arbeitet durchgehend mit einer erfundenen Festivaldatenbank.

Die vier SQLite-Dateien unter `public/datenbanken/` sind **erzeugt**, nicht von Hand gepflegt:

```bash
python3 tools/datenbank-lernpfad/erzeuge_datenbanken.py
```

Das Skript läuft mit festem Startwert und liefert byte-gleiche Dateien. Wer es ändert, muss anschließend alle Ergebniszahlen im Text neu prüfen.

Dahinter steckt ein echtes SQLite. Zwei Eigenheiten bestimmen, wie man Beispiele baut:

- **Jeder Start führt die ganze geöffnete Datei aus** und bricht beim ersten Fehler ab. Mehrere Anweisungen, die scheitern sollen, gehören deshalb in mehrere Dateien.
- **Jeder Start beginnt mit einer frischen Kopie der Datenbank.** Nur `setup.sql` läuft vor jeder anderen Datei automatisch mit.

:::alert{info}
Anweisungen, die scheitern sollen, bekommen den Kommentar `-- scheitert absichtlich`, Aufgabengerüste den Kommentar `-- UNGEPRUEFT`.
:::

### Java-Lernpfade

Die beiden Java-Lernpfade nutzen [Codebude](https://hyperbook.openpatch.org/elements/codebude) und für alles Grafische [Scratch for Java](https://scratch4j.openpatch.org).

Übersetzt wird mit dem echten Java-Übersetzer, aber nicht jede Klasse der Java-Bibliothek ist im Browser vorhanden. Es fehlen zum Beispiel `Semaphore` und Teile von `LocalDateTime`. Codebude meldet das beim Start. Dann hilft ein kleiner Nachbau in einer versteckten Datei, wie im Kapitel [Nebenläufigkeit](/oberstufe/oop/02-erweiterungen/08-nebenlaeufigkeit).

Darauf ist außerdem zu achten:

- Klassen aus Bibliotheken brauchen in **jeder** Datei ihren `import` (`org.openpatch.scratch.…`, `nrw.…`, `org.junit.jupiter.api.…`).
- **Tests** stehen in einer eigenen Datei und prüfen Klassen aus eigenen Dateien. Klassen in der Datei mit `void main()` kann JUnit nicht erzeugen.
- Threads wechseln im Browser nur an Wartestellen wie `Thread.sleep`.

## Web Components

Eine **Web Component** ist ein eigenes HTML-Element mit eigenem Verhalten, zum Beispiel `<pixel-editor>`. Alle vorhandenen stehen mit Beispiel auf der Seite [Web Components](/wc). Sieh dort zuerst nach: Oft reicht eine vorhandene Komponente mit anderen Attributen. Auch die [Elemente von Hyperbook](https://hyperbook.openpatch.org/elements) decken vieles ab, etwa Quizfragen mit `multievent` und Programmierbereiche mit `codebude`.

Eine eigene Komponente lohnt sich, wenn Lernende etwas **verändern und dabei beobachten** sollen, das ein Bild oder ein Text nicht zeigen kann.

### Schritt für Schritt

1. **Datei anlegen:** `public/wc/<name>.js`. Der Name besteht aus Kleinbuchstaben und enthält mindestens einen Bindestrich, zum Beispiel `bit-muster`. Datei und Element heißen gleich.
2. **Komponente schreiben**, am besten ausgehend von der Vorlage unten.
3. **Auf der Seite einbinden**, auf der sie gebraucht wird.
4. **In `book/wc.md` eintragen:** das Skript im Frontmatter, dazu ein Abschnitt mit kurzer Beschreibung, Attributtabelle, Beispielcode und lebendem Beispiel.
5. **Prüfen**, und zwar in allen vier Ansichten der [Checkliste](#checkliste-vor-dem-commit).

### Vorlage

Die Komponente zeigt ein Byte, dessen Bits sich umschalten lassen. Sie enthält alles, was die folgenden Abschnitte erklären.

```js title="public/wc/bit-muster.js"
// Bit-Muster: ein Byte zum Umschalten, mit dem passenden Dezimalwert.
{
  class BitMuster extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.bits = Array(8).fill(0);
    }

    async connectedCallback() {
      if (this.bereit) return; // wurde nur im Dokument verschoben
      this.bereit = true;
      await this.lade();
      this.baue();
      this.zeige();
    }

    // --- Speicher -------------------------------------------------------
    get tabelle() {
      return window.hyperbook?.store?.db?.custom;
    }

    async lade() {
      if (!this.id || !this.tabelle) return;
      try {
        const zeile = await this.tabelle.get(this.id);
        if (!zeile) return;
        const { bits } = JSON.parse(zeile.payload);
        const passt = Array.isArray(bits) && bits.length === 8 && bits.every((b) => b === 0 || b === 1);
        if (passt) this.bits = bits;
      } catch (fehler) {
        console.warn("bit-muster: Stand nicht lesbar", fehler);
      }
    }

    async speichere() {
      if (!this.id || !this.tabelle) return;
      try {
        await this.tabelle.put({ id: this.id, payload: JSON.stringify({ version: 1, bits: this.bits }) });
      } catch (fehler) {
        console.warn("bit-muster: Stand nicht gespeichert", fehler);
      }
    }

    // --- Darstellung ----------------------------------------------------
    baue() {
      this.shadowRoot.innerHTML = `
        <style>
          :host { display: block; container-type: inline-size; margin: 1rem 0; color: var(--color-text, black); }
          * { box-sizing: border-box; }
          .rahmen { padding: 12px; border: 1px solid var(--color-spacer, #a4a4a4); border-radius: 8px; background: var(--color-nav, #f5f5f5); }
          .titel, output { display: block; overflow-wrap: anywhere; }
          .bits { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; margin: 12px 0; }
          button { min-height: 44px; border: 2px solid var(--color-brand, #9a621a); border-radius: 6px; background: var(--color-background, white); color: var(--color-text, black); font: bold 1.25rem monospace; cursor: pointer; }
          button[aria-pressed="true"] { background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black)); color: var(--color-background, white); }
          button:focus-visible { outline: 3px solid var(--color-text, black); outline-offset: 2px; }
          @container (max-width: 420px) { .bits { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        </style>
        <div class="rahmen">
          <span class="titel"></span>
          <div class="bits" role="group" aria-label="Bits"></div>
          <output></output>
        </div>`;
      // Fremder Text kommt über textContent hinein, nie über innerHTML.
      this.shadowRoot.querySelector(".titel").textContent = this.getAttribute("titel") ?? "Schalte die Bits um.";
      this.knoepfe = this.bits.map((_, i) => {
        const knopf = document.createElement("button");
        knopf.type = "button";
        knopf.setAttribute("aria-label", `Bit mit dem Stellenwert ${2 ** (7 - i)}`);
        knopf.addEventListener("click", () => {
          this.bits[i] = 1 - this.bits[i];
          this.zeige();
          this.speichere(); // nur hier: nach einer Eingabe
        });
        return knopf;
      });
      this.shadowRoot.querySelector(".bits").append(...this.knoepfe);
    }

    zeige() {
      this.knoepfe.forEach((knopf, i) => {
        knopf.textContent = this.bits[i];
        knopf.setAttribute("aria-pressed", String(this.bits[i] === 1));
      });
      this.shadowRoot.querySelector("output").textContent = `Dezimalwert: ${parseInt(this.bits.join(""), 2)}`;
    }
  }

  if (!customElements.get("bit-muster")) customElements.define("bit-muster", BitMuster);
}
```

- **Die ganze Datei steht in einem Block `{ … }`.** Alle Skripte einer Seite teilen sich den globalen Bereich. Zwei Dateien mit `const farben` am Anfang würden sich sonst gegenseitig lahmlegen.
- **Das Shadow DOM** (`attachShadow`) trennt die Gestaltung vom Rest des Buches.
- **Attribute** heißen deutsch (`titel`, `aufgabe`) und haben einen sinnvollen Standardwert.
- **Keine fremden Server:** Schriften, Bilder und Bibliotheken liegen im Buch. Es soll auch ohne Internet funktionieren und keine Daten weitergeben.
- **Texte** sprechen Lernende mit „du“ an.

### Einbinden

Das Skript steht im Frontmatter der Seite, das Element im Text:

```md
---
name: Bits und Bytes
scripts:
  - /wc/bit-muster.js
---

<bit-muster id="daten-bits-muster-1" titel="Stelle die Zahl 42 ein."></bit-muster>
```

:::alert{warn}
Das **Öffnungs-Tag muss vollständig in einer Zeile** stehen, und zwischen Öffnungs- und Schluss-Tag darf **keine Leerzeile** vorkommen. Sonst behandelt Markdown den Rest als normalen Text. Steht Quelltext im Element, schreibe `&lt;` statt `<`.
:::

### Den Stand speichern

Der Hyperbook-Store ist eine Datenbank im Browser. Für eigene Komponenten gibt es darin die Tabelle `custom` mit den Feldern `id` und `payload` (ein JSON-Text). Was dort liegt, gehört automatisch zum **Export, Import und Zurücksetzen** des Buches und wird bei angemeldeten Lernenden mit **Hyperbook Cloud** abgeglichen. Verwende deshalb nicht `localStorage`: Das alles würde dort fehlen.

```js
const tabelle = window.hyperbook?.store?.db?.custom;
await tabelle.put({ id: "daten-bits-muster-1", payload: JSON.stringify({ version: 1, bits }) });
const zeile = await tabelle.get("daten-bits-muster-1"); // undefined, wenn noch nichts gespeichert ist
```

- **Der Zugriff heißt `hyperbook.store.db.custom`.** In älteren Komponenten steht noch `store.custom`. Dieses globale `store` gibt es nicht mehr; wer den Code übernimmt, speichert nichts und bekommt keine Fehlermeldung.
- **Die `id` ist im ganzen Buch eindeutig und bleibt für immer.** Beginne sie mit dem Permaid der Seite. Ändert sich die `id`, ist die Arbeit der Lernenden weg. Auch das Beispiel in `wc.md` braucht eine eigene.
- **Speichere nur nach einer Eingabe, nie beim Laden.** Sonst gilt der leere Anfangszustand als neue Arbeit und kann den Stand von einem anderen Gerät verdrängen.
- **Bei Textfeldern und Reglern** speichere erst nach einer kurzen Pause (etwa 300 ms), nicht bei jedem Tastendruck.
- **Prüfe, was du lädst.** Der Stand kann aus einer älteren Fassung stammen. Die `version` hilft dir, ihn später umzuwandeln.
- **Ohne `id` oder ohne Store** muss die Komponente trotzdem laufen, dann eben ohne Speichern.
- **Speichere nur den Stand der Aufgabe**, keine Namen oder andere persönliche Daten.

### Heller und dunkler Modus

Nimm die Farben des Buches als CSS-Variablen. Sie wirken auch im Shadow DOM und wechseln von selbst mit dem Modus.

| Variable | Wofür |
| --- | --- |
| `--color-background` | Hintergrund der Seite |
| `--color-text` | Text |
| `--color-nav` | leicht abgesetzte Flächen |
| `--color-spacer` | Rahmen und Trennlinien |
| `--color-brand` | Hervorhebung, aktive Knöpfe |

- **Setze Hintergrund und Textfarbe immer zusammen.** Ist nur eine von beiden fest, wird der Text in einem der Modi unlesbar.
- **Frage nicht `prefers-color-scheme` ab.** Das Buch hat einen eigenen Umschalter, der vom System abweichen kann.
- **Auf einem `<canvas>`** wechseln die Farben nicht von selbst. Lies sie mit `getComputedStyle(this).getPropertyValue("--color-text")` und zeichne neu, wenn `document` das Ereignis `colorschemechange` meldet.

### Auf den Kontrast achten

Der Kontrast sagt, wie deutlich sich Text von seinem Hintergrund abhebt. Er reicht von 1 : 1 (unsichtbar) bis 21 : 1 (Schwarz auf Weiß). Im Klassenraum mit Beamer oder auf dem Handy in der Sonne geht davon noch viel verloren.

:::snippet{#merken}
**Text braucht mindestens 4,5 : 1**, große Schrift (ab 24 Pixel, fett ab 19 Pixel) mindestens 3 : 1. Das gilt in **beiden** Modi und für **jeden** Zustand: aktiv, ausgewählt, richtig, falsch und beim Darüberfahren.
:::

- **Die Markenfarbe allein reicht nicht.** Weiß auf `--color-brand` ist nur im hellen Modus dieses Buches lesbar: Im dunklen Modus ist die Markenfarbe hell, und andere Hyperbooks haben andere Farben. Mische sie deshalb mit der Textfarbe. Dann wird sie im hellen Modus dunkler und im dunklen heller:

```css
.knopf {
  background: color-mix(in srgb, var(--color-brand, #9a621a) 80%, var(--color-text, black));
  color: var(--color-background, white);
}
```

- **Auf die Markenfarbe gehört Text in `--color-background`**, nicht in Weiß und nicht in `--color-brand-text`. Beide sind im dunklen Modus kaum oder gar nicht zu sehen, weil die Markenfarbe dort hell ist.
- **Eigene Schriftfarben** wie Rot für „falsch“ mischst du genauso: `color-mix(in srgb, #b91c1c 55%, var(--color-text, black))`.
- **Weiß auf Grün, Orange oder Rot** geht nur mit dunklen Tönen, etwa `#047857`, `#b45309` und `#b91c1c`. Helle Töne wie `#10b981` erreichen nur 2,5 : 1.
- **Vorsicht mit `opacity`** bei Text: Sie senkt den Kontrast zusätzlich.
- **Zeige Bedeutung nie allein über Farbe**, sondern zusätzlich über ein Zeichen oder ein Wort.

**So misst du:** Untersuche den Text in den Entwicklerwerkzeugen von Chrome oder Edge und klicke bei `color` auf das Farbfeld. Dort steht das Kontrastverhältnis. In Firefox zeigt es der Tab *Barrierefreiheit*. Bei Farbverläufen und halb durchsichtigen Flächen prüfe die ungünstigste Stelle.

### Desktop und Handy

- **Nichts darf breiter sein als die Seite.** Nimm `max-width: 100%` und `minmax(0, 1fr)` statt fester Breiten. Was breit sein muss, etwa eine Tabelle, bekommt einen eigenen Kasten mit `overflow-x: auto`.
- **Richte dich nach dem Platz der Komponente, nicht nach dem Fenster:** `@container` statt `@media`. Die Komponente kann auch auf einem großen Bildschirm in einer schmalen Spalte stehen.
- **Knöpfe sind rund 44 Pixel hoch**, damit man sie mit dem Finger trifft.
- **Alles geht ohne Maus.** Was beim Darüberfahren erscheint, muss auch beim Antippen erscheinen. Zum Ziehen nimm Pointer-Events statt Maus-Events, und biete zusätzlich einen Weg über Antippen oder Tasten an.
- **Alles geht mit der Tastatur.** Nimm echte `<button>`- und `<input>`-Elemente und lass den Fokus sichtbar.
- **Bewegung** entfällt, wenn `matchMedia("(prefers-reduced-motion: reduce)").matches` wahr ist.

### Checkliste vor dem Commit

Starte das Buch mit `npx hyperbook dev` und öffne die Seite. Die Handyansicht bekommst du in den Entwicklerwerkzeugen des Browsers (F12) über das Symbol für Mobilgeräte, Breite **390 Pixel**. Den Modus wechselst du mit dem Umschalter oben im Buch.

| | hell | dunkel |
| --- | --- | --- |
| **Desktop** (1280 Pixel) | prüfen | prüfen |
| **Handy** (390 Pixel) | prüfen | prüfen |

In **jeder** der vier Ansichten:

- [ ] Jeder Text ist lesbar, auch auf Knöpfen, in Eingabefeldern und in Rückmeldungen. Der [Kontrast](#auf-den-kontrast-achten) beträgt mindestens 4,5 : 1.
- [ ] Nichts überlappt, nichts ist abgeschnitten, und die Seite lässt sich nicht seitwärts schieben.
- [ ] Alle Zustände stimmen: Anfang, mittendrin, richtig, falsch, zurückgesetzt.

Dazu einmal:

- [ ] Wechsel des Modus bei geöffneter Seite: Alle Farben ziehen mit.
- [ ] Bedienung nur mit der Tastatur und nur mit Antippen.
- [ ] Etwas ändern, Seite neu laden: Der Stand ist noch da.
- [ ] Seite in einem privaten Fenster öffnen, nichts anklicken: In den Entwicklerwerkzeugen steht unter *IndexedDB → Hyperbook → custom* noch kein Eintrag.
- [ ] Zwei Exemplare auf einer Seite stören sich nicht.
- [ ] Die Konsole zeigt keine Fehler, auch nicht auf der Seite [Web Components](/wc), die alle Skripte zugleich lädt.
- [ ] `npx hyperbook build` läuft ohne Fehler durch.
