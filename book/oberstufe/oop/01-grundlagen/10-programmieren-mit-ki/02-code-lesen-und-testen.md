---
title: Code lesen und testen
index: 2
permaid: java-ki-code-testen
scripts:
  - /wc/oop-testfaelle.js
---

# Code lesen und testen

Der Code ist da, er lässt sich starten, und die erste Ausgabe sieht vernünftig aus. Übernehmen? Dieselbe Frage stellst du dir auch bei Code aus dem Netz oder von einer Mitschülerin.

## Drei Schritte vor dem Übernehmen

:::snippet{#merken}
1. **Lesen:** Stimmt der Methodenkopf? Verstehst du jede Zeile? Was du nicht erklären kannst, übernimmst du nicht.
2. **Vorhersagen:** Bestimme die erwarteten Ergebnisse aus der **Aufgabenstellung**, bevor du den Code startest.
3. **Testen:** Vergleiche deine Erwartung mit dem Ergebnis, vor allem an den Grenzen.
:::

Die Reihenfolge ist wichtig. Siehst du zuerst die Ausgabe, hältst du sie leicht für richtig.

## Ein Beispiel: Versandkosten

Dieser Prompt enthält klare Regeln:

```
Schreibe eine Java-Methode int versandkosten(int pWarenwert).
Sie liefert die Versandkosten in ganzen Euro:
- unter 20 Euro Warenwert: 5 Euro
- ab 20 Euro: 3 Euro
- ab 50 Euro: 0 Euro
Ein negativer Warenwert ist ungültig, dann liefert sie -1.
```

So könnte eine KI antworten (von uns geschrieben):

```java
/** Berechnet die Versandkosten zu einem Warenwert. */
public int versandkosten(int pWarenwert) {
    if (pWarenwert > 50) {
        return 0;   // versandkostenfrei
    }
    if (pWarenwert >= 20) {
        return 3;   // ermäßigter Versand
    }
    return 5;       // normaler Versand
}
```

> „Die Methode deckt alle Fälle ab und ist sofort einsatzbereit.“

:::snippet{#aufgabe}
Lies den Code und starte noch nichts.

a) Bestimme nur mit den Regeln aus dem Prompt, was du erwartest: Warenwert 10, 20, 49, 50, 80 und -1.

b) Spiele den Code für dieselben Werte im Kopf durch. Wo weicht er ab?
:::

::textinput{id="java-ki-code-testen-vorhersage" placeholder="10: erwartet ..., Code liefert ... · 20: ..." height="160px"}

::::collapsible{title="Auflösung"}

| Warenwert | erwartet | Code liefert |
| --- | --- | --- |
| 10 | 5 | 5 |
| 20 | 3 | 3 |
| 49 | 3 | 3 |
| **50** | **0** | **3** |
| 80 | 0 | 0 |
| **-1** | **-1** | **5** |

Es sind zwei Fehler. `> 50` müsste `>= 50` heißen, und der ungültige Wert fehlt ganz. Der Satz „deckt alle Fälle ab“ klingt sicher, ist aber falsch.

::::

## Welche Tests finden den Fehler?

Stelle einen Testsatz zusammen. Versuche es zuerst mit möglichst **wenigen** Testfällen.

<oop-testfaelle id="java-ki-code-testen-versand" aufgabe="Kreuze die Testfälle an, mit denen du die Methode prüfen würdest. Findest du beide Fehler mit nur zwei Tests?" spezifikation="Unter 20 Euro Warenwert: 5 Euro. Ab 20 Euro: 3 Euro. Ab 50 Euro: 0 Euro. Negativer Warenwert: -1." faelle="10 | 5 | 5 | unter 20 | nein; 19 | 5 | 5 | unter 20 | ja; 20 | 3 | 3 | 20 bis 49 | ja; 35 | 3 | 3 | 20 bis 49 | nein; 49 | 3 | 3 | 20 bis 49 | ja; 50 | 0 | 3 | ab 50 | ja; 80 | 0 | 0 | ab 50 | nein; -1 | -1 | 5 | ungültig | ja">
if (pWarenwert > 50) { return 0; }
if (pWarenwert >= 20) { return 3; }
return 5;
</oop-testfaelle>

::::collapsible{title="Auflösung: Welche Tests helfen?"}

Mit 10, 35 und 80 sind alle Tests grün, obwohl die Methode zwei Fehler hat. Erst 50 und -1 decken sie auf. Für einen **guten** Testsatz brauchst du trotzdem aus jedem Bereich mindestens einen Wert: Beim nächsten Mal kann der Fehler woanders stecken.

::::

:::snippet{#merken}
**Grüne Tests beweisen nicht, dass ein Programm richtig ist.** Sie zeigen nur, dass es für diese Werte stimmt.

Prüfe deshalb:
- einen **Normalfall** aus jedem Bereich
- die **Grenzfälle**: genau auf der Grenze und direkt daneben
- **Sonderfälle**: leeres Feld, ein einziges Element, 0, negative Werte, leerer Text
:::

## Basisaufgabe: Mit fertigen Tests reparieren

:::snippet{#aufgabe}
Die Tests liegen schon bereit.

a) Klicke auf **Tests starten**. Welche Tests schlagen fehl, und was steht in der Meldung?

b) Repariere `Versand.java`, bis alle Tests grün sind.
:::

:::codebude{id="java-ki-code-testen-versand-reparieren" height="620px" dock="Java: Versandkosten reparieren"}

```java Main.java
void main() {
    Versand versand = new Versand();
    IO.println("Warenwert 35: " + versand.versandkosten(35) + " Euro");
}
```

```java Versand.java
public class Versand {

    /** So könnte eine KI antworten. Prüfe den Code! */
    public int versandkosten(int pWarenwert) {
        if (pWarenwert > 50) {
            return 0;   // versandkostenfrei
        }
        if (pWarenwert >= 20) {
            return 3;   // ermäßigter Versand
        }
        return 5;       // normaler Versand
    }
}
```

```java VersandTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class VersandTest {

    @Test
    void testNormalfaelle() {
        Versand v = new Versand();
        assertEquals(5, v.versandkosten(10), "10 Euro Warenwert");
        assertEquals(3, v.versandkosten(35), "35 Euro Warenwert");
        assertEquals(0, v.versandkosten(80), "80 Euro Warenwert");
    }

    @Test
    void testGrenzeZwanzig() {
        Versand v = new Versand();
        assertEquals(5, v.versandkosten(19), "19 Euro Warenwert");
        assertEquals(3, v.versandkosten(20), "20 Euro Warenwert");
    }

    @Test
    void testGrenzeFuenfzig() {
        Versand v = new Versand();
        assertEquals(3, v.versandkosten(49), "49 Euro Warenwert");
        assertEquals(0, v.versandkosten(50), "50 Euro Warenwert");
    }

    @Test
    void testUngueltig() {
        Versand v = new Versand();
        assertEquals(-1, v.versandkosten(-1), "Ein negativer Warenwert ist ungültig.");
        assertEquals(5, v.versandkosten(0), "0 Euro ist nicht negativ.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Die Meldung lesen"}

Die Meldung nennt den erwarteten und den gelieferten Wert. Suche im Code die Zeile, die den gelieferten Wert zurückgibt. Warum kommt das Programm dort an?

::::

::::collapsible{title="Tipp 2: Die Grenze"}

„Ab 50“ heißt: 50 gehört dazu. Welcher Vergleich passt?

::::

::::collapsible{title="Tipp 3: Der ungültige Wert"}

Prüfe ihn ganz am Anfang der Methode, noch vor allen anderen Bedingungen:

```java
if (pWarenwert < 0) {
    // ...
}
```

::::

:::protect{password="java-ef-10-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Versand.java
public class Versand {

    public int versandkosten(int pWarenwert) {
        if (pWarenwert < 0) {
            return -1;  // ungültig
        }
        if (pWarenwert >= 50) {
            return 0;   // versandkostenfrei
        }
        if (pWarenwert >= 20) {
            return 3;   // ermäßigter Versand
        }
        return 5;       // normaler Versand
    }
}
```

Vor der Reparatur schlagen `testGrenzeFuenfzig` (erwartet 0, geliefert 3) und `testUngueltig` (erwartet -1, geliefert 5) fehl.

:::

## Standardaufgabe: Eigene Tests schreiben

Der Prompt lautete: „Schreibe eine Methode `boolean istStark(String pPasswort)`. Ein Passwort ist stark, wenn es **mindestens 8 Zeichen** und **mindestens eine Ziffer** hat.“ Die Antwort (von uns geschrieben) steht in `Passwort.java`.

:::snippet{#aufgabe}
a) Der vorhandene Test ist grün. Schreibe in `PasswortTest.java` weitere Tests, bis du **zwei verschiedene** Fehler nachgewiesen hast. Ändere `Passwort.java` noch nicht.

b) Schreibe zu jedem roten Test auf, welche Zeile schuld ist.

c) Repariere den Code. Danach müssen **alle** Tests grün sein.

Benutze erfundene Passwörter, niemals deine eigenen.
:::

:::codebude{id="java-ki-code-testen-passwort" height="620px" dock="Java: Eigene Tests schreiben"}

```java Main.java
void main() {
    Passwort pruefer = new Passwort();
    IO.println(pruefer.istStark("sonnenblume7"));
    IO.println(pruefer.istStark("igel"));
}
```

```java Passwort.java
public class Passwort {

    /** So könnte eine KI antworten. Prüfe den Code! */
    public boolean istStark(String pPasswort) {
        boolean hatZiffer = false;
        for (int i = 1; i < pPasswort.length(); i++) {
            char zeichen = pPasswort.charAt(i);
            if (zeichen >= '0' && zeichen <= '9') {
                hatZiffer = true;
            }
        }
        return hatZiffer && pPasswort.length() > 8;
    }
}
```

```java PasswortTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class PasswortTest {

    @Test
    void testNormalfall() {
        Passwort p = new Passwort();
        assertTrue(p.istStark("sonnenblume7"), "12 Zeichen, eine Ziffer");
    }

    // Ergänze hier deine eigenen Tests.
}
```

:::

::::collapsible{title="Tipp 1: Welche Fälle?"}

Die Regel hat zwei Teile: Länge und Ziffer. Teste beide getrennt. Bei der Länge ist die Grenze interessant, bei der Ziffer ihre **Position**.

::::

::::collapsible{title="Tipp 2: Ein Test, ein Gedanke"}

Prüfe die Ziffernposition mit einem Passwort, das **deutlich länger** als 8 Zeichen ist. Sonst weißt du nicht, welcher der beiden Teile schuld war.

::::

::::collapsible{title="Tipp 3: Ein Gerüst"}

```java
@Test
void testGenauAchtZeichen() {
    Passwort p = new Passwort();
    assertTrue(p.istStark("..."), "genau 8 Zeichen, Ziffer am Ende");
}
```

::::

:::protect{password="java-ef-10-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java PasswortTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class PasswortTest {

    @Test
    void testNormalfall() {
        Passwort p = new Passwort();
        assertTrue(p.istStark("sonnenblume7"), "12 Zeichen, eine Ziffer");
    }

    @Test
    void testGenauAchtZeichen() {
        Passwort p = new Passwort();
        assertTrue(p.istStark("abcdefg7"), "genau 8 Zeichen reichen");
    }

    @Test
    void testZifferGanzVorne() {
        Passwort p = new Passwort();
        assertTrue(p.istStark("7sonnenblume"), "die Ziffer darf vorne stehen");
    }

    @Test
    void testNichtStark() {
        Passwort p = new Passwort();
        assertFalse(p.istStark("abcdef7"), "nur 7 Zeichen");
        assertFalse(p.istStark("sonnenblume"), "keine Ziffer");
        assertFalse(p.istStark(""), "leerer Text");
    }
}
```

Rot sind `testGenauAchtZeichen` und `testZifferGanzVorne`.

- `pPasswort.length() > 8` verlangt mindestens **9** Zeichen. Richtig ist `>= 8`.
- `int i = 1` überspringt das Zeichen an Position 0. Richtig ist `int i = 0`.

Der Text `"7bcdefgh"` wäre ein schlechter Test: Er scheitert an beiden Fehlern zugleich und bleibt rot, wenn du nur einen behebst.

Ob ein Passwort im Alltag wirklich sicher ist, prüft diese einfache Regel übrigens nicht.

:::

## Knobelaufgabe: Zwei Antworten, eine Aufgabe

Der Prompt lautete: „Schreibe eine Methode, die den größten Abstand zwischen zwei Werten eines Feldes liefert.“ Hier sind zwei Antworten (von uns geschrieben).

:::codebude{id="java-ki-code-testen-zwei-loesungen" height="640px" dock="Java: Zwei Antworten vergleichen"}

```java Main.java
void main() {
    int[] werte = {4, -5, 12, 3, 9};

    IO.println("A: " + groessterAbstandA(werte));
    IO.println("B: " + groessterAbstandB(werte));
}

int groessterAbstandA(int[] pWerte) {
    int groesster = 0;
    for (int i = 0; i < pWerte.length; i++) {
        for (int j = 0; j < pWerte.length; j++) {
            if (pWerte[i] - pWerte[j] > groesster) {
                groesster = pWerte[i] - pWerte[j];
            }
        }
    }
    return groesster;
}

int groessterAbstandB(int[] pWerte) {
    int kleinster = pWerte[0];
    int groesster = pWerte[0];
    for (int wert : pWerte) {
        if (wert < kleinster) {
            kleinster = wert;
        }
        if (wert > groesster) {
            groesster = wert;
        }
    }
    return groesster - kleinster;
}
```

:::

:::snippet{#challenge}
Welche Antwort würdest du übernehmen? Finde zuerst eine Eingabe, bei der sich A und B **unterschiedlich verhalten**. Vergleiche danach Lesbarkeit und Aufwand: Wie oft läuft bei 1000 Werten jeweils das Innere der Schleifen?

Schreibe eine begründete Entscheidung. Es gibt mehr als eine gute Antwort.
:::

::textinput{id="java-ki-code-testen-entscheidung" placeholder="Ich übernehme Antwort ..., weil ..." height="140px"}

::::collapsible{title="Tipp: Wo suchen?"}

Beide Antworten sind für gewöhnliche Felder richtig. Probiere Felder mit sehr wenigen Elementen.

::::

:::protect{password="java-ef-10-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Verhalten:** Bei einem leeren Feld liefert A den Wert 0. B bricht mit einer `ArrayIndexOutOfBoundsException` ab, weil es `pWerte[0]` nicht gibt. Bei genau einem Element liefern beide 0. Was bei einem leeren Feld richtig wäre, sagt der Prompt nicht.

**Aufwand:** Bei 1000 Werten läuft das Innere der Schleifen in A 1000 · 1000 = 1 000 000-mal, in B nur 1000-mal.

**Mögliche Entscheidung:** B übernehmen und den Sonderfall ergänzen, denn B ist schneller und jeder Schritt ist leicht zu erklären. Für sehr kleine Felder ist auch A vertretbar, weil es ohne Sonderfall auskommt. Wichtig ist, dass du deine Kriterien nennst.

:::

---

## Selbsttest

::::multievent{id="java-ki-code-testen-selbsttest"}

**1. Woher nimmst du die erwarteten Ergebnisse für deine Tests?**

{r1{aus der Ausgabe des erzeugten Programms}}

{r1{!aus der Aufgabenstellung, bevor das Programm läuft}}

{r1{aus dem Kommentar im erzeugten Code}}

{h{Ein Test, der die Ausgabe des Programms als richtig annimmt, wird immer grün.}}
{H{Richtig! Die Erwartung muss unabhängig vom Code sein.}}

**2. Regel: ab 18 Jahren erlaubt. Welche beiden Werte prüfen die Grenze?**

{r2{10 und 40}}

{r2{!17 und 18}}

{r2{0 und 100}}

{h{Gesucht sind der letzte Wert davor und der erste Wert, der dazugehört.}}
{H{Richtig!}}

**3. Alle fünf Tests sind grün. Was weißt du jetzt sicher?**

{r3{Das Programm ist fehlerfrei.}}

{r3{!Das Programm stimmt für die geprüften Fälle.}}

{r3{Weitere Tests sind überflüssig.}}

{h{Denk an die Versandkosten mit 10, 35 und 80.}}
{H{Richtig! Über nicht geprüfte Fälle sagen grüne Tests nichts.}}

**4. Eine Methode durchsucht ein Feld. Welche Fälle gehören in einen guten Testsatz?** (Mehrfachauswahl)

{c1{!ein leeres Feld}}

{c1{!ein Feld, in dem der Wert ganz vorne oder ganz hinten steht}}

{c1{!ein Feld, in dem der Wert nicht vorkommt}}

{c1{derselbe Normalfall fünfmal}}

{h{Welche Fälle prüfen wirklich etwas Neues?}}
{H{Richtig! Eine Wiederholung bringt keine neue Erkenntnis.}}

**5. Eine Methode soll bei weniger als 3 Punkten false liefern, sonst true. Der Code lautet: return punkte größer als 3. Für welchen Wert ist das Ergebnis falsch?**

{z{3}}

{h{Setze 2, 3 und 4 ein und vergleiche mit der Regel.}}
{H{Richtig! Bei 3 müsste true herauskommen, der Code liefert false.}}

**6. In der KI-Antwort steht: Dieser Code wurde sorgfältig geprüft. Was folgt daraus?**

{r4{Du kannst auf Tests verzichten.}}

{r4{!Nichts Verlässliches. Du prüfst selbst.}}

{r4{Der Code ist auf jeden Fall falsch.}}

{h{Ein Satz in der Antwort ist kein Beleg.}}
{H{Richtig! Der Satz ist auch nur erzeugter Text.}}

::::
