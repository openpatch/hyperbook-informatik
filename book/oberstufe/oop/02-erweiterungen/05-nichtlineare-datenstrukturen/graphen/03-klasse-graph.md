---
title: Die Klasse Graph
index: 3
permaid: java-graph-klasse
keywords:
  - java
  - qphase
  - lk
  - graph
  - vertex
  - edge
---

# Die Klasse Graph

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Im Abitur bekommst du drei fertige Klassen und ihre Dokumentation. Den Quelltext musst du nicht kennen. Aber du musst genau wissen, was die Methoden tun und was sie **stillschweigend nicht** tun.

## Drei Klassen, ein Netz

```mermaid
classDiagram
    direction LR
    class Graph {
        +Graph()
        +addVertex(pVertex: Vertex)
        +addEdge(pEdge: Edge)
        +removeVertex(pVertex: Vertex)
        +removeEdge(pEdge: Edge)
        +getVertex(pID: String) Vertex
        +getEdge(pVertex: Vertex, pAnotherVertex: Vertex) Edge
        +getVertices() List~Vertex~
        +getEdges() List~Edge~
        +getNeighbours(pVertex: Vertex) List~Vertex~
        +getEdges(pVertex: Vertex) List~Edge~
        +setAllVertexMarks(pMark: boolean)
        +allVerticesMarked() boolean
        +setAllEdgeMarks(pMark: boolean)
        +allEdgesMarked() boolean
        +isEmpty() boolean
    }
    class Vertex {
        +Vertex(pID: String)
        +getID() String
        +setMark(pMark: boolean)
        +isMarked() boolean
    }
    class Edge {
        +Edge(pVertex: Vertex, pAnotherVertex: Vertex, pWeight: double)
        +getVertices() Vertex[]
        +getWeight() double
        +setWeight(pWeight: double)
        +setMark(pMark: boolean)
        +isMarked() boolean
    }
    Graph --> "0..*" Vertex : vertices
    Graph --> "0..*" Edge : edges
    Edge --> "2" Vertex : vertices
```

:::snippet{#merken}
Die Klasse `Graph` beschreibt einen **ungerichteten, gewichteten** Graphen. Zwischen zwei Knoten gibt es höchstens eine Kante, und keine Kante führt von einem Knoten zu ihm selbst.

Für ein **ungewichtetes** Netz gibst du allen Kanten das Gewicht 1. Ein **gerichtetes** Netz kann diese Klasse nicht darstellen. Dafür nimmst du zum Beispiel eine Adjazenzmatrix.
:::

## Was die Methoden tun

| Methode der Klasse `Graph` | Wirkung | Sonderfall |
| --- | --- | --- |
| `addVertex(v)` | fügt den Knoten ein | nichts, wenn es die ID schon gibt oder die ID `null` ist |
| `addEdge(e)` | fügt die Kante ein | nichts, wenn einer der Knoten nicht im Graphen liegt, beide gleich sind oder es die Kante schon gibt |
| `removeVertex(v)` | entfernt den Knoten **und alle seine Kanten** | nichts, wenn er nicht im Graphen liegt |
| `removeEdge(e)` | entfernt die Kante | nichts, wenn sie nicht im Graphen liegt |
| `getVertex(id)` | liefert den Knoten mit dieser ID | `null`, wenn es ihn nicht gibt |
| `getEdge(v, w)` | liefert die Kante zwischen beiden, die Reihenfolge ist egal | `null`, wenn es sie nicht gibt |
| `getVertices()`, `getEdges()` | liefert eine **neue** Liste aller Knoten oder Kanten | leere Liste |
| `getNeighbours(v)` | liefert eine **neue** Liste aller Nachbarn | leere Liste |
| `getEdges(v)` | liefert eine **neue** Liste aller Kanten an `v` | leere Liste |
| `setAllVertexMarks(b)`, `setAllEdgeMarks(b)` | setzt alle Markierungen auf `b` | |
| `allVerticesMarked()`, `allEdgesMarked()` | prüft, ob **alle** markiert sind | `true`, wenn es keine gibt |

Die vollständige Dokumentation gibt es als [PDF im Lehrplannavigator NRW](https://lehrplannavigator.nrw.de/system/files/media/document/file/dokumentation_za-if_gk-lk_ab_2018_2021_12_22.pdf).

## Ein Netz aufbauen

:::snippet{#aufgabe}
Lies zuerst das Programm und die Tabelle oben. **Sage die Ausgabe Zeile für Zeile voraus.** Starte erst danach.
:::

:::codebude{id="java-graph-klasse-aufbau" height="640px" dock="Java: Ein Netz aufbauen"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = new Graph();
    Vertex altstadt = new Vertex("A");
    Vertex bahnhof = new Vertex("B");
    Vertex campus = new Vertex("C");

    netz.addVertex(altstadt);
    netz.addVertex(bahnhof);
    netz.addEdge(new Edge(altstadt, bahnhof, 6));
    netz.addEdge(new Edge(altstadt, campus, 2));   // campus fehlt noch im Netz!
    netz.addVertex(campus);

    IO.println("Kante A-B: " + (netz.getEdge(altstadt, bahnhof) != null));
    IO.println("Kante B-A: " + (netz.getEdge(bahnhof, altstadt) != null));
    IO.println("Kante A-C: " + (netz.getEdge(altstadt, campus) != null));

    Vertex doppelt = new Vertex("A");
    netz.addVertex(doppelt);
    IO.println("Ist A das neue Objekt? " + (netz.getVertex("A") == doppelt));

    List<Vertex> nachbarn = netz.getNeighbours(altstadt);
    IO.println("Zugriff ohne toFirst: " + nachbarn.hasAccess());
    nachbarn.toFirst();
    IO.println("Zugriff nach toFirst: " + nachbarn.hasAccess());
}
```

:::

::::collapsible{title="Auflösung" id="java-graph-klasse-aufbau-aufloesung"}

```
Kante A-B: true
Kante B-A: true
Kante A-C: false
Ist A das neue Objekt? false
Zugriff ohne toFirst: false
Zugriff nach toFirst: true
```

- Die Kante A–C fehlt, weil `campus` beim Einfügen noch nicht im Graphen lag. **Es gibt keine Fehlermeldung.**
- Der zweite Knoten mit der ID „A“ wurde nicht eingefügt.
- Die Liste von `getNeighbours` hat zuerst **kein aktuelles Element**. Vergisst du `toFirst()`, läuft deine Schleife kein einziges Mal.

::::

:::snippet{#merken}
**Drei Stolperstellen**

1. Erst **alle Knoten**, dann die Kanten einfügen.
2. Vor jedem Durchlauf einer Liste `toFirst()` aufrufen.
3. Knoten sind **Objekte**. Hole sie mit `getVertex("A")` aus dem Graphen, statt mit `new Vertex("A")` ein zweites zu erzeugen.
:::

## In welcher Reihenfolge kommen die Nachbarn?

:::snippet{#aufgabe}
**Forschungsfrage:** Die Dokumentation legt die Reihenfolge der Nachbarn nicht fest. Finde sie durch Ausprobieren heraus: Vertausche die Zeilen mit `verbinde` und beobachte die Ausgabe.
:::

:::codebude{id="java-graph-klasse-reihenfolge" height="460px" dock="Java: Reihenfolge der Nachbarn"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = new Graph();
    for (String name : new String[]{"A", "B", "C", "D"}) {
        netz.addVertex(new Vertex(name));
    }
    verbinde(netz, "A", "D");
    verbinde(netz, "A", "B");
    verbinde(netz, "C", "A");

    List<Vertex> nachbarn = netz.getNeighbours(netz.getVertex("A"));
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        IO.println(nachbarn.getContent().getID());
        nachbarn.next();
    }
}

void verbinde(Graph pGraph, String pVon, String pNach) {
    pGraph.addEdge(new Edge(pGraph.getVertex(pVon), pGraph.getVertex(pNach), 1));
}
```

:::

::::collapsible{title="Auflösung" id="java-graph-klasse-reihenfolge-aufloesung"}
Die Ausgabe ist D, B, C. Die Nachbarn kommen in der Reihenfolge, in der die **Kanten eingefügt** wurden. Weil die Dokumentation das nicht zusichert, darf ein Algorithmus sich nicht darauf verlassen.
::::

:::snippet{#merken}
**Unsere Verabredung für dieses Kapitel: Nachbarn werden alphabetisch besucht.**

Damit die Programme sich daran halten, fügen wir die Kanten alphabetisch ein: A–B, A–C, A–D, B–E … und schreiben den kleineren Buchstaben zuerst. Dann liefert auch `getNeighbours` die Nachbarn alphabetisch.
:::

## Basisaufgabe: Direkte Verbindungen

:::snippet{#aufgabe}
Die Klasse `Netze` baut das Busnetz von Graphenau. Ergänze in `Netzwerkzeug` die Methode `grad`. Sie liefert die Zahl der direkten Verbindungen einer Haltestelle.
:::

## Standardaufgabe: Das Netz auswerten

:::snippet{#aufgabe}
Ergänze in derselben Klasse

a) `gesamtgewicht`: die Summe aller Kantengewichte,

b) `groessterGrad`: den Knoten mit den meisten Nachbarn. Bei Gleichstand zählt der erste, bei einem leeren Graphen ist das Ergebnis `null`.
:::

:::codebude{id="java-graph-klasse-werkzeug" height="680px" dock="Java: Netzwerkzeug"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = Netze.graphenau();
    Netzwerkzeug werkzeug = new Netzwerkzeug();
    IO.println("Grad von F: " + werkzeug.grad(netz, netz.getVertex("F")));
    IO.println("Gesamtgewicht: " + werkzeug.gesamtgewicht(netz));
    Vertex knoten = werkzeug.groessterGrad(netz);
    IO.println("Größter Grad: " + (knoten == null ? "-" : knoten.getID()));
}
```

```java Netzwerkzeug.java
import nrw.*;

public class Netzwerkzeug {

    /** Liefert die Zahl der Nachbarn von pKnoten. */
    public int grad(Graph pGraph, Vertex pKnoten) {
        // TODO Basisaufgabe
        return 0;
    }

    /** Liefert die Summe aller Kantengewichte. */
    public double gesamtgewicht(Graph pGraph) {
        // TODO Standardaufgabe a)
        return 0;
    }

    /** Liefert den ersten Knoten mit dem größten Grad oder null. */
    public Vertex groessterGrad(Graph pGraph) {
        // TODO Standardaufgabe b)
        return null;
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

```java NetzwerkzeugTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class NetzwerkzeugTest {

    private Netzwerkzeug werkzeug = new Netzwerkzeug();
    private Graph netz = Netze.graphenau();

    @Test @DisplayName("Basis: F hat vier Nachbarn, G hat zwei")
    void grad() {
        assertEquals(4, werkzeug.grad(netz, netz.getVertex("F")));
        assertEquals(2, werkzeug.grad(netz, netz.getVertex("G")));
    }

    @Test @DisplayName("Basis: Ein Knoten ohne Kanten hat den Grad 0")
    void gradNull() {
        netz.addVertex(new Vertex("Z"));
        assertEquals(0, werkzeug.grad(netz, netz.getVertex("Z")));
        assertEquals(3, werkzeug.grad(netz, netz.getVertex("A")));
    }

    @Test @DisplayName("Standard a): Alle Fahrzeiten zusammen sind 52")
    void gesamtgewicht() {
        assertEquals(52.0, werkzeug.gesamtgewicht(netz), 0.0001);
    }

    @Test @DisplayName("Standard b): F hat die meisten Nachbarn")
    void groessterGrad() {
        assertNotNull(werkzeug.groessterGrad(netz));
        assertEquals("F", werkzeug.groessterGrad(netz).getID());
    }

    @Test @DisplayName("Standard b): Gleichstand und leerer Graph")
    void groessterGradSonderfall() {
        Graph klein = new Graph();
        assertNull(werkzeug.groessterGrad(klein));
        klein.addVertex(new Vertex("X"));
        klein.addVertex(new Vertex("Y"));
        assertNotNull(werkzeug.groessterGrad(klein));
        assertEquals("X", werkzeug.groessterGrad(klein).getID());
    }
}
```

:::

::::collapsible{title="Tipp 1 zu grad: Welche Methode hilft?" id="java-graph-klasse-tipp-1"}
`pGraph.getNeighbours(pKnoten)` liefert eine Liste. Die Klasse `List` hat keine Methode für die Länge. Du musst selbst zählen.
::::

::::collapsible{title="Tipp 2 zu grad: Das Gerüst" id="java-graph-klasse-tipp-2"}

```java
List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
int anzahl = 0;
nachbarn.toFirst();
while (nachbarn.hasAccess()) {
    // hier zählen
    nachbarn.next();
}
```

::::

::::collapsible{title="Tipp zu groessterGrad" id="java-graph-klasse-tipp-3"}
Es ist die bekannte Maximumsuche. Merke dir den bisher besten Knoten und starte mit `null`. Benutze `grad`, statt noch einmal zu zählen. Achte auf `>` statt `>=`.
::::

:::protect{password="java-q-5-g-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
import nrw.*;

public class Netzwerkzeug {

    /** Liefert die Zahl der Nachbarn von pKnoten. */
    public int grad(Graph pGraph, Vertex pKnoten) {
        List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
        int anzahl = 0;
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            anzahl++;
            nachbarn.next();
        }
        return anzahl;
    }

    /** Liefert die Summe aller Kantengewichte. */
    public double gesamtgewicht(Graph pGraph) {
        List<Edge> kanten = pGraph.getEdges();
        double summe = 0;
        kanten.toFirst();
        while (kanten.hasAccess()) {
            summe = summe + kanten.getContent().getWeight();
            kanten.next();
        }
        return summe;
    }

    /** Liefert den ersten Knoten mit dem größten Grad oder null. */
    public Vertex groessterGrad(Graph pGraph) {
        List<Vertex> knoten = pGraph.getVertices();
        Vertex bester = null;
        knoten.toFirst();
        while (knoten.hasAccess()) {
            Vertex aktuell = knoten.getContent();
            if (bester == null || grad(pGraph, aktuell) > grad(pGraph, bester)) {
                bester = aktuell;
            }
            knoten.next();
        }
        return bester;
    }
}
```

:::

## Knobelaufgabe: Dreiecke

:::snippet{#challenge}
Drei Personen, die sich alle gegenseitig kennen, bilden im Freundschaftsnetz ein **Dreieck**. Soziale Netzwerke schlagen gern Personen vor, mit denen ein neues Dreieck entsteht.

a) Suche alle Dreiecke im Busnetz von Graphenau.

b) Schreibe eine Methode `int zaehleDreiecke(Graph pGraph)`. Wie vermeidest du, dasselbe Dreieck sechsmal zu zählen?

c) Schreibe eine Methode, die einer Person neue Kontakte vorschlägt. Wer sollte ganz oben stehen?
:::

::::collapsible{title="Denkanstoß" id="java-graph-klasse-knobel-tipp"}
Zu einem Dreieck gehören drei verschiedene Knoten X, Y und Z mit den Kanten X–Y, X–Z und Y–Z. Vergleichst du die IDs mit `compareTo`, kannst du verlangen, dass X vor Y und Y vor Z kommt.
::::

:::protect{password="java-q-5-g-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es gibt drei Dreiecke: A–C–D, C–D–F und E–F–G.

b) Eine Möglichkeit: Gehe alle Kanten durch. Suche zu jeder Kante X–Y die gemeinsamen Nachbarn. Jedes Dreieck wird dann an jeder seiner drei Kanten gefunden, also genau dreimal.

```java
int zaehleDreiecke(Graph pGraph) {
    int treffer = 0;
    List<Edge> kanten = pGraph.getEdges();
    kanten.toFirst();
    while (kanten.hasAccess()) {
        Vertex[] enden = kanten.getContent().getVertices();
        List<Vertex> nachbarn = pGraph.getNeighbours(enden[0]);
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            if (pGraph.getEdge(nachbarn.getContent(), enden[1]) != null) {
                treffer++;
            }
            nachbarn.next();
        }
        kanten.next();
    }
    return treffer / 3;
}
```

c) Vorgeschlagen werden Nachbarn von Nachbarn, die selbst noch keine Nachbarn sind. Ganz oben steht, wer die meisten gemeinsamen Kontakte hat: Mit dieser Person entstehen die meisten neuen Dreiecke.

:::

---

## Selbsttest

::::multievent{id="java-graph-klasse-selbsttest"}

**1. Was passiert, wenn du eine Kante einfügst, bevor ihre Knoten im Graphen sind?**

{r1{Die Knoten werden automatisch eingefügt.}}

{r1{Das Programm bricht mit einer Fehlermeldung ab.}}

{r1{!Nichts. Die Kante fehlt, und es gibt keine Meldung.}}

{h{Denk an die Altstadt und den Campus.}}
{H{Richtig! Deshalb kommen zuerst alle Knoten, dann die Kanten.}}

**2. Du rufst getNeighbours auf und beginnst sofort eine Schleife mit hasAccess. Was geschieht?**

{r2{!Die Schleife läuft kein einziges Mal.}}

{r2{Die Schleife läuft endlos.}}

{r2{Die Schleife beginnt beim zweiten Nachbarn.}}

{h{Welche Methode setzt das aktuelle Element auf den Anfang?}}
{H{Richtig! Es fehlt toFirst.}}

**3. Welche Graphen kann die Klasse Graph darstellen?** (Mehrfachauswahl)

{c1{!ein Straßennetz ohne Einbahnstraßen, mit Längen}}

{c1{ein Netzwerk, in dem man anderen folgt}}

{c1{!eine Gruppe von Personen, die sich gegenseitig kennen}}

{c1{einen Graphen mit zwei Kanten zwischen denselben Knoten}}

{h{Die Klasse beschreibt ungerichtete Graphen und erlaubt höchstens eine Kante je Knotenpaar.}}
{H{Richtig!}}

**4. Was entfernt removeVertex?**

{r3{nur den Knoten}}

{r3{!den Knoten und alle seine Kanten}}

{r3{den Knoten und alle seine Nachbarn}}

{h{Eine Kante ohne Ende darf nicht übrig bleiben.}}
{H{Richtig!}}

**5. Was liefert getVertex, wenn es die ID nicht gibt?**

{r4{einen neuen Knoten}}

{r4{eine leere Liste}}

{r4{!null}}

{h{Die Methode sucht nur, sie erzeugt nichts.}}
{H{Richtig! Prüfe das Ergebnis, bevor du damit weiterarbeitest.}}

**6. In welcher Reihenfolge werden Nachbarn in diesem Kapitel besucht?**

{r5{zufällig}}

{r5{!alphabetisch}}

{r5{nach dem kleinsten Gewicht}}

{h{Das ist unsere Verabredung.}}
{H{Richtig! In Java sorgen wir dafür durch die Reihenfolge beim Einfügen der Kanten.}}

::::
