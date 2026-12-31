---
title: Selbst implementieren
index: 7
permaid: java-graph-implementierung
keywords:
  - java
  - qphase
  - lk
  - graph
  - aufwand
scripts:
  - /wc/graph-labor.js
---

# Selbst implementieren

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Bisher war die Klasse `Graph` ein geschlossener Kasten. Jetzt baust du die wichtigsten Operationen selbst. Danach kannst du beurteilen, was ein harmloser Aufruf wie `getNeighbours` wirklich kostet.

## Woraus besteht ein Graph?

:::snippet{#merken}
Unsere eigene Klasse speichert zwei Listen: eine mit allen Knoten und eine mit allen Kanten. So ist auch die Klasse `Graph` des Zentralabiturs gebaut. Diese Speicherung heißt **Kantenliste**.

Es gibt hier also weder eine Adjazenzmatrix noch eine Adjazenzliste. Die Nachbarn eines Knotens stehen nirgends beisammen. Man muss sie aus den Kanten heraussuchen.
:::

:::snippet{#aufgabe}
**Erst denken:** Beschreibe in Worten, wie du nur mit den beiden Listen

a) alle Nachbarn eines Knotens findest,

b) einen Knoten entfernst, ohne dass eine Kante ins Leere zeigt.
:::

::::collapsible{title="Auflösung" id="java-graph-implementierung-denken"}

a) Gehe **alle** Kanten durch. Ist der gesuchte Knoten eines der beiden Enden, ist das andere Ende ein Nachbar.

b) Entferne zuerst alle Kanten, die an diesem Knoten hängen. Entferne dann den Knoten selbst.

::::

## Basisaufgabe: Knoten finden und einfügen

:::snippet{#aufgabe}
Ergänze in `EigenerGraph`

a) `getVertex`: den Knoten mit der gesuchten ID oder `null`,

b) `addVertex`: Einfügen nur, wenn der Knoten nicht `null` ist, eine ID hat und die ID noch nicht vorkommt.
:::

## Standardaufgabe: Kanten und Nachbarn

:::snippet{#aufgabe}
Ergänze in derselben Klasse

c) `getEdge`: die Kante zwischen zwei Knoten, egal in welcher Reihenfolge, oder `null`,

d) `addEdge`: Einfügen nur, wenn alle Bedingungen aus der [Dokumentation](./03-klasse-graph) erfüllt sind,

e) `getNeighbours`,

f) `removeVertex`: entfernt den Knoten und alle seine Kanten.
:::

:::codebude{id="java-graph-implementierung-java" height="760px" dock="Java: Eigener Graph"}

```java Main.java
import nrw.*;

void main() {
    EigenerGraph netz = new EigenerGraph();
    Vertex a = new Vertex("A");
    Vertex b = new Vertex("B");
    Vertex c = new Vertex("C");
    netz.addVertex(a);
    netz.addVertex(b);
    netz.addVertex(c);
    netz.addEdge(new Edge(a, b, 6));
    netz.addEdge(new Edge(a, c, 2));

    IO.println("B gefunden: " + (netz.getVertex("B") == b));
    IO.println("Kante C-A vorhanden: " + (netz.getEdge(c, a) != null));
    IO.println("Nachbarn von A: " + text(netz.getNeighbours(a)));
    netz.removeVertex(b);
    IO.println("Ohne B: " + text(netz.getNeighbours(a)));
}

String text(List<Vertex> pListe) {
    String ergebnis = "";
    pListe.toFirst();
    while (pListe.hasAccess()) {
        ergebnis = ergebnis + pListe.getContent().getID() + " ";
        pListe.next();
    }
    return ergebnis;
}
```

```java EigenerGraph.java
import nrw.*;

/** Ein ungerichteter, gewichteter Graph als Kantenliste. */
public class EigenerGraph {

    private List<Vertex> knoten;
    private List<Edge> kanten;

    public EigenerGraph() {
        knoten = new List<>();
        kanten = new List<>();
    }

    /** Liefert den Knoten mit der ID pID oder null. */
    public Vertex getVertex(String pID) {
        // TODO a)
        return null;
    }

    /** Fügt pVertex ein, wenn er eine ID hat und diese noch frei ist. */
    public void addVertex(Vertex pVertex) {
        // TODO b)
    }

    /** Liefert die Kante zwischen den beiden Knoten oder null. */
    public Edge getEdge(Vertex pVertex, Vertex pAnotherVertex) {
        // TODO c)
        return null;
    }

    /** Fügt pEdge ein, wenn die Bedingungen erfüllt sind. */
    public void addEdge(Edge pEdge) {
        // TODO d)
    }

    /** Liefert alle Nachbarn von pVertex in einer neuen Liste. */
    public List<Vertex> getNeighbours(Vertex pVertex) {
        List<Vertex> ergebnis = new List<>();
        // TODO e)
        return ergebnis;
    }

    /** Entfernt pVertex und alle seine Kanten. */
    public void removeVertex(Vertex pVertex) {
        // TODO f)
    }
}
```

```java EigenerGraphTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class EigenerGraphTest {

    private EigenerGraph g = new EigenerGraph();
    private Vertex a = new Vertex("A");
    private Vertex b = new Vertex("B");
    private Vertex c = new Vertex("C");

    private void knoten() {
        g.addVertex(a);
        g.addVertex(b);
        g.addVertex(c);
    }

    private int laenge(List<Vertex> pListe) {
        int n = 0;
        pListe.toFirst();
        while (pListe.hasAccess()) {
            n++;
            pListe.next();
        }
        return n;
    }

    @Test @DisplayName("Basis a), b): Knoten einfügen und finden")
    void finden() {
        knoten();
        assertSame(b, g.getVertex("B"));
        assertNull(g.getVertex("Z"));
    }

    @Test @DisplayName("Basis b): Eine ID gibt es nur einmal, null schadet nicht")
    void doppelt() {
        knoten();
        g.addVertex(null);
        g.addVertex(new Vertex(null));
        g.addVertex(new Vertex("A"));
        assertSame(a, g.getVertex("A"));
    }

    @Test @DisplayName("Standard c), d): Kante in beiden Richtungen finden")
    void kante() {
        knoten();
        Edge e = new Edge(a, b, 6);
        g.addEdge(e);
        assertSame(e, g.getEdge(a, b));
        assertSame(e, g.getEdge(b, a));
        assertNull(g.getEdge(a, c));
    }

    @Test @DisplayName("Standard d): Verbotene Kanten werden nicht eingefügt")
    void verboteneKanten() {
        knoten();
        Edge erste = new Edge(a, b, 6);
        g.addEdge(erste);
        g.addEdge(new Edge(b, a, 1));
        g.addEdge(new Edge(a, a, 1));
        Vertex fremd = new Vertex("F");
        g.addEdge(new Edge(a, fremd, 1));
        g.addEdge(null);
        assertSame(erste, g.getEdge(a, b));
        assertNull(g.getEdge(a, a));
        assertNull(g.getEdge(a, fremd));
        assertEquals(1, laenge(g.getNeighbours(a)));
    }

    @Test @DisplayName("Standard e): Nachbarn von beiden Seiten")
    void nachbarn() {
        knoten();
        g.addEdge(new Edge(a, b, 6));
        g.addEdge(new Edge(c, a, 2));
        assertEquals(2, laenge(g.getNeighbours(a)));
        assertEquals(1, laenge(g.getNeighbours(b)));
        assertEquals(1, laenge(g.getNeighbours(c)));
    }

    @Test @DisplayName("Alles zusammen: Knoten mit doppelter ID wurden nicht eingefügt")
    void doppeltEntfernt() {
        knoten();
        g.addVertex(new Vertex("A"));
        assertSame(a, g.getVertex("A"));
        g.removeVertex(a);
        assertNull(g.getVertex("A"));
    }

    @Test @DisplayName("Standard f): Mit dem Knoten verschwinden nur seine Kanten")
    void entfernen() {
        knoten();
        g.addEdge(new Edge(a, b, 6));
        g.addEdge(new Edge(b, c, 3));
        g.addEdge(new Edge(a, c, 2));
        g.removeVertex(b);
        assertNull(g.getVertex("B"));
        assertNull(g.getEdge(a, b));
        assertNull(g.getEdge(b, c));
        assertNotNull(g.getEdge(a, c));
        g.removeVertex(new Vertex("A"));
        assertSame(a, g.getVertex("A"));
    }
}
```

:::

::::collapsible{title="Tipp 1 zu a): Texte vergleichen" id="java-graph-implementierung-tipp-1"}
Durchlaufe die Liste `knoten`. Texte vergleichst du mit `equals`, nicht mit `==`.
::::

::::collapsible{title="Tipp 2 zu b): Vorhandenes nutzen" id="java-graph-implementierung-tipp-2"}
Ob eine ID frei ist, weiß `getVertex` schon. Prüfe zuerst auf `null`.
::::

::::collapsible{title="Tipp zu d): Vier Bedingungen" id="java-graph-implementierung-tipp-3"}

1. Die Kante ist nicht `null`.
2. Ihre beiden Knoten sind verschieden.
3. Beide Knoten liegen im Graphen. Es muss **dasselbe Objekt** sein, nicht nur dieselbe ID.
4. Es gibt noch keine Kante zwischen ihnen.

::::

::::collapsible{title="Tipp zu f): Entfernen beim Durchlaufen" id="java-graph-implementierung-tipp-4"}
Nach `remove()` ist das folgende Element schon das aktuelle. Rufe `next()` deshalb nur auf, wenn du **nicht** entfernt hast. Sonst überspringst du eine Kante.
::::

:::protect{password="java-q-5-g-7-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
import nrw.*;

/** Ein ungerichteter, gewichteter Graph als Kantenliste. */
public class EigenerGraph {

    private List<Vertex> knoten;
    private List<Edge> kanten;

    public EigenerGraph() {
        knoten = new List<>();
        kanten = new List<>();
    }

    /** Liefert den Knoten mit der ID pID oder null. */
    public Vertex getVertex(String pID) {
        knoten.toFirst();
        while (knoten.hasAccess()) {
            if (knoten.getContent().getID().equals(pID)) {
                return knoten.getContent();
            }
            knoten.next();
        }
        return null;
    }

    /** Fügt pVertex ein, wenn er eine ID hat und diese noch frei ist. */
    public void addVertex(Vertex pVertex) {
        if (pVertex == null || pVertex.getID() == null) {
            return;
        }
        if (getVertex(pVertex.getID()) == null) {
            knoten.append(pVertex);
        }
    }

    /** Liefert die Kante zwischen den beiden Knoten oder null. */
    public Edge getEdge(Vertex pVertex, Vertex pAnotherVertex) {
        kanten.toFirst();
        while (kanten.hasAccess()) {
            Vertex[] enden = kanten.getContent().getVertices();
            boolean hin = enden[0] == pVertex && enden[1] == pAnotherVertex;
            boolean zurueck = enden[1] == pVertex && enden[0] == pAnotherVertex;
            if (hin || zurueck) {
                return kanten.getContent();
            }
            kanten.next();
        }
        return null;
    }

    /** Fügt pEdge ein, wenn die Bedingungen erfüllt sind. */
    public void addEdge(Edge pEdge) {
        if (pEdge == null) {
            return;
        }
        Vertex[] enden = pEdge.getVertices();
        if (enden[0] != enden[1] && enthaelt(enden[0]) && enthaelt(enden[1])
                && getEdge(enden[0], enden[1]) == null) {
            kanten.append(pEdge);
        }
    }

    /** Prüft, ob genau dieses Objekt im Graphen liegt. */
    private boolean enthaelt(Vertex pVertex) {
        return pVertex != null && getVertex(pVertex.getID()) == pVertex;
    }

    /** Liefert alle Nachbarn von pVertex in einer neuen Liste. */
    public List<Vertex> getNeighbours(Vertex pVertex) {
        List<Vertex> ergebnis = new List<>();
        kanten.toFirst();
        while (kanten.hasAccess()) {
            Vertex[] enden = kanten.getContent().getVertices();
            if (enden[0] == pVertex) {
                ergebnis.append(enden[1]);
            } else if (enden[1] == pVertex) {
                ergebnis.append(enden[0]);
            }
            kanten.next();
        }
        return ergebnis;
    }

    /** Entfernt pVertex und alle seine Kanten. */
    public void removeVertex(Vertex pVertex) {
        kanten.toFirst();
        while (kanten.hasAccess()) {
            Vertex[] enden = kanten.getContent().getVertices();
            if (enden[0] == pVertex || enden[1] == pVertex) {
                kanten.remove();
            } else {
                kanten.next();
            }
        }
        knoten.toFirst();
        while (knoten.hasAccess()) {
            if (knoten.getContent() == pVertex) {
                knoten.remove();
            } else {
                knoten.next();
            }
        }
    }
}
```

:::

## Was kostet eine Breitensuche?

Die Breitensuche fragt jeden Knoten **einmal** nach seinen Nachbarn. Wie teuer eine solche Frage ist, hängt von der Speicherung ab.

Das Programm zählt für drei Speicherungen, wie viele Einträge bei einer vollständigen Breitensuche angesehen werden. Im Testnetz ist jeder Knoten mit den beiden nächsten verbunden. Es hat also doppelt so viele Kanten wie Knoten.

:::snippet{#aufgabe}
a) **Sage voraus:** Wie ändern sich die drei Zahlen, wenn das Netz zehnmal so groß wird?

b) Starte das Programm und vergleiche.

c) Begründe die Zahlen mit *n* Knoten und *m* Kanten.
:::

:::codebude{id="java-graph-implementierung-zaehlen" height="620px" dock="Java: Zugriffe zählen"}

```java Main.java
void main() {
    IO.println("Knoten | Kantenliste | Matrix | Adjazenzliste");
    for (int n = 10; n <= 1000; n = n * 10) {
        Zaehler z = new Zaehler(n);
        IO.println(n + " | " + z.zaehle("kantenliste") + " | " + z.zaehle("matrix")
                + " | " + z.zaehle("adjazenzliste"));
    }
}
```

```java Zaehler.java
/** Zählt die angesehenen Einträge bei einer Breitensuche. */
public class Zaehler {

    private int n;
    private int[][] kanten;       // je Zeile eine Kante: zwei Knotennummern
    private boolean[][] matrix;
    private int[][] nachbarn;     // je Zeile die Nachbarn eines Knotens

    private int angesehen;
    private boolean[] markiert;
    private int[] schlange;
    private int hinten;

    /** Baut ein Netz, in dem jeder Knoten mit den zwei nächsten verbunden ist. */
    public Zaehler(int pAnzahl) {
        n = pAnzahl;
        kanten = new int[2 * n][2];
        matrix = new boolean[n][n];
        nachbarn = new int[n][4];
        int k = 0;
        for (int i = 0; i < n; i++) {
            for (int schritt = 1; schritt <= 2; schritt++) {
                int j = (i + schritt) % n;
                kanten[k] = new int[]{i, j};
                k++;
                matrix[i][j] = true;
                matrix[j][i] = true;
                nachbarn[i][schritt - 1] = j;
                nachbarn[j][schritt + 1] = i;
            }
        }
    }

    /** Führt eine Breitensuche ab Knoten 0 aus und liefert die Zahl der angesehenen Einträge. */
    public int zaehle(String pArt) {
        angesehen = 0;
        markiert = new boolean[n];
        schlange = new int[n];
        hinten = 0;
        reiheEin(0);
        for (int vorne = 0; vorne < hinten; vorne++) {
            int v = schlange[vorne];
            if (pArt.equals("kantenliste")) {
                for (int[] kante : kanten) {
                    angesehen++;
                    if (kante[0] == v) {
                        reiheEin(kante[1]);
                    } else if (kante[1] == v) {
                        reiheEin(kante[0]);
                    }
                }
            } else if (pArt.equals("matrix")) {
                for (int j = 0; j < n; j++) {
                    angesehen++;
                    if (matrix[v][j]) {
                        reiheEin(j);
                    }
                }
            } else {
                for (int j : nachbarn[v]) {
                    angesehen++;
                    reiheEin(j);
                }
            }
        }
        return angesehen;
    }

    private void reiheEin(int pKnoten) {
        if (!markiert[pKnoten]) {
            markiert[pKnoten] = true;
            schlange[hinten] = pKnoten;
            hinten++;
        }
    }
}
```

:::

:::protect{password="java-q-5-g-7-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Knoten | Kantenliste | Matrix | Adjazenzliste |
| --- | --- | --- | --- |
| 10 | 200 | 100 | 40 |
| 100 | 20 000 | 10 000 | 400 |
| 1000 | 2 000 000 | 1 000 000 | 4000 |

Bei zehnfacher Größe werden Kantenliste und Matrix **hundertmal** so teuer, die Adjazenzliste nur zehnmal.

- **Kantenliste:** Für jeden der *n* Knoten werden alle *m* Kanten angesehen, also *n* · *m*.
- **Matrix:** Für jeden Knoten wird eine Zeile mit *n* Feldern angesehen, also *n* · *n*.
- **Adjazenzliste:** Jede Kante steht zweimal in den Listen, zusammen also 2 · *m* Einträge.

Dazu kommt bei allen dreien das Einreihen und Entnehmen von *n* Knoten.

:::

## Aufwand im Überblick

*n* Knoten, *m* ungerichtete Kanten. Angegeben ist, wie der Aufwand im ungünstigsten Fall **wächst**.

| | Kantenliste (Klasse `Graph`) | Adjazenzmatrix | Adjazenzliste |
| --- | --- | --- | --- |
| Speicher | *n* + *m* | *n*² | *n* + *m* |
| Gibt es die Kante X–Y? | *m* | 1 | Grad von X |
| alle Nachbarn von X | *m* | *n* | Grad von X |
| Breiten- oder Tiefensuche | *n* + *n* · *m* | *n*² | *n* + *m* |

Bei der Matrix und der Adjazenzliste ist vorausgesetzt, dass man einen Knoten direkt über seine Nummer erreicht.

:::snippet{#merken}
**Und Dijkstra?** Unsere Fassung sucht in jedem der höchstens *n* Durchgänge die kleinste Entfernung unter *n* Einträgen. Allein dafür sind es rund *n*² Schritte. Dazu kommen die Kosten für die Kanten: Die Klasse `Graph` sieht in jedem Durchgang alle *m* Kanten durch, und `finde` durchsucht für jede geprüfte Kante noch einmal die Tabelle.

Für ein Busnetz spielt das keine Rolle. Für das Straßennetz eines Landes braucht man bessere Speicherformen.
:::

:::snippet{#aufgabe}
**Beurteilen:** Welche Speicherung empfiehlst du? Begründe mit Speicherbedarf **und** Zahl der Operationen.

a) Ein Spiel prüft ständig, ob zwei von 50 Räumen direkt verbunden sind.

b) Ein Navi kennt eine Million Kreuzungen mit je etwa drei Straßen und sucht Wege.

c) Du schreibst eine Klausur und sollst ein kleines Netz mit der Klasse `Graph` durchsuchen.
:::

::textinput{id="java-graph-implementierung-beurteilen" placeholder="a) ..., weil ..." height="130px"}

:::protect{password="java-q-5-g-7-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Adjazenzmatrix:** Jede Frage ist mit einem Zugriff beantwortet. 50 · 50 = 2500 Felder sind kein Problem.

b) **Adjazenzliste:** Bei drei Straßen je Kreuzung gibt es etwa 1,5 Millionen Kanten, also 3 Millionen Einträge. Eine Matrix hätte 10¹² Felder, fast alle leer. Außerdem liefert die Liste die wenigen Nachbarn sofort.

c) **Kantenliste**, denn so arbeitet die vorgegebene Klasse. Bei wenigen Knoten ist der Mehraufwand bedeutungslos. Bei einer Frage nach dem Aufwand solltest du ihn aber nennen können.

:::

## Knobelaufgabe: Das billigste Netz

:::snippet{#challenge}
In Graphenau sollen alle Haltestellen mit Glasfaser verbunden werden. Kabel liegen nur entlang der Buslinien, und die Kosten entsprechen den Gewichten. **Jede** Haltestelle soll mit jeder anderen verbunden sein, auch über Umwege. Gesucht ist die billigste Auswahl von Kanten.

a) Warum enthält die beste Auswahl keinen Kreis? Wie viele Kanten hat sie?

b) Finde von Hand eine möglichst billige Auswahl. Lösche dazu Kanten im Labor.

c) Beschreibe dein Vorgehen als Algorithmus. Funktioniert er für jeden Graphen?

d) Implementiere ihn mit der Klasse `Graph`.
:::

<graph-labor id="java-graph-implementierung-spannbaum" gewichtet funktionen="bearbeiten,breitensuche" aufgabe="Mit der Breitensuche prüfst du, ob noch alles zusammenhängt." start="A" knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

::::collapsible{title="Denkanstoß" id="java-graph-implementierung-knobel-tipp"}
Beginne mit einem Graphen, der nur die Knoten enthält. Gehe die Kanten vom kleinsten zum größten Gewicht durch. Welche Kanten sind überflüssig, wenn du sie an der Reihe hast?
::::

:::protect{password="java-q-5-g-7-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In einem Kreis könnte man die teuerste Kante weglassen, und alles hinge noch zusammen. Die Auswahl ist also ein **Baum** und hat bei 7 Knoten 6 Kanten. Sie heißt **minimaler Spannbaum**.

b) A–C (2), D–F (2), C–D (3), B–E (4), F–G (4) und E–F (5) kosten zusammen **20**.

c) Der Algorithmus von Kruskal: Nimm die Kanten der Größe nach. Füge eine Kante nur ein, wenn ihre Enden noch **nicht** verbunden sind. Das liefert für jeden zusammenhängenden Graphen eine beste Lösung.

d) Die Kanten werden hier nicht sortiert. Stattdessen wird in jeder Runde die kleinste noch nicht markierte Kante gesucht.

```java
double spannbaum(Graph pGraph) {
    Graph baum = new Graph();
    List<Vertex> knoten = pGraph.getVertices();
    knoten.toFirst();
    while (knoten.hasAccess()) {
        baum.addVertex(knoten.getContent());
        knoten.next();
    }
    pGraph.setAllEdgeMarks(false);
    double kosten = 0;
    while (!pGraph.allEdgesMarked()) {
        Edge kleinste = null;
        List<Edge> kanten = pGraph.getEdges();
        kanten.toFirst();
        while (kanten.hasAccess()) {
            Edge e = kanten.getContent();
            if (!e.isMarked() && (kleinste == null || e.getWeight() < kleinste.getWeight())) {
                kleinste = e;
            }
            kanten.next();
        }
        kleinste.setMark(true);
        baum.setAllVertexMarks(false);
        markiere(baum, kleinste.getVertices()[0]);
        if (!kleinste.getVertices()[1].isMarked()) {
            baum.addEdge(kleinste);
            kosten = kosten + kleinste.getWeight();
        }
    }
    return kosten;
}

/** Markiert alle Knoten, die von pKnoten aus erreichbar sind. */
void markiere(Graph pGraph, Vertex pKnoten) {
    pKnoten.setMark(true);
    List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        if (!nachbarn.getContent().isMarked()) {
            markiere(pGraph, nachbarn.getContent());
        }
        nachbarn.next();
    }
}
```

:::

---

## Selbsttest

::::multievent{id="java-graph-implementierung-selbsttest"}

**1. Was muss getNeighbours bei einer Kantenliste ansehen?**

{r1{nur die Kanten des Knotens}}

{r1{alle Knoten}}

{r1{!alle Kanten}}

{h{Die Kanten eines Knotens stehen nicht beisammen.}}
{H{Richtig! Darum wächst der Aufwand mit der Zahl aller Kanten.}}

**2. Warum entfernt removeVertex zuerst die Kanten?**

{r2{weil das schneller ist}}

{r2{!damit keine Kante auf einen fehlenden Knoten verweist}}

{r2{weil sonst die IDs doppelt wären}}

{h{Was bliebe sonst in der Kantenliste zurück?}}
{H{Richtig!}}

**3. Du durchläufst eine Liste und hast gerade remove aufgerufen. Was ist jetzt das aktuelle Element?**

{r3{!das Element hinter dem entfernten}}

{r3{das erste Element}}

{r3{das Element vor dem entfernten}}

{h{Lies die Dokumentation von remove in der Klasse List.}}
{H{Richtig! Ein zusätzliches next würde ein Element überspringen.}}

**4. Ein Graph mit 200 Knoten ist als Adjazenzmatrix gespeichert. Wie viele Felder sieht eine vollständige Breitensuche an?**

{z{40000}}

{h{Für jeden Knoten wird eine ganze Zeile angesehen.}}
{H{Richtig! 200 mal 200.}}

**5. Welche Speicherung passt?** (Mehrfachauswahl: Wähle die richtigen Aussagen.)

{c1{!Wenige Kanten, viele Wegsuchen: Adjazenzliste}}

{c1{!Fast alle Kanten vorhanden, oft nach einer Kante gefragt: Matrix}}

{c1{Eine Million Knoten mit je drei Kanten: Matrix}}

{h{Rechne den Speicherbedarf der Matrix aus.}}
{H{Richtig! Die Matrix hätte im letzten Fall eine Billion Felder.}}

**6. Ein zusammenhängender Graph hat 9 Knoten. Wie viele Kanten hat ein Spannbaum?**

{z{8}}

{h{Ein Baum hat eine Kante weniger als Knoten.}}
{H{Richtig!}}

::::
