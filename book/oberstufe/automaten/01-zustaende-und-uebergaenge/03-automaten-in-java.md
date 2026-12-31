---
title: Automaten in Java
index: 3
lang: de
permaid: automaten-java
keywords:
  - automaten
  - qphase
---

# Automaten in Java

Eine Zustandsübergangstabelle ist schon fast ein Programm. Wie wenig Java braucht man, um einen DEA laufen zu lassen?

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M) -->

## Ein Zustand ist eine Variable

Der Automat für eine gerade Anzahl von `a` braucht ein einziges Attribut: den aktuellen Zustand. Jedes Zeichen verändert ihn.

:::snippet{#aufgabe}
**Erst vorhersagen:** Welche der vier Zeilen geben `true` aus?
:::

:::codebude{id="automaten-java-gerade" height="560px" dock="Java: Automat für gerade viele a"}


```java Main.java
void main() {
    GeradeA automat = new GeradeA();
    String[] woerter = {"", "abba", "bab", "aabab"};
    for (int i = 0; i < woerter.length; i++) {
        IO.println("\"" + woerter[i] + "\": " + automat.akzeptiert(woerter[i]));
    }
}
```

```java GeradeA.java
/** DEA: akzeptiert Wörter über {a, b} mit gerader Anzahl von a. */
public class GeradeA {

    private int zustand;

    /** Liefert den Folgezustand, also delta(pZustand, pZeichen). */
    private int delta(int pZustand, char pZeichen) {
        if (pZustand == 0) {
            if (pZeichen == 'a') {
                return 1;
            } else {
                return 0;
            }
        } else {
            if (pZeichen == 'a') {
                return 0;
            } else {
                return 1;
            }
        }
    }

    public boolean akzeptiert(String pWort) {
        zustand = 0;
        for (int i = 0; i < pWort.length(); i++) {
            zustand = delta(zustand, pWort.charAt(i));
        }
        return zustand == 0;
    }
}
```

:::

::::collapsible{title="Auflösung"}

`true` erscheint bei `""` und bei `abba`. In `bab` steht ein `a`, in `aabab` stehen drei.
::::

:::snippet{#merken}
| Automat | Java |
| --- | --- |
| Zustände Z | Zahlen 0, 1, 2, … |
| Übergangsfunktion δ | Methode `delta` oder ein zweidimensionales Feld |
| Startzustand z₀ | Wert von `zustand` vor der Schleife |
| Wort lesen | eine Schleife über alle Zeichen |
| Endzustände E | Vergleich nach der Schleife |

Das Programm sieht sich jedes Zeichen genau **einmal** an. Es merkt sich nie das ganze Wort.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: delta ergänzen**

Die Klasse `EnthaeltAB` soll alle Wörter über {a, b} akzeptieren, in denen `ab` vorkommt. Die Tabelle kennst du aus der letzten Lektion:

| δ | a | b |
| --- | --- | --- |
| z₀ | z₁ | z₀ |
| z₁ | z₁ | z₂ |
| z₂ (Ende) | z₂ | z₂ |

Ergänze `delta` und die Rückgabe von `akzeptiert`. Starte danach die Tests.
:::

:::codebude{id="automaten-java-enthaelt-ab" height="600px" dock="Java: delta ergänzen"}


```java Main.java
void main() {
    EnthaeltAB automat = new EnthaeltAB();
    IO.println(automat.akzeptiert("bbab"));
    IO.println(automat.akzeptiert("bbaa"));
}
```

```java EnthaeltAB.java
/** DEA: akzeptiert Wörter über {a, b}, die ab enthalten. */
public class EnthaeltAB {

    private int delta(int pZustand, char pZeichen) {
        if (pZustand == 0) {
            if (pZeichen == 'a') {
                return 1;
            } else {
                return 0;
            }
        }
        // Ergänze die Zustände 1 und 2.
        return pZustand;
    }

    public boolean akzeptiert(String pWort) {
        int zustand = 0;
        for (int i = 0; i < pWort.length(); i++) {
            zustand = delta(zustand, pWort.charAt(i));
        }
        // Wann ist das Wort akzeptiert?
        return false;
    }
}
```

```java EnthaeltABTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class EnthaeltABTest {

    @Test
    void testGehoertDazu() {
        EnthaeltAB automat = new EnthaeltAB();
        assertTrue(automat.akzeptiert("ab"), "ab");
        assertTrue(automat.akzeptiert("bbab"), "bbab");
        assertTrue(automat.akzeptiert("aabba"), "aabba");
    }

    @Test
    void testGehoertNichtDazu() {
        EnthaeltAB automat = new EnthaeltAB();
        assertFalse(automat.akzeptiert(""), "leeres Wort");
        assertFalse(automat.akzeptiert("bbaa"), "bbaa");
        assertFalse(automat.akzeptiert("a"), "a");
        assertTrue(automat.akzeptiert("ab"), "ab muss akzeptiert werden.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Zustand 1"}

Die Zeile z₁ der Tabelle sagt: Bei `a` bleibt der Automat in 1, bei `b` wechselt er nach 2.
::::

::::collapsible{title="Tipp 2: Zustand 2"}

In Zustand 2 ist `ab` schon gefunden. Egal was kommt, der Automat bleibt dort. Dafür reicht das `return pZustand` am Ende.
::::

:::protect{password="auto-1-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
public class EnthaeltAB {

    private int delta(int pZustand, char pZeichen) {
        if (pZustand == 0) {
            if (pZeichen == 'a') {
                return 1;
            } else {
                return 0;
            }
        }
        if (pZustand == 1) {
            if (pZeichen == 'a') {
                return 1;
            } else {
                return 2;
            }
        }
        return pZustand;
    }

    public boolean akzeptiert(String pWort) {
        int zustand = 0;
        for (int i = 0; i < pWort.length(); i++) {
            zustand = delta(zustand, pWort.charAt(i));
        }
        return zustand == 2;
    }
}
```
:::

:::snippet{#aufgabe}
**Standardaufgabe: Ein Programm für alle DEAs**

Die Klasse `DEA` bekommt die Tabelle als Feld übergeben. Zeile = Zustand, Spalte = Nummer des Zeichens im Alphabet. Damit läuft **jeder** DEA mit demselben Programm.

a) Implementiere `akzeptiert`. Die Nummer eines Zeichens liefert `alphabet.indexOf(zeichen)`.

b) Kommt ein Zeichen nicht im Alphabet vor, soll das Ergebnis `false` sein.

c) Lege in `Main` den Getränkespender aus der ersten Lektion als `DEA` an und teste ihn.
:::

:::codebude{id="automaten-java-tabelle" height="640px" dock="Java: Ein Programm für alle DEAs"}


```java Main.java
void main() {
    int[][] tabelle = {{1, 0}, {1, 2}, {2, 2}};
    boolean[] ende = {false, false, true};
    DEA enthaeltAB = new DEA("ab", tabelle, ende);
    IO.println(enthaeltAB.akzeptiert("bbab"));
    IO.println(enthaeltAB.akzeptiert("bbaa"));
}
```

```java DEA.java
/** Ein DEA mit Startzustand 0, dessen Übergänge in einer Tabelle stehen. */
public class DEA {

    private String alphabet;
    private int[][] tabelle;
    private boolean[] endzustand;

    public DEA(String pAlphabet, int[][] pTabelle, boolean[] pEndzustand) {
        alphabet = pAlphabet;
        tabelle = pTabelle;
        endzustand = pEndzustand;
    }

    public boolean akzeptiert(String pWort) {
        // Deine Lösung.
        return false;
    }
}
```

```java DEATest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class DEATest {

    @Test
    void testEnthaeltAB() {
        DEA automat = new DEA("ab", new int[][] {{1, 0}, {1, 2}, {2, 2}}, new boolean[] {false, false, true});
        assertTrue(automat.akzeptiert("bbab"), "bbab");
        assertFalse(automat.akzeptiert("bbaa"), "bbaa");
        assertFalse(automat.akzeptiert(""), "leeres Wort");
    }

    @Test
    void testStartIstEnde() {
        DEA automat = new DEA("ab", new int[][] {{1, 0}, {0, 1}}, new boolean[] {true, false});
        assertTrue(automat.akzeptiert(""), "leeres Wort");
        assertTrue(automat.akzeptiert("abab"), "abab");
        assertFalse(automat.akzeptiert("a"), "a");
    }

    @Test
    void testFremdesZeichen() {
        DEA automat = new DEA("ab", new int[][] {{0, 0}}, new boolean[] {true});
        assertTrue(automat.akzeptiert("ab"), "ab");
        assertFalse(automat.akzeptiert("axb"), "x gehört nicht zum Alphabet.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Ein Schritt"}

`zustand = tabelle[zustand][spalte];` ersetzt die ganze Methode `delta`.
::::

::::collapsible{title="Tipp 2: Fremde Zeichen"}

`indexOf` liefert -1, wenn das Zeichen nicht vorkommt.
::::

:::protect{password="auto-1-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
public class DEA {

    private String alphabet;
    private int[][] tabelle;
    private boolean[] endzustand;

    public DEA(String pAlphabet, int[][] pTabelle, boolean[] pEndzustand) {
        alphabet = pAlphabet;
        tabelle = pTabelle;
        endzustand = pEndzustand;
    }

    public boolean akzeptiert(String pWort) {
        int zustand = 0;
        for (int i = 0; i < pWort.length(); i++) {
            int spalte = alphabet.indexOf(pWort.charAt(i));
            if (spalte == -1) {
                return false;
            }
            zustand = tabelle[zustand][spalte];
        }
        return endzustand[zustand];
    }
}
```

c) Die Zustände 0 bis 3 stehen für 0 €, 1 €, 2 € und „fertig“:

```java
int[][] spender = {{1, 2}, {2, 3}, {3, 3}, {3, 3}};
boolean[] ende = {false, false, false, true};
DEA getraenk = new DEA("12", spender, ende);
IO.println(getraenk.akzeptiert("12"));
```
:::

:::snippet{#challenge}
**Knobelaufgabe: Das Zahlenschloss**

Ein Schloss hat zwei Tasten, `1` und `2`. Es öffnet, sobald **zuletzt** `1`, `2`, `1` gedrückt wurde. Alles davor ist egal.

a) Schreibe die Tabelle des DEA auf. Vier Zustände reichen: „0, 1, 2 oder 3 Zeichen des Codes stimmen gerade“. Achtung: Nach einem Fehler geht es nicht immer ganz an den Anfang zurück.

b) Teste deine Tabelle mit der Klasse `DEA` aus der Standardaufgabe. Prüfe besonders `12121` und `1121`.

c) Schreibe eine Methode `int[][] baueTabelle(String pCode)`, die die Tabelle für **jeden** Code aus den Zeichen 1 und 2 berechnet.
:::

::::collapsible{title="Tipp zu a)"}

Nach `1 2 1` folgt eine `2`. Die letzten drei Zeichen sind dann `2 1 2`, also kein Treffer. Aber die letzten **zwei** Zeichen, `1 2`, sind schon wieder ein Anfang des Codes.
::::

::::collapsible{title="Tipp zu c)"}

Im Zustand k ist der Text `code.substring(0, k)` gerade gelesen. Hänge das neue Zeichen an und suche das **längste Ende** dieses Textes, das ein Anfang des Codes ist. Dafür helfen `endsWith` und `substring`.
::::

:::codebude{id="automaten-java-schloss" height="640px" dock="Java: Das Zahlenschloss"}


```java Main.java
void main() {
    int[][] tabelle = new Schloss().baueTabelle("121");
    for (int i = 0; i < tabelle.length; i++) {
        IO.println(i + ": " + tabelle[i][0] + " " + tabelle[i][1]);
    }
}
```

```java Schloss.java
/** Berechnet DEA-Tabellen für Codes aus den Zeichen 1 und 2. */
public class Schloss {

    /** Zeile = Anzahl passender Zeichen, Spalte 0 = Taste 1, Spalte 1 = Taste 2. */
    public int[][] baueTabelle(String pCode) {
        int[][] tabelle = new int[pCode.length() + 1][2];
        // Deine Lösung.
        return tabelle;
    }
}
```

```java SchlossTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class SchlossTest {

    private boolean offen(String pCode, String pEingabe) {
        int[][] tabelle = new Schloss().baueTabelle(pCode);
        int zustand = 0;
        for (int i = 0; i < pEingabe.length(); i++) {
            zustand = tabelle[zustand][pEingabe.charAt(i) - '1'];
        }
        return zustand == pCode.length();
    }

    @Test
    void test121() {
        assertTrue(offen("121", "121"), "121");
        assertTrue(offen("121", "12121"), "12121");
        assertTrue(offen("121", "1121"), "1121");
        assertFalse(offen("121", "1212"), "1212");
        assertFalse(offen("121", ""), "nichts gedrückt");
    }

    @Test
    void testAndererCode() {
        assertTrue(offen("1122", "111122"), "Code 1122 nach 111122");
        assertFalse(offen("1122", "11221"), "Code 1122 nach 11221");
    }
}
```

:::

:::protect{password="auto-1-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| δ | 1 | 2 |
| --- | --- | --- |
| 0 | 1 | 0 |
| 1 | 1 | 2 |
| 2 | 3 | 0 |
| 3 (Ende) | 1 | 2 |

b) Beide Eingaben öffnen das Schloss. Bei `12121` öffnet es sogar zweimal, nach dem dritten und nach dem fünften Zeichen.

c)

```java
public class Schloss {

    public int[][] baueTabelle(String pCode) {
        int[][] tabelle = new int[pCode.length() + 1][2];
        String[] tasten = {"1", "2"};
        for (int zustand = 0; zustand <= pCode.length(); zustand++) {
            for (int taste = 0; taste < 2; taste++) {
                String text = pCode.substring(0, zustand) + tasten[taste];
                int laenge = Math.min(text.length(), pCode.length());
                while (!text.endsWith(pCode.substring(0, laenge))) {
                    laenge = laenge - 1;
                }
                tabelle[zustand][taste] = laenge;
            }
        }
        return tabelle;
    }
}
```

Die innere Schleife endet immer: Bei Länge 0 wird das leere Wort geprüft, und damit endet jeder Text.
:::

---

## Selbsttest

::::multievent

**1. Was speichert das Java-Programm eines DEA während des Lesens?**

{r1{alle bisher gelesenen Zeichen}}

{r1{!den aktuellen Zustand}}

{r1{die Anzahl der Endzustände}}

{h{Welche Variable ändert sich in der Schleife?}}
{H{Richtig!}}

**2. Welche Größe hat das Feld für einen DEA mit 6 Zuständen und 2 Zeichen?**

{r2{!6 Zeilen und 2 Spalten}}

{r2{2 Zeilen und 6 Spalten}}

{r2{6 Zeilen und 6 Spalten}}

{h{Eine Zeile je Zustand.}}
{H{Richtig!}}

**3. Warum steht der Vergleich mit dem Endzustand hinter der Schleife?**

{r3{weil Java das so verlangt}}

{r3{!weil erst das ganze Wort gelesen sein muss}}

{r3{weil der Startzustand kein Endzustand sein darf}}

{h{Wann ist ein Wort akzeptiert?}}
{H{Richtig!}}

**4. Was liefert akzeptiert für das leere Wort in der Klasse GeradeA?**

{r4{!true}}

{r4{false}}

{h{Die Schleife läuft dann kein einziges Mal.}}
{H{Richtig. Der Zustand bleibt 0, und 0 ist Endzustand.}}

**5. Ein Wort ist doppelt so lang. Wie viele Schritte braucht der DEA?**

{r5{gleich viele}}

{r5{!etwa doppelt so viele}}

{r5{viermal so viele}}

{h{Jedes Zeichen wird genau einmal gelesen.}}
{H{Richtig!}}

::::
