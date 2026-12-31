---
title: Mach dein Ding
index: 10
lang: de
permaid: automaten-projekt
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Mach dein Ding

Jetzt bist du dran: Erschaffe etwas, das du zeigen, spielen oder verschenken kannst.

:::snippet{#merken}
**Diese Seite ist freiwillig und wird nicht benotet.** Kein anderes Kapitel setzt sie voraus. Du darfst allein oder zu zweit arbeiten und jederzeit aufhören.
:::

## Wie groß soll es werden?

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst nehmen und verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen und umsetzen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Ein Textadventure als Automat

Jeder Ort ist ein Zustand, jeder Befehl ein Zeichen. Endzustände sind die Enden deiner Geschichte. Die Tabelle im Startgerüst ist nichts anderes als δ.

- **Klein:** Ersetze Orte und Texte durch deine eigene Welt.
- **Mittel:** Zeichne zuerst einen Automaten mit mindestens acht Orten und zwei verschiedenen Enden. Setze ihn danach um.
- **Groß:** Lass die Spielerin einen Gegenstand mitnehmen. Überlege vorher: Wie viele Zustände brauchst du, wenn jeder Ort „mit“ und „ohne“ Gegenstand vorkommt? Oder steuere mit derselben Idee die Gegner eines Spiels: ruhen, suchen, verfolgen, fliehen.

:::codebude{id="automaten-projekt-adventure" height="640px" dock="Java: Textadventure"}


```java Main.java
void main() {
    Adventure spiel = new Adventure();
    IO.println("Befehle: links, rechts, zurück, aufhören");
    IO.println(spiel.gibText());
    while (!spiel.istZuEnde()) {
        String befehl = IO.readln("> ").trim().toLowerCase();
        if (befehl.equals("aufhören")) {
            IO.println("Bis zum nächsten Mal!");
            return;
        }
        if (spiel.lies(befehl)) {
            IO.println(spiel.gibText());
        } else {
            IO.println("Das verstehe ich nicht.");
        }
    }
    IO.println("ENDE");
}
```

```java Adventure.java
/** Ein Textadventure als DEA: Orte sind Zustände, Befehle sind Zeichen. */
public class Adventure {

    private int ort;

    private String[] befehle = {"links", "rechts", "zurück"};

    private String[] texte = {
        "Du stehst im dunklen Schulflur. Links flackert Licht, rechts rauscht es.",
        "Der Computerraum. Alle Bildschirme zeigen dieselbe Zahl: 42.",
        "Die alte Turnhalle. In der Ecke steht eine verstaubte Truhe.",
        "Hinter dem Server liegt der verlorene Schlüssel. Gewonnen!",
        "Die Truhe klappt zu, und du sitzt darin. Verloren!"
    };

    // Zeile = Ort, Spalte = Befehl
    private int[][] weiter = {
        {1, 2, 0},
        {3, 1, 0},
        {2, 4, 0},
        {3, 3, 3},
        {4, 4, 4}
    };

    private boolean[] ende = {false, false, false, true, true};

    public String gibText() {
        return texte[ort];
    }

    public boolean istZuEnde() {
        return ende[ort];
    }

    /** Führt einen Befehl aus. Liefert false, wenn es ihn nicht gibt. */
    public boolean lies(String pBefehl) {
        for (int i = 0; i < befehle.length; i++) {
            if (befehle[i].equals(pBefehl)) {
                ort = weiter[ort][i];
                return true;
            }
        }
        return false;
    }
}
```

```java AdventureTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class AdventureTest {

    @Test
    void testAnfang() {
        assertFalse(new Adventure().istZuEnde(), "Das Spiel darf nicht sofort zu Ende sein.");
    }

    @Test
    void testUnbekannterBefehl() {
        Adventure spiel = new Adventure();
        String vorher = spiel.gibText();
        assertFalse(spiel.lies("fliegen"), "fliegen ist kein Befehl.");
        assertEquals(vorher, spiel.gibText(), "Ein unbekannter Befehl ändert den Ort nicht.");
    }
}
```

:::

Deinen Plan kannst du hier zeichnen. Nimm für jeden Befehl einen Buchstaben, zum Beispiel `l`, `r` und `z`.

<automat-labor id="automaten-projekt-plan" frei titel="Plan für dein Adventure" alphabet="lrz" zustaende=">Flur@170,0 PC@0,150 Halle@340,150 Sieg*@0,310 Truhe*@340,310" uebergaenge="Flur l PC; Flur r Halle; Flur z Flur; PC l Sieg; PC r PC; PC z Flur; Halle l Halle; Halle r Truhe; Halle z Flur; Sieg lrz Sieg; Truhe lrz Truhe" nur="diagramm tabelle lauf"></automat-labor>

## Idee 2: Deine eigene kleine Sprache

Erfinde eine Sprache mit wenigen Zeichen, die etwas bedeutet: Tanzschritte, Trommelrhythmen, Strickmuster, Spielzüge oder Lichtsignale. Ihre Grammatik legt fest, was erlaubt ist.

- **Klein:** Verändere die Regeln im Startgerüst und erkläre jedes Zeichen.
- **Mittel:** Entwirf eine eigene Grammatik mit mindestens vier Nichtterminalen. Schreibe zehn Testwörter auf, fünf richtige und fünf falsche, und lass eine andere Person vorhersagen, welche erlaubt sind.
- **Groß:** Ergänze einen Automaten, der deine Sprache prüft, und führe ein Wort vor: tanzen, trommeln oder stricken. Gibt es Regeln, die ein endlicher Automat nicht prüfen kann?

Im Startgerüst ist ein Tanz beschrieben. `v` ist ein Schritt vor, `z` ein Schritt zurück, `k` ein Klatschen und `d` eine Drehung. Jeder Tanz endet mit Klatschen.

<grammatik-ableitung id="automaten-projekt-tanz" aendern form-zeigen titel="Startgerüst: Tanzschritte" regeln="S → vA | dB; A → zB; B → kC; C → vA | dB | ε" ziel="vzkdk" woerter="6"></grammatik-ableitung>

## Idee 3: Der Zufallsdichter

Eine Grammatik erzeugt Texte. Wählt ein Programm die Regeln **zufällig**, entstehen Verse, Rezepte, Ausreden oder Bandnamen, die noch nie jemand geschrieben hat.

- **Klein:** Tausche die Wörter aus. Bandnamen, Zaubersprüche oder Ausreden für vergessene Hausaufgaben gehen sofort.
- **Mittel:** Baue eine Grammatik mit mehreren Satzarten. Achte darauf, dass Artikel und Nomen zusammenpassen, zum Beispiel mit getrennten Nichtterminalen für *der*, *die* und *das*.
- **Groß:** Nutze eine Regel, die sich selbst enthält, etwa einen Nebensatz im Nebensatz. Stelle eine kleine Gedichtsammlung zusammen und kennzeichne, was der Zufall beigetragen hat und was du.

:::codebude{id="automaten-projekt-dichter" height="640px" dock="Java: Zufallsdichter"}


```java Main.java
void main() {
    Dichter dichter = new Dichter();

    // Links das Nichtterminal, rechts eine Möglichkeit. Mehrere Regeln: Der Zufall entscheidet.
    dichter.neueRegel("<Vers>", "<Wann> <tut> <Wer>, <Schluss>");
    dichter.neueRegel("<Wann>", "Am Morgen");
    dichter.neueRegel("<Wann>", "Um Mitternacht");
    dichter.neueRegel("<Wann>", "Nach dem Regen");
    dichter.neueRegel("<tut>", "singt");
    dichter.neueRegel("<tut>", "träumt");
    dichter.neueRegel("<tut>", "tanzt");
    dichter.neueRegel("<Wer>", "<Art> Mond");
    dichter.neueRegel("<Wer>", "<Art> Drucker");
    dichter.neueRegel("<Art>", "der");
    dichter.neueRegel("<Art>", "der müde");
    dichter.neueRegel("<Art>", "der letzte");
    dichter.neueRegel("<Schluss>", "und keiner hört zu.");
    dichter.neueRegel("<Schluss>", "und die Stadt schweigt.");

    for (int i = 0; i < 4; i++) {
        IO.println(dichter.dichte("<Vers>"));
    }
}
```

```java Dichter.java
import nrw.List;

/** Erzeugt Texte aus einer kontextfreien Grammatik. Nichtterminale stehen in spitzen Klammern. */
public class Dichter {

    private List<String[]> regeln = new List<String[]>();

    public void neueRegel(String pLinks, String pRechts) {
        regeln.append(new String[] {pLinks, pRechts});
    }

    /** Ersetzt das am weitesten links stehende Nichtterminal, bis keines mehr da ist (höchstens 200 Schritte). */
    public String dichte(String pStart) {
        String text = pStart;
        for (int i = 0; i < 200 && text.contains("<"); i++) {
            int von = text.indexOf("<");
            int bis = text.indexOf(">", von) + 1;
            String ersatz = waehle(text.substring(von, bis));
            text = text.substring(0, von) + ersatz + text.substring(bis);
        }
        return text;
    }

    /** Wählt zufällig eine rechte Seite zum Nichtterminal. */
    private String waehle(String pNichtterminal) {
        int anzahl = 0;
        String ergebnis = "???";
        regeln.toFirst();
        while (regeln.hasAccess()) {
            String[] regel = regeln.getContent();
            if (regel[0].equals(pNichtterminal)) {
                anzahl = anzahl + 1;
                // Jede passende Regel hat am Ende dieselbe Chance.
                if (Math.random() * anzahl < 1) {
                    ergebnis = regel[1];
                }
            }
            regeln.next();
        }
        return ergebnis;
    }
}
```

:::

:::alert{info}
Erscheint `???` im Text, fehlt eine Regel oder ein Name ist verschieden geschrieben. Der Dichter versteht nichts von dem, was er schreibt. Lies deshalb alles, bevor du es zeigst: Zufällige Sätze können ungewollt verletzend sein.
:::

## Freie Idee

Du hast etwas Besseres im Kopf? Zum Beispiel ein Brettspiel, dessen Spielplan ein Automat ist, ein Wandbild aus Ableitungsbäumen, ein Ampelmodell zum Anfassen oder ein Rätselheft „Welche Sprache ist das?“ für den nächsten Kurs. Nur zu!

## Planen

**Für wen ist es?** Wer soll es benutzen, spielen oder lesen?

::textinput{id="automaten-projekt-fuer-wen" placeholder="Für …, weil …" height="120px"}

**Was soll es können?** Nenne höchstens drei Dinge.

::textinput{id="automaten-projekt-ziel" placeholder="1. …" height="120px"}

**Was lässt du bewusst weg?**

::textinput{id="automaten-projekt-weglassen" placeholder="Darauf verzichte ich …" height="120px"}

**Was ist der allererste kleine Schritt?**

::textinput{id="automaten-projekt-schritt" placeholder="Heute mache ich …" height="120px"}

## Checkliste

- [ ] Eine andere Person hat es ausprobiert.
- [ ] Mein Automat oder meine Grammatik ist aufgeschrieben, und das Ergebnis passt dazu.
- [ ] Ich kann erklären, was die Zustände oder Nichtterminale bedeuten.
- [ ] Es kommen **keine echten Namen, Nachrichten oder Bilder** anderer Personen vor.
- [ ] Quellen und die Nutzung von KI sind angegeben.

:::alert{info}
Deine Projekte bleiben in diesem Browser gespeichert. Veröffentlicht wird nichts automatisch. Lade dein Projekt herunter, wenn du es behalten oder zeigen möchtest.
:::

## Rückmeldung geben

Tausche dein Projekt mit einer anderen Person und beantworte für sie diese Fragen:

| Frage | Meine Rückmeldung |
| --- | --- |
| Was hat dich überrascht oder dir gefallen? | |
| An welcher Stelle bist du hängen geblieben? | |
| Welcher Automat oder welche Regel steckt dahinter? | |
| Welche **eine** Sache würdest du als Nächstes verbessern? | |

::textinput{id="automaten-projekt-rueckmeldung" placeholder="Diese Rückmeldung habe ich bekommen und das mache ich daraus …" height="120px"}

## Ausstellung im Kurs

Macht einen Rundgang: Die Hälfte des Kurses zeigt ihre Projekte, die andere Hälfte geht herum und probiert aus. Nach zehn Minuten wird getauscht. Neben jedem Projekt liegt ein Zettel mit dem Automaten oder der Grammatik dahinter. Wer mag, trägt aus den Zufallsgedichten vor. Ausstellen ist freiwillig.
