---
title: Fehler finden und nachbessern
index: 3
permaid: java-ki-fehler
scripts:
  - /wc/prompt-baukasten.js
---

# Fehler finden und nachbessern

Ein Test ist rot. Du schreibst: „Geht nicht, mach neu.“ Vielleicht bekommst du völlig anderen Code, vielleicht mit einem neuen Fehler. Besser ist es, den Fehler erst einzugrenzen und dann genau zu beschreiben.

## Drei typische Fehlerarten

| Fehlerart | So fällt sie auf | Beispiel |
| --- | --- | --- |
| **Erfundenes** | Der Übersetzer meldet einen Fehler. | eine Methode, die es in Java nicht gibt |
| **Falsche Annahme** | Alles läuft, aber manche Ergebnisse stimmen nicht. | „Die Werte sind immer positiv.“ |
| **Vergessener Grenzfall** | Nur einzelne Eingaben gehen schief. | der letzte Wert, das leere Feld |

### Erfundenes

Gewünscht war eine Methode, die ein Wort umdreht. So könnte eine KI antworten (von uns geschrieben):

```java
String dreheUm(String pWort) {
    return pWort.reverse();   // dreht den Text um
}
```

:::snippet{#aufgabe}
a) Kennst du die Methode `reverse()` für `String`? Vergleiche mit der Tabelle in der Lektion [Zeichenketten](../02-variablen-und-datentypen/04-zeichenketten). Dort stehen nicht alle Methoden. Wie könntest du es trotzdem sicher herausfinden?

b) Starte das Programm und lies die Fehlermeldung. Welches Wort darin zeigt dir, was fehlt?

c) Schreibe die Methode mit einer Schleife selbst.
:::

:::codebude{id="java-ki-fehler-reverse" height="460px" dock="Java: Erfundene Methode"}

```java Main.java
void main() {
    IO.println(dreheUm("Lager"));
}

String dreheUm(String pWort) {
    return pWort.reverse();   // dreht den Text um
}
```

:::

::::collapsible{title="Tipp: Von hinten nach vorne"}

Beginne mit einem leeren Text `""`. Hänge in einer Schleife ein Zeichen nach dem anderen an. Starte bei der letzten Position `pWort.length() - 1`.

::::

:::protect{password="java-ef-10-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Sicher ist der Blick in die Java-Dokumentation oder der Versuch mit dem Übersetzer. Noch einmal die KI zu fragen, ist kein Beleg.

b) Die Meldung lautet: „Java kennt keine Methode namens reverse()“. Das Wort `reverse()` zeigt dir, was fehlt. Außerhalb dieses Buches lautet die Meldung meist englisch: *cannot find symbol*.

c)

```java
String dreheUm(String pWort) {
    String ergebnis = "";
    for (int i = pWort.length() - 1; i >= 0; i--) {
        ergebnis = ergebnis + pWort.charAt(i);
    }
    return ergebnis;
}
```

Aus `Lager` wird `regaL`. Eine Methode `reverse()` gibt es in Java wirklich, aber bei der Klasse `StringBuilder`. Genau deshalb klingt der Fehler so glaubwürdig.

:::

:::snippet{#merken}
Ein Sprachmodell erzeugt Text, der **wahrscheinlich** passt. Es schlägt dabei nicht automatisch nach, ob es eine Methode gibt. Klingt etwas glaubwürdig und ist trotzdem erfunden, nennt man das eine :t[Halluzination]{#halluzination}.

Beim Programmieren hast du Glück: Erfundene Methoden findet der Übersetzer. Falsche Annahmen und vergessene Grenzfälle findet er **nicht**.
:::

## Basisaufgabe: Die falsche Annahme

Gewünscht war: „Schreibe eine Methode, die die höchste Temperatur eines Feldes liefert. Das Feld hat mindestens ein Element.“ Der Code (von uns geschrieben) lief im Sommer wochenlang gut.

:::snippet{#aufgabe}
a) Starte die Tests. Welche schlagen fehl?

b) Welche Annahme steckt in der Zeile `int hoechste = 0;`? Vervollständige den Satz: „Der Code funktioniert nur, wenn …“

c) Repariere die Methode.
:::

:::codebude{id="java-ki-fehler-temperatur" height="600px" dock="Java: Die falsche Annahme"}

```java Main.java
void main() {
    Wetter wetter = new Wetter();
    int[] juli = {24, 31, 28, 19};
    IO.println("Höchste Temperatur im Juli: " + wetter.hoechsteTemperatur(juli));
}
```

```java Wetter.java
public class Wetter {

    /** So könnte eine KI antworten. Prüfe den Code! */
    public int hoechsteTemperatur(int[] pWerte) {
        int hoechste = 0;
        for (int wert : pWerte) {
            if (wert > hoechste) {
                hoechste = wert;
            }
        }
        return hoechste;
    }
}
```

```java WetterTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class WetterTest {

    @Test
    void testSommer() {
        assertEquals(31, new Wetter().hoechsteTemperatur(new int[]{24, 31, 28, 19}), "Sommertage");
    }

    @Test
    void testFrost() {
        assertEquals(-2, new Wetter().hoechsteTemperatur(new int[]{-7, -2, -11}), "Nur Frosttage");
    }

    @Test
    void testEinWert() {
        assertEquals(-4, new Wetter().hoechsteTemperatur(new int[]{-4}), "Ein einziger Wert");
    }
}
```

:::

::textinput{id="java-ki-fehler-annahme" placeholder="Der Code funktioniert nur, wenn ..." height="90px"}

::::collapsible{title="Tipp 1: Spiele den Code durch"}

Nimm `{-7, -2, -11}`. Welchen Wert hat `hoechste` vor der Schleife? Wird die Bedingung jemals wahr?

::::

::::collapsible{title="Tipp 2: Ein besserer Startwert"}

Der Startwert sollte aus dem Feld selbst kommen. Welcher Wert ist immer vorhanden, wenn das Feld mindestens ein Element hat?

::::

:::protect{password="java-ef-10-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `testFrost` (erwartet -2, geliefert 0) und `testEinWert` (erwartet -4, geliefert 0) schlagen fehl.

b) Der Code funktioniert nur, wenn **mindestens ein Wert größer oder gleich 0 ist**. Bei lauter Minusgraden bleibt der Startwert 0 stehen, obwohl er gar nicht im Feld vorkommt.

c) Eine Zeile genügt:

```java
int hoechste = pWerte[0];
```

:::

## Vom Fehler zum zweiten Prompt

:::snippet{#merken}
Ein guter Nachbesserungs-Prompt nennt fünf Dinge:

1. **Was ist die Aufgabe?** Die ursprüngliche Regel, kurz wiederholt.
2. **Welcher Code?** Genau die Fassung, die du getestet hast.
3. **Welches kleinste Beispiel scheitert?** Eingabe, erwartetes und geliefertes Ergebnis.
4. **Was vermutest du?** Die Zeile oder die Annahme, falls du eine hast.
5. **Was soll bleiben?** „Ändere nur diese Methode und erkläre die Änderung.“

Danach startest du **alle** Tests noch einmal, nicht nur den roten.
:::

## Standardaufgabe: Die längste Serie

Eine Fitness-App soll zeigen, wie viele Tage **hintereinander** du höchstens trainiert hast. `{true, true, false, true}` ergibt 2. Die Antwort (von uns geschrieben):

```java
public int laengsteSerie(boolean[] pTrainiert) {
    int laengste = 0;
    int aktuelle = 0;
    for (int i = 0; i < pTrainiert.length; i++) {
        if (pTrainiert[i]) {
            aktuelle++;
        } else {
            if (aktuelle > laengste) {
                laengste = aktuelle;
            }
            aktuelle = 0;
        }
    }
    return laengste;
}
```

:::snippet{#aufgabe}
a) Fülle für `{true, false, true, true, true}` eine Tabelle aus: Welche Werte haben `aktuelle` und `laengste` nach jedem Durchlauf? Was wird zurückgegeben?

b) Finde das **kürzeste** Feld, bei dem das Ergebnis falsch ist.

c) Beschreibe in einem Satz, wann der Code scheitert.

d) Schreibe im Baukasten einen Nachbesserungs-Prompt.

e) Repariere den Code danach selbst und prüfe ihn mit eigenen Tests.
:::

:::codebude{id="java-ki-fehler-serie" height="620px" dock="Java: Die längste Serie"}

```java Main.java
void main() {
    boolean[] woche = {true, true, false, true};
    IO.println("Längste Serie: " + new Training().laengsteSerie(woche));
}
```

```java Training.java
public class Training {

    /** So könnte eine KI antworten. Prüfe den Code! */
    public int laengsteSerie(boolean[] pTrainiert) {
        int laengste = 0;
        int aktuelle = 0;
        for (int i = 0; i < pTrainiert.length; i++) {
            if (pTrainiert[i]) {
                aktuelle++;
            } else {
                if (aktuelle > laengste) {
                    laengste = aktuelle;
                }
                aktuelle = 0;
            }
        }
        return laengste;
    }
}
```

```java TrainingTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class TrainingTest {

    @Test
    void testBeispiel() {
        boolean[] tage = {true, true, false, true};
        assertEquals(2, new Training().laengsteSerie(tage), "Serie am Anfang");
    }

    // Ergänze hier deine eigenen Tests.
}
```

:::

<prompt-baukasten id="java-ki-fehler-baukasten" aufgabe="Schreibe einen Nachbesserungs-Prompt zur längsten Serie." frage-ziel="Was soll das System jetzt tun?" vorschlaege-ziel="Finde die Ursache für den Fehler in meiner Java-Methode ___. | Die Methode soll ___." frage-vorgaben="Welche Regel gilt? Welchen Code hast du getestet?" vorschlaege-vorgaben="Es gilt die Regel: ___ | Das ist der getestete Code: ___ | Ich vermute die Ursache in der Zeile: ___" frage-beispiele="Welche Eingabe scheitert? Was funktioniert schon?" vorschlaege-beispiele="Falsch: ___ soll ___ ergeben, liefert aber ___ | Richtig und soll so bleiben: ___ ergibt ___" vorschlaege-einschraenkungen="Ändere nur diese Methode, nicht den Methodenkopf. | Verwende keine Bibliotheken." vorschlaege-ausgabeform="Erkläre zuerst die Ursache in zwei Sätzen. | Zeige danach nur die geänderten Zeilen." selbstcheck="Das Beispiel ist so klein wie möglich. | Erwartetes und geliefertes Ergebnis stehen beide im Prompt. | Der eingefügte Code ist genau die Fassung, die ich getestet habe. | Ich habe eine eigene Vermutung, die ich mit der Antwort vergleichen kann."></prompt-baukasten>

::::collapsible{title="Tipp 1: Wann wird laengste geändert?"}

Sieh dir an, in welchem Zweig `laengste` einen neuen Wert bekommt. Was muss dafür im Feld stehen?

::::

::::collapsible{title="Tipp 2: Das kürzeste Feld"}

Probiere Felder mit einem einzigen Element: `{false}` und `{true}`.

::::

::::collapsible{title="Tipp 3: Zwei Wege zur Reparatur"}

Entweder vergleichst du nach der Schleife noch einmal, oder du vergleichst sofort, nachdem `aktuelle` erhöht wurde.

::::

:::protect{password="java-ef-10-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| nach Durchlauf | Wert im Feld | `aktuelle` | `laengste` |
| --- | --- | --- | --- |
| 1 | true | 1 | 0 |
| 2 | false | 0 | 1 |
| 3 | true | 1 | 1 |
| 4 | true | 2 | 1 |
| 5 | true | 3 | 1 |

Zurückgegeben wird 1, richtig wäre 3.

b) `{true}` liefert 0 statt 1.

c) Der Code scheitert, wenn die längste Serie **bis zum letzten Tag** reicht. `laengste` wird nur bei einem trainingsfreien Tag angepasst.

d) Ein möglicher Prompt:

```
Ziel:
Finde die Ursache für den Fehler in meiner Java-Methode laengsteSerie.

Vorgaben:
Es gilt die Regel: Die Methode liefert die größte Anzahl direkt aufeinanderfolgender true-Werte.
Das ist der getestete Code: (hier der Code)
Ich vermute, dass laengste nach der Schleife nicht mehr angepasst wird.

Beispiele:
Falsch: {true} soll 1 ergeben, liefert aber 0
Falsch: {true, false, true, true, true} soll 3 ergeben, liefert aber 1
Richtig und soll so bleiben: {true, true, false, true} ergibt 2

Einschränkungen:
Ändere nur diese Methode, nicht den Methodenkopf.

Ausgabeform:
Erkläre zuerst die Ursache in zwei Sätzen.
Zeige danach nur die geänderten Zeilen.
```

e)

```java Training.java
public class Training {

    public int laengsteSerie(boolean[] pTrainiert) {
        int laengste = 0;
        int aktuelle = 0;
        for (int i = 0; i < pTrainiert.length; i++) {
            if (pTrainiert[i]) {
                aktuelle++;
                if (aktuelle > laengste) {
                    laengste = aktuelle;
                }
            } else {
                aktuelle = 0;
            }
        }
        return laengste;
    }
}
```

Passende Tests:

```java TrainingTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class TrainingTest {

    @Test
    void testBeispiel() {
        boolean[] tage = {true, true, false, true};
        assertEquals(2, new Training().laengsteSerie(tage), "Serie am Anfang");
    }

    @Test
    void testSerieAmEnde() {
        boolean[] tage = {true, false, true, true, true};
        assertEquals(3, new Training().laengsteSerie(tage), "Serie am Ende");
    }

    @Test
    void testKleineFelder() {
        assertEquals(1, new Training().laengsteSerie(new boolean[]{true}), "Ein Trainingstag");
        assertEquals(0, new Training().laengsteSerie(new boolean[]{false}), "Ein freier Tag");
        assertEquals(0, new Training().laengsteSerie(new boolean[]{}), "Leeres Feld");
    }
}
```

:::

## Knobelaufgabe: Nachgebessert und trotzdem falsch

Auf den Hinweis „`{true, false, true, true, true}` soll 3 ergeben“ könnten diese beiden Antworten kommen (von uns geschrieben). Beide bestehen genau diesen Test.

:::codebude{id="java-ki-fehler-nachgebessert" height="660px" dock="Java: Nachgebessert und trotzdem falsch"}

```java Main.java
void main() {
    boolean[] gemeldet = {true, false, true, true, true};

    IO.println("Antwort 1: " + serie1(gemeldet));
    IO.println("Antwort 2: " + serie2(gemeldet));
}

int serie1(boolean[] pTrainiert) {
    int laengste = 0;
    int aktuelle = 0;
    for (int i = 0; i < pTrainiert.length; i++) {
        if (pTrainiert[i]) {
            aktuelle++;
        } else {
            if (aktuelle > laengste) {
                laengste = aktuelle;
            }
            aktuelle = 0;
        }
    }
    if (aktuelle > 0) {
        laengste = aktuelle;
    }
    return laengste;
}

int serie2(boolean[] pTrainiert) {
    int laengste = 0;
    int aktuelle = 1;
    for (int i = 1; i < pTrainiert.length; i++) {
        if (pTrainiert[i] == pTrainiert[i - 1]) {
            aktuelle++;
        } else {
            aktuelle = 1;
        }
        if (aktuelle > laengste) {
            laengste = aktuelle;
        }
    }
    return laengste;
}
```

:::

:::snippet{#challenge}
Finde zu **jeder** der beiden Antworten eine Eingabe, die sie widerlegt. Beschreibe, was die Methode statt der längsten Serie wirklich berechnet.

Beide Antworten haben sogar etwas kaputt gemacht, das vorher funktionierte. Finde je ein Beispiel. Welche Regel für das Testen leitest du daraus ab?
:::

::textinput{id="java-ki-fehler-widerlegt" placeholder="Antwort 1 scheitert bei ..., weil ..." height="140px"}

:::protect{password="java-ef-10-3-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Antwort 1** scheitert bei `{true, true, false, true}`: Sie liefert 1 statt 2. Nach der Schleife wird `laengste` überschrieben, ohne zu vergleichen. Endet das Feld mit einer Serie, liefert die Methode immer die Länge der **letzten** Serie.

**Antwort 2** scheitert zum Beispiel bei `{false, false, false}`: Sie liefert 3 statt 0. Sie zählt gleiche Nachbarn, also auch Serien aus freien Tagen. Außerdem liefert sie bei `{true}` den Wert 0 statt 1, weil die Schleife gar nicht läuft.

Antwort 1 und Antwort 2 bestehen beide den gemeldeten Fall. Vorher richtige Ergebnisse sind jetzt aber falsch: `{true, true, false, true}` bei Antwort 1 und `{false, false, false}` bei Antwort 2.

**Regel:** Nach jeder Änderung laufen **alle** Tests, auch die, die schon grün waren.

:::

## Wann sich Nachbessern nicht mehr lohnt

Manchmal drehst du dich im Kreis: Fehler A verschwindet, Fehler B kommt, dann ist A wieder da. Dann hilft kein dritter Prompt, sondern ein Schritt zurück. Zerlege das Problem in kleinere Methoden, oder schreibe den Kern selbst. Wer den Algorithmus verstanden hat, ist dann meist schneller.

---

## Selbsttest

::::multievent{id="java-ki-fehler-selbsttest"}

**1. Eine KI-Antwort benutzt eine Methode, die es in Java nicht gibt. Wer bemerkt das zuerst?**

{r1{niemand, das Programm läuft trotzdem}}

{r1{!der Übersetzer}}

{r1{nur ein Test mit Grenzwerten}}

{h{Was ist beim Start des Programms mit der erfundenen Methode passiert?}}
{H{Richtig! Der Übersetzer findet das Symbol nicht.}}

**2. Eine Methode sucht den kleinsten Wert und beginnt mit dem Startwert 0. Bei welchem Feld ist das Ergebnis falsch?**

{r2{minus 3, 5, 8}}

{r2{!4, 9, 6}}

{r2{0, 7, 2}}

{h{Bei welchem Feld ist kein Wert kleiner oder gleich 0?}}
{H{Richtig! Die 0 bleibt stehen, obwohl sie gar nicht im Feld vorkommt.}}

**3. Welche Angaben gehören in einen Nachbesserungs-Prompt?** (Mehrfachauswahl)

{c1{!die Eingabe, die scheitert}}

{c1{!das erwartete und das gelieferte Ergebnis}}

{c1{!der Code, den du getestet hast}}

{c1{nur der Satz: Es geht nicht}}

{h{Was bräuchte eine Mitschülerin, um dir zu helfen?}}
{H{Richtig!}}

**4. Der rote Test ist nach der Änderung grün. Was tust du als Nächstes?**

{r3{Ich gebe den Code ab.}}

{r3{!Ich starte alle Tests noch einmal.}}

{r3{Ich lösche die alten Tests.}}

{h{Denk an Antwort 1 aus der Knobelaufgabe.}}
{H{Richtig! Eine Änderung kann etwas kaputt machen, das vorher stimmte.}}

**5. Warum klingt erfundener Code oft glaubwürdig?**

{r4{!Weil das System Text erzeugt, der wahrscheinlich passt.}}

{r4{Weil das System jede Methode vorher nachschlägt.}}

{r4{Weil erfundener Code immer kürzer ist.}}

{h{Wahrscheinlich und richtig sind nicht dasselbe.}}
{H{Richtig!}}

**6. Warum ist ein möglichst kleines Fehlerbeispiel hilfreich?**

{r5{Weil lange Felder in Java verboten sind.}}

{r5{!Weil weniger Ursachen in Frage kommen.}}

{r5{Weil der Test dann immer grün wird.}}

{h{Vergleiche ein Feld mit einem Element und eines mit hundert.}}
{H{Richtig! Du kannst es außerdem von Hand durchspielen.}}

::::
