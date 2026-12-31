---
title: Mach dein Ding
index: 9
permaid: java-graph-projekt
keywords:
  - java
  - qphase
  - lk
  - graph
  - projekt
scripts:
  - /wc/graph-labor.js
---

# Mach dein Ding

Netze sind überall: auf dem Schulweg, in deiner Lieblingsserie, in deinem Lieblingsspiel. Such dir eines aus und mach etwas daraus, das du zeigen kannst.

:::alert{info}
**Dieses Projekt ist freiwillig und wird nicht benotet.** Kein späteres Kapitel setzt es voraus. Du darfst abbrechen, umplanen oder nur die Vorlage verändern.

Verwende **keine Daten echter Personen**. Für ein Beziehungsnetz nimmst du Figuren aus Büchern, Serien oder deiner Fantasie.
:::

## Wie groß soll es werden?

| Größe | Zeit | Das machst du |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst mit deinem eigenen Netz füllen und eine Auswertung ergänzen |
| **Mittel** | 2 bis 3 Stunden | Breitensuche, Tiefensuche oder Dijkstra einbauen und testen |
| **Groß** | offen, auch zu zweit | eigene Klassen, Bedienung über Eingaben, mehrere Funktionen |

## Erst zeichnen

Skizziere dein Netz. Knoten kannst du umbenennen, zum Beispiel in Orte oder Figuren.

<graph-labor id="java-graph-projekt-skizze" aufgabe="Dein Netz: Womit fängst du an?"></graph-labor>

## Drei Ideen und eine freie

Jedes Startgerüst läuft sofort. Am Ende des Programms findest du Vorschläge zum Ausbauen.

### Idee 1: Routenplaner

Für deine Schule, deinen Stadtteil oder eine Spielwelt. Schätze oder miss die Gehzeiten selbst.

:::codebude{id="java-graph-projekt-route" height="660px" dock="Java: Routenplaner" files="create,rename,delete"}

```java Main.java
import nrw.*;

void main() {
    Graph schule = new Graph();
    String[] orte = {"Aula", "Bistro", "Hof", "Labor", "Mediothek", "Sporthalle"};
    for (String ort : orte) {
        schule.addVertex(new Vertex(ort));
    }
    // Gehzeiten in Minuten, alphabetisch eingefügt
    verbinde(schule, "Aula", "Bistro", 1);
    verbinde(schule, "Aula", "Hof", 2);
    verbinde(schule, "Bistro", "Mediothek", 3);
    verbinde(schule, "Hof", "Labor", 4);
    verbinde(schule, "Hof", "Sporthalle", 3);
    verbinde(schule, "Labor", "Mediothek", 1);

    String[] tour = {"Aula", "Hof", "Labor", "Mediothek"};
    IO.println("Meine Tour dauert " + dauer(schule, tour) + " Minuten.");
}

void verbinde(Graph pGraph, String pVon, String pNach, double pMinuten) {
    pGraph.addEdge(new Edge(pGraph.getVertex(pVon), pGraph.getVertex(pNach), pMinuten));
}

/** Liefert die Dauer einer Tour oder -1, wenn eine Verbindung fehlt. */
double dauer(Graph pGraph, String[] pTour) {
    double summe = 0;
    for (int i = 1; i < pTour.length; i++) {
        Edge weg = pGraph.getEdge(pGraph.getVertex(pTour[i - 1]), pGraph.getVertex(pTour[i]));
        if (weg == null) {
            return -1;
        }
        summe = summe + weg.getWeight();
    }
    return summe;
}

// Ideen zum Ausbauen:
// - deine Klasse Dijkstra einbauen: Finde den schnellsten Weg automatisch
// - Start und Ziel mit IO.readln abfragen
// - Wege sperren, etwa „barrierefrei“ ohne Treppen
```

:::

### Idee 2: Beziehungsnetz

Wer steht mit wem in Verbindung? Untersuche eine Serie, einen Roman oder eine Sage. Wer ist die heimliche Hauptfigur?

:::codebude{id="java-graph-projekt-beziehungen" height="660px" dock="Java: Beziehungsnetz" files="create,rename,delete"}

```java Main.java
import nrw.*;

void main() {
    // Eine erfundene Geschichte: Gewicht = Zahl der gemeinsamen Szenen
    Graph netz = new Graph();
    for (String figur : new String[]{"Drache", "Hexe", "König", "Koch", "Ritterin"}) {
        netz.addVertex(new Vertex(figur));
    }
    verbinde(netz, "Drache", "Koch", 7);
    verbinde(netz, "Drache", "Ritterin", 3);
    verbinde(netz, "Hexe", "König", 2);
    verbinde(netz, "Koch", "König", 4);
    verbinde(netz, "Koch", "Ritterin", 1);

    List<Vertex> figuren = netz.getVertices();
    figuren.toFirst();
    while (figuren.hasAccess()) {
        Vertex figur = figuren.getContent();
        IO.println(figur.getID() + ": " + szenen(netz, figur) + " gemeinsame Szenen");
        figuren.next();
    }
}

void verbinde(Graph pGraph, String pVon, String pNach, double pSzenen) {
    pGraph.addEdge(new Edge(pGraph.getVertex(pVon), pGraph.getVertex(pNach), pSzenen));
}

/** Addiert die Gewichte aller Kanten einer Figur. */
int szenen(Graph pGraph, Vertex pFigur) {
    double summe = 0;
    List<Edge> kanten = pGraph.getEdges(pFigur);
    kanten.toFirst();
    while (kanten.hasAccess()) {
        summe = summe + kanten.getContent().getWeight();
        kanten.next();
    }
    return (int) summe;
}

// Ideen zum Ausbauen:
// - Über wie viele Ecken sind zwei Figuren verbunden? (Breitensuche)
// - Wessen Verschwinden teilt das Netz in zwei Gruppen?
// - Dreiecke finden: Wer bildet eine eingeschworene Gruppe?
```

:::

### Idee 3: Labyrinth mit Verfolger

Ein Gegner `G` jagt die Spielfigur `S`. Am Anfang ist er nicht besonders schlau.

:::codebude{id="java-graph-projekt-labyrinth" height="720px" dock="Java: Labyrinth" files="create,rename,delete"}

```java Main.java
import nrw.*;

String[] plan = {
    "#########",
    "#S..#...#",
    "##.##.#.#",
    "#.......#",
    "#.###.#.#",
    "#...#..G#",
    "#########"
};

void main() {
    Graph netz = baueGraph();
    IO.println("Freie Felder: " + zaehle(netz));
    Vertex figur = suche(netz, 'S');
    Vertex gegner = suche(netz, 'G');

    for (int runde = 1; runde <= 5; runde++) {
        gegner = schritt(netz, gegner, figur);
        IO.println("Runde " + runde + ": Der Gegner steht auf " + gegner.getID());
    }
}

/** Jedes freie Feld wird ein Knoten mit der ID "Zeile,Spalte". */
Graph baueGraph() {
    Graph netz = new Graph();
    for (int z = 0; z < plan.length; z++) {
        for (int s = 0; s < plan[z].length(); s++) {
            if (plan[z].charAt(s) != '#') {
                netz.addVertex(new Vertex(z + "," + s));
            }
        }
    }
    for (int z = 0; z < plan.length; z++) {
        for (int s = 0; s < plan[z].length(); s++) {
            verbinde(netz, z + "," + s, z + "," + (s + 1));
            verbinde(netz, z + "," + s, (z + 1) + "," + s);
        }
    }
    return netz;
}

/** Fehlt einer der Knoten, fügt addEdge nichts ein. */
void verbinde(Graph pGraph, String pVon, String pNach) {
    pGraph.addEdge(new Edge(pGraph.getVertex(pVon), pGraph.getVertex(pNach), 1));
}

/** Liefert den Knoten, auf dem pZeichen im Plan steht, oder null. */
Vertex suche(Graph pGraph, char pZeichen) {
    for (int z = 0; z < plan.length; z++) {
        int s = plan[z].indexOf(pZeichen);
        if (s >= 0) {
            return pGraph.getVertex(z + "," + s);
        }
    }
    return null;
}

/** Der Gegner geht auf ein zufälliges Nachbarfeld. Das Ziel beachtet er noch nicht. */
Vertex schritt(Graph pGraph, Vertex pGegner, Vertex pZiel) {
    List<Vertex> nachbarn = pGraph.getNeighbours(pGegner);
    Vertex wahl = pGegner;
    int gesehen = 0;
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        gesehen++;
        if (Math.random() < 1.0 / gesehen) {
            wahl = nachbarn.getContent();
        }
        nachbarn.next();
    }
    return wahl;
}

int zaehle(Graph pGraph) {
    int anzahl = 0;
    List<Vertex> alle = pGraph.getVertices();
    alle.toFirst();
    while (alle.hasAccess()) {
        anzahl++;
        alle.next();
    }
    return anzahl;
}

// Ideen zum Ausbauen:
// - Breitensuche ab der Spielfigur: Der Gegner geht zum Nachbarn mit dem kleinsten Abstand
// - die Spielfigur mit IO.readln steuern und den Plan jede Runde ausgeben
// - Matsch: Felder, die mehr Zeit kosten (Dijkstra)
```

:::

### Freie Idee

Ein Dungeon mit Falltüren, ein Netz deiner Lieblingsmusikrichtungen, ein Stammbaum erfundener Tiere …

:::codebude{id="java-graph-projekt-frei" height="520px" dock="Java: Mein Netz" files="create,rename,delete"}

```java Main.java
import nrw.*;

void main() {
    Graph netz = new Graph();
    netz.addVertex(new Vertex("Start"));
    IO.println("Mein Netz ist noch leer: " + netz.isEmpty());
}
```

:::

## Planen

Beantworte die Fragen **vor** dem Programmieren. Stichworte reichen.

**Für wen ist dein Projekt, und welche Frage beantwortet es?**

::textinput{id="java-graph-projekt-fuer-wen" placeholder="Es ist für ... und beantwortet die Frage ..." height="90px"}

**Was sind Knoten, was sind Kanten? Gerichtet? Gewichtet?**

::textinput{id="java-graph-projekt-modell" placeholder="Knoten: ... · Kanten: ... · Gewicht: ..." height="100px"}

**Was soll es können? Welches Verfahren hilft dabei?**

::textinput{id="java-graph-projekt-koennen" placeholder="1. ... · 2. ... · Verfahren: ..., weil ..." height="110px"}

**Was lasse ich bewusst weg?**

::textinput{id="java-graph-projekt-weglassen" placeholder="Erst einmal nicht dabei: ..." height="90px"}

**An welchem kleinen Netz prüfe ich mein Programm von Hand?**

::textinput{id="java-graph-projekt-testnetz" placeholder="4 bis 5 Knoten, erwartetes Ergebnis: ..." height="90px"}

## Checkliste

- [ ] Mein Netz ist gezeichnet, und ich kann Knoten und Kanten erklären.
- [ ] Das Programm startet ohne Fehlermeldung.
- [ ] Ich habe es an einem kleinen Netz von Hand überprüft.
- [ ] Ich habe eine Insel oder eine fehlende Verbindung ausprobiert.
- [ ] Es kommen keine Daten echter Personen vor.
- [ ] Quellen und KI-Hilfe sind angegeben.

## Rückmeldung holen

Lass eine andere Person dein Projekt ausprobieren, **ohne** es vorher zu erklären.

| Frage an die Testperson | Darauf achte ich |
| --- | --- |
| Was zeigt dieses Netz? | Ist das Modell verständlich? |
| Welches Ergebnis hat dich überrascht? | Das zeige ich in der Ausstellung. |
| Wo hast du gezögert? | Dort fehlt ein Hinweis. |
| Welche Verbindung fehlt oder ist falsch? | Daraus wird ein neuer Test. |
| Welche **eine** Sache würdest du ändern? | Das ist mein nächster Schritt. |

::textinput{id="java-graph-projekt-rueckmeldung" placeholder="Rückmeldung (ohne Namen): ..." height="150px"}

## Ausstellen: die Galerie der Netze

Hängt eure gezeichneten Netze **ohne Titel** auf. Zu jedem liegt eine Karte mit einer Frage, zum Beispiel: „Wer ist hier am wichtigsten?“ oder „Wie kommt man am schnellsten von links nach rechts?“

1. Die Besucherinnen und Besucher raten, was das Netz darstellt.
2. Sie beantworten die Frage von Hand.
3. Dann startet ihr das Programm und vergleicht.

:::snippet{#challenge}
Noch Lust? Tausche dein Netz mit jemandem. Verändere **eine einzige Kante** so, dass sich das Ergebnis im Programm der anderen Person möglichst stark ändert.
:::

:::alert{info}
Deine Arbeit bleibt in deinem Browser. Veröffentlicht wird nichts automatisch. Mit dem Pfeil-Symbol unten im Programmierbereich kannst du dein Programm herunterladen.
:::
