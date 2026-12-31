---
title: Auf Ereignisse reagieren
index: 3
permaid: java-ereignisse
keywords:
  - java
  - qphase
  - lk
---

# Auf Ereignisse reagieren

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: modellieren objektorientierte Entwürfe mit Klassen, Schnittstellen und ihren Beziehungen (M); dokumentieren Klassen und Schnittstellen (A); implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I) -->

Bisher bestimmte **dein Programm** die Reihenfolge: erst fragen, dann rechnen, dann ausgeben. Bei einer Oberfläche bestimmt der Mensch davor. Vielleicht drückt er den Knopf sofort, vielleicht fünfmal, vielleicht nie. Wie schreibt man ein Programm, das nicht weiß, was als Nächstes passiert?

## Wer ruft hier wen auf?

:::snippet{#aufgabe}
Das Programm gibt fünf verschiedene Zeilen aus. Notiere **vor** dem Start: In welcher Reihenfolge erscheinen die Zeilen, die ohne Klick kommen? Was passiert, wenn du zuerst zweimal auf B und dann einmal auf A klickst?
:::

:::codebude{id="java-ereignisse-reihenfolge" height="640px" dock="Java: Wer ruft wen auf?"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    IO.println("main beginnt");
    Window fenster = new Window(480, 360);
    fenster.setStage(new Buehne());
    IO.println("main ist fertig");
}
```

```java Buehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Buehne extends Stage {

    public Buehne() {
        this.setColor(225, 235, 245);

        Button a = new Button("A") {
            @Override
            public void whenPressed() {
                IO.println("A wurde gedrückt");
            }
        };
        a.setPosition(0, 50);
        this.add(a);

        Button b = new Button("B") {
            @Override
            public void whenPressed() {
                IO.println("B wurde gedrückt");
            }
        };
        b.setPosition(0, -50);
        this.add(b);

        IO.println("Bühne ist aufgebaut");
    }
}
```

:::

::::collapsible{title="Auflösung"}

Ohne Klick erscheinen „main beginnt“, „Bühne ist aufgebaut“, „main ist fertig“. Danach folgen „B wurde gedrückt“, „B wurde gedrückt“, „A wurde gedrückt“.

`main` ist längst fertig, wenn der erste Klick kommt. Und nirgends in deinem Quelltext steht ein Aufruf von `whenPressed()`. **Die Bibliothek** ruft die Methode auf, sobald jemand klickt.

::::

:::snippet{#definition}
Ein :t[Ereignis]{#ereignis} (englisch *event*) ist etwas, das zu einem nicht vorhersehbaren Zeitpunkt geschieht: ein Klick, ein Tastendruck, ein abgelaufener Timer.

Eine Methode, die als Antwort darauf aufgerufen wird, heißt **Ereignismethode**. Du **schreibst** sie, aber du **rufst** sie nicht auf. Das übernimmt die Bibliothek.
:::

```mermaid
sequenceDiagram
    actor M as Mensch
    participant B as Bibliothek
    participant D as Deine Klasse
    D->>B: Knopf anmelden mit add
    Note over B: wartet
    M->>B: Klick
    B->>D: whenPressed()
    D-->>B: fertig
    Note over B: wartet wieder
```

:::snippet{#merken}
**Eine Ereignismethode muss schnell fertig sein.** Solange sie läuft, kann die Oberfläche nicht auf das nächste Ereignis reagieren. Eine lange Rechnung oder eine Pause lässt das Programm „einfrieren“. Solche Arbeit gehört in einen eigenen Thread, wie im Kapitel [Nebenläufigkeit](../08-nebenlaeufigkeit).
:::

## Weg 1: Überschreiben

Im Beispiel oben steht eine neue Schreibweise. Nach `new Button("A")` folgt ein Block mit einer Methode:

```java
Button a = new Button("A") {
    @Override
    public void whenPressed() {
        IO.println("A wurde gedrückt");
    }
};
```

Das ist eine **anonyme Klasse**: eine Unterklasse von `Button` ohne Namen, von der sofort ein Objekt erzeugt wird. Sie ist kurz, wenn man sie nur einmal braucht.

Zwei Dinge sind dabei wichtig:

- `this` meint **innerhalb** des Blocks den Knopf, nicht die Bühne.
- **Attribute** der Bühne darfst du benutzen und ändern. **Lokale Variablen** des Konstruktors darfst du nur lesen, wenn sie nach dem ersten Zuweisen nie mehr verändert werden.

:::snippet{#aufgabe}
**Gedankenexperiment:** Ein Taschenrechner hat 16 Knöpfe. Was stört dich an 16 anonymen Klassen im Konstruktor? Notiere zwei Nachteile.
:::

::textinput{id="java-ereignisse-nachteile" placeholder="1. ... 2. ..." height="100px"}

::::collapsible{title="Auflösung"}

- Fast derselbe Quelltext steht 16-mal da. Eine Änderung musst du 16-mal machen.
- Der Konstruktor vermischt zwei Aufgaben: die Oberfläche aufbauen und auf Klicks reagieren.
- Die Reaktionen lassen sich schlecht einzeln testen, denn die Klassen haben keine Namen.

::::

## Weg 2: Eine Schnittstelle

Schöner wäre **eine** Knopfklasse für alle. Sie meldet nur: „Ich wurde gedrückt.“ Wer die Meldung bekommt, soll ihr egal sein. Hauptsache, der Empfänger hat die passende Methode. Genau dafür gibt es :t[Schnittstellen]{#schnittstelle}.

:::codebude{id="java-ereignisse-lauscher" height="700px" dock="Java: Knopf und Lauscher"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Wuerfelbuehne());
}
```

```java KnopfLauscher.java
/**
 * Wer diese Schnittstelle erfüllt, kann sich bei einem Knopf anmelden
 * und erfährt dann von jedem Druck.
 */
public interface KnopfLauscher {

    /**
     * Wird aufgerufen, nachdem ein Knopf gedrückt wurde.
     *
     * @param pName die Aufschrift des gedrückten Knopfes
     */
    void knopfGedrueckt(String pName);
}
```

```java Knopf.java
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

```java Wuerfelbuehne.java
import org.openpatch.scratch.*;

public class Wuerfelbuehne extends Stage implements KnopfLauscher {

    private Text ergebnis;

    public Wuerfelbuehne() {
        this.setColor(225, 235, 245);

        ergebnis = new Text("Wähle einen Würfel", 0, 120, 460);
        ergebnis.setTextSize(28);
        this.add(ergebnis);

        String[] namen = {"W6", "W12", "W20"};
        for (int i = 0; i < namen.length; i++) {
            Knopf knopf = new Knopf(namen[i], this);
            knopf.setPosition(0, 40 - i * 60);
            this.add(knopf);
        }
    }

    @Override
    public void knopfGedrueckt(String pName) {
        int seiten = Integer.parseInt(pName.substring(1));
        ergebnis.showText(pName + ": " + this.pickRandom(1, seiten));
    }
}
```

:::

:::snippet{#aufgabe}
a) Verfolge einen Klick auf „W12“: Welche Methoden werden in welcher Reihenfolge aufgerufen, und von wem?

b) Ergänze einen Würfel mit acht Seiten. An wie vielen Stellen musst du etwas ändern?

c) `new Knopf(namen[i], this)`: Wofür steht `this`? Warum passt der Typ, obwohl der Konstruktor einen `KnopfLauscher` erwartet?
:::

:::protect{password="java-q-10-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Bibliothek ruft `whenPressed()` beim Knopf auf. Der Knopf ruft `getLabel()` bei sich selbst und dann `knopfGedrueckt("W12")` bei seinem Lauscher auf, also bei der Bühne. Die Bühne würfelt und ändert den Text.

b) Nur an **einer**: `"W8"` kommt in das Feld `namen`. Auch für vier Knöpfe reicht der Platz auf der Bühne gerade noch (y = −140).

c) `this` ist die Bühne, die gerade gebaut wird. Sie erfüllt die Schnittstelle (`implements KnopfLauscher`). Deshalb darf sie überall stehen, wo ein `KnopfLauscher` verlangt wird. Das ist :t[Polymorphie]{#polymorphie}.

:::

So sieht der Entwurf als Diagramm aus. Der Knopf kennt nur die **Schnittstelle**, nicht die Bühne:

```mermaid
classDiagram
    class Button {
        +whenPressed()
    }
    class Knopf {
        -lauscher: KnopfLauscher
        +Knopf(pName: String, pLauscher: KnopfLauscher)
        +whenPressed()
    }
    class KnopfLauscher {
        <<interface>>
        +knopfGedrueckt(pName: String)
    }
    class Wuerfelbuehne {
        -ergebnis: Text
        +knopfGedrueckt(pName: String)
    }
    Button <|-- Knopf
    Knopf --> KnopfLauscher : lauscher
    KnopfLauscher <|.. Wuerfelbuehne
```

:::snippet{#merken}
**Swing arbeitet genauso.** Dort heißt die Schnittstelle `ActionListener`, ihre einzige Methode `actionPerformed`. Man meldet sich mit `addActionListener` an:

```java
JButton knopf = new JButton("W6");
knopf.addActionListener(ereignis -> wuerfle(6));
```

Der Teil `ereignis -> wuerfle(6)` ist ein **Lambda-Ausdruck**. Er ist eine Kurzform für ein Objekt, das eine Schnittstelle mit **genau einer** Methode erfüllt.
:::

## Basisaufgabe: Lauter und leiser

:::snippet{#aufgabe}
Die Musikbox hat zwei Knöpfe, „lauter“ und „leiser“. Ergänze `knopfGedrueckt`:

- Jeder Druck ändert die Lautstärke um 1.
- Sie bleibt immer zwischen 0 und 10.
- Danach zeigt der Text den neuen Wert an, zum Beispiel „Lautstärke: 6“.
:::

:::codebude{id="java-ereignisse-lautstaerke" height="700px" dock="Java: Lauter und leiser"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Musikbox());
}
```

```java Musikbox.java
import org.openpatch.scratch.*;

public class Musikbox extends Stage implements KnopfLauscher {

    private int lautstaerke;
    private Text anzeige;

    public Musikbox() {
        this.setColor(225, 235, 245);
        lautstaerke = 5;

        anzeige = new Text("Lautstärke: 5", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        Knopf leiser = new Knopf("leiser", this);
        leiser.setPosition(-110, 0);
        this.add(leiser);

        Knopf lauter = new Knopf("lauter", this);
        lauter.setPosition(110, 0);
        this.add(lauter);
    }

    @Override
    public void knopfGedrueckt(String pName) {
        // Deine Lösung
    }

    public int getLautstaerke() {
        return lautstaerke;
    }

    public String getAnzeige() {
        return anzeige.getText();
    }
}
```

```java KnopfLauscher.java
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

```java Knopf.java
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

```java MusikboxTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class MusikboxTest {

    /** Eine Bühne braucht ein Fenster. Für Tests reicht ein unsichtbares. */
    @BeforeEach
    void fenster() {
        new HeadlessGame(480, 360);
    }

    @Test
    void lauterUndLeiser() {
        Musikbox box = new Musikbox();
        box.knopfGedrueckt("lauter");
        assertEquals(6, box.getLautstaerke());
        box.knopfGedrueckt("leiser");
        box.knopfGedrueckt("leiser");
        assertEquals(4, box.getLautstaerke());
    }

    @Test
    void obereGrenze() {
        Musikbox box = new Musikbox();
        for (int i = 0; i < 20; i++) {
            box.knopfGedrueckt("lauter");
        }
        assertEquals(10, box.getLautstaerke(), "Lauter als 10 geht nicht.");
        box.knopfGedrueckt("leiser");
        assertEquals(9, box.getLautstaerke(), "Nach der Grenze geht es sofort zurück.");
    }

    @Test
    void untereGrenze() {
        Musikbox box = new Musikbox();
        for (int i = 0; i < 20; i++) {
            box.knopfGedrueckt("leiser");
        }
        assertEquals(0, box.getLautstaerke(), "Leiser als 0 geht nicht.");
    }

    @Test
    void anzeige() {
        Musikbox box = new Musikbox();
        box.knopfGedrueckt("lauter");
        assertEquals("Lautstärke: 6", box.getAnzeige());
    }
}
```

:::

::::collapsible{title="Tipp 1: Zwei Fälle"}

Unterscheide mit `if`, welcher Name angekommen ist. Texte vergleichst du mit `equals`, nicht mit `==`.

::::

::::collapsible{title="Tipp 2: Die Grenzen"}

Prüfe die Grenze **vor** dem Ändern, zum Beispiel: Ist der Name „lauter“ **und** die Lautstärke kleiner als 10?

::::

::::collapsible{title="Tipp 3: Gerüst"}

```java
if (pName.equals("lauter") && lautstaerke < 10) {
    lautstaerke++;
}
// ... der andere Fall
// ... die Anzeige ändern mit anzeige.showText(...)
```

::::

:::protect{password="java-q-10-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Musikbox.java
import org.openpatch.scratch.*;

public class Musikbox extends Stage implements KnopfLauscher {

    private int lautstaerke;
    private Text anzeige;

    public Musikbox() {
        this.setColor(225, 235, 245);
        lautstaerke = 5;

        anzeige = new Text("Lautstärke: 5", 0, 100, 460);
        anzeige.setTextSize(28);
        this.add(anzeige);

        Knopf leiser = new Knopf("leiser", this);
        leiser.setPosition(-110, 0);
        this.add(leiser);

        Knopf lauter = new Knopf("lauter", this);
        lauter.setPosition(110, 0);
        this.add(lauter);
    }

    @Override
    public void knopfGedrueckt(String pName) {
        if (pName.equals("lauter") && lautstaerke < 10) {
            lautstaerke++;
        }
        if (pName.equals("leiser") && lautstaerke > 0) {
            lautstaerke--;
        }
        anzeige.showText("Lautstärke: " + lautstaerke);
    }

    public int getLautstaerke() {
        return lautstaerke;
    }

    public String getAnzeige() {
        return anzeige.getText();
    }
}
```

Der Test ruft `knopfGedrueckt` direkt auf. Dank der Schnittstelle muss dafür niemand klicken. Nur ein unsichtbares Fenster (`HeadlessGame`) ist nötig, weil die Bibliothek ohne Fenster keine Bühne erzeugt.

:::

## Standardaufgabe: Eine eigene Schnittstelle

:::snippet{#aufgabe}
Ein Farbmischer hat drei Regler: Rot, Grün und Blau. Alle drei melden sich bei derselben Stelle.

a) Entwirf die Schnittstelle `ReglerLauscher` mit **einer** Methode `reglerBewegt`. Sie bekommt den Namen des Reglers und den neuen Wert als ganze Zahl.

b) Dokumentiere Schnittstelle und Methode mit `/** … */`: Wann wird sie aufgerufen? Was bedeuten die Parameter? Welche Werte sind möglich?

c) Vervollständige die Klasse `Regler`. Der Bereich ist 0 bis 255, der Anfangswert 128, die Schrittweite 1.

d) Vervollständige den `Farbmischer`: Jede Bewegung ändert die Hintergrundfarbe.

Die Tests benutzen `reglerBewegt` schon. Bis die Methode in der Schnittstelle steht, meldet Codebude deshalb Fehler, und das Programm startet nicht.
:::

:::codebude{id="java-ereignisse-farbmischer" height="720px" dock="Java: Farbmischer"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Farbmischer());
}
```

```java ReglerLauscher.java
// b) Hier fehlt die Dokumentation.
public interface ReglerLauscher {

    // a) Hier fehlt die Methode.
}
```

```java Regler.java
import org.openpatch.scratch.ui.*;

/** Ein Regler von 0 bis 255, der jede Bewegung an einen Lauscher weitergibt. */
public class Regler extends Slider {

    private ReglerLauscher lauscher;

    public Regler(String pName, ReglerLauscher pLauscher) {
        super(pName, 0, 1, 0); // c) Bereich und Anfangswert anpassen
        lauscher = pLauscher;
    }

    // c) Welche Methode musst du überschreiben?
}
```

```java Farbmischer.java
import org.openpatch.scratch.*;

public class Farbmischer extends Stage implements ReglerLauscher {

    private int rot;
    private int gruen;
    private int blau;

    public Farbmischer() {
        rot = 128;
        gruen = 128;
        blau = 128;
        this.setColor(rot, gruen, blau);

        String[] namen = {"Rot", "Grün", "Blau"};
        for (int i = 0; i < namen.length; i++) {
            Regler regler = new Regler(namen[i], this);
            regler.setPosition(0, 80 - i * 60);
            this.add(regler);
        }
    }

    // d) Hier fehlt die Methode der Schnittstelle.

    public String getFarbe() {
        return rot + "," + gruen + "," + blau;
    }
}
```

```java ReglerTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class ReglerTest {

    /** Eine Bühne braucht ein Fenster. Für Tests reicht ein unsichtbares. */
    @BeforeEach
    void fenster() {
        new HeadlessGame(480, 360);
    }

    /** Merkt sich die letzte Meldung, statt etwas anzuzeigen. */
    class Merker implements ReglerLauscher {
        String meldung = "";

        public void reglerBewegt(String pName, int pWert) {
            meldung = pName + "=" + pWert;
        }
    }

    @Test
    void anfang() {
        Regler regler = new Regler("Rot", new Merker());
        assertEquals("Rot", regler.getLabel());
        assertEquals(128, regler.getValue());
        assertEquals(1, regler.getStep());
        regler.setValue(1000);
        assertEquals(255, regler.getValue(), "Der größte Wert ist 255.");
    }

    @Test
    void reglerMeldetSich() {
        Merker merker = new Merker();
        Regler regler = new Regler("Rot", merker);
        regler.whenChanged(200);
        assertEquals("Rot=200", merker.meldung);
    }

    @Test
    void mischen() {
        Farbmischer mischer = new Farbmischer();
        mischer.reglerBewegt("Rot", 255);
        mischer.reglerBewegt("Blau", 0);
        assertEquals("255,128,0", mischer.getFarbe());
        mischer.reglerBewegt("Grün", 7);
        assertEquals("255,7,0", mischer.getFarbe());
    }
}
```

:::

::::collapsible{title="Tipp 1: Beim Vorbild abschauen"}

`KnopfLauscher` und `Knopf` sind genauso gebaut. Vergleiche Datei für Datei.

::::

::::collapsible{title="Tipp 2: Von double zu int"}

`whenChanged` bekommt einen `double`. Weil die Schrittweite 1 ist, darfst du mit `(int)` umwandeln.

::::

:::protect{password="java-q-10-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java ReglerLauscher.java
/**
 * Wer diese Schnittstelle erfüllt, erfährt von jeder Bewegung eines Reglers.
 */
public interface ReglerLauscher {

    /**
     * Wird während des Ziehens bei jeder Änderung aufgerufen,
     * nicht erst beim Loslassen.
     *
     * @param pName der Name des bewegten Reglers
     * @param pWert der neue Wert, von 0 bis 255
     */
    void reglerBewegt(String pName, int pWert);
}
```

```java Regler.java
import org.openpatch.scratch.ui.*;

/** Ein Regler von 0 bis 255, der jede Bewegung an einen Lauscher weitergibt. */
public class Regler extends Slider {

    private ReglerLauscher lauscher;

    public Regler(String pName, ReglerLauscher pLauscher) {
        super(pName, 0, 255, 128);
        this.setStep(1);
        lauscher = pLauscher;
    }

    @Override
    public void whenChanged(double pWert) {
        lauscher.reglerBewegt(this.getLabel(), (int) pWert);
    }
}
```

```java Farbmischer.java
import org.openpatch.scratch.*;

public class Farbmischer extends Stage implements ReglerLauscher {

    private int rot;
    private int gruen;
    private int blau;

    public Farbmischer() {
        rot = 128;
        gruen = 128;
        blau = 128;
        this.setColor(rot, gruen, blau);

        String[] namen = {"Rot", "Grün", "Blau"};
        for (int i = 0; i < namen.length; i++) {
            Regler regler = new Regler(namen[i], this);
            regler.setPosition(0, 80 - i * 60);
            this.add(regler);
        }
    }

    @Override
    public void reglerBewegt(String pName, int pWert) {
        if (pName.equals("Rot")) {
            rot = pWert;
        } else if (pName.equals("Grün")) {
            gruen = pWert;
        } else if (pName.equals("Blau")) {
            blau = pWert;
        }
        this.setColor(rot, gruen, blau);
    }

    public String getFarbe() {
        return rot + "," + gruen + "," + blau;
    }
}
```

Der Test benutzt einen eigenen Lauscher, der sich die Meldung nur merkt. So prüft er den Regler **ohne** den Farbmischer. Auch das ist ein Gewinn der Schnittstelle.

:::

## Knobelaufgabe

:::snippet{#challenge}
**Mehrere Lauscher.** Beim Quiz drückt jemand den Buzzer. Das soll die Anzeige erfahren, die Punkteliste **und** der Tongeber.

Schreibe eine Klasse `Verteiler`, die selbst die Schnittstelle `KnopfLauscher` erfüllt und jede Meldung an beliebig viele angemeldete Lauscher weitergibt, in der Reihenfolge ihrer Anmeldung. Der Knopf bleibt **unverändert**.

Überlege weiter: Was sollte passieren, wenn sich jemand zweimal anmeldet? Und was könnte schiefgehen, wenn sich ein Lauscher **während** einer Meldung abmeldet?
:::

:::codebude{id="java-ereignisse-verteiler" height="700px" dock="Java: Verteiler"}

```java Main.java
void main() {
    Verteiler verteiler = new Verteiler();
    verteiler.melde(new Ausgabe("Anzeige"));
    verteiler.melde(new Ausgabe("Punkte"));
    verteiler.melde(new Ausgabe("Ton"));
    verteiler.knopfGedrueckt("Buzzer");
}
```

```java Verteiler.java
import nrw.List;

/** Gibt jede Meldung an alle angemeldeten Lauscher weiter. */
public class Verteiler implements KnopfLauscher {

    private List<KnopfLauscher> lauscher;

    public Verteiler() {
        lauscher = new List<KnopfLauscher>();
    }

    /** Meldet einen Lauscher an. */
    public void melde(KnopfLauscher pLauscher) {
        // Deine Lösung
    }

    @Override
    public void knopfGedrueckt(String pName) {
        // Deine Lösung
    }
}
```

```java Ausgabe.java
/** Ein Lauscher, der jede Meldung ausgibt. */
public class Ausgabe implements KnopfLauscher {

    private String ort;

    public Ausgabe(String pOrt) {
        ort = pOrt;
    }

    @Override
    public void knopfGedrueckt(String pName) {
        IO.println(ort + " hat erfahren: " + pName);
    }
}
```

```java KnopfLauscher.java
/** Wird über jeden Druck eines Knopfes informiert. */
public interface KnopfLauscher {

    /** @param pName die Aufschrift des gedrückten Knopfes */
    void knopfGedrueckt(String pName);
}
```

```java VerteilerTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class VerteilerTest {

    private String protokoll = "";

    /** Schreibt jede Meldung in das gemeinsame Protokoll. */
    class Schreiber implements KnopfLauscher {
        private String kuerzel;

        Schreiber(String pKuerzel) {
            kuerzel = pKuerzel;
        }

        public void knopfGedrueckt(String pName) {
            protokoll += kuerzel + ":" + pName + " ";
        }
    }

    @Test
    void ohneLauscher() {
        new Verteiler().knopfGedrueckt("Buzzer");
        assertEquals("", protokoll);
    }

    @Test
    void reihenfolge() {
        Verteiler verteiler = new Verteiler();
        verteiler.melde(new Schreiber("a"));
        verteiler.melde(new Schreiber("b"));
        verteiler.melde(new Schreiber("c"));
        verteiler.knopfGedrueckt("X");
        assertEquals("a:X b:X c:X ", protokoll);
    }

    @Test
    void mehrereMeldungen() {
        Verteiler verteiler = new Verteiler();
        verteiler.melde(new Schreiber("a"));
        verteiler.knopfGedrueckt("X");
        verteiler.melde(new Schreiber("b"));
        verteiler.knopfGedrueckt("Y");
        assertEquals("a:X a:Y b:Y ", protokoll);
    }
}
```

:::

:::protect{password="java-q-10-3-4" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Verteiler.java
import nrw.List;

/** Gibt jede Meldung an alle angemeldeten Lauscher weiter. */
public class Verteiler implements KnopfLauscher {

    private List<KnopfLauscher> lauscher;

    public Verteiler() {
        lauscher = new List<KnopfLauscher>();
    }

    /** Meldet einen Lauscher an. */
    public void melde(KnopfLauscher pLauscher) {
        lauscher.append(pLauscher);
    }

    @Override
    public void knopfGedrueckt(String pName) {
        lauscher.toFirst();
        while (lauscher.hasAccess()) {
            lauscher.getContent().knopfGedrueckt(pName);
            lauscher.next();
        }
    }
}
```

**Zweimal angemeldet:** Dann kommt jede Meldung doppelt an. Man kann vorher prüfen, ob der Lauscher schon in der Liste steht. Wichtig ist, dass die Dokumentation sagt, was gilt.

**Abmelden während der Meldung:** Die Liste hat nur **einen** Zeiger. Entfernt ein Lauscher sich selbst, rückt der Zeiger auf den Nachfolger, und das folgende `next()` überspringt diesen Nachfolger. Er erfährt nichts, und niemand bemerkt den Fehler. Eine Abhilfe ist, vor dem Verteilen eine Kopie der Liste anzulegen und diese zu durchlaufen.

:::

---

## Selbsttest

::::multievent

**1. Wer ruft die Methode whenPressed auf?**

{r1{die Methode main}}

{r1{der Konstruktor der Bühne}}

{r1{!die Bibliothek, sobald der Knopf gedrückt wird}}

{h{In deinem Quelltext steht nirgends ein Aufruf.}}
{H{Richtig!}}

**2. Welche dieser Dinge sind Ereignisse?** (Mehrfachauswahl)

{c1{!ein Mausklick}}

{c1{!ein abgelaufener Timer}}

{c1{!ein Tastendruck}}

{c1{ein Attribut}}

{h{Ein Ereignis geschieht zu einem Zeitpunkt, den dein Programm nicht kennt.}}
{H{Richtig!}}

**3. Was ist eine anonyme Klasse?**

{r2{eine Klasse mit privatem Konstruktor}}

{r2{!eine Klasse ohne Namen, von der sofort ein Objekt erzeugt wird}}

{r2{eine Klasse, deren Quelltext geheim ist}}

{h{Anonym heißt: ohne Namen.}}
{H{Richtig!}}

**4. Warum speichert der Knopf seinen Lauscher mit dem Typ der Schnittstelle und nicht mit dem Typ Wuerfelbuehne?**

{r3{Weil eine Bühne kein Objekt ist.}}

{r3{Weil Schnittstellen weniger Speicher brauchen.}}

{r3{!Weil der Knopf dann mit jeder Klasse zusammenarbeitet, die die Schnittstelle erfüllt.}}

{h{Der Knopf wurde auch in der Musikbox verwendet.}}
{H{Richtig! Er ist dadurch wiederverwendbar und leicht zu testen.}}

**5. In einer Ereignismethode steht eine Berechnung, die zehn Sekunden dauert. Was merkt man davon?**

{r4{Nichts, Ereignisse laufen immer nebenbei.}}

{r4{!Die Oberfläche reagiert so lange nicht.}}

{r4{Der Übersetzer meldet einen Fehler.}}

{h{Solange die Methode läuft, kann die Bibliothek nichts anderes tun.}}
{H{Richtig! Solche Arbeit gehört in einen eigenen Thread.}}

**6. Wie heißt die Schnittstelle, mit der man in Swing auf einen Knopf reagiert?**

{r5{!ActionListener}}

{r5{KnopfLauscher}}

{r5{Runnable}}

{h{Übersetzt heißt sie ungefähr: jemand, der auf Aktionen hört.}}
{H{Richtig! Angemeldet wird sie mit addActionListener.}}

::::
