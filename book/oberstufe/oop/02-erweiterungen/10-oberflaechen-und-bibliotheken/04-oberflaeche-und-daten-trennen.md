---
title: Oberfläche und Daten trennen
index: 4
permaid: java-oberflaeche-trennen
keywords:
  - java
  - qphase
  - lk
scripts:
  - /wc/oop-klassendiagramm.js
---

# Oberfläche und Daten trennen

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: modellieren objektorientierte Entwürfe mit Klassen, Schnittstellen und ihren Beziehungen (M); dokumentieren Klassen und Schnittstellen (A). Algorithmen: entwickeln Testanwendungen zum systematischen Prüfen der Funktionalität von Programmen auch unter Berücksichtigung von Sonderfällen und Fehlermeldungen (I) -->

Der Zähler an der Tür der Aula funktioniert. Kurz vor dem Fest kommt ein Wunsch: „Kannst du statt ‚3‘ lieber ‚3 Gäste‘ anzeigen?“ Das ist nur ein Wort mehr. Was soll schon passieren?

## Eine kleine Änderung

:::snippet{#aufgabe}
a) Starte das Programm und klicke ein paarmal. Es funktioniert.

b) Lies `knopfGedrueckt`. **Wo** merkt sich das Programm, wie viele Personen im Raum sind?

c) Ändere die letzte Zeile zu `anzeige.showText(anzahl + " Gäste");`. **Sage voraus**, was beim ersten und was beim zweiten Klick passiert. Probiere es dann aus.
:::

:::codebude{id="java-oberflaeche-trennen-vermischt" height="640px" dock="Java: Alles vermischt"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new TuerAnzeige());
}
```

```java TuerAnzeige.java
import org.openpatch.scratch.*;

public class TuerAnzeige extends Stage implements KnopfLauscher {

    private Text anzeige;

    public TuerAnzeige() {
        this.setColor(225, 235, 245);

        anzeige = new Text("0", 0, 90, 460);
        anzeige.setTextSize(40);
        this.add(anzeige);

        Knopf kommt = new Knopf("kommt", this);
        kommt.setPosition(-110, -40);
        this.add(kommt);

        Knopf geht = new Knopf("geht", this);
        geht.setPosition(110, -40);
        this.add(geht);
    }

    @Override
    public void knopfGedrueckt(String pName) {
        int anzahl = Integer.parseInt(anzeige.getText());
        if (pName.equals("kommt") && anzahl < 5) {
            anzahl++;
        } else if (pName.equals("geht") && anzahl > 0) {
            anzahl--;
        }
        anzeige.showText("" + anzahl);
    }
}
```

```java Knopf.java hidden
import org.openpatch.scratch.ui.*;

/** Ein Knopf, der jeden Druck an einen Lauscher weitergibt. */
public class Knopf extends Button {

    private KnopfLauscher lauscher;

    public Knopf(String pName, KnopfLauscher pLauscher) {
        super(pName);
        lauscher = pLauscher;
    }

    @Override
    public void whenPressed() {
        lauscher.knopfGedrueckt(this.getLabel());
    }
}
```

```java KnopfLauscher.java hidden
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

:::

::::collapsible{title="Auflösung"}

b) Nirgends außer im **Text auf dem Bildschirm**. Das Programm liest seine eigene Anzeige wieder ein.

c) Der erste Klick klappt noch: Aus „0“ wird „1 Gäste“. Beim zweiten Klick soll `Integer.parseInt("1 Gäste")` eine Zahl liefern. Das geht nicht, und das Programm bricht mit einer `NumberFormatException` ab.

Eine Änderung am **Aussehen** hat das **Zählen** kaputt gemacht. Beides hängt aneinander, obwohl es nichts miteinander zu tun hat.

::::

## Zwei Aufgaben, zwei Klassen

:::snippet{#definition}
Die **Logik** (auch: das *Modell*) enthält die Daten und die Regeln. Hier: Wie viele Personen sind im Raum? Darf noch jemand hinein?

Die **Oberfläche** (auch: die *Ansicht*) zeigt die Daten an und nimmt Eingaben entgegen.

**Die Oberfläche kennt die Logik. Die Logik kennt die Oberfläche nicht.**
:::

:::snippet{#merken}
**So erkennst du, ob die Trennung gelungen ist:**

- In der Logikklasse steht kein `import` einer Oberflächenbibliothek.
- Du kannst die Logik testen, ohne ein Fenster zu öffnen.
- Du kannst die Oberfläche austauschen, ohne die Logik zu ändern.
- In der Oberfläche steht keine Regel wie `anzahl < 5`.
:::

:::snippet{#aufgabe}
**Wohin gehört das?** Ordne zu: Logik oder Oberfläche?

a) die höchste erlaubte Personenzahl · b) die Schriftgröße · c) die Entscheidung, ob noch jemand hineindarf · d) die Meldung „Bitte warten“ · e) die Zahl der freien Plätze · f) die Taste, mit der man „kommt“ auslöst
:::

::::collapsible{title="Auflösung"}

**Logik:** a, c, e. **Oberfläche:** b, d, f.

Bei d) kann man streiten. **Dass** abgelehnt wurde, weiß die Logik. **Wie** man es sagt, entscheidet die Oberfläche: als Text, in einer anderen Sprache oder mit einem roten Licht.

::::

### Beziehungen einzeichnen

<oop-klassendiagramm id="java-oberflaeche-trennen-diagramm" aufgabe="Der Quelltext zeigt die getrennte Fassung, stark gekürzt. Trage ein: eine Vererbung und zwei Assoziationen mit Kardinalitäten. Schnittstellen sind hier weggelassen." klassen="Stage: | EinlassBuehne: | Einlass: maximum:int, anzahl:int | Text: " loesung="EinlassBuehne --|> Stage ; EinlassBuehne -> Einlass : einlass : 1 : 1 ; EinlassBuehne -> Text : anzeige : 1 : 1">
public class EinlassBuehne extends Stage {
    private Einlass einlass;
    private Text anzeige;
}
public class Einlass {
    private int maximum;
    private int anzahl;
}
</oop-klassendiagramm>

:::snippet{#aufgabe}
Von der Klasse `Einlass` geht **kein** Pfeil aus. Warum ist genau das die wichtigste Eigenschaft dieses Entwurfs?
:::

::::collapsible{title="Auflösung"}

`Einlass` kennt keine andere Klasse. Deshalb kannst du sie allein übersetzen, allein testen und mit jeder Oberfläche verbinden. Änderungen an der Oberfläche können sie nicht kaputt machen.

::::

## Basisaufgabe: Die Logik schreiben

:::snippet{#aufgabe}
Die Oberfläche ist fertig. Die Klasse `Einlass` noch nicht. Ergänze die vier Methoden, bis alle Tests grün sind. Starte danach das Programm: Funktioniert die Oberfläche, **ohne** dass du sie angefasst hast?
:::

:::codebude{id="java-oberflaeche-trennen-logik" height="720px" dock="Java: Einlass, nur Logik"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new EinlassBuehne(new Einlass(5)));
}
```

```java Einlass.java
/** Zählt, wie viele Personen gerade in einem Raum sind. */
public class Einlass {

    private int maximum;
    private int anzahl;

    /** @param pMaximum so viele Personen dürfen hinein, mindestens 1 */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        return false; // ersetze diese Zeile
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        return false; // ersetze diese Zeile
    }

    public int getFreiePlaetze() {
        return 0; // ersetze diese Zeile
    }

    public boolean istVoll() {
        return false; // ersetze diese Zeile
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }
}
```

```java EinlassBuehne.java
import org.openpatch.scratch.*;

/** Zeigt einen Einlass an und gibt Knopfdrücke an ihn weiter. */
public class EinlassBuehne extends Stage implements KnopfLauscher {

    private Einlass einlass;
    private Text anzeige;
    private Text hinweis;

    public EinlassBuehne(Einlass pEinlass) {
        einlass = pEinlass;
        this.setColor(225, 235, 245);

        anzeige = new Text("", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        hinweis = new Text("", 0, 40, 460);
        this.add(hinweis);

        Knopf kommt = new Knopf("kommt", this);
        kommt.setPosition(-110, -40);
        this.add(kommt);

        Knopf geht = new Knopf("geht", this);
        geht.setPosition(110, -40);
        this.add(geht);

        this.aktualisiere();
    }

    @Override
    public void knopfGedrueckt(String pName) {
        boolean erlaubt;
        if (pName.equals("kommt")) {
            erlaubt = einlass.betreten();
        } else {
            erlaubt = einlass.verlassen();
        }
        this.aktualisiere();
        if (!erlaubt) {
            hinweis.showText("Das geht gerade nicht.");
        }
    }

    private void aktualisiere() {
        anzeige.showText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        hinweis.showText("Freie Plätze: " + einlass.getFreiePlaetze());
    }
}
```

```java Knopf.java hidden
import org.openpatch.scratch.ui.*;

/** Ein Knopf, der jeden Druck an einen Lauscher weitergibt. */
public class Knopf extends Button {

    private KnopfLauscher lauscher;

    public Knopf(String pName, KnopfLauscher pLauscher) {
        super(pName);
        lauscher = pLauscher;
    }

    @Override
    public void whenPressed() {
        lauscher.knopfGedrueckt(this.getLabel());
    }
}
```

```java KnopfLauscher.java hidden
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

```java EinlassTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class EinlassTest {

    @Test
    void normalfall() {
        Einlass einlass = new Einlass(5);
        assertTrue(einlass.betreten());
        assertTrue(einlass.betreten());
        assertTrue(einlass.verlassen());
        assertEquals(1, einlass.getAnzahl());
        assertEquals(4, einlass.getFreiePlaetze());
    }

    @Test
    void vollerRaum() {
        Einlass einlass = new Einlass(2);
        einlass.betreten();
        assertFalse(einlass.istVoll(), "Bei 1 von 2 ist noch Platz.");
        assertTrue(einlass.betreten(), "Der letzte Platz darf besetzt werden.");
        assertTrue(einlass.istVoll());
        assertFalse(einlass.betreten(), "Der Raum ist voll.");
        assertEquals(2, einlass.getAnzahl(), "Wer abgelehnt wird, zählt nicht mit.");
    }

    @Test
    void leererRaum() {
        Einlass einlass = new Einlass(2);
        assertFalse(einlass.verlassen(), "Aus einem leeren Raum kann niemand gehen.");
        assertEquals(0, einlass.getAnzahl());
    }
}
```

:::

::::collapsible{title="Tipp 1: Mit dem Einfachen anfangen"}

Beginne mit `getFreiePlaetze` und `istVoll`. Beide brauchen nur eine Zeile. `istVoll` kannst du danach in `betreten` benutzen.

::::

::::collapsible{title="Tipp 2: Zwei Aufgaben in einer Methode"}

`betreten` tut zweierlei: Sie ändert vielleicht `anzahl`, und sie sagt, ob es geklappt hat. Prüfe zuerst den Fall, in dem es **nicht** klappt, und verlasse dort die Methode mit `return false;`.

::::

::::collapsible{title="Tipp 3: Gerüst für betreten"}

```java
if (this.istVoll()) {
    return false;
}
// hier ändern
return true;
```

::::

:::protect{password="java-q-10-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Einlass.java
/** Zählt, wie viele Personen gerade in einem Raum sind. */
public class Einlass {

    private int maximum;
    private int anzahl;

    /** @param pMaximum so viele Personen dürfen hinein, mindestens 1 */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        return true;
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        return true;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }
}
```

:::

## Wie erfährt die Oberfläche von Änderungen?

Bisher ruft die Bühne nach jedem Klick selbst `aktualisiere()` auf. Das reicht, solange es **eine** Bühne gibt und nur sie etwas ändert. Und wenn eine Lichtschranke an einer zweiten Tür mitzählt? Dann ändert sich die Zahl, und die Bühne bemerkt es nicht.

Die Logik müsste Bescheid sagen. Aber sie darf die Oberfläche nicht kennen! Die Auflösung kennst du aus der letzten Lektion: Die Logik kennt nur eine **Schnittstelle**.

:::snippet{#definition}
Ein :t[Beobachter]{#beobachter} (englisch *observer*) meldet sich bei einem Objekt an und wird benachrichtigt, wenn sich dessen Zustand ändert. Das beobachtete Objekt kennt nur die Schnittstelle des Beobachters.
:::

```mermaid
classDiagram
    class Einlass {
        -maximum: int
        -anzahl: int
        -beobachter: EinlassBeobachter
        +setBeobachter(pBeobachter: EinlassBeobachter)
        +betreten() boolean
        +verlassen() boolean
        +getAnzahl() int
        +getMaximum() int
        +getFreiePlaetze() int
        +istVoll() boolean
    }
    class EinlassBeobachter {
        <<interface>>
        +einlassGeaendert()
    }
    class EinlassBuehne {
        -einlass: Einlass
        +einlassGeaendert()
    }
    Einlass --> EinlassBeobachter : beobachter
    EinlassBeobachter <|.. EinlassBuehne
    EinlassBuehne --> Einlass : einlass
```

:::snippet{#aufgabe}
Hier kommt jede Sekunde jemand durch die zweite Tür, ganz ohne Klick. Starte das Programm.

a) Verfolge im Quelltext, wie die neue Zahl auf den Bildschirm kommt. Beginne bei der Klasse `Lichtschranke`.

b) Nimm die Zeile mit `setBeobachter` heraus. Was geschieht jetzt? Zählt der `Einlass` noch?
:::

:::codebude{id="java-oberflaeche-trennen-beobachter" height="720px" dock="Java: Einlass mit Beobachter"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    Einlass einlass = new Einlass(5);
    EinlassBuehne buehne = new EinlassBuehne(einlass);
    buehne.add(new Lichtschranke(einlass));
    fenster.setStage(buehne);
}
```

```java Einlass.java
/**
 * Zählt, wie viele Personen gerade in einem Raum sind.
 *
 * Die Klasse kennt keine Fenster, keine Knöpfe und keine Farben. Deshalb
 * passt sie zu jeder Oberfläche.
 */
public class Einlass {

    private int maximum;
    private int anzahl;
    private EinlassBeobachter beobachter;

    /**
     * Erzeugt einen leeren Raum.
     *
     * @param pMaximum so viele Personen dürfen hinein, mindestens 1;
     *                 bei kleineren Werten gilt 1
     */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Legt fest, wer von Änderungen erfährt. Mit null erfährt es niemand. */
    public void setBeobachter(EinlassBeobachter pBeobachter) {
        beobachter = pBeobachter;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        this.melde();
        return true;
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        this.melde();
        return true;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    private void melde() {
        if (beobachter != null) {
            beobachter.einlassGeaendert();
        }
    }
}
```

```java EinlassBeobachter.java
/**
 * Wer diese Schnittstelle erfüllt, kann bei einem Einlass angemeldet werden
 * und erfährt dann davon, wenn sich die Zahl der Personen ändert.
 */
public interface EinlassBeobachter {

    /**
     * Wird nach jeder Änderung aufgerufen. Die neuen Werte fragt man beim
     * Einlass ab. Abgelehnte Versuche werden nicht gemeldet.
     */
    void einlassGeaendert();
}
```

```java EinlassBuehne.java
import org.openpatch.scratch.*;

/** Zeigt einen Einlass an und gibt Knopfdrücke an ihn weiter. */
public class EinlassBuehne extends Stage implements KnopfLauscher, EinlassBeobachter {

    private Einlass einlass;
    private Text anzeige;
    private Text hinweis;

    public EinlassBuehne(Einlass pEinlass) {
        einlass = pEinlass;
        this.setColor(225, 235, 245);

        anzeige = new Text("", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        hinweis = new Text("", 0, 40, 460);
        this.add(hinweis);

        Knopf kommt = new Knopf("kommt", this);
        kommt.setPosition(-110, -40);
        this.add(kommt);

        Knopf geht = new Knopf("geht", this);
        geht.setPosition(110, -40);
        this.add(geht);

        einlass.setBeobachter(this);
        this.einlassGeaendert();
    }

    @Override
    public void einlassGeaendert() {
        anzeige.showText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        if (einlass.istVoll()) {
            hinweis.showText("Der Raum ist voll.");
        } else {
            hinweis.showText("");
        }
    }

    @Override
    public void knopfGedrueckt(String pName) {
        if (pName.equals("kommt") && !einlass.betreten()) {
            hinweis.showText("Bitte warten. Der Raum ist voll.");
        }
        if (pName.equals("geht") && !einlass.verlassen()) {
            hinweis.showText("Es ist niemand mehr im Raum.");
        }
    }
}
```

```java Lichtschranke.java
import org.openpatch.scratch.*;

/** Eine zweite Tür: Jede Sekunde möchte jemand hinein. */
public class Lichtschranke extends Sprite {

    private Einlass einlass;
    private Timer uhr;

    public Lichtschranke(Einlass pEinlass) {
        einlass = pEinlass;
        uhr = new Timer();
    }

    @Override
    public void run() {
        if (uhr.every(1)) {
            einlass.betreten();
        }
    }
}
```

```java Knopf.java hidden
import org.openpatch.scratch.ui.*;

/** Ein Knopf, der jeden Druck an einen Lauscher weitergibt. */
public class Knopf extends Button {

    private KnopfLauscher lauscher;

    public Knopf(String pName, KnopfLauscher pLauscher) {
        super(pName);
        lauscher = pLauscher;
    }

    @Override
    public void whenPressed() {
        lauscher.knopfGedrueckt(this.getLabel());
    }
}
```

```java KnopfLauscher.java hidden
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

:::

::::collapsible{title="Auflösung"}

a) `Lichtschranke` ruft `einlass.betreten()` auf. `Einlass` erhöht `anzahl` und ruft `melde()` auf. Diese Methode ruft `einlassGeaendert()` beim Beobachter auf. Das ist die Bühne. Sie fragt die neuen Werte ab und ändert den Text.

b) Die Anzeige bleibt bei 0 stehen, auch wenn du klickst. Der `Einlass` zählt trotzdem weiter: Sind fünf Personen drin, erscheint beim Klick auf „kommt“ der Hinweis, dass der Raum voll ist. Es erfährt nur niemand von den Änderungen.

::::

## Dieselbe Logik, eine andere Oberfläche

Jetzt zahlt sich die Trennung aus. Hier ist der Kern einer zweiten Oberfläche, diesmal mit **Swing**. Sie läuft nicht im Browser, aber auf deinem Rechner:

```java EinlassFenster.java (Auszug)
public class EinlassFenster implements EinlassBeobachter {

    private Einlass einlass;
    private JLabel anzeige;
    private JProgressBar balken;
    // ...

    public EinlassFenster(Einlass pEinlass) {
        einlass = pEinlass;
        // ...
        JButton kommt = new JButton("kommt");
        kommt.addActionListener(ereignis -> this.kommtGedrueckt());
        // ...
        einlass.setBeobachter(this);
        this.einlassGeaendert();
    }

    @Override
    public void einlassGeaendert() {
        anzeige.setText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        balken.setValue(einlass.getAnzahl());
        hinweis.setText(einlass.istVoll() ? "Der Raum ist voll." : " ");
    }
}
```

::archive[Projekt: Einlass mit Swing]{name="oberflaechen-einlass"}

:::snippet{#aufgabe}
Lade das Projekt herunter. Du brauchst Java ab Version 25. Starte es mit `java EinlassStarten.java` oder in deiner Entwicklungsumgebung.

a) Vergleiche `Einlass.java` im Projekt mit der Datei im Programmierbereich oben. Was ist anders?

b) Stelle die beiden Oberflächen gegenüber: Welche Methode entspricht `showText`? Wie erfährt Swing von einem Klick? Wie werden die Knöpfe angeordnet?

c) Schlage [JProgressBar](https://docs.oracle.com/en/java/javase/25/docs/api/java.desktop/javax/swing/JProgressBar.html) nach und sorge dafür, dass auf dem Balken die Prozentzahl steht.
:::

:::protect{password="java-q-10-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Nichts.** Die Dateien sind Zeichen für Zeichen gleich, ebenso `EinlassBeobachter.java`.

b)

| | Scratch for Java | Swing |
| --- | --- | --- |
| Text ändern | `showText` | `setText` |
| auf einen Klick reagieren | `whenPressed` überschreiben | mit `addActionListener` anmelden |
| anordnen | Koordinaten mit `setPosition` | Layout-Manager `BorderLayout` und `GridLayout` |

c) Im Konstruktor von `EinlassFenster`:

```java
balken.setStringPainted(true);
```

Ohne eigenen Text zeigt der Balken dann die Prozentzahl an.

:::

## Standardaufgabe: Gruppen, zuerst mit Tests

:::snippet{#aufgabe}
Oft kommt eine ganze Gruppe. Neue Regel:

> `gruppeBetreten(int pPersonen)` lässt eine Gruppe nur **vollständig** hinein. Passt sie nicht ganz, bleibt sie draußen, und die Methode liefert `false`. Das gilt auch für unsinnige Größen wie 0 oder −3. Eine erfolgreiche Gruppe löst genau **eine** Meldung aus.

a) Stelle **vor** dem Programmieren eine Testtabelle auf. Denke an Normalfall, Grenzfall, Sonderfall und Fehlerfall.

b) Schreibe daraus mindestens **vier** eigene Tests in `GruppenTest`.

c) Implementiere die Methode. Prüfe sie mit deinen Tests.

d) Ergänze in der Bühne einen Knopf „Gruppe (3)“.
:::

::textinput{id="java-oberflaeche-trennen-testtabelle" placeholder="Maximum | schon drin | Gruppe | erwartet | danach drin" height="170px"}

:::codebude{id="java-oberflaeche-trennen-gruppe" height="720px" dock="Java: Gruppen"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new EinlassBuehne(new Einlass(10)));
}
```

```java Einlass.java
/**
 * Zählt, wie viele Personen gerade in einem Raum sind.
 *
 * Die Klasse kennt keine Fenster, keine Knöpfe und keine Farben. Deshalb
 * passt sie zu jeder Oberfläche.
 */
public class Einlass {

    private int maximum;
    private int anzahl;
    private EinlassBeobachter beobachter;

    /**
     * Erzeugt einen leeren Raum.
     *
     * @param pMaximum so viele Personen dürfen hinein, mindestens 1;
     *                 bei kleineren Werten gilt 1
     */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Legt fest, wer von Änderungen erfährt. Mit null erfährt es niemand. */
    public void setBeobachter(EinlassBeobachter pBeobachter) {
        beobachter = pBeobachter;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        this.melde();
        return true;
    }

    /**
     * Eine Gruppe möchte hinein, und zwar vollständig.
     *
     * @param pPersonen die Größe der Gruppe
     * @return false, wenn nicht alle hineinpassen oder pPersonen kleiner als 1 ist;
     *         dann ändert sich nichts
     */
    public boolean gruppeBetreten(int pPersonen) {
        return false; // ersetze diese Zeile
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        this.melde();
        return true;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    private void melde() {
        if (beobachter != null) {
            beobachter.einlassGeaendert();
        }
    }
}
```

```java GruppenTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class GruppenTest {

    /** Zählt die Meldungen mit. */
    class Zaehler implements EinlassBeobachter {
        int meldungen = 0;

        public void einlassGeaendert() {
            meldungen++;
        }
    }

    @Test
    void normalfall() {
        Einlass einlass = new Einlass(10);
        assertTrue(einlass.gruppeBetreten(4));
        assertEquals(4, einlass.getAnzahl());
    }

    // Deine Tests
}
```

```java EinlassBuehne.java
import org.openpatch.scratch.*;

/** Zeigt einen Einlass an und gibt Knopfdrücke an ihn weiter. */
public class EinlassBuehne extends Stage implements KnopfLauscher, EinlassBeobachter {

    private Einlass einlass;
    private Text anzeige;
    private Text hinweis;

    public EinlassBuehne(Einlass pEinlass) {
        einlass = pEinlass;
        this.setColor(225, 235, 245);

        anzeige = new Text("", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        hinweis = new Text("", 0, 40, 460);
        this.add(hinweis);

        Knopf kommt = new Knopf("kommt", this);
        kommt.setPosition(-110, -40);
        this.add(kommt);

        Knopf geht = new Knopf("geht", this);
        geht.setPosition(110, -40);
        this.add(geht);

        einlass.setBeobachter(this);
        this.einlassGeaendert();
    }

    @Override
    public void einlassGeaendert() {
        anzeige.showText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        if (einlass.istVoll()) {
            hinweis.showText("Der Raum ist voll.");
        } else {
            hinweis.showText("");
        }
    }

    @Override
    public void knopfGedrueckt(String pName) {
        if (pName.equals("kommt") && !einlass.betreten()) {
            hinweis.showText("Bitte warten. Der Raum ist voll.");
        }
        if (pName.equals("geht") && !einlass.verlassen()) {
            hinweis.showText("Es ist niemand mehr im Raum.");
        }
    }
}
```

```java EinlassBeobachter.java
/**
 * Wer diese Schnittstelle erfüllt, kann bei einem Einlass angemeldet werden
 * und erfährt dann davon, wenn sich die Zahl der Personen ändert.
 */
public interface EinlassBeobachter {

    /**
     * Wird nach jeder Änderung aufgerufen. Die neuen Werte fragt man beim
     * Einlass ab. Abgelehnte Versuche werden nicht gemeldet.
     */
    void einlassGeaendert();
}
```

```java Knopf.java hidden
import org.openpatch.scratch.ui.*;

/** Ein Knopf, der jeden Druck an einen Lauscher weitergibt. */
public class Knopf extends Button {

    private KnopfLauscher lauscher;

    public Knopf(String pName, KnopfLauscher pLauscher) {
        super(pName);
        lauscher = pLauscher;
    }

    @Override
    public void whenPressed() {
        lauscher.knopfGedrueckt(this.getLabel());
    }
}
```

```java KnopfLauscher.java hidden
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

:::

::::collapsible{title="Tipp 1: Wo liegen die Grenzen?"}

Prüfe den letzten Wert, der noch passt, und den ersten, der nicht mehr passt. Bei 10 Plätzen und 4 Personen im Raum sind das Gruppen mit 6 und mit 7 Personen.

::::

::::collapsible{title="Tipp 2: Meldungen zählen"}

Erzeuge im Test einen `Zaehler`, melde ihn mit `setBeobachter` an und prüfe danach `zaehler.meldungen`.

::::

::::collapsible{title="Tipp 3: Nicht betreten() in einer Schleife"}

Eine Schleife mit `betreten()` lässt vielleicht nur die halbe Gruppe hinein und meldet jede Person einzeln. Prüfe zuerst, ob alle hineinpassen, und ändere dann `anzahl` **einmal**.

::::

:::protect{password="java-q-10-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Art | Maximum | schon drin | Gruppe | erwartet | danach drin |
| --- | --- | --- | --- | --- | --- |
| Normalfall | 10 | 0 | 4 | `true` | 4 |
| Grenzfall, passt genau | 10 | 4 | 6 | `true` | 10 |
| Grenzfall, eine Person zu viel | 10 | 4 | 7 | `false` | 4 |
| Sonderfall, voller Raum | 1 | 1 | 1 | `false` | 1 |
| Fehlerfall | 10 | 4 | 0 | `false` | 4 |
| Fehlerfall | 10 | 4 | −3 | `false` | 4 |

```java Einlass.java
/**
 * Zählt, wie viele Personen gerade in einem Raum sind.
 *
 * Die Klasse kennt keine Fenster, keine Knöpfe und keine Farben. Deshalb
 * passt sie zu jeder Oberfläche.
 */
public class Einlass {

    private int maximum;
    private int anzahl;
    private EinlassBeobachter beobachter;

    /**
     * Erzeugt einen leeren Raum.
     *
     * @param pMaximum so viele Personen dürfen hinein, mindestens 1;
     *                 bei kleineren Werten gilt 1
     */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Legt fest, wer von Änderungen erfährt. Mit null erfährt es niemand. */
    public void setBeobachter(EinlassBeobachter pBeobachter) {
        beobachter = pBeobachter;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        this.melde();
        return true;
    }

    /**
     * Eine Gruppe möchte hinein, und zwar vollständig.
     *
     * @param pPersonen die Größe der Gruppe
     * @return false, wenn nicht alle hineinpassen oder pPersonen kleiner als 1 ist;
     *         dann ändert sich nichts
     */
    public boolean gruppeBetreten(int pPersonen) {
        if (pPersonen < 1 || pPersonen > this.getFreiePlaetze()) {
            return false;
        }
        anzahl += pPersonen;
        this.melde();
        return true;
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        this.melde();
        return true;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    private void melde() {
        if (beobachter != null) {
            beobachter.einlassGeaendert();
        }
    }
}
```

```java GruppenTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class GruppenTest {

    /** Zählt die Meldungen mit. */
    class Zaehler implements EinlassBeobachter {
        int meldungen = 0;

        public void einlassGeaendert() {
            meldungen++;
        }
    }

    @Test
    void normalfall() {
        Einlass einlass = new Einlass(10);
        assertTrue(einlass.gruppeBetreten(4));
        assertEquals(4, einlass.getAnzahl());
    }

    @Test
    void passtGenau() {
        Einlass einlass = new Einlass(10);
        einlass.gruppeBetreten(4);
        assertTrue(einlass.gruppeBetreten(6));
        assertTrue(einlass.istVoll());
    }

    @Test
    void einePersonZuViel() {
        Einlass einlass = new Einlass(10);
        einlass.gruppeBetreten(4);
        assertFalse(einlass.gruppeBetreten(7));
        assertEquals(4, einlass.getAnzahl(), "Niemand aus der Gruppe darf hinein.");
    }

    @Test
    void vollerRaum() {
        Einlass einlass = new Einlass(1);
        einlass.betreten();
        assertFalse(einlass.gruppeBetreten(1));
        assertEquals(1, einlass.getAnzahl());
    }

    @Test
    void unsinnigeGroessen() {
        Einlass einlass = new Einlass(10);
        einlass.gruppeBetreten(4);
        assertFalse(einlass.gruppeBetreten(0));
        assertFalse(einlass.gruppeBetreten(-3));
        assertEquals(4, einlass.getAnzahl());
    }

    @Test
    void genauEineMeldung() {
        Einlass einlass = new Einlass(10);
        Zaehler zaehler = new Zaehler();
        einlass.setBeobachter(zaehler);
        einlass.gruppeBetreten(4);
        assertEquals(1, zaehler.meldungen);
        einlass.gruppeBetreten(99);
        assertEquals(1, zaehler.meldungen, "Abgelehnte Gruppen werden nicht gemeldet.");
    }
}
```

d) Der neue Knopf steht zum Beispiel unter den beiden anderen:

```java EinlassBuehne.java
import org.openpatch.scratch.*;

/** Zeigt einen Einlass an und gibt Knopfdrücke an ihn weiter. */
public class EinlassBuehne extends Stage implements KnopfLauscher, EinlassBeobachter {

    private Einlass einlass;
    private Text anzeige;
    private Text hinweis;

    public EinlassBuehne(Einlass pEinlass) {
        einlass = pEinlass;
        this.setColor(225, 235, 245);

        anzeige = new Text("", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        hinweis = new Text("", 0, 40, 460);
        this.add(hinweis);

        Knopf kommt = new Knopf("kommt", this);
        kommt.setPosition(-110, -40);
        this.add(kommt);

        Knopf geht = new Knopf("geht", this);
        geht.setPosition(110, -40);
        this.add(geht);

        Knopf gruppe = new Knopf("Gruppe (3)", this);
        gruppe.setPosition(0, -100);
        this.add(gruppe);

        einlass.setBeobachter(this);
        this.einlassGeaendert();
    }

    @Override
    public void einlassGeaendert() {
        anzeige.showText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        if (einlass.istVoll()) {
            hinweis.showText("Der Raum ist voll.");
        } else {
            hinweis.showText("");
        }
    }

    @Override
    public void knopfGedrueckt(String pName) {
        if (pName.equals("kommt") && !einlass.betreten()) {
            hinweis.showText("Bitte warten. Der Raum ist voll.");
        }
        if (pName.equals("geht") && !einlass.verlassen()) {
            hinweis.showText("Es ist niemand mehr im Raum.");
        }
        if (pName.equals("Gruppe (3)") && !einlass.gruppeBetreten(3)) {
            hinweis.showText("Für diese Gruppe reicht der Platz nicht.");
        }
    }
}
```

:::

## Knobelaufgabe

:::snippet{#challenge}
**Eine dritte Oberfläche.** Baue eine Oberfläche, die ganz anders aussieht, und benutze `Einlass` und `EinlassBeobachter` **unverändert**. Ideen:

- eine Bedienung nur mit Text: `IO.readln` fragt nach „k“, „g“ oder „ende“
- eine Ampel, die ab 80 % gelb und bei vollem Raum rot leuchtet
- eine Anzeige für Menschen, die nicht gut sehen: riesige Schrift, dazu ein Klang

Beantworte danach: Hättest du gern etwas an `Einlass` geändert? Ist das ein Zeichen für eine Lücke in der Logik, oder wolltest du etwas hineinschreiben, das nicht hingehört?
:::

:::codebude{id="java-oberflaeche-trennen-dritte" height="700px" dock="Java: Dritte Oberfläche" files="create,rename,delete"}

```java Main.java
void main() {
    Einlass einlass = new Einlass(5);
    einlass.betreten();
    IO.println(einlass.getAnzahl() + " von " + einlass.getMaximum());
    // Verbinde den Einlass mit deiner Oberfläche.
}
```

```java Einlass.java
/**
 * Zählt, wie viele Personen gerade in einem Raum sind.
 *
 * Die Klasse kennt keine Fenster, keine Knöpfe und keine Farben. Deshalb
 * passt sie zu jeder Oberfläche.
 */
public class Einlass {

    private int maximum;
    private int anzahl;
    private EinlassBeobachter beobachter;

    /**
     * Erzeugt einen leeren Raum.
     *
     * @param pMaximum so viele Personen dürfen hinein, mindestens 1;
     *                 bei kleineren Werten gilt 1
     */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Legt fest, wer von Änderungen erfährt. Mit null erfährt es niemand. */
    public void setBeobachter(EinlassBeobachter pBeobachter) {
        beobachter = pBeobachter;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        this.melde();
        return true;
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        this.melde();
        return true;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    private void melde() {
        if (beobachter != null) {
            beobachter.einlassGeaendert();
        }
    }
}
```

```java EinlassBeobachter.java
/**
 * Wer diese Schnittstelle erfüllt, kann bei einem Einlass angemeldet werden
 * und erfährt dann davon, wenn sich die Zahl der Personen ändert.
 */
public interface EinlassBeobachter {

    /**
     * Wird nach jeder Änderung aufgerufen. Die neuen Werte fragt man beim
     * Einlass ab. Abgelehnte Versuche werden nicht gemeldet.
     */
    void einlassGeaendert();
}
```

:::

:::protect{password="java-q-10-4-4" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

Die Bedienung nur mit Text, als eigene Klasse:

```java Main.java
void main() {
    new TextOberflaeche(new Einlass(5)).starte();
}
```

```java TextOberflaeche.java
/** Bedient einen Einlass nur mit Texteingaben. */
public class TextOberflaeche implements EinlassBeobachter {

    private Einlass einlass;

    public TextOberflaeche(Einlass pEinlass) {
        einlass = pEinlass;
        einlass.setBeobachter(this);
    }

    /** Fragt so lange nach Befehlen, bis "ende" eingegeben wird. */
    public void starte() {
        String befehl = "";
        while (!befehl.equals("ende")) {
            befehl = IO.readln("k = kommt, g = geht, ende: ");
            if (befehl.equals("k") && !einlass.betreten()) {
                IO.println("Der Raum ist voll.");
            }
            if (befehl.equals("g") && !einlass.verlassen()) {
                IO.println("Es ist niemand da.");
            }
        }
    }

    @Override
    public void einlassGeaendert() {
        IO.println(einlass.getAnzahl() + " von " + einlass.getMaximum());
    }
}
```

**Für die Ampel** brauchst du den Anteil der belegten Plätze. Er lässt sich aus `getAnzahl()` und `getMaximum()` berechnen. Ob die Grenze von 80 % in die Oberfläche oder in die Logik gehört, hängt davon ab, was sie bedeutet: Ist sie nur eine Farbe, gehört sie zur Oberfläche. Müssen ab 80 % die Türen geöffnet werden, ist es eine Regel.

:::

---

## Selbsttest

::::multievent

**1. Warum ist es ein Problem, die Personenzahl aus dem Text der Anzeige zu lesen?**

{r1{Weil Text mehr Speicher braucht als eine Zahl.}}

{r1{!Weil dann eine Änderung am Aussehen das Zählen kaputt machen kann.}}

{r1{Weil parseInt nur einmal aufgerufen werden darf.}}

{h{Denke an den Wunsch: 3 Gäste statt 3.}}
{H{Richtig!}}

**2. Was gehört in die Logik?** (Mehrfachauswahl)

{c1{!die Regel, wie viele Personen erlaubt sind}}

{c1{!die Berechnung der freien Plätze}}

{c1{die Farbe des Hintergrunds}}

{c1{die Position eines Knopfes}}

{h{Was würde auch bei einer Oberfläche nur mit Text noch gelten?}}
{H{Richtig!}}

**3. Wer kennt wen in einem gut getrennten Entwurf?**

{r2{Die Logik kennt die Klasse der Oberfläche, die Oberfläche kennt die Logik nicht.}}

{r2{!Die Oberfläche kennt die Logik, die Logik kennt höchstens eine Schnittstelle.}}

{r2{Beide kennen sich gegenseitig mit ihren genauen Klassen.}}

{h{Die Logik soll ohne Oberfläche übersetzbar bleiben.}}
{H{Richtig!}}

**4. Woran erkennst du schon an den ersten Zeilen, dass eine Logikklasse an einer Oberfläche hängt?**

{r3{!an einem import aus einer Oberflächenbibliothek}}

{r3{an privaten Attributen}}

{r3{an einem Kommentar}}

{h{Was müsste dort stehen, damit die Klasse einen Text auf der Bühne benutzen kann?}}
{H{Richtig!}}

**5. Ein Raum für 10 Personen, 4 sind drin. Wie groß darf eine Gruppe höchstens sein?**

{z{6}}

{h{Rechne die freien Plätze aus.}}
{H{Richtig! 6 und 7 sind deshalb die wichtigsten Testfälle.}}

**6. Was tut ein Beobachter?**

{r4{Er sucht in regelmäßigen Abständen nach Fehlern.}}

{r4{Er verhindert Änderungen an einem Objekt.}}

{r4{!Er wird benachrichtigt, wenn sich ein anderes Objekt geändert hat.}}

{h{Er muss nicht ständig nachfragen.}}
{H{Richtig!}}

**7. Was musste an der Klasse Einlass geändert werden, damit sie mit Swing funktioniert?**

{r5{Die Attribute mussten öffentlich werden.}}

{r5{Sie musste von JFrame erben.}}

{r5{!Nichts.}}

{h{Vergleiche die beiden Dateien.}}
{H{Richtig! Genau das ist der Nutzen der Trennung.}}

::::
