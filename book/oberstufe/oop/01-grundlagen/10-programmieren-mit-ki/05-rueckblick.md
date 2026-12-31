---
title: Rückblick
index: 5
permaid: java-ki-rueckblick
scripts:
  - /wc/prompt-baukasten.js
---

# Rückblick

Auftrag formulieren, Antwort prüfen, nachbessern, dokumentieren: Einzeln kennst du die Schritte. Jetzt setzt du sie zusammen.

```mermaid
flowchart TD
    A[Problem und Regeln klären] --> B[Prompt mit Beispielen schreiben]
    B --> C[Antwort lesen und verstehen]
    C --> D[Ergebnisse vorhersagen und testen]
    D -->|Test rot| E[Ursache eingrenzen]
    E --> F[selbst reparieren oder gezielt nachfragen]
    F --> C
    D -->|alle Tests grün| G[übernehmen und dokumentieren]
```

## Das kann ich jetzt

- [ ] Ich kann einen **Prompt** mit Ziel, Vorgaben, Beispielen, Einschränkungen und Ausgabeform schreiben. ([10.1](./01-gute-prompts))
- [ ] Ich kann erwartete Ergebnisse **vor** dem Start aus der Aufgabe bestimmen. ([10.2](./02-code-lesen-und-testen))
- [ ] Ich kann eigene Tests mit **Grenzfällen** schreiben. ([10.2](./02-code-lesen-und-testen))
- [ ] Ich kann eine **falsche Annahme** in erzeugtem Code finden. ([10.3](./03-fehler-finden-und-nachbessern))
- [ ] Ich kann einen Fehler mit einem kleinen Beispiel **genau beschreiben**. ([10.3](./03-fehler-finden-und-nachbessern))
- [ ] Ich kann meine KI-Nutzung **dokumentieren** und beurteilen. ([10.4](./04-nutzung-dokumentieren))
- [ ] Ich kann **Möglichkeiten und Grenzen** eines KI-Systems beim Programmieren erläutern. ([10.4](./04-nutzung-dokumentieren))

## Gemischte Aufgaben

Aufgabe 1 ist die Basisaufgabe, Aufgabe 2 die Standardaufgabe und Aufgabe 3 die Knobelaufgabe.

:::snippet{#aufgabe}
**Aufgabe 1: Das Parkhaus**

Diese Regeln gelten:

- Bis einschließlich 30 Minuten ist das Parken kostenlos.
- Danach kostet jede angefangene Stunde seit der Einfahrt 2 Euro.
- Mehr als 12 Euro zahlt man nie.

a) Berechne von Hand die Gebühr für 20, 30, 31, 60, 61, 360 und 361 Minuten.

b) Im Programm steht eine mögliche KI-Antwort (von uns geschrieben). Schreibe Tests zu deinen Werten. Welche sind rot?

c) Repariere die Methode und starte nach **jeder** Änderung alle Tests.
:::

:::codebude{id="java-ki-rueckblick-parkhaus" height="620px" dock="Java: Das Parkhaus"}

```java Main.java
void main() {
    Parkhaus parkhaus = new Parkhaus();
    IO.println("20 Minuten:  " + parkhaus.gebuehr(20) + " Euro");
    IO.println("60 Minuten:  " + parkhaus.gebuehr(60) + " Euro");
    IO.println("120 Minuten: " + parkhaus.gebuehr(120) + " Euro");
}
```

```java Parkhaus.java
public class Parkhaus {

    /** So könnte eine KI antworten. Prüfe den Code! */
    public int gebuehr(int pMinuten) {
        if (pMinuten < 30) {
            return 0;                   // kostenlos
        }
        int stunden = pMinuten / 60;    // Anzahl der Stunden
        int betrag = stunden * 2;
        if (betrag > 12) {
            betrag = 12;                // Höchstbetrag
        }
        return betrag;
    }
}
```

```java ParkhausTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class ParkhausTest {

    @Test
    void testZweiStunden() {
        assertEquals(4, new Parkhaus().gebuehr(120), "120 Minuten");
    }

    // Ergänze hier deine eigenen Tests.
}
```

:::

::::collapsible{title="Tipp 1: Angefangene Stunden"}

61 Minuten sind zwei **angefangene** Stunden. Was liefert `61 / 60` in Java?

::::

::::collapsible{title="Tipp 2: Aufrunden mit ganzen Zahlen"}

`pMinuten / 60` rundet ab. Addiere vor dem Teilen so viel, dass aus 61 eine 2 wird, aus 60 aber weiterhin eine 1. Alternativ prüfst du mit `pMinuten % 60`, ob ein Rest bleibt.

::::

::::collapsible{title="Tipp 3: Plötzlich ein neuer roter Test?"}

Starte auch den Test mit 30 Minuten noch einmal. Vergleiche die erste Bedingung mit „bis einschließlich“.

::::

:::protect{password="java-ef-10-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Minuten | Gebühr |
| --- | --- |
| 20 | 0 |
| 30 | 0 |
| 31 | 2 |
| 60 | 2 |
| 61 | 4 |
| 360 | 12 |
| 361 | 12 |

b) Rot sind die Werte **31** (geliefert 0) und **61** (geliefert 2).

c)

```java Parkhaus.java
public class Parkhaus {

    public int gebuehr(int pMinuten) {
        if (pMinuten <= 30) {
            return 0;
        }
        int stunden = (pMinuten + 59) / 60;
        int betrag = stunden * 2;
        if (betrag > 12) {
            betrag = 12;
        }
        return betrag;
    }
}
```

Hier stecken zwei Fehler, von denen einer **versteckt** war. `pMinuten < 30` lässt 30 durch. Das fiel nicht auf, weil `30 / 60` zufällig auch 0 ergibt. Erst wenn du das Aufrunden reparierst, liefert 30 plötzlich 2 Euro. Deshalb laufen nach jeder Änderung alle Tests.

```java ParkhausTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class ParkhausTest {

    @Test
    void testKostenlos() {
        assertEquals(0, new Parkhaus().gebuehr(20), "20 Minuten");
        assertEquals(0, new Parkhaus().gebuehr(30), "30 Minuten");
    }

    @Test
    void testKnappUeberDreissig() {
        assertEquals(2, new Parkhaus().gebuehr(31), "31 Minuten");
    }

    @Test
    void testStundengrenze() {
        assertEquals(2, new Parkhaus().gebuehr(60), "60 Minuten");
        assertEquals(4, new Parkhaus().gebuehr(61), "61 Minuten");
        assertEquals(4, new Parkhaus().gebuehr(120), "120 Minuten");
    }

    @Test
    void testHoechstbetrag() {
        assertEquals(12, new Parkhaus().gebuehr(360), "360 Minuten");
        assertEquals(12, new Parkhaus().gebuehr(361), "361 Minuten");
    }
}
```

:::

:::snippet{#aufgabe}
**Aufgabe 2: Prompt und Protokoll zum Parkhaus**

a) Schreibe den Prompt, der die Fehler von Anfang an unwahrscheinlicher gemacht hätte. Wähle deine Beispiele mit Bedacht.

b) Erläutere, warum auch der beste Prompt den Test nicht ersetzt.

c) Schreibe ein Protokoll mit den sechs Angaben aus der Lektion [Nutzung dokumentieren](./04-nutzung-dokumentieren). Als System trägst du „Beispielantwort aus dem Hyperbook“ ein.
:::

<prompt-baukasten id="java-ki-rueckblick-baukasten" aufgabe="Schreibe den Prompt für die Parkhaus-Methode."></prompt-baukasten>

::textinput{id="java-ki-rueckblick-protokoll" placeholder="Zu b): ... · Zu c): Wofür: ..." height="190px"}

::::collapsible{title="Tipp zu a)"}

Nimm die Beispiele aus Aufgabe 1 a). Besonders wertvoll sind 30, 31, 60 und 61: Dort ändert sich die Gebühr gerade oder gerade noch nicht.

::::

:::protect{password="java-ef-10-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel:

```
Ziel:
Schreibe eine Java-Methode, die eine Parkgebühr berechnet.

Vorgaben:
Der Methodenkopf lautet: public int gebuehr(int pMinuten)
Bis einschließlich 30 Minuten: 0 Euro.
Danach 2 Euro für jede angefangene Stunde seit der Einfahrt.
Höchstens 12 Euro.

Beispiele:
gebuehr(30) ergibt 0
gebuehr(31) ergibt 2
gebuehr(60) ergibt 2
gebuehr(61) ergibt 4
gebuehr(361) ergibt 12

Einschränkungen:
Benutze nur Verzweigungen und ganze Zahlen.

Ausgabeform:
Gib nur die Methode aus und nenne danach deine Annahmen.
```

b) Ein guter Prompt macht passende Antworten wahrscheinlicher, garantiert sie aber nicht. Das System kann eine Regel übergehen oder falsch umsetzen, sogar bei angegebenen Beispielen. Ob der Code stimmt, zeigt nur die Prüfung am Code selbst.

c) Wichtig sind konkrete Angaben: die Werte 31 und 61 als rote Tests, die Änderung zu `(pMinuten + 59) / 60`, der danach entdeckte Fehler bei 30 und die Änderung zu `<= 30`.

:::

:::snippet{#challenge}
**Aufgabe 3: Nimm Stellung**

„In ein paar Jahren muss niemand mehr programmieren lernen, weil KI-Systeme den Code schreiben.“

Erläutere zuerst je zwei Möglichkeiten und Grenzen an **Beispielen aus diesem Kapitel**. Nimm danach begründet Stellung. Berücksichtige auch, wer Regeln festlegt, wer prüft und wer die Verantwortung trägt.
:::

::textinput{id="java-ki-rueckblick-stellungnahme" placeholder="Möglichkeiten: ... · Grenzen: ... · Meine Einschätzung: ..." height="220px"}

:::protect{password="java-ef-10-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Mögliche Punkte:

- **Möglichkeiten:** Gerüste für Standardaufgaben entstehen schnell, etwa die Schleife in `hoechsteTemperatur`. Mehrere Lösungswege lassen sich vergleichen, wie beim größten Abstand.
- **Grenzen:** Annahmen bleiben unausgesprochen, wie der Startwert 0. Methoden können erfunden sein, wie `reverse()` für `String`. Versicherungen wie „deckt alle Fälle ab“ sind kein Beleg.
- **Stellungnahme:** Das Schreiben einzelner Zeilen kann an Gewicht verlieren. Regeln klären, zerlegen, lesen, testen und verantworten bleibt nötig, und das setzt Verständnis von Programmen voraus.

Eine andere Position ist möglich. Bewertet wird, ob du Beispiele nennst, Argumente abwägst und zu einem begründeten Ergebnis kommst. Aussagen über die Zukunft sind Vermutungen und sollten auch so formuliert sein.

:::

## Wie es weitergeht

In der Qualifikationsphase erfährst du im Lernpfad zur KI, wie ein Sprachmodell seine Antworten erzeugt. Die Lektion [Prompting](/oberstufe/ai/05-sprachmodelle/05-prompting) vertieft dort das Formulieren von Prompts über Quellcode hinaus. Wie man Testfälle noch planvoller auswählt, zeigt [Systematisch testen](../../02-erweiterungen/07-testen-und-laufzeit/01-systematisch-testen).

---

## Selbsttest

::::multievent{id="java-ki-rueckblick-selbsttest"}

**1. Ein Prompt nennt Ziel, Methodenkopf und Ausgabeform. Welcher Baustein fehlt am dringendsten, damit eine Grenze eindeutig wird?**

{r1{ein höflicher Schlusssatz}}

{r1{!ein Beispiel genau auf der Grenze}}

{r1{ein längerer Methodenname}}

{h{Woran erkennt man, ob die Grenze selbst dazugehört?}}
{H{Richtig!}}

**2. In welcher Reihenfolge arbeitest du?**

{r2{starten, Ausgabe ansehen, Erwartung daran anpassen}}

{r2{!Erwartung aus der Aufgabe bestimmen, testen, vergleichen}}

{r2{übernehmen, abgeben, bei Beschwerden testen}}

{h{Die Erwartung darf nicht vom Ergebnis des Programms abhängen.}}
{H{Richtig!}}

**3. Die Anzahl der Parkstunden wird mit der Ganzzahldivision minuten durch 60 berechnet. Wie viele Stunden liefert Java für 119 Minuten?**

{z{1}}

{h{Bei ganzen Zahlen fallen die Nachkommastellen weg.}}
{H{Richtig! Angefangen sind aber schon zwei Stunden.}}

**4. Welche Fehler findet der Übersetzer für dich?**

{r3{falsche Annahmen über die Daten}}

{r3{vergessene Grenzfälle}}

{r3{!Methoden, die es nicht gibt}}

{h{Zwei dieser Fehler stecken in Programmen, die ohne Meldung laufen.}}
{H{Richtig! Für die anderen beiden brauchst du Tests.}}

**5. Was ist beim Umgang mit KI-Code sinnvoll?** (Mehrfachauswahl)

{c1{!nach jeder Änderung alle Tests starten}}

{c1{!nur Code übernehmen, den man erklären kann}}

{c1{!Beispieldaten erfinden}}

{c1{auf Tests verzichten, wenn die Antwort überzeugend klingt}}

{h{Überzeugend und richtig sind zwei verschiedene Dinge.}}
{H{Richtig!}}

**6. Eine Reparatur macht einen Test rot, der vorher grün war. Was ist am wahrscheinlichsten?**

{r4{Der Test ist jetzt überflüssig.}}

{r4{!Die Änderung hat etwas kaputt gemacht oder einen verdeckten Fehler sichtbar gemacht.}}

{r4{Der Übersetzer ist defekt.}}

{h{Denk an das Parkhaus und den Wert 30.}}
{H{Richtig!}}

::::
