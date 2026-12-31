---
title: Tiefensuche
index: 5
permaid: java-graph-tiefensuche
keywords:
  - java
  - qphase
  - lk
  - graph
  - tiefensuche
  - backtracking
scripts:
  - /wc/graph-labor.js
---

# Tiefensuche

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Du stehst allein in einem Labyrinth. Ring für Ring zu suchen wäre mühsam: Du müsstest ständig hin- und herlaufen. Was machst du stattdessen?

## So weit wie möglich, dann zurück

:::snippet{#aufgabe}
Du startest in A und gehst immer zum alphabetisch ersten Nachbarn, bei dem du **noch nicht** warst. Geht es nicht weiter, gehst du einen Schritt zurück.

**Notiere vorher**, in welcher Reihenfolge du die Haltestellen besuchst. Prüfe dann im Labor.
:::

<graph-labor id="java-graph-tiefensuche-labor" gewichtet funktionen="tiefensuche,breitensuche" algorithmus="tiefensuche" start="A" knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

::::collapsible{title="Auflösung" id="java-graph-tiefensuche-einstieg"}
A, B, E, F, C, D, G. Bei D geht es nicht weiter. Die Suche geht über C zurück zu F und findet dort noch G.
::::

:::snippet{#definition}
Die :t[Tiefensuche]{#tiefensuche} folgt einem Weg so weit wie möglich. Als rekursives Verfahren:

**besuche(Knoten v)**

1. Markiere v und nimm ihn ins Ergebnis auf.
2. Für jeden Nachbarn n von v: Ist n **nicht markiert**, rufe **besuche(n)** auf.
:::

Wo ist der Stapel? Du siehst ihn im Programm nicht. Jeder Aufruf von `besuche` wartet, bis die inneren Aufrufe fertig sind. Diese offenen Aufrufe liegen auf dem [Kellerstapel](../../02-felder-referenzen-generik/03-kellerstapel-und-halde). Das Labor zeigt sie als **Stapel**: Er enthält immer genau den Weg vom Start zum aktuellen Knoten.

## Verwandt mit dem Backtracking

:::snippet{#merken}
Die Tiefensuche geht vor wie das [Backtracking](../../03-rekursion-und-problemloesestrategien/03-backtracking): eine Entscheidung treffen, so weit wie möglich gehen, in der Sackgasse umkehren.

Der Unterschied liegt in den Markierungen:

- **Tiefensuche:** Die Markierung bleibt. Jeder Knoten wird höchstens einmal besucht. Das genügt, um zu prüfen, **ob** etwas erreichbar ist.
- **Backtracking:** Beim Zurückgehen wird die Entscheidung zurückgenommen, die Markierung also gelöscht. So findet man **alle** Wege, aber es dauert viel länger.
:::

## Basisaufgabe: Vorhersagen

:::snippet{#aufgabe}
Schalte **Vorhersagen** ein. Führe den Stapel auf Papier mit und sage jeden neu besuchten Knoten voraus. Wiederhole die Übung mit dem Startknoten T.
:::

<graph-labor id="java-graph-tiefensuche-basis" funktionen="tiefensuche,vorhersage,liste" start="P" knoten="P 5 50; Q 30 10; R 30 90; S 55 50; T 80 10; U 80 90; V 100 50" kanten="P-Q; P-R; Q-S; R-S; R-U; S-T; T-V; U-V"></graph-labor>

::::collapsible{title="Tipp 1: Wo bin ich gerade?" id="java-graph-tiefensuche-basis-tipp-1"}
Du bist immer beim **obersten** Knoten des Stapels. Nur seine Nachbarn zählen.
::::

::::collapsible{title="Tipp 2: Die ersten Schritte ab P" id="java-graph-tiefensuche-basis-tipp-2"}
P hat die Nachbarn Q und R. Zuerst kommt Q. Von Q aus ist P schon markiert, also geht es zu S. S hat die Nachbarn Q, R und T. Welcher ist der erste unmarkierte?
::::

::::collapsible{title="Ergebnis zur Kontrolle" id="java-graph-tiefensuche-basis-ergebnis"}
Start P: P, Q, S, R, U, V, T. Start T: T, S, Q, P, R, U, V.
::::

## Standardaufgabe: Tiefensuche in Java

:::snippet{#aufgabe}
a) Ergänze die private Methode `besuche`.

b) `zaehleTeile` liefert die Zahl der zusammenhängenden Teile. Ein Netz mit einer Insel hat zwei Teile.

c) `sucheWeg` liefert einen Weg von `pStart` nach `pZiel` als Liste, oder `null`, wenn es keinen gibt. Er muss nicht der kürzeste sein.
:::

:::codebude{id="java-graph-tiefensuche-java" height="720px" dock="Java: Tiefensuche"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = Netze.graphenau();
    Tiefensuche suche = new Tiefensuche();
    IO.println("Reihenfolge: " + Netze.text(suche.durchlaufe(netz, netz.getVertex("A"))));

    List<Vertex> weg = suche.sucheWeg(netz, netz.getVertex("A"), netz.getVertex("G"));
    IO.println("Weg nach G: " + (weg == null ? "keiner" : Netze.text(weg)));

    netz.addVertex(new Vertex("Z"));
    IO.println("Teile mit Insel Z: " + suche.zaehleTeile(netz));
}
```

```java Tiefensuche.java
import nrw.*;

public class Tiefensuche {

    /** Liefert alle von pStart erreichbaren Knoten in der Reihenfolge der Tiefensuche. */
    public List<Vertex> durchlaufe(Graph pGraph, Vertex pStart) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> ergebnis = new List<>();
        besuche(pGraph, pStart, ergebnis);
        return ergebnis;
    }

    /** Besucht pKnoten und von dort aus alle noch nicht markierten Knoten. */
    private void besuche(Graph pGraph, Vertex pKnoten, List<Vertex> pErgebnis) {
        // TODO a)
    }

    /** Liefert die Zahl der zusammenhängenden Teile. */
    public int zaehleTeile(Graph pGraph) {
        // TODO b)
        return 0;
    }

    /** Liefert einen Weg von pStart nach pZiel oder null. */
    public List<Vertex> sucheWeg(Graph pGraph, Vertex pStart, Vertex pZiel) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> weg = new List<>();
        if (findeWeg(pGraph, pStart, pZiel, weg)) {
            return weg;
        }
        return null;
    }

    /** Verlängert pWeg um pKnoten und sucht von dort aus weiter. */
    private boolean findeWeg(Graph pGraph, Vertex pKnoten, Vertex pZiel, List<Vertex> pWeg) {
        // TODO c)
        return false;
    }
}
```

```java Netze.java
import nrw.*;

/** Baut die Graphen, mit denen wir in diesem Kapitel arbeiten. */
public class Netze {

    /** Das Busnetz von Graphenau, Fahrzeiten in Minuten. */
    public static Graph graphenau() {
        Graph netz = new Graph();
        for (String name : new String[]{"A", "B", "C", "D", "E", "F", "G"}) {
            netz.addVertex(new Vertex(name));
        }
        verbinde(netz, "A", "B", 6);
        verbinde(netz, "A", "C", 2);
        verbinde(netz, "A", "D", 9);
        verbinde(netz, "B", "E", 4);
        verbinde(netz, "C", "D", 3);
        verbinde(netz, "C", "F", 8);
        verbinde(netz, "D", "F", 2);
        verbinde(netz, "E", "F", 5);
        verbinde(netz, "E", "G", 9);
        verbinde(netz, "F", "G", 4);
        return netz;
    }

    /** Fügt eine Kante zwischen zwei vorhandenen Knoten ein. */
    public static void verbinde(Graph pGraph, String pVon, String pNach, double pGewicht) {
        pGraph.addEdge(new Edge(pGraph.getVertex(pVon), pGraph.getVertex(pNach), pGewicht));
    }

    /** Schreibt die IDs aller Knoten einer Liste hintereinander. */
    public static String text(List<Vertex> pListe) {
        String ergebnis = "";
        pListe.toFirst();
        while (pListe.hasAccess()) {
            ergebnis = ergebnis + pListe.getContent().getID() + " ";
            pListe.next();
        }
        return ergebnis.trim();
    }
}
```

```java TiefensucheTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class TiefensucheTest {

    private Tiefensuche suche = new Tiefensuche();
    private Graph netz = Netze.graphenau();

    @Test @DisplayName("a) Start bei A: A B E F C D G")
    void abA() {
        assertEquals("A B E F C D G", Netze.text(suche.durchlaufe(netz, netz.getVertex("A"))));
    }

    @Test @DisplayName("a) Start bei G: G E B A C D F")
    void abG() {
        assertEquals("G E B A C D F", Netze.text(suche.durchlaufe(netz, netz.getVertex("G"))));
    }

    @Test @DisplayName("b) Teile: 1, mit Insel 2, leerer Graph 0")
    void teile() {
        assertEquals(1, suche.zaehleTeile(netz));
        netz.addVertex(new Vertex("Z"));
        assertEquals(2, suche.zaehleTeile(netz));
        assertEquals(0, suche.zaehleTeile(new Graph()));
    }

    @Test @DisplayName("c) Der Weg besteht aus Kanten und verbindet A mit G")
    void weg() {
        List<Vertex> weg = suche.sucheWeg(netz, netz.getVertex("A"), netz.getVertex("G"));
        assertNotNull(weg);
        weg.toFirst();
        assertTrue(weg.hasAccess());
        Vertex davor = weg.getContent();
        assertEquals("A", davor.getID());
        weg.next();
        while (weg.hasAccess()) {
            assertNotNull(netz.getEdge(davor, weg.getContent()));
            davor = weg.getContent();
            weg.next();
        }
        assertEquals("G", davor.getID());
    }

    @Test @DisplayName("c) Kein Weg zur Insel, Weg von A nach A")
    void sonderfaelle() {
        netz.addVertex(new Vertex("Z"));
        List<Vertex> weg = suche.sucheWeg(netz, netz.getVertex("A"), netz.getVertex("A"));
        assertNotNull(weg);
        assertEquals("A", Netze.text(weg));
        assertNull(suche.sucheWeg(netz, netz.getVertex("A"), netz.getVertex("Z")));
    }
}
```

:::

::::collapsible{title="Tipp zu a)" id="java-graph-tiefensuche-java-tipp-1"}
Übersetze die Definition Zeile für Zeile. Einen ausdrücklichen Rekursionsabbruch brauchst du nicht: Gibt es keinen unmarkierten Nachbarn, endet die Schleife ohne Aufruf.
::::

::::collapsible{title="Tipp zu b)" id="java-graph-tiefensuche-java-tipp-2"}
Lösche alle Markierungen **einmal**. Gehe alle Knoten durch. Ist einer noch nicht markiert, hast du einen neuen Teil gefunden: Zähle und rufe `besuche` auf.
::::

::::collapsible{title="Tipp zu c)" id="java-graph-tiefensuche-java-tipp-3"}

1. Markiere `pKnoten` und hänge ihn an `pWeg` an.
2. Ist er das Ziel, gib `true` zurück.
3. Probiere jeden unmarkierten Nachbarn. Liefert der Aufruf `true`, gib ebenfalls `true` zurück.
4. Hat nichts geklappt, war der Knoten eine Sackgasse. Entferne ihn mit `toLast()` und `remove()` vom Ende des Wegs und gib `false` zurück.

::::

:::protect{password="java-q-5-g-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
import nrw.*;

public class Tiefensuche {

    /** Liefert alle von pStart erreichbaren Knoten in der Reihenfolge der Tiefensuche. */
    public List<Vertex> durchlaufe(Graph pGraph, Vertex pStart) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> ergebnis = new List<>();
        besuche(pGraph, pStart, ergebnis);
        return ergebnis;
    }

    /** Besucht pKnoten und von dort aus alle noch nicht markierten Knoten. */
    private void besuche(Graph pGraph, Vertex pKnoten, List<Vertex> pErgebnis) {
        pKnoten.setMark(true);
        pErgebnis.append(pKnoten);
        List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            if (!nachbarn.getContent().isMarked()) {
                besuche(pGraph, nachbarn.getContent(), pErgebnis);
            }
            nachbarn.next();
        }
    }

    /** Liefert die Zahl der zusammenhängenden Teile. */
    public int zaehleTeile(Graph pGraph) {
        pGraph.setAllVertexMarks(false);
        int teile = 0;
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        while (knoten.hasAccess()) {
            if (!knoten.getContent().isMarked()) {
                teile++;
                besuche(pGraph, knoten.getContent(), new List<>());
            }
            knoten.next();
        }
        return teile;
    }

    /** Liefert einen Weg von pStart nach pZiel oder null. */
    public List<Vertex> sucheWeg(Graph pGraph, Vertex pStart, Vertex pZiel) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> weg = new List<>();
        if (findeWeg(pGraph, pStart, pZiel, weg)) {
            return weg;
        }
        return null;
    }

    /** Verlängert pWeg um pKnoten und sucht von dort aus weiter. */
    private boolean findeWeg(Graph pGraph, Vertex pKnoten, Vertex pZiel, List<Vertex> pWeg) {
        pKnoten.setMark(true);
        pWeg.append(pKnoten);
        if (pKnoten == pZiel) {
            return true;
        }
        List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            Vertex nachbar = nachbarn.getContent();
            if (!nachbar.isMarked() && findeWeg(pGraph, nachbar, pZiel, pWeg)) {
                return true;
            }
            nachbarn.next();
        }
        pWeg.toLast();
        pWeg.remove();
        return false;
    }
}
```

`getNeighbours` liefert jedes Mal eine **neue** Liste. Deshalb stören sich die ineinander verschachtelten Aufrufe nicht. Eine gemeinsame Liste hätte nur **ein** aktuelles Element, und die inneren Aufrufe würden es verstellen.

:::

## Breite oder Tiefe?

:::snippet{#aufgabe}
Vergleiche beide Verfahren am Busnetz mit dem Labor ganz oben.

a) Lass dir jeweils den Weg von A nach G zeigen. Wie viele Kanten hat er?

b) Wie viele Knoten liegen höchstens gleichzeitig in der Schlange, wie viele auf dem Stapel?

c) Welches Verfahren wählst du, um zu prüfen, ob ein Netz zusammenhängt? Welches für „möglichst wenige Umstiege“?
:::

:::protect{password="java-q-5-g-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Breitensuche: A – B – E – G mit 3 Kanten. Tiefensuche: A – B – E – F – G mit 4 Kanten.

b) In der Schlange stehen höchstens drei Knoten, zum Beispiel B, C, D. Auf dem Stapel liegen höchstens sechs: A, B, E, F, C, D. Bei einem Netz mit vielen Verzweigungen kann es umgekehrt sein: Dann wird die Schlange lang, und der Stapel bleibt klein.

c) Für den Zusammenhang eignen sich beide. Für möglichst wenige Umstiege braucht man die Breitensuche, denn nur sie findet sicher einen Weg mit möglichst wenigen Kanten.

:::

## Knobelaufgabe: Alle Wege

:::snippet{#challenge}
Wie viele verschiedene Wege führen in Graphenau von A nach G, wenn keine Haltestelle zweimal vorkommen darf?

a) Schätze zuerst. Suche dann einige Wege von Hand.

b) Mache aus `findeWeg` ein echtes Backtracking, das **alle** Wege ausgibt und zählt. Was musst du beim Zurückgehen anders machen?

c) Welcher deiner Wege ist der schnellste, welcher der langsamste?

d) Wie entwickelt sich der Aufwand, wenn das Netz wächst? Probiere es mit Netzen, in denen jeder Knoten mit jedem verbunden ist.
:::

::::collapsible{title="Denkanstoß" id="java-graph-tiefensuche-knobel-tipp"}
Ein Knoten, der auf dem einen Weg schon benutzt wurde, darf auf einem anderen wieder vorkommen. Wann muss seine Markierung also verschwinden?
::::

:::protect{password="java-q-5-g-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a), b) Es gibt **10** Wege. Die Markierung wird beim Verlassen eines Knotens wieder gelöscht:

```java
int zaehleWege(Graph pGraph, Vertex pKnoten, Vertex pZiel, String pBisher) {
    String weg = pBisher + pKnoten.getID();
    if (pKnoten == pZiel) {
        IO.println(weg);
        return 1;
    }
    pKnoten.setMark(true);
    int anzahl = 0;
    List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        if (!nachbarn.getContent().isMarked()) {
            anzahl = anzahl + zaehleWege(pGraph, nachbarn.getContent(), pZiel, weg);
        }
        nachbarn.next();
    }
    pKnoten.setMark(false);
    return anzahl;
}
```

Vor dem ersten Aufruf müssen alle Markierungen gelöscht sein.

c) Am schnellsten ist A – C – D – F – G mit 11 Minuten, am langsamsten A – D – C – F – E – G mit 34 Minuten.

d) Die Zahl der Wege wächst extrem schnell. Sind alle Knoten miteinander verbunden, gibt es zwischen zwei Knoten bei 5 Knoten 16 Wege, bei 10 Knoten schon 109 601. Alle Wege auszuprobieren ist also kein brauchbares Verfahren für kürzeste Wege. In der nächsten Lektion geht es klüger.

:::

---

## Selbsttest

::::multievent{id="java-graph-tiefensuche-selbsttest"}

**1. Was enthält der Stapel der Tiefensuche zu jedem Zeitpunkt?**

{r1{alle noch nicht besuchten Knoten}}

{r1{!den Weg vom Start zum aktuellen Knoten}}

{r1{alle Nachbarn des aktuellen Knotens}}

{h{Jeder Eintrag gehört zu einem Aufruf, der noch nicht fertig ist.}}
{H{Richtig!}}

**2. Wozu dienen die Markierungen?**

{r2{!Sie verhindern, dass die Suche im Kreis läuft.}}

{r2{Sie sortieren die Nachbarn.}}

{r2{Sie speichern die Entfernung.}}

{h{Was würde bei einem Dreieck passieren?}}
{H{Richtig! Ohne Markierungen gäbe es bei einem Kreis eine endlose Rekursion.}}

**3. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c1{!Beide Suchen besuchen vom selben Start aus dieselben Knoten.}}

{c1{Die Tiefensuche findet immer den Weg mit den wenigsten Kanten.}}

{c1{!Die Reihenfolge hängt davon ab, wie die Nachbarn geordnet sind.}}

{c1{!Die Tiefensuche lässt sich gut rekursiv formulieren.}}

{h{Eine Aussage ist falsch. Vergleiche die Wege von A nach G.}}
{H{Richtig!}}

**4. Wie unterscheidet sich Backtracking für alle Wege von der Tiefensuche?**

{r3{Backtracking braucht keine Rekursion.}}

{r3{Backtracking benutzt eine Schlange.}}

{r3{!Backtracking löscht die Markierung beim Zurückgehen.}}

{h{Ein Knoten darf auf mehreren Wegen vorkommen.}}
{H{Richtig! Dadurch werden alle Möglichkeiten durchprobiert.}}

**5. Ein Graph hat die Kanten A–B, A–C, B–D und C–D. Welcher Knoten wird bei der Tiefensuche ab A als dritter besucht?**

{r4{C}}

{r4{!D}}

{r4{B}}

{h{Zuerst A, dann B. Wohin geht es von B aus?}}
{H{Richtig! Die Reihenfolge ist A, B, D, C.}}

**6. Wie viele Teile hat ein Graph mit 5 Knoten und ohne Kanten?**

{z{5}}

{h{Jeder Knoten ist für sich allein.}}
{H{Richtig!}}

::::
