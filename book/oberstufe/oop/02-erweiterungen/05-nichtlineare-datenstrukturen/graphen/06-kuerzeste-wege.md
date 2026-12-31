---
title: Kürzeste Wege
index: 6
permaid: java-graph-kuerzeste-wege
keywords:
  - java
  - qphase
  - lk
  - graph
  - dijkstra
scripts:
  - /wc/graph-labor.js
---

# Kürzeste Wege

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Die Breitensuche schickt dich in 19 Minuten von der Altstadt zum Gymnasium. Schneller geht es in 11 Minuten, aber mit einer Haltestelle mehr. Wie findet ein Navi den schnellsten Weg, ohne alle Möglichkeiten durchzuprobieren?

## Die Idee

:::snippet{#aufgabe}
Du stehst in A und kennst nur die Kanten, die direkt von A wegführen: B (6), C (2) und D (9).

a) Für **eine** der drei Haltestellen steht die kürzeste Fahrzeit jetzt schon fest. Für welche? Warum?

b) Warum steht sie für die anderen noch nicht fest?
:::

::::collapsible{title="Auflösung" id="java-graph-kuerzeste-wege-idee"}

a) Für **C**. Jeder andere Weg nach C beginnt mit B oder D und dauert dann schon mindestens 6 Minuten. Er kann nicht mehr unter 2 Minuten kommen, denn Fahrzeiten sind nie negativ.

b) Nach B oder D könnte es über C schneller gehen. Bei D stimmt das: 2 + 3 = 5 ist weniger als 9.

::::

:::snippet{#definition}
Der :t[Algorithmus von Dijkstra]{#dijkstra-algorithmus} berechnet die kürzesten Wege von einem Startknoten zu allen erreichbaren Knoten:

1. Der Start bekommt die Entfernung 0, alle anderen Knoten ∞. Alle Knoten sind **offen**.
2. Wähle den offenen Knoten mit der **kleinsten** Entfernung. Er ist jetzt **fertig**, seine Entfernung ändert sich nicht mehr.
3. Prüfe jeden offenen Nachbarn: Ist der Weg über den gerade gewählten Knoten kürzer als die bisherige Entfernung? Dann trage die neue Entfernung und den **Vorgänger** ein.
4. Wiederhole ab Schritt 2, bis kein erreichbarer offener Knoten übrig ist.

**Voraussetzung:** Kein Gewicht ist negativ.
:::

Als Struktogramm sieht der Kern so aus. Beide Schleifen laufen, **solange** die Bedingung im grünen Kasten gilt:

:::struktolab{fontSize=15}
```
entfernung(start) = 0
wiederhole solange noch ein erreichbarer Knoten offen ist:
    v = offener Knoten mit kleinster Entfernung
    fertig(v) = ja
    wiederhole solange v noch einen ungeprüften offenen Nachbarn hat:
        n = nächster Nachbar
        neu = entfernung(v) + gewicht(v, n)
        falls neu < entfernung(n):
            entfernung(n) = neu
            vorgaenger(n) = v
```
:::

## Schritt für Schritt

:::snippet{#aufgabe}
Spiele das Verfahren ab A durch. Achte auf D: Wann ändert sich die Entfernung, und warum?
:::

<graph-labor id="java-graph-kuerzeste-wege-labor" gewichtet funktionen="bearbeiten,dijkstra,breitensuche" algorithmus="dijkstra" start="A" knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

Auf Papier führst du dieselbe Tabelle. Jede Zeile zeigt den Stand **nach** einem Schritt. Eine fertige Entfernung ist fett.

| gewählt | A | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | **0** | 6 (A) | 2 (A) | 9 (A) | ∞ | ∞ | ∞ |
| C | **0** | 6 (A) | **2** (A) | 5 (C) | ∞ | 10 (C) | ∞ |
| D | **0** | 6 (A) | **2** (A) | **5** (C) | ∞ | 7 (D) | ∞ |
| B | **0** | **6** (A) | **2** (A) | **5** (C) | 10 (B) | 7 (D) | ∞ |
| F | **0** | **6** (A) | **2** (A) | **5** (C) | 10 (B) | **7** (D) | 11 (F) |
| E | **0** | **6** (A) | **2** (A) | **5** (C) | **10** (B) | **7** (D) | 11 (F) |
| G | **0** | **6** (A) | **2** (A) | **5** (C) | **10** (B) | **7** (D) | **11** (F) |

In Klammern steht der Vorgänger. Den Weg liest du **rückwärts** ab: G kommt von F, F von D, D von C, C von A. Also A – C – D – F – G mit 11 Minuten.

## Basisaufgabe: Baustelle

:::snippet{#aufgabe}
Zwischen Campus und Dom wird gebaut. Die Fahrt C–D dauert jetzt **8** statt 3 Minuten.

a) Berechne die Tabelle ab A neu, erst auf Papier.

b) Stelle im Labor oben das Gewicht um und vergleiche: Wähle „Kante“, trage 8 ein und tippe auf die Kante C–D.

c) Welcher Weg nach G ist jetzt der schnellste? Für welche Haltestellen hat sich etwas geändert?
:::

::::collapsible{title="Tipp 1: Der Anfang bleibt" id="java-graph-kuerzeste-wege-basis-tipp-1"}
Die erste Zeile ändert sich nicht. Wieder wird C als Nächstes gewählt. Vergleiche dann für D: bisher 9, über C wären es 2 + 8.
::::

::::collapsible{title="Tipp 2: Zwischenstand" id="java-graph-kuerzeste-wege-basis-tipp-2"}
Nach C gilt: B 6 (A), D 9 (A), F 10 (C). Jetzt ist B der offene Knoten mit der kleinsten Entfernung.
::::

::::collapsible{title="Tipp 3: Gleichstand" id="java-graph-kuerzeste-wege-basis-tipp-3"}
E und F haben beide die Entfernung 10. Nach unserer Verabredung kommt E zuerst. Die berechneten Entfernungen wären andersherum dieselben.
::::

:::protect{password="java-q-5-g-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Gewählt wird in der Reihenfolge A, C, B, D, E, F, G. Die Entfernungen:

| A | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 6 (A) | 2 (A) | 9 (A) | 10 (B) | 10 (C) | 14 (F) |

Der schnellste Weg nach G ist jetzt A – C – F – G mit 14 Minuten. Geändert haben sich D (von 5 auf 9), F (von 7 auf 10) und G (von 11 auf 14).

:::

## Warum nichts Negatives?

:::snippet{#aufgabe}
Ein **gerichteter** Graph hat die Kanten A → B mit 2, A → C mit 5 und C → B mit **–4**.

a) Führe das Verfahren ab A aus. Welche Entfernung bekommt B?

b) Wie lang ist der kürzeste Weg nach B wirklich?

c) Welcher Satz aus der Begründung für C ganz oben gilt hier nicht mehr?
:::

::::collapsible{title="Auflösung" id="java-graph-kuerzeste-wege-negativ"}

a) Zuerst wird A fertig, dann **B mit 2**. Danach kommt C mit 5. B ist nicht mehr offen und wird nicht mehr geprüft.

b) A → C → B hat die Länge 5 – 4 = **1**. Das Ergebnis des Verfahrens ist falsch.

c) „Er kann nicht mehr unter 2 Minuten kommen, denn Fahrzeiten sind nie negativ.“ Mit einem negativen Gewicht kann ein längerer Weg nachträglich doch noch kürzer werden. Darum verlangt der Algorithmus von Dijkstra **nichtnegative Gewichte**. Das Gewicht 0 ist erlaubt.

::::

## Standardaufgabe: Dijkstra in Java

Ein `Vertex` kann sich weder Entfernung noch Vorgänger merken. Deshalb bekommt jeder Knoten einen `Eintrag`. Alle Einträge zusammen bilden die Tabelle.

:::snippet{#aufgabe}
Lies zuerst die Klasse `Eintrag` und den Konstruktor von `Dijkstra`. Ergänze dann

a) `naechster`: der offene Eintrag mit der kleinsten Entfernung; `null`, wenn kein offener Knoten mehr erreichbar ist,

b) `pruefe`: Schritt 3 des Verfahrens für **eine** Kante,

c) `weg`: der Weg vom Start zum Ziel als Text, zum Beispiel „A C D“.
:::

:::codebude{id="java-graph-kuerzeste-wege-java" height="760px" dock="Java: Dijkstra"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = Netze.graphenau();
    Dijkstra dijkstra = new Dijkstra(netz, netz.getVertex("A"));
    for (String name : new String[]{"A", "B", "C", "D", "E", "F", "G"}) {
        Vertex ziel = netz.getVertex(name);
        IO.println(name + ": " + dijkstra.entfernung(ziel) + " über " + dijkstra.weg(ziel));
    }
}
```

```java Dijkstra.java
import nrw.*;

/** Berechnet kürzeste Wege. Alle Gewichte müssen nichtnegativ sein. */
public class Dijkstra {

    private List<Eintrag> tabelle;

    /** Berechnet die kürzesten Wege von pStart zu allen Knoten. */
    public Dijkstra(Graph pGraph, Vertex pStart) {
        tabelle = new List<>();
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        while (knoten.hasAccess()) {
            tabelle.append(new Eintrag(knoten.getContent()));
            knoten.next();
        }
        finde(pStart).setEntfernung(0);

        Eintrag aktuell = naechster();
        while (aktuell != null) {
            aktuell.setFertig();
            List<Edge> kanten = pGraph.getEdges(aktuell.getKnoten());
            kanten.toFirst();
            while (kanten.hasAccess()) {
                pruefe(aktuell, kanten.getContent());
                kanten.next();
            }
            aktuell = naechster();
        }
    }

    /** Liefert den Eintrag zu einem Knoten oder null. */
    private Eintrag finde(Vertex pKnoten) {
        tabelle.toFirst();
        while (tabelle.hasAccess()) {
            if (tabelle.getContent().getKnoten() == pKnoten) {
                return tabelle.getContent();
            }
            tabelle.next();
        }
        return null;
    }

    /** Liefert den erreichbaren offenen Eintrag mit der kleinsten Entfernung oder null. */
    private Eintrag naechster() {
        // TODO a)
        return null;
    }

    /** Prüft, ob der Weg über pVon und pKante für den anderen Knoten kürzer ist. */
    private void pruefe(Eintrag pVon, Edge pKante) {
        // TODO b)
    }

    /** Liefert die kürzeste Entfernung, unendlich bei unerreichbaren Knoten. */
    public double entfernung(Vertex pZiel) {
        return finde(pZiel).getEntfernung();
    }

    /** Liefert die IDs auf dem Weg vom Start zum Ziel, leer bei unerreichbaren Knoten. */
    public String weg(Vertex pZiel) {
        // TODO c)
        return "";
    }
}
```

```java Eintrag.java
import nrw.Vertex;

/** Eine Zeile der Entfernungstabelle. */
public class Eintrag {

    private Vertex knoten;
    private double entfernung;
    private Eintrag vorgaenger;
    private boolean fertig;

    public Eintrag(Vertex pKnoten) {
        knoten = pKnoten;
        entfernung = Double.POSITIVE_INFINITY;
        vorgaenger = null;
        fertig = false;
    }

    public Vertex getKnoten() {
        return knoten;
    }

    public double getEntfernung() {
        return entfernung;
    }

    public void setEntfernung(double pEntfernung) {
        entfernung = pEntfernung;
    }

    public Eintrag getVorgaenger() {
        return vorgaenger;
    }

    public void setVorgaenger(Eintrag pVorgaenger) {
        vorgaenger = pVorgaenger;
    }

    public boolean istFertig() {
        return fertig;
    }

    public void setFertig() {
        fertig = true;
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

```java DijkstraTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class DijkstraTest {

    private Graph netz = Netze.graphenau();

    @Test @DisplayName("Entfernungen ab A: C 2, D 5, B 6, F 7, E 10, G 11")
    void entfernungen() {
        Dijkstra d = new Dijkstra(netz, netz.getVertex("A"));
        assertEquals(2.0, d.entfernung(netz.getVertex("C")), 0.0001);
        assertEquals(5.0, d.entfernung(netz.getVertex("D")), 0.0001);
        assertEquals(6.0, d.entfernung(netz.getVertex("B")), 0.0001);
        assertEquals(7.0, d.entfernung(netz.getVertex("F")), 0.0001);
        assertEquals(10.0, d.entfernung(netz.getVertex("E")), 0.0001);
        assertEquals(11.0, d.entfernung(netz.getVertex("G")), 0.0001);
    }

    @Test @DisplayName("Weg von A nach G: A C D F G")
    void weg() {
        Dijkstra d = new Dijkstra(netz, netz.getVertex("A"));
        assertEquals("A C D F G", d.weg(netz.getVertex("G")).trim());
        assertEquals("A", d.weg(netz.getVertex("A")).trim());
    }

    @Test @DisplayName("Mit Baustelle: A C F G in 14 Minuten")
    void baustelle() {
        netz.getEdge(netz.getVertex("C"), netz.getVertex("D")).setWeight(8);
        Dijkstra d = new Dijkstra(netz, netz.getVertex("A"));
        assertEquals(14.0, d.entfernung(netz.getVertex("G")), 0.0001);
        assertEquals("A C F G", d.weg(netz.getVertex("G")).trim());
    }

    @Test @DisplayName("Eine Insel bleibt unerreichbar, die anderen nicht")
    void insel() {
        netz.addVertex(new Vertex("Z"));
        Dijkstra d = new Dijkstra(netz, netz.getVertex("A"));
        assertEquals(11.0, d.entfernung(netz.getVertex("G")), 0.0001);
        assertEquals(Double.POSITIVE_INFINITY, d.entfernung(netz.getVertex("Z")), 0.0);
        assertEquals("", d.weg(netz.getVertex("Z")).trim());
    }
}
```

:::

::::collapsible{title="Tipp zu a)" id="java-graph-kuerzeste-wege-java-tipp-1"}
Das ist eine Minimumsuche mit Bedingung. Überspringe fertige Einträge und solche mit der Entfernung `Double.POSITIVE_INFINITY`. Mit `<` gewinnt bei Gleichstand der frühere Eintrag.
::::

::::collapsible{title="Tipp zu b)" id="java-graph-kuerzeste-wege-java-tipp-2"}
Eine Kante kennt zwei Knoten, aber nicht ihre Reihenfolge. `pKante.getVertices()` liefert ein Feld. Ist der erste Knoten gleich `pVon.getKnoten()`, dann ist der zweite der Nachbar, sonst der erste. Seinen Eintrag liefert `finde`.
::::

::::collapsible{title="Tipp zu c)" id="java-graph-kuerzeste-wege-java-tipp-3"}
Gehe vom Ziel über `getVorgaenger()` zurück, bis der Eintrag `null` ist. Hänge jede neue ID **vorne** an den Text. Behandle den unerreichbaren Knoten vorher.
::::

:::protect{password="java-q-5-g-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
import nrw.*;

/** Berechnet kürzeste Wege. Alle Gewichte müssen nichtnegativ sein. */
public class Dijkstra {

    private List<Eintrag> tabelle;

    /** Berechnet die kürzesten Wege von pStart zu allen Knoten. */
    public Dijkstra(Graph pGraph, Vertex pStart) {
        tabelle = new List<>();
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        while (knoten.hasAccess()) {
            tabelle.append(new Eintrag(knoten.getContent()));
            knoten.next();
        }
        finde(pStart).setEntfernung(0);

        Eintrag aktuell = naechster();
        while (aktuell != null) {
            aktuell.setFertig();
            List<Edge> kanten = pGraph.getEdges(aktuell.getKnoten());
            kanten.toFirst();
            while (kanten.hasAccess()) {
                pruefe(aktuell, kanten.getContent());
                kanten.next();
            }
            aktuell = naechster();
        }
    }

    /** Liefert den Eintrag zu einem Knoten oder null. */
    private Eintrag finde(Vertex pKnoten) {
        tabelle.toFirst();
        while (tabelle.hasAccess()) {
            if (tabelle.getContent().getKnoten() == pKnoten) {
                return tabelle.getContent();
            }
            tabelle.next();
        }
        return null;
    }

    /** Liefert den erreichbaren offenen Eintrag mit der kleinsten Entfernung oder null. */
    private Eintrag naechster() {
        Eintrag bester = null;
        double kleinste = Double.POSITIVE_INFINITY;
        tabelle.toFirst();
        while (tabelle.hasAccess()) {
            Eintrag e = tabelle.getContent();
            if (!e.istFertig() && e.getEntfernung() < kleinste) {
                bester = e;
                kleinste = e.getEntfernung();
            }
            tabelle.next();
        }
        return bester;
    }

    /** Prüft, ob der Weg über pVon und pKante für den anderen Knoten kürzer ist. */
    private void pruefe(Eintrag pVon, Edge pKante) {
        Vertex[] enden = pKante.getVertices();
        Vertex anderer = enden[0];
        if (enden[0] == pVon.getKnoten()) {
            anderer = enden[1];
        }
        Eintrag nachbar = finde(anderer);
        double neu = pVon.getEntfernung() + pKante.getWeight();
        if (!nachbar.istFertig() && neu < nachbar.getEntfernung()) {
            nachbar.setEntfernung(neu);
            nachbar.setVorgaenger(pVon);
        }
    }

    /** Liefert die kürzeste Entfernung, unendlich bei unerreichbaren Knoten. */
    public double entfernung(Vertex pZiel) {
        return finde(pZiel).getEntfernung();
    }

    /** Liefert die IDs auf dem Weg vom Start zum Ziel, leer bei unerreichbaren Knoten. */
    public String weg(Vertex pZiel) {
        Eintrag e = finde(pZiel);
        if (e.getEntfernung() == Double.POSITIVE_INFINITY) {
            return "";
        }
        String text = "";
        while (e != null) {
            text = e.getKnoten().getID() + " " + text;
            e = e.getVorgaenger();
        }
        return text.trim();
    }
}
```

:::

## Knobelaufgabe: Die Rundreise

:::snippet{#challenge}
Ein Paketdienst startet in P, muss Q, R und S je einmal anfahren und wieder in P ankommen. Die Fahrzeiten:

| | P | Q | R | S |
| --- | --- | --- | --- | --- |
| **P** | – | 1 | 2 | 10 |
| **Q** | 1 | – | 1 | 2 |
| **R** | 2 | 1 | – | 1 |
| **S** | 10 | 2 | 1 | – |

a) Fahre immer zum **nächsten** noch nicht besuchten Ort. Wie lange dauert die Rundreise?

b) Finde die beste Rundreise. Wie viele Möglichkeiten gibt es überhaupt, wenn die Richtung egal ist?

c) Warum löst Dijkstra dieses Problem nicht?

d) Wie viele Rundreisen gibt es bei 10 Orten? Was bedeutet das für 20 Orte?
:::

::::collapsible{title="Denkanstoß" id="java-graph-kuerzeste-wege-knobel-tipp"}
Zähle die Möglichkeiten für den ersten, zweiten und dritten Halt. Jede Rundreise kommt dabei zweimal vor, einmal je Richtung.
::::

:::protect{password="java-q-5-g-6-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) P – Q – R – S – P dauert 1 + 1 + 1 + 10 = **13**. Der letzte Schritt verdirbt alles.

b) Es gibt drei Rundreisen: P – Q – R – S – P mit 13, P – R – Q – S – P mit 15 und P – Q – S – R – P mit **6**. Die letzte ist die beste.

c) Dijkstra sucht zu jedem Ziel **einen** kürzesten Weg. Die Rundreise verlangt, **alle** Orte zu besuchen. Welche Orte schon dran waren, spielt bei Dijkstra keine Rolle.

d) Bei *n* Orten sind es (*n* – 1)! / 2, bei 10 Orten also 181 440. Bei 20 Orten sind es rund 6 · 10¹⁶. Alles auszuprobieren dauert viel zu lange. Für dieses „Rundreiseproblem“ ist bis heute kein Verfahren bekannt, das bei jeder großen Eingabe schnell die beste Lösung liefert. In der Praxis begnügt man sich oft mit guten Näherungen.

:::

---

## Selbsttest

::::multievent{id="java-graph-kuerzeste-wege-selbsttest"}

**1. Welcher Knoten wird bei Dijkstra als Nächstes fertig?**

{r1{der zuletzt veränderte}}

{r1{der Nachbar mit der kleinsten Kante}}

{r1{!der offene Knoten mit der kleinsten Entfernung vom Start}}

{h{Es zählt der ganze Weg vom Start, nicht nur die letzte Kante.}}
{H{Richtig!}}

**2. Welche Gewichte sind erlaubt?** (Mehrfachauswahl)

{c1{!4,5}}

{c1{!0}}

{c1{–2}}

{c1{!1000}}

{h{Die Gewichte müssen nichtnegativ sein.}}
{H{Richtig! Null und Kommazahlen sind kein Problem.}}

**3. V ist gerade mit der Entfernung 8 fertig geworden. Eine Kante mit dem Gewicht 3 führt zu W, dort steht 10. Was steht danach bei W?**

{z{10}}

{h{Vergleiche 8 + 3 mit dem alten Wert.}}
{H{Richtig! Über V wären es 11, also bleibt die 10.}}

**4. Wozu dient die Spalte Vorgänger?**

{r2{!Damit lässt sich der Weg vom Ziel aus rückwärts ablesen.}}

{r2{Sie zeigt den Knoten, der als Nächstes gewählt wird.}}

{r2{Sie verhindert Kreise.}}

{h{Die Entfernung allein verrät dir noch keinen Weg.}}
{H{Richtig!}}

**5. Alle Kanten haben das Gewicht 1. Welches Verfahren liefert dann dieselben Entfernungen wie Dijkstra?**

{r3{die Tiefensuche}}

{r3{!die Breitensuche}}

{r3{keines}}

{h{Bei gleichen Gewichten zählt nur die Zahl der Kanten.}}
{H{Richtig! Die Breitensuche ist dann einfacher und schneller.}}

**6. Welche Entfernung hat ein Knoten am Ende, den man vom Start aus nicht erreicht?**

{r4{0}}

{r4{–1}}

{r4{!unendlich}}

{h{Was steht am Anfang in der Tabelle?}}
{H{Richtig! Der Anfangswert wird nie verbessert.}}

::::
