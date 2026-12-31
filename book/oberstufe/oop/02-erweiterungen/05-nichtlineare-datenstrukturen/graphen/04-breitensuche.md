---
title: Breitensuche
index: 4
permaid: java-graph-breitensuche
keywords:
  - java
  - qphase
  - lk
  - graph
  - breitensuche
scripts:
  - /wc/graph-labor.js
---

# Breitensuche

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Ein Gerücht macht die Runde. Zuerst wissen es deine Freundinnen und Freunde, dann deren Freundinnen und Freunde, dann der nächste Ring. Wie oft muss es weitererzählt werden, bis es bei einer bestimmten Person ankommt?

## Ring für Ring

:::snippet{#aufgabe}
Das Gerücht startet in der Altstadt (A). In jeder Runde erzählen alle, die es wissen, es an ihre direkten Nachbarn weiter. **Notiere vor dem Ausprobieren**, wer in welcher Runde davon erfährt.
:::

<graph-labor id="java-graph-breitensuche-labor" gewichtet funktionen="breitensuche" start="A" knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

::::collapsible{title="Auflösung" id="java-graph-breitensuche-ringe"}

| Runde | Haltestellen |
| --- | --- |
| 0 | A |
| 1 | B, C, D |
| 2 | E, F |
| 3 | G |

::::

:::snippet{#definition}
Die :t[Breitensuche]{#breitensuche} besucht einen Graphen ringförmig um den Startknoten. Die vorgemerkten Knoten warten in einer :t[Schlange]{#warteschlange}:

1. Markiere den Startknoten und reihe ihn ein.
2. Solange die Schlange nicht leer ist:
   - Entnimm den vordersten Knoten. Er ist jetzt **besucht**.
   - Betrachte seine Nachbarn der Reihe nach. **Markiere** jeden, der noch nicht markiert ist, und reihe ihn ein.
:::

Bei Bäumen heißt dieses Vorgehen [Level-Order](../binaerbaum/traversierung). Ein Graph kann aber Kreise enthalten. Deshalb brauchen wir hier **Markierungen**.

:::snippet{#merken}
**Markiert wird beim Einreihen, nicht erst beim Entnehmen.** Sonst kann ein Knoten mehrfach in der Schlange landen.
:::

## Basisaufgabe: Vorhersagen

:::snippet{#aufgabe}
Hier siehst du ein anderes Netz. Schalte **Vorhersagen** ein und führe die Schlange auf Papier mit. Versuche, jeden Knoten auf Anhieb richtig vorherzusagen.

Wiederhole die Übung mit dem Startknoten T. Nachbarn werden alphabetisch besucht.
:::

<graph-labor id="java-graph-breitensuche-basis" funktionen="breitensuche,vorhersage,liste" start="P" knoten="P 5 50; Q 30 10; R 30 90; S 55 50; T 80 10; U 80 90; V 100 50" kanten="P-Q; P-R; Q-S; R-S; R-U; S-T; T-V; U-V"></graph-labor>

::::collapsible{title="Tipp 1: Wie schreibe ich die Schlange auf?" id="java-graph-breitensuche-basis-tipp-1"}
Schreibe alle eingereihten Knoten in eine Zeile. Streiche vorne durch, was entnommen wird, und hänge neue Knoten hinten an.
::::

::::collapsible{title="Tipp 2: Die ersten Schritte ab P" id="java-graph-breitensuche-basis-tipp-2"}
Schlange: P. Entnimm P, reihe Q und R ein. Entnimm Q. Sein einziger unmarkierter Nachbar ist S. Die Schlange ist jetzt R, S.
::::

::::collapsible{title="Ergebnis zur Kontrolle" id="java-graph-breitensuche-basis-ergebnis"}
Start P: P, Q, R, S, U, T, V. Start T: T, S, V, Q, R, U, P.
::::

## Standardaufgabe: Vom Verfahren zum Programm

Setze zuerst den Kern der Methode zusammen. Danach schreibst du ihn in Java.

::bitflow{id="java-graph-breitensuche-puzzle" src="breitensuche.bitflow" height="760px"}

:::snippet{#aufgabe}
a) Ergänze `durchlaufe`. Die Methode liefert die Knoten in der Reihenfolge der Breitensuche.

b) `istErreichbar` prüft, ob es einen Weg von `pStart` nach `pZiel` gibt. Nutze die Markierungen.

c) `istZusammenhaengend` prüft, ob der ganze Graph zusammenhängt. Einen leeren Graphen nennen wir zusammenhängend.
:::

:::codebude{id="java-graph-breitensuche-java" height="700px" dock="Java: Breitensuche"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = Netze.graphenau();
    Breitensuche suche = new Breitensuche();
    IO.println(Netze.text(suche.durchlaufe(netz, netz.getVertex("A"))));

    // Der Fluss tritt über die Ufer: zwei Strecken fallen aus.
    netz.removeEdge(netz.getEdge(netz.getVertex("E"), netz.getVertex("G")));
    netz.removeEdge(netz.getEdge(netz.getVertex("F"), netz.getVertex("G")));
    IO.println("G erreichbar: " + suche.istErreichbar(netz, netz.getVertex("A"), netz.getVertex("G")));
    IO.println("Zusammenhängend: " + suche.istZusammenhaengend(netz));
}
```

```java Breitensuche.java
import nrw.*;

public class Breitensuche {

    /** Liefert alle von pStart erreichbaren Knoten in der Reihenfolge der Breitensuche. */
    public List<Vertex> durchlaufe(Graph pGraph, Vertex pStart) {
        List<Vertex> ergebnis = new List<>();
        Queue<Vertex> schlange = new Queue<>();
        pGraph.setAllVertexMarks(false);
        pStart.setMark(true);
        schlange.enqueue(pStart);
        // TODO a)
        return ergebnis;
    }

    /** Prüft, ob es einen Weg von pStart nach pZiel gibt. */
    public boolean istErreichbar(Graph pGraph, Vertex pStart, Vertex pZiel) {
        // TODO b)
        return false;
    }

    /** Prüft, ob der Graph zusammenhängend ist. */
    public boolean istZusammenhaengend(Graph pGraph) {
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

```java BreitensucheTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class BreitensucheTest {

    private Breitensuche suche = new Breitensuche();
    private Graph netz = Netze.graphenau();

    @Test @DisplayName("a) Start bei A: A B C D E F G")
    void abA() {
        assertEquals("A B C D E F G", Netze.text(suche.durchlaufe(netz, netz.getVertex("A"))));
    }

    @Test @DisplayName("a) Start bei G: G E F B C D A")
    void abG() {
        assertEquals("G E F B C D A", Netze.text(suche.durchlaufe(netz, netz.getVertex("G"))));
    }

    @Test @DisplayName("b) Mit und ohne Weg")
    void erreichbar() {
        netz.addVertex(new Vertex("Z"));
        assertTrue(suche.istErreichbar(netz, netz.getVertex("A"), netz.getVertex("G")));
        assertFalse(suche.istErreichbar(netz, netz.getVertex("A"), netz.getVertex("Z")));
    }

    @Test @DisplayName("c) Graphenau hängt zusammen, mit einer Insel nicht mehr")
    void zusammenhang() {
        assertTrue(suche.istZusammenhaengend(netz));
        netz.addVertex(new Vertex("Z"));
        assertFalse(suche.istZusammenhaengend(netz));
    }

    @Test @DisplayName("c) Ein leerer Graph führt nicht zu einem Fehler")
    void leer() {
        assertTrue(suche.istZusammenhaengend(new Graph()));
    }
}
```

:::

::::collapsible{title="Tipp zu b)" id="java-graph-breitensuche-java-tipp-1"}
Nach einem Durchlauf sind genau die erreichbaren Knoten markiert. Du brauchst also keine neue Schleife.
::::

::::collapsible{title="Tipp zu c)" id="java-graph-breitensuche-java-tipp-2"}
Starte bei irgendeinem Knoten, zum Beispiel beim ersten aus `getVertices()`. Danach hilft `allVerticesMarked()`. Fange den leeren Graphen vorher ab.
::::

:::protect{password="java-q-5-g-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
import nrw.*;

public class Breitensuche {

    /** Liefert alle von pStart erreichbaren Knoten in der Reihenfolge der Breitensuche. */
    public List<Vertex> durchlaufe(Graph pGraph, Vertex pStart) {
        List<Vertex> ergebnis = new List<>();
        Queue<Vertex> schlange = new Queue<>();
        pGraph.setAllVertexMarks(false);
        pStart.setMark(true);
        schlange.enqueue(pStart);
        while (!schlange.isEmpty()) {
            Vertex aktuell = schlange.front();
            schlange.dequeue();
            ergebnis.append(aktuell);
            List<Vertex> nachbarn = pGraph.getNeighbours(aktuell);
            nachbarn.toFirst();
            while (nachbarn.hasAccess()) {
                Vertex nachbar = nachbarn.getContent();
                if (!nachbar.isMarked()) {
                    nachbar.setMark(true);
                    schlange.enqueue(nachbar);
                }
                nachbarn.next();
            }
        }
        return ergebnis;
    }

    /** Prüft, ob es einen Weg von pStart nach pZiel gibt. */
    public boolean istErreichbar(Graph pGraph, Vertex pStart, Vertex pZiel) {
        durchlaufe(pGraph, pStart);
        return pZiel.isMarked();
    }

    /** Prüft, ob der Graph zusammenhängend ist. */
    public boolean istZusammenhaengend(Graph pGraph) {
        if (pGraph.isEmpty()) {
            return true;
        }
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        durchlaufe(pGraph, knoten.getContent());
        return pGraph.allVerticesMarked();
    }
}
```

:::

## Zu spät markiert

:::snippet{#aufgabe}
In dieser Variante wird ein Knoten erst beim **Entnehmen** markiert:

```java
while (!schlange.isEmpty()) {
    Vertex aktuell = schlange.front();
    schlange.dequeue();
    aktuell.setMark(true);
    ergebnis.append(aktuell);
    List<Vertex> nachbarn = pGraph.getNeighbours(aktuell);
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        if (!nachbarn.getContent().isMarked()) {
            schlange.enqueue(nachbarn.getContent());
        }
        nachbarn.next();
    }
}
```

a) Spiele das Programm für Graphenau ab A von Hand durch. Welcher Knoten landet als erster doppelt in der Schlange?

b) Ist das Verfahren trotzdem irgendwann fertig? Begründe.
:::

:::protect{password="java-q-5-g-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **D.** Nach A stehen B, C, D in der Schlange. Bei C ist D noch nicht markiert und wird ein zweites Mal eingereiht. Danach kommen auch F, E und G mehrfach vor. Insgesamt lautet die Ausgabe `A B C D E D F F F G F G G G`.

b) Ja. Eingereiht wird ein Nachbar nur, solange er unmarkiert ist. Nach endlich vielen Schritten sind alle erreichbaren Knoten markiert, dann kommt nichts mehr dazu. Das Ergebnis enthält aber Knoten doppelt, und der Aufwand steigt.

:::

## Was die Breitensuche verspricht

:::snippet{#merken}
Weil sie Ring für Ring vorgeht, findet die Breitensuche zu jedem erreichbaren Knoten einen Weg mit **möglichst wenigen Kanten**. Merkt man sich zu jedem Knoten, **von wo** er eingereiht wurde, kann man den Weg vom Ziel aus rückwärts ablesen.

Gewichte beachtet sie **nicht**. Von A nach G liefert sie A – B – E – G mit 3 Kanten, aber 19 Minuten. Der schnellste Weg dauert nur 11 Minuten.
:::

Prüfe das oben im ersten Labor: Gehe bis zum Ende und lass dir den Weg nach G zeigen.

## Knobelaufgabe: Wie viele Ecken?

:::snippet{#challenge}
„Über wie viele Ecken kennen wir uns?“ Schreibe eine Methode `int abstand(Graph pGraph, Vertex pStart, Vertex pZiel)`. Sie liefert die kleinste Zahl von Kanten zwischen zwei Knoten und –1, wenn es keinen Weg gibt.

Die Klasse `Vertex` hat keinen Platz für eine Zahl. Überlege dir einen Ausweg. Es gibt mehrere gute Ideen.

Zusatz: Finde das Paar von Haltestellen mit dem **größten** Abstand.
:::

::::collapsible{title="Denkanstoß" id="java-graph-breitensuche-knobel-tipp"}
Arbeite die Schlange in Runden ab. Eine zweite Schlange sammelt die Knoten des nächsten Rings. Ist die erste leer, zählst du eine Runde weiter und tauschst die Schlangen.
::::

:::protect{password="java-q-5-g-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
int abstand(Graph pGraph, Vertex pStart, Vertex pZiel) {
    pGraph.setAllVertexMarks(false);
    Queue<Vertex> ring = new Queue<>();
    pStart.setMark(true);
    ring.enqueue(pStart);
    int runde = 0;
    while (!ring.isEmpty()) {
        Queue<Vertex> naechsterRing = new Queue<>();
        while (!ring.isEmpty()) {
            Vertex aktuell = ring.front();
            ring.dequeue();
            if (aktuell == pZiel) {
                return runde;
            }
            List<Vertex> nachbarn = pGraph.getNeighbours(aktuell);
            nachbarn.toFirst();
            while (nachbarn.hasAccess()) {
                Vertex nachbar = nachbarn.getContent();
                if (!nachbar.isMarked()) {
                    nachbar.setMark(true);
                    naechsterRing.enqueue(nachbar);
                }
                nachbarn.next();
            }
        }
        ring = naechsterRing;
        runde++;
    }
    return -1;
}
```

Eine andere Idee: Lege eine eigene Klasse an, die zu einem Knoten eine Zahl und den Vorgänger speichert. Genau das brauchst du bei den [kürzesten Wegen](./06-kuerzeste-wege).

Zusatz: Der größte Abstand in Graphenau ist 3, und zwar nur zwischen A und G.

:::

---

## Selbsttest

::::multievent{id="java-graph-breitensuche-selbsttest"}

**1. Welche Datenstruktur merkt sich bei der Breitensuche die wartenden Knoten?**

{r1{ein Stapel}}

{r1{!eine Schlange}}

{r1{eine Matrix}}

{h{Wer zuerst eingereiht wurde, kommt zuerst dran.}}
{H{Richtig! Dadurch bleiben die Ringe in der richtigen Reihenfolge.}}

**2. Wann wird ein Knoten markiert?**

{r2{!beim Einreihen}}

{r2{beim Entnehmen}}

{r2{am Ende der Suche}}

{h{Sonst könnte er zweimal in der Schlange stehen.}}
{H{Richtig!}}

**3. Warum braucht die Level-Order-Traversierung eines Baums keine Markierungen?**

{r3{Weil Bäume weniger Knoten haben.}}

{r3{Weil Bäume keine Gewichte haben.}}

{r3{!Weil es in einem Baum nur einen Weg zu jedem Knoten gibt.}}

{h{Was kann in einem Graphen passieren, aber nicht in einem Baum?}}
{H{Richtig! In einem Graphen mit Kreisen führen mehrere Wege zum selben Knoten.}}

**4. Was garantiert die Breitensuche?** (Mehrfachauswahl)

{c1{!Sie besucht alle Knoten, die vom Start aus erreichbar sind.}}

{c1{!Sie findet Wege mit möglichst wenigen Kanten.}}

{c1{Sie findet Wege mit dem kleinsten Gesamtgewicht.}}

{c1{Sie besucht immer alle Knoten des Graphen.}}

{h{Denk an Inseln im Graphen und an die 19 Minuten.}}
{H{Richtig!}}

**5. Nach der Breitensuche liefert allVerticesMarked den Wert false. Was folgt daraus?**

{r4{Der Graph enthält einen Kreis.}}

{r4{!Der Graph ist nicht zusammenhängend.}}

{r4{Die Suche hat einen Fehler.}}

{h{Markiert sind genau die erreichbaren Knoten.}}
{H{Richtig! Mindestens ein Knoten ist vom Start aus nicht erreichbar.}}

**6. In einem Graphen sind nur die Kanten A–B, A–C und B–D vorhanden. Welcher Knoten wird ab A als letzter besucht?**

{r5{B}}

{r5{C}}

{r5{!D}}

{h{Bestimme zuerst die Ringe um A.}}
{H{Richtig! D liegt im zweiten Ring.}}

::::
