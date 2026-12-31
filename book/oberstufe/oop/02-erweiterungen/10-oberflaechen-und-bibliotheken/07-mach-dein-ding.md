---
title: Mach dein Ding
index: 7
permaid: java-gui-projekt
keywords:
  - java
  - qphase
  - lk
---

# Mach dein Ding

Eine App, die jemand wirklich benutzt: deine Geschwister, dein Verein, dein Kurs oder nur du selbst. Du hast jetzt alles, was du dafür brauchst.

:::alert{info}
**Dieses Projekt ist freiwillig und wird nicht benotet.** Kein späteres Kapitel setzt es voraus. Du darfst abbrechen, umplanen oder nur die Vorlage verändern.
:::

## Wie groß soll es werden?

| Größe | Zeit | Das machst du |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst umgestalten und **ein** Element ergänzen |
| **Mittel** | 2 bis 3 Stunden | eine eigene Oberfläche entwerfen, mit getrennter Logik und ein paar Tests |
| **Groß** | offen, auch zu zweit | eine App mit mehreren Bühnen oder mit Swing, dazu eine Bibliothek, die im Kapitel nicht vorkam |

## Drei Ideen und eine freie

Jedes Startgerüst läuft sofort. Unten in der Datei stehen Vorschläge zum Ausbauen.

### Idee 1: Zeichenprogramm

Drücke die Maustaste und zeichne. Farbe und Löschen findest du unten.

:::codebude{id="java-gui-projekt-zeichnen" height="720px" dock="Java: Zeichenprogramm" files="create,upload,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Zeichenbrett());
}
```

```java Zeichenbrett.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Zeichenbrett extends Stage {

    private Pen stift;

    public Zeichenbrett() {
        this.setColor(250, 250, 245);

        stift = new Pen();
        stift.setSize(6);
        stift.setColor(30, 90, 200);
        this.add(stift);

        Choice farbe = new Choice("Farbe", "Blau", "Rot", "Grün") {
            @Override
            public void whenChanged(String pOption) {
                waehleFarbe(pOption);
            }
        };
        farbe.setWidth(230);
        farbe.setPosition(-115, -150);
        this.add(farbe);

        Button leeren = new Button("Alles löschen") {
            @Override
            public void whenPressed() {
                stift.eraseAll();
            }
        };
        leeren.setPosition(130, -150);
        this.add(leeren);
    }

    @Override
    public void run() {
        // Über den Bedienelementen wird nicht gezeichnet.
        if (this.isMouseDown() && this.getMouseY() > -120) {
            stift.setPosition(this.getMouseX(), this.getMouseY());
            stift.down();
        } else {
            stift.up();
        }
    }

    private void waehleFarbe(String pName) {
        if (pName.equals("Blau")) {
            stift.setColor(30, 90, 200);
        } else if (pName.equals("Rot")) {
            stift.setColor(200, 40, 40);
        } else {
            stift.setColor(30, 140, 70);
        }
    }

    // Ideen zum Ausbauen:
    // - ein Regler für die Strichstärke
    // - ein Radiergummi: Suche setErasing in der Dokumentation von Pen.
    // - ein Spiegel, der jeden Strich auf der anderen Seite wiederholt
}
```

:::

### Idee 2: Soundboard

Ein Knopf, ein Klang: für die Pause, das Theaterstück oder den nächsten Spieleabend. Schalte den Ton an.

:::codebude{id="java-gui-projekt-soundboard" height="720px" dock="Java: Soundboard" files="create,upload,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Soundboard());
}
```

```java Soundboard.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Soundboard extends Stage {

    public Soundboard() {
        this.setColor(150, 130, 200);

        // Aufschrift und Name des Klangs gehören paarweise zusammen.
        String[] texte = {"Fanfare", "Tür", "Buch", "Münzen", "Glas", "Topf"};
        String[] klaenge = {"jingles_nes00", "doorOpen_1", "bookFlip1",
                            "handleCoins", "impactGlass_heavy_000", "metalPot1"};

        for (int i = 0; i < texte.length; i++) {
            this.addSound(klaenge[i]);
            Klangknopf knopf = new Klangknopf(texte[i], klaenge[i]);
            // zwei Spalten, drei Zeilen
            knopf.setPosition(-110 + 220 * (i % 2), 100 - 80 * (i / 2));
            this.add(knopf);
        }
    }
}

/** Ein Knopf, der einen Klang der Bühne abspielt. */
class Klangknopf extends Button {

    private String klang;

    public Klangknopf(String pText, String pKlang) {
        super(pText);
        klang = pKlang;
        this.setHeight(60);
    }

    @Override
    public void whenPressed() {
        this.getStage().playSound(klang);
    }
}

// Ideen zum Ausbauen:
// - ein Regler für die Lautstärke
// - eine Zufallstaste
// - Tasten von 1 bis 6: Suche whenKeyPressed in der Dokumentation von Stage.
// - eine Aufnahme, die sich die Reihenfolge merkt und wieder abspielt
```

:::

Weitere Namen stehen in der [Liste der eingebauten Klänge](https://scratch4j.openpatch.org/sounds). Eigene Aufnahmen kannst du hochladen. Nimm nur Klänge, die du selbst gemacht hast oder benutzen darfst.

### Idee 3: Pixel-Editor

Klicke auf die Kästchen und male ein Bild aus acht mal acht Pixeln. Logik und Oberfläche sind schon getrennt.

:::codebude{id="java-gui-projekt-pixel" height="720px" dock="Java: Pixel-Editor" files="create,upload,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new PixelEditor(new Pixelbild(8)));
}
```

```java Pixelbild.java
/** Ein quadratisches Bild aus Pixeln, die an oder aus sind. */
public class Pixelbild {

    private boolean[][] pixel;

    public Pixelbild(int pGroesse) {
        pixel = new boolean[pGroesse][pGroesse];
    }

    public int getGroesse() {
        return pixel.length;
    }

    /** Schaltet ein Pixel um. Positionen außerhalb des Bildes ändern nichts. */
    public void schalteUm(int pZeile, int pSpalte) {
        if (this.liegtImBild(pZeile, pSpalte)) {
            pixel[pZeile][pSpalte] = !pixel[pZeile][pSpalte];
        }
    }

    public boolean istAn(int pZeile, int pSpalte) {
        return this.liegtImBild(pZeile, pSpalte) && pixel[pZeile][pSpalte];
    }

    private boolean liegtImBild(int pZeile, int pSpalte) {
        return pZeile >= 0 && pZeile < pixel.length && pSpalte >= 0 && pSpalte < pixel.length;
    }

    // Ideen zum Ausbauen:
    // - alles löschen, umkehren oder spiegeln
    // - mehrere Farben: Aus boolean[][] wird int[][].
    // - das Bild als Text ausgeben, um es zu verschicken
}
```

```java PixelEditor.java
import org.openpatch.scratch.*;

public class PixelEditor extends Stage {

    private Pixelbild bild;
    private PixelAnsicht ansicht;

    public PixelEditor(Pixelbild pBild) {
        bild = pBild;
        this.setColor(225, 235, 245);
        ansicht = new PixelAnsicht(bild);
        this.add(ansicht);
    }

    @Override
    public void whenMouseClicked(MouseCode pTaste) {
        bild.schalteUm(ansicht.getZeile(this.getMouseY()), ansicht.getSpalte(this.getMouseX()));
    }
}
```

```java PixelAnsicht.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.drawing.*;

/** Zeichnet ein Pixelbild in die Mitte der Bühne. */
public class PixelAnsicht extends DrawingSprite {

    private static final int KANTE = 40;

    private Pixelbild bild;

    public PixelAnsicht(Pixelbild pBild) {
        bild = pBild;
    }

    @Override
    public void draw(Drawing pZeichnung) {
        Color an = new Color(180, 60, 60);
        Color aus = new Color(255, 255, 255);
        double rand = bild.getGroesse() * KANTE / 2.0;
        for (int z = 0; z < bild.getGroesse(); z++) {
            for (int s = 0; s < bild.getGroesse(); s++) {
                double x = -rand + s * KANTE + KANTE / 2.0;
                double y = rand - z * KANTE - KANTE / 2.0;
                pZeichnung.rectangle(x, y, KANTE - 2, KANTE - 2, bild.istAn(z, s) ? an : aus);
            }
        }
    }

    /** Rechnet eine y-Koordinate der Bühne in eine Zeile um. */
    public int getZeile(double pY) {
        return (int) Math.floor((bild.getGroesse() * KANTE / 2.0 - pY) / KANTE);
    }

    /** Rechnet eine x-Koordinate der Bühne in eine Spalte um. */
    public int getSpalte(double pX) {
        return (int) Math.floor((bild.getGroesse() * KANTE / 2.0 + pX) / KANTE);
    }
}
```

:::

### Freie Idee

Ein Spielstandszähler für euren Verein, ein Metronom, ein Stimmungsbarometer, ein Trainingstimer …

:::codebude{id="java-gui-projekt-frei" height="600px" dock="Java: Meine App" files="create,upload,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new MeineApp());
}
```

```java MeineApp.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class MeineApp extends Stage {

    public MeineApp() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Meine App", 0, 140, 460);
        titel.setTextSize(28);
        this.add(titel);

        Button start = new Button("Los") {
            @Override
            public void whenPressed() {
                titel.showText("Es geht los!");
            }
        };
        this.add(start);
    }
}
```

:::

## Planen

Beantworte die Fragen **vor** dem Programmieren. Stichworte reichen.

**Für wen ist die App, und wobei hilft sie?**

::textinput{id="java-gui-projekt-fuer-wen" placeholder="Sie ist für ... und hilft bei ..." height="90px"}

**Was soll sie können? Nenne höchstens drei Dinge.**

::textinput{id="java-gui-projekt-koennen" placeholder="1. ... · 2. ... · 3. ..." height="110px"}

**Was lasse ich bewusst weg?**

::textinput{id="java-gui-projekt-weglassen" placeholder="Erst einmal nicht dabei: ..." height="90px"}

**Welche Klasse merkt sich die Daten, welche zeigt sie an?**

::textinput{id="java-gui-projekt-klassen" placeholder="Logik: ... · Oberfläche: ..." height="110px"}

**Was muss ich in einer Dokumentation nachschlagen?**

::textinput{id="java-gui-projekt-nachschlagen" placeholder="Ich brauche ein Element, das ..." height="90px"}

## Checkliste

- [ ] Die App startet ohne Fehlermeldung.
- [ ] Jede Aufschrift sagt, was passiert.
- [ ] Unsinnige Eingaben bringen die App nicht aus dem Tritt.
- [ ] In der Logikklasse steht kein `import` einer Oberflächenbibliothek.
- [ ] Es kommen keine Daten echter Personen vor.
- [ ] Quellen von Bildern und Klängen und meine KI-Nutzung sind angegeben.
- [ ] Eine andere Person hat die App ausprobiert.

## Rückmeldung holen

Lass eine andere Person deine App benutzen, **ohne** sie vorher zu erklären. Sag nichts und sieh zu. Notiere:

| Frage an die Testperson | Darauf achte ich |
| --- | --- |
| Was glaubst du, wofür die App ist? | Ist der Zweck erkennbar? |
| Was hast du zuerst angeklickt? | Ist das Wichtigste am auffälligsten? |
| Wo hast du gezögert? | Dort fehlt eine Aufschrift oder ein Hinweis. |
| Was hat Spaß gemacht? | Das behalte ich. |
| Welche **eine** Sache würdest du ändern? | Das ist mein nächster Schritt. |

::textinput{id="java-gui-projekt-rueckmeldung" placeholder="Rückmeldung (ohne Namen): ..." height="160px"}

## Ausstellen: die App-Messe

Baut im Kurs eine kleine Messe auf. Auf jedem Bildschirm läuft eine App. Daneben liegt eine Karte mit drei Sätzen:

1. „Meine App hilft …“
2. „Diese Klasse oder Methode habe ich in der Dokumentation entdeckt: …“
3. „Beim Zusehen habe ich gelernt, dass …“

Die eine Hälfte des Kurses geht herum und probiert aus, die andere **schweigt** und beobachtet. Danach wird getauscht. Vergebt zum Schluss Klebepunkte für die **verständlichste** App.

:::snippet{#challenge}
Noch Lust? Tauscht zu zweit nur eure **Logikklassen** samt Dokumentation, nicht die Oberflächen. Jede Person baut eine neue Oberfläche für die Logik der anderen. Was fehlte in der Dokumentation?
:::

:::alert{info}
Deine Arbeit bleibt in deinem Browser. Veröffentlicht wird nichts automatisch. Mit dem Pfeil-Symbol unten im Programmierbereich kannst du dein Programm herunterladen.
:::
