---
title: Darstellungen
index: 2
permaid: java-graph-darstellungen
keywords:
  - java
  - qphase
  - lk
  - graph
  - adjazenzmatrix
  - adjazenzliste
scripts:
  - /wc/graph-labor.js
---

# Darstellungen

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Eine Zeichnung ist für Menschen gemacht. Ein Programm sieht aber keine Linien. Wie schreibst du einen Graphen so auf, dass ein Computer damit rechnen kann?

## Zwei Möglichkeiten

:::snippet{#definition}
Eine :t[Adjazenzmatrix]{#adjazenzmatrix} ist eine Tabelle mit einer Zeile und einer Spalte je Knoten. In Zeile X und Spalte Y steht, ob es eine Kante von X nach Y gibt: 1 für ja, 0 für nein. Bei gewichteten Graphen steht dort das Gewicht, ohne Kante ein Strich.

Eine :t[Adjazenzliste]{#adjazenzliste} nennt zu jedem Knoten seine Nachbarn, bei gewichteten Graphen mit dem Gewicht.
:::

Im Graph-Labor laufen beide Darstellungen mit. Verändere die Zeichnung und beobachte, was sich in Matrix und Liste tut.

<graph-labor id="java-graph-darstellungen-labor" gewichtet funktionen="bearbeiten,art,matrix,liste" aufgabe="Sage vor jeder Änderung voraus, welche Felder der Matrix sich ändern." knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

:::snippet{#aufgabe}
**Beobachten**

a) Füge die Kante B–C mit dem Gewicht 1 ein. Wie viele Felder der Matrix ändern sich? Warum?

b) Stelle auf **gerichtet** um. Lies die Liste erneut. Was hat sich geändert?

c) Tippe einen Knoten an. Wo findest du seinen Grad in der Matrix, wo in der Liste?
:::

::::collapsible{title="Auflösung" id="java-graph-darstellungen-beobachten"}

a) **Zwei:** Zeile B, Spalte C und Zeile C, Spalte B. Eine ungerichtete Kante gilt in beide Richtungen. Deshalb ist die Matrix symmetrisch zur Hauptdiagonale.

b) Jede Kante steht nur noch **einmal** in der Liste, nämlich bei ihrem Anfangsknoten. Auch die Matrix ist nicht mehr symmetrisch.

c) Im ungerichteten Graphen ist der Grad die Zahl der belegten Felder in der Zeile (oder in der Spalte). In der Liste zählst du die Einträge.

::::

## Basisaufgabe: Von der Zeichnung zur Matrix

:::snippet{#aufgabe}
Schreibe zu diesem Graphen auf Papier

a) die Adjazenzmatrix,

b) die Adjazenzliste.

Klappe erst danach die Darstellungen auf und vergleiche.
:::

<graph-labor id="java-graph-darstellungen-basis" verdeckt funktionen="matrix,liste" knoten="P 15 15; Q 85 15; R 85 85; S 15 85" kanten="P-Q; P-S; Q-R; Q-S"></graph-labor>

::::collapsible{title="Tipp 1: Das Gerüst" id="java-graph-darstellungen-basis-tipp-1"}
Zeichne eine Tabelle mit vier Zeilen und vier Spalten. Beschrifte beide mit P, Q, R, S.
::::

::::collapsible{title="Tipp 2: Kante für Kante" id="java-graph-darstellungen-basis-tipp-2"}
Jede Kante ergibt zwei Einsen. Bei P–Q sind das Zeile P, Spalte Q und Zeile Q, Spalte P. Am Ende stehen acht Einsen in der Tabelle.
::::

::::collapsible{title="Tipp 3: Kontrolle" id="java-graph-darstellungen-basis-tipp-3"}
Falte das Blatt in Gedanken an der Diagonale von links oben nach rechts unten. Beide Hälften müssen gleich sein. Auf der Diagonale stehen nur Nullen.
::::

## Standardaufgabe: Von der Matrix zur Zeichnung

:::snippet{#aufgabe}
Diese Matrix beschreibt einen **gerichteten, gewichteten** Graphen. Die Zeile sagt, wo die Kante beginnt.

| von ↓ nach → | A | B | C | D |
| --- | --- | --- | --- | --- |
| **A** | – | 3 | – | 7 |
| **B** | – | – | 2 | – |
| **C** | 4 | – | – | 1 |
| **D** | – | – | – | – |

a) Zeichne den Graphen im Labor und prüfe ihn.

b) Welcher Knoten hat keinen ausgehenden Pfeil? Woran siehst du das in der Matrix? Und woran erkennst du einen Knoten ohne eingehenden Pfeil?

c) Gib den Kreis an, der in diesem Graphen steckt.
:::

<graph-labor id="java-graph-darstellungen-standard" verdeckt gerichtet gewichtet funktionen="bearbeiten,matrix,liste" aufgabe="Setze die Knoten A bis D und zeichne die Pfeile. Stelle vor jeder Kante das Gewicht ein." soll="A-B 3; A-D 7; B-C 2; C-A 4; C-D 1"></graph-labor>

:::protect{password="java-q-5-g-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es gibt fünf Pfeile: A → B (3), A → D (7), B → C (2), C → A (4), C → D (1).

b) D hat keinen ausgehenden Pfeil: Die **Zeile** D ist leer. Ein Knoten ohne eingehenden Pfeil hätte eine leere **Spalte**. Hier gibt es keinen.

c) A → B → C → A.

:::

## In Java: die Matrix als Feld

Eine Adjazenzmatrix ist ein [zweidimensionales Feld](../../02-felder-referenzen-generik/01-zweidimensionale-felder). Die Knoten bekommen Nummern ab 0.

:::snippet{#aufgabe}
Die Methode `grad` ist fertig. Ergänze

a) `zaehleKanten`: Zahl der Kanten eines **ungerichteten** Graphen,

b) `istSymmetrisch`: Kann die Matrix zu einem ungerichteten Graphen gehören?
:::

:::codebude{id="java-graph-darstellungen-matrix" height="640px" dock="Java: Adjazenzmatrix"}

```java Main.java
void main() {
    // Reihenfolge der Knoten: P, Q, R, S
    int[][] matrix = {
        {0, 1, 0, 1},
        {1, 0, 1, 1},
        {0, 1, 0, 0},
        {1, 1, 0, 0}
    };
    Matrixwerkzeug werkzeug = new Matrixwerkzeug();
    IO.println("Grad von Q: " + werkzeug.grad(matrix, 1));
    IO.println("Kanten: " + werkzeug.zaehleKanten(matrix));
    IO.println("Symmetrisch: " + werkzeug.istSymmetrisch(matrix));
}
```

```java Matrixwerkzeug.java
public class Matrixwerkzeug {

    /** Liefert den Grad des Knotens mit der Nummer pKnoten. */
    public int grad(int[][] pMatrix, int pKnoten) {
        int anzahl = 0;
        for (int spalte = 0; spalte < pMatrix.length; spalte++) {
            if (pMatrix[pKnoten][spalte] != 0) {
                anzahl++;
            }
        }
        return anzahl;
    }

    /** Liefert die Zahl der Kanten eines ungerichteten Graphen. */
    public int zaehleKanten(int[][] pMatrix) {
        // TODO
        return 0;
    }

    /** Prüft, ob die Matrix symmetrisch zur Hauptdiagonale ist. */
    public boolean istSymmetrisch(int[][] pMatrix) {
        // TODO
        return false;
    }
}
```

```java MatrixwerkzeugTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class MatrixwerkzeugTest {

    private Matrixwerkzeug werkzeug = new Matrixwerkzeug();
    private int[][] ungerichtet = {{0, 1, 0, 1}, {1, 0, 1, 1}, {0, 1, 0, 0}, {1, 1, 0, 0}};
    private int[][] gerichtet = {{0, 1, 0}, {0, 0, 1}, {1, 0, 0}};

    @Test @DisplayName("Vier Knoten mit vier Kanten")
    void kanten() {
        assertEquals(4, werkzeug.zaehleKanten(ungerichtet));
    }

    @Test @DisplayName("Ohne Kanten kommt 0 heraus")
    void keineKanten() {
        assertEquals(0, werkzeug.zaehleKanten(new int[3][3]));
        assertEquals(1, werkzeug.zaehleKanten(new int[][]{{0, 1}, {1, 0}}));
    }

    @Test @DisplayName("Der ungerichtete Graph hat eine symmetrische Matrix")
    void symmetrisch() {
        assertTrue(werkzeug.istSymmetrisch(ungerichtet));
    }

    @Test @DisplayName("Der gerichtete Kreis hat keine symmetrische Matrix")
    void nichtSymmetrisch() {
        assertTrue(werkzeug.istSymmetrisch(new int[2][2]));
        assertFalse(werkzeug.istSymmetrisch(gerichtet));
    }
}
```

:::

::::collapsible{title="Tipp zu a)" id="java-graph-darstellungen-java-tipp-1"}
Addiere die Grade aller Knoten. Was weißt du über diese Summe aus der ersten Lektion?
::::

::::collapsible{title="Tipp zu b)" id="java-graph-darstellungen-java-tipp-2"}
Vergleiche `pMatrix[i][j]` mit `pMatrix[j][i]`. Sobald ein Paar verschieden ist, steht die Antwort fest.
::::

:::protect{password="java-q-5-g-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
public class Matrixwerkzeug {

    /** Liefert den Grad des Knotens mit der Nummer pKnoten. */
    public int grad(int[][] pMatrix, int pKnoten) {
        int anzahl = 0;
        for (int spalte = 0; spalte < pMatrix.length; spalte++) {
            if (pMatrix[pKnoten][spalte] != 0) {
                anzahl++;
            }
        }
        return anzahl;
    }

    /** Liefert die Zahl der Kanten eines ungerichteten Graphen. */
    public int zaehleKanten(int[][] pMatrix) {
        int summe = 0;
        for (int knoten = 0; knoten < pMatrix.length; knoten++) {
            summe = summe + grad(pMatrix, knoten);
        }
        return summe / 2;
    }

    /** Prüft, ob die Matrix symmetrisch zur Hauptdiagonale ist. */
    public boolean istSymmetrisch(int[][] pMatrix) {
        for (int i = 0; i < pMatrix.length; i++) {
            for (int j = 0; j < i; j++) {
                if (pMatrix[i][j] != pMatrix[j][i]) {
                    return false;
                }
            }
        }
        return true;
    }
}
```

:::

## Welche Darstellung wann?

| | Adjazenzmatrix | Adjazenzliste |
| --- | --- | --- |
| Speicher bei *n* Knoten und *m* ungerichteten Kanten | *n* · *n* Felder | *n* Listen mit zusammen 2 · *m* Einträgen |
| Gibt es die Kante X–Y? | ein Zugriff | Liste von X durchsuchen |
| alle Nachbarn von X | ganze Zeile mit *n* Feldern ansehen | nur die Nachbarn selbst |

## Knobelaufgabe: Eine Million Nullen

:::snippet{#challenge}
Ein erfundenes soziales Netzwerk hat 10 000 Personen. Jede ist im Schnitt mit 50 anderen befreundet.

a) Vergleiche den Speicherbedarf beider Darstellungen. Welcher Anteil der Matrix besteht aus Nullen?

b) Ab wie vielen Kanten bräuchte die Liste mehr Einträge als die Matrix Felder? Kommt das bei Freundschaften vor?

c) Erfinde ein Netz, für das du die Matrix wählen würdest. Begründe mit Speicher **und** Zugriffen.

d) Bei einem ungerichteten Graphen steht jede Information doppelt in der Matrix. Entwirf eine sparsamere Speicherung.
:::

:::protect{password="java-q-5-g-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Matrix: 10 000 · 10 000 = 100 000 000 Felder. Liste: 10 000 · 50 = 500 000 Einträge, dazu 10 000 Listenköpfe. In der Matrix sind 99,5 % der Felder Nullen.

b) Die Liste hat 2 · *m* Einträge. Bei *m* > *n*² / 2 wären es mehr als *n*² Einträge. Ein ungerichteter Graph ohne doppelte Kanten hat aber höchstens *n* · (*n* – 1) / 2 Kanten. Die Zahl der Einträge bleibt also immer darunter. Allerdings braucht ein Listeneintrag mehr Speicher als ein Feld, weil er zusätzlich Verweise enthält.

c) Zum Beispiel eine Tabelle mit den Entfernungen zwischen allen Städten einer Spedition: Fast jedes Paar hat eine Kante, und gefragt wird ständig nach einem bestimmten Paar.

d) Es genügt die Hälfte unter der Diagonale. In Java geht das mit einem Feld, dessen Zeilen verschieden lang sind: Zeile *i* hat *i* Einträge. Beim Zugriff nimmt man immer den größeren Index als Zeile.

:::

---

## Selbsttest

::::multievent{id="java-graph-darstellungen-selbsttest"}

**1. Ein ungerichteter Graph hat 6 Knoten. Wie viele Felder hat seine Adjazenzmatrix?**

{z{36}}

{h{Eine Zeile und eine Spalte je Knoten.}}
{H{Richtig! Sechs mal sechs.}}

**2. Woran erkennst du in der Matrix eines gerichteten Graphen, welche Knoten von X aus direkt erreichbar sind?**

{r1{an der Spalte X}}

{r1{an der Diagonale}}

{r1{!an der Zeile X}}

{h{Die Zeile sagt, wo die Kante beginnt.}}
{H{Richtig! In der Spalte X stehen die Kanten, die bei X ankommen.}}

**3. Wie oft steht eine ungerichtete Kante in der Adjazenzliste?**

{r2{!zweimal}}

{r2{einmal}}

{r2{so oft wie ihr Gewicht}}

{h{Beide Enden sind Nachbarn voneinander.}}
{H{Richtig! Einmal bei jedem der beiden Knoten.}}

**4. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c1{!Die Matrix eines ungerichteten Graphen ist symmetrisch.}}

{c1{Die Größe der Matrix hängt von der Zahl der Kanten ab.}}

{c1{!Bei wenigen Kanten spart die Liste Speicher.}}

{c1{!In der Matrix prüfst du eine bestimmte Kante mit einem Zugriff.}}

{h{Eine der Aussagen ist falsch. Was passiert mit der Matrix, wenn eine Kante dazukommt?}}
{H{Richtig! Die Größe der Matrix hängt nur von der Zahl der Knoten ab.}}

**5. In der Matrix eines ungerichteten, ungewichteten Graphen stehen 14 Einsen. Wie viele Kanten hat er?**

{z{7}}

{h{Jede Kante erzeugt zwei Einsen.}}
{H{Richtig!}}

::::
