---
title: Rückblick
index: 8
permaid: java-graph-rueckblick
keywords:
  - java
  - qphase
  - lk
  - graph
scripts:
  - /wc/graph-labor.js
---

# Rückblick

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Ein Graph beschreibt Dinge und ihre Verbindungen. Ist das Modell gefunden, stehen dir fertige Ideen zur Verfügung: Ring für Ring, in die Tiefe oder immer zum nächsten Knoten.

## Das kann ich jetzt

- [ ] Ich kann ein Netz als Graphen modellieren und entscheiden, ob er gerichtet oder gewichtet ist. ([Netze modellieren](./01-netze-modellieren))
- [ ] Ich kann zwischen Zeichnung, **Adjazenzmatrix** und **Adjazenzliste** wechseln. ([Darstellungen](./02-darstellungen))
- [ ] Ich kann mit `Graph`, `Vertex` und `Edge` programmieren und kenne die Sonderfälle. ([Die Klasse Graph](./03-klasse-graph))
- [ ] Ich kann die **Breitensuche** mit einer Schlange durchführen und implementieren. ([Breitensuche](./04-breitensuche))
- [ ] Ich kann die **Tiefensuche** rekursiv durchführen, implementieren und mit dem Backtracking vergleichen. ([Tiefensuche](./05-tiefensuche))
- [ ] Ich kann mit **Dijkstra** kürzeste Wege berechnen und seine Voraussetzung begründen. ([Kürzeste Wege](./06-kuerzeste-wege))
- [ ] Ich kann Operationen eines Graphen selbst implementieren und ihren Aufwand beurteilen. ([Selbst implementieren](./07-selbst-implementieren))

## Welches Verfahren wofür?

| | Breitensuche | Tiefensuche | Dijkstra |
| --- | --- | --- | --- |
| merkt sich | Schlange | Stapel (Rekursion) | Entfernungstabelle |
| als Nächstes | der am längsten wartende Knoten | ein Nachbar des aktuellen Knotens | der offene Knoten mit der kleinsten Entfernung |
| findet | Wege mit möglichst wenigen Kanten | irgendeinen Weg | Wege mit kleinstem Gesamtgewicht |
| Gewichte | werden ignoriert | werden ignoriert | nichtnegativ |

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Ein Netz von Hand untersuchen**

Diese Matrix beschreibt ein ungerichtetes Wegenetz. Die Zahlen sind Entfernungen in Kilometern.

| | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- |
| **U** | – | 4 | 1 | – | – | – |
| **V** | 4 | – | 2 | 5 | – | – |
| **W** | 1 | 2 | – | – | 7 | – |
| **X** | – | 5 | – | – | 1 | 3 |
| **Y** | – | – | 7 | 1 | – | 6 |
| **Z** | – | – | – | 3 | 6 | – |

a) Zeichne den Graphen und schreibe die Adjazenzliste auf.

b) Gib die Reihenfolge der Knoten bei Breitensuche und Tiefensuche ab U an.

c) Berechne mit Dijkstra die kürzesten Wege ab U. Gib den Weg nach Z an.

d) Prüfe deine Ergebnisse im Labor.
:::

<graph-labor id="java-graph-rueckblick-labor" gewichtet verdeckt aufgabe="Zeichne das Wegenetz aus der Matrix." soll="U-V 4; U-W 1; V-W 2; V-X 5; W-Y 7; X-Y 1; X-Z 3; Y-Z 6"></graph-labor>

::::collapsible{title="Tipp zu a)" id="java-graph-rueckblick-tipp-1"}
Lies nur die Hälfte über der Diagonale. Dort steht jede Kante genau einmal. Es sind acht.
::::

::::collapsible{title="Tipp zu c)" id="java-graph-rueckblick-tipp-2"}
Zuerst wird U gewählt, dann W, dann V. Bei V musst du zweimal hinsehen: 4 auf direktem Weg, aber über W sind es nur 1 + 2.
::::

:::protect{password="java-q-5-g-r-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) U → V (4), W (1)  
V → U (4), W (2), X (5)  
W → U (1), V (2), Y (7)  
X → V (5), Y (1), Z (3)  
Y → W (7), X (1), Z (6)  
Z → X (3), Y (6)

b) Breitensuche: U, V, W, X, Y, Z. Tiefensuche: U, V, W, Y, X, Z.

c) Fertig werden der Reihe nach U, W, V, X, Y, Z.

| | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- |
| Entfernung | 0 | 3 | 1 | 8 | 8 | 11 |
| Vorgänger | – | W | U | V | W | X |

Der kürzeste Weg nach Z ist U – W – V – X – Z mit 11 Kilometern. X und Y haben beide die Entfernung 8. Wählt man Y zuerst, ändert sich am Ergebnis nichts.

:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Ein Fehler im Programm**

Dieser Programmtext wurde für das Buch geschrieben und enthält absichtlich **einen** Denkfehler. Er soll prüfen, ob ein Graph einen Kreis enthält. Vor dem ersten Aufruf sind alle Markierungen gelöscht, `pVorher` ist dann `null`.

```java
boolean hatKreis(Graph pGraph, Vertex pKnoten, Vertex pVorher) {
    pKnoten.setMark(true);
    List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
    nachbarn.toFirst();
    while (nachbarn.hasAccess()) {
        Vertex n = nachbarn.getContent();
        if (n.isMarked()) {
            return true;
        }
        if (hatKreis(pGraph, n, pKnoten)) {
            return true;
        }
        nachbarn.next();
    }
    return false;
}
```

a) Welches Verfahren aus diesem Kapitel steckt dahinter?

b) Spiele das Programm für den Graphen mit der einzigen Kante A–B durch. Was liefert es ab A? Was wäre richtig?

c) Behebe den Fehler. Der Parameter `pVorher` hilft dir.

d) Der Graph ist nicht zusammenhängend. Warum genügt **ein** Aufruf dann nicht?
:::

:::codebude{id="java-graph-rueckblick-kreis" height="680px" dock="Java: Kreise finden"}

```java Main.java
import nrw.*;

void main() {
    Graph kette = new Graph();
    for (String name : new String[]{"A", "B", "C"}) {
        kette.addVertex(new Vertex(name));
    }
    kette.addEdge(new Edge(kette.getVertex("A"), kette.getVertex("B"), 1));
    kette.addEdge(new Edge(kette.getVertex("B"), kette.getVertex("C"), 1));
    Kreissuche suche = new Kreissuche();
    IO.println("Kette hat Kreis: " + suche.hatKreis(kette));

    kette.addEdge(new Edge(kette.getVertex("A"), kette.getVertex("C"), 1));
    IO.println("Dreieck hat Kreis: " + suche.hatKreis(kette));
}
```

```java Kreissuche.java
import nrw.*;

public class Kreissuche {

    /** Prüft, ob es irgendwo im Graphen einen Kreis gibt. */
    public boolean hatKreis(Graph pGraph) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        while (knoten.hasAccess()) {
            if (!knoten.getContent().isMarked()
                    && hatKreis(pGraph, knoten.getContent(), null)) {
                return true;
            }
            knoten.next();
        }
        return false;
    }

    private boolean hatKreis(Graph pGraph, Vertex pKnoten, Vertex pVorher) {
        pKnoten.setMark(true);
        List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            Vertex n = nachbarn.getContent();
            if (n.isMarked()) {
                return true;
            }
            if (hatKreis(pGraph, n, pKnoten)) {
                return true;
            }
            nachbarn.next();
        }
        return false;
    }
}
```

```java KreissucheTest.java hidden
import static org.junit.jupiter.api.Assertions.*;
import nrw.*;
import org.junit.jupiter.api.*;

class KreissucheTest {

    private Kreissuche suche = new Kreissuche();

    private Graph baue(String... pKanten) {
        Graph g = new Graph();
        for (String name : new String[]{"A", "B", "C", "D", "E"}) {
            g.addVertex(new Vertex(name));
        }
        for (String k : pKanten) {
            g.addEdge(new Edge(g.getVertex(k.substring(0, 1)), g.getVertex(k.substring(1, 2)), 1));
        }
        return g;
    }

    @Test @DisplayName("Eine einzelne Kante ist kein Kreis")
    void kante() {
        assertFalse(suche.hatKreis(baue("AB")));
    }

    @Test @DisplayName("Ein Baum hat keinen Kreis")
    void baum() {
        assertFalse(suche.hatKreis(baue("AB", "AC", "CD", "CE")));
    }

    @Test @DisplayName("Dreieck und Viereck haben einen Kreis, ein Baum nicht")
    void kreis() {
        assertTrue(suche.hatKreis(baue("AB", "BC", "AC")));
        assertTrue(suche.hatKreis(baue("AB", "BC", "CD", "AD")));
        assertFalse(suche.hatKreis(baue("AB", "BC", "CD")));
    }

    @Test @DisplayName("Der Kreis darf auch in einem anderen Teil liegen")
    void zweiterTeil() {
        assertTrue(suche.hatKreis(baue("AB", "CD", "DE", "CE")));
        assertFalse(suche.hatKreis(baue("AB", "CD", "DE")));
    }
}
```

:::

::::collapsible{title="Tipp zu b)" id="java-graph-rueckblick-tipp-3"}
Von A geht es zu B. Welche Nachbarn hat B? Sind sie markiert?
::::

:::protect{password="java-q-5-g-r-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die **Tiefensuche**.

b) Das Programm liefert `true`, richtig wäre `false`. B sieht seinen Nachbarn A, der schon markiert ist. Das ist aber nur die Kante, über die man gerade gekommen ist.

c) Der Knoten, von dem man kommt, wird übersprungen:

```java
import nrw.*;

public class Kreissuche {

    /** Prüft, ob es irgendwo im Graphen einen Kreis gibt. */
    public boolean hatKreis(Graph pGraph) {
        pGraph.setAllVertexMarks(false);
        List<Vertex> knoten = pGraph.getVertices();
        knoten.toFirst();
        while (knoten.hasAccess()) {
            if (!knoten.getContent().isMarked()
                    && hatKreis(pGraph, knoten.getContent(), null)) {
                return true;
            }
            knoten.next();
        }
        return false;
    }

    private boolean hatKreis(Graph pGraph, Vertex pKnoten, Vertex pVorher) {
        pKnoten.setMark(true);
        List<Vertex> nachbarn = pGraph.getNeighbours(pKnoten);
        nachbarn.toFirst();
        while (nachbarn.hasAccess()) {
            Vertex n = nachbarn.getContent();
            if (n != pVorher) {
                if (n.isMarked()) {
                    return true;
                }
                if (hatKreis(pGraph, n, pKnoten)) {
                    return true;
                }
            }
            nachbarn.next();
        }
        return false;
    }
}
```

d) Ein Aufruf erreicht nur einen Teil des Graphen. Der Kreis kann in einem anderen Teil liegen. Deshalb startet die öffentliche Methode von jedem noch nicht markierten Knoten aus.

:::

:::snippet{#aufgabe}
**Aufgabe 3 (Standard): Modellieren und beurteilen**

Ein Freizeitpark hat 40 Attraktionen. Zwischen vielen gibt es Fußwege, für jeden ist die Gehzeit bekannt. Eine App soll drei Fragen beantworten:

- Wie komme ich am schnellsten von der Geisterbahn zum Riesenrad?
- Kann ich bei gesperrten Wegen noch jede Attraktion erreichen?
- Welche Attraktionen liegen höchstens zwei Wege von hier entfernt?

a) Beschreibe das Modell: Knoten, Kanten, Richtung, Gewicht.

b) Ordne jeder Frage ein Verfahren zu und begründe.

c) Der Park plant Einbahnwege. Kann die App weiterhin die Klasse `Graph` benutzen?

d) Vergleiche Matrix und Adjazenzliste für diesen Park.
:::

:::protect{password="java-q-5-g-r-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Knoten sind Attraktionen (und bei Bedarf Wegkreuzungen), Kanten sind Fußwege. Der Graph ist ungerichtet und mit der Gehzeit gewichtet.

b) Schnellster Weg: **Dijkstra**, denn es zählt die Summe der Gehzeiten, und Zeiten sind nie negativ. Erreichbarkeit: **Breiten- oder Tiefensuche**, danach prüft man, ob alle Knoten markiert sind. Höchstens zwei Wege: **Breitensuche**, abgebrochen nach dem zweiten Ring.

c) Nein. `Graph` kennt nur ungerichtete Kanten. Nötig ist eine Adjazenzmatrix, eine Adjazenzliste mit gerichteten Kanten oder eine eigene Klasse.

d) Die Matrix hat nur 1600 Felder. Der Speicher ist also bei beiden Darstellungen kein Problem. Die Adjazenzliste ist beim Durchsuchen schneller, wenn jede Attraktion nur wenige Wege hat. Bei 40 Knoten fällt das kaum auf. Beide Entscheidungen sind vertretbar.

:::

:::snippet{#challenge}
**Aufgabe 4: Eine KI auf dem Prüfstand**

Formuliere einen Prompt für die Breitensuche mit der Klasse `Graph`. Welche Angaben sind nötig, damit das Ergebnis zu unserer Bibliothek und unserer Verabredung passt? Wenn deine Lehrkraft einverstanden ist, probiere ihn mit AIS.chat aus.

Zeichne **vorher** im Labor einen eigenen Graphen und bestimme die richtige Reihenfolge. Prüfe damit das Programm. Suche auch gezielt nach Fällen, in denen es scheitern könnte: Insel, Kreis, einzelner Knoten.
:::

---

## Selbsttest

::::multievent{id="java-graph-rueckblick-selbsttest"}

**1. Welche Hilfsstruktur gehört zu welchem Verfahren?**

Breitensuche: {S1{Schlange}} Tiefensuche: {S1{Stapel}} Dijkstra: {S1{Entfernungstabelle}}

{h{Wer wartet, wer liegt oben, wer ist am nächsten?}}
{H{Richtig!}}

**2. Ein ungerichteter Graph hat 5 Knoten, und jeder ist mit jedem verbunden. Wie viele Kanten hat er?**

{z{10}}

{h{Jeder Knoten hat vier Nachbarn. Zähle keine Kante doppelt.}}
{H{Richtig! 5 mal 4 geteilt durch 2.}}

**3. Du suchst die Verbindung mit den wenigsten Umstiegen. Was nimmst du?**

{r1{!Breitensuche}}

{r1{Tiefensuche}}

{r1{Backtracking}}

{h{Welches Verfahren arbeitet Ring für Ring?}}
{H{Richtig!}}

**4. Für welche Graphen darfst du Dijkstra nicht benutzen?**

{r2{für Graphen mit Kreisen}}

{r2{für nicht zusammenhängende Graphen}}

{r2{!für Graphen mit negativen Gewichten}}

{h{Ein fertiger Knoten darf später nicht mehr besser werden.}}
{H{Richtig! Kreise und Inseln sind kein Problem.}}

**5. Welche Aussagen über die Klasse Graph stimmen?** (Mehrfachauswahl)

{c1{!Zwischen zwei Knoten gibt es höchstens eine Kante.}}

{c1{!Die Listen von getNeighbours brauchen vor dem Durchlauf ein toFirst.}}

{c1{Kanten haben eine Richtung.}}

{c1{!Ein Knoten mit einer schon vergebenen ID wird nicht eingefügt.}}

{h{Eine Aussage ist falsch.}}
{H{Richtig! Die Klasse ist für ungerichtete Graphen gemacht.}}

**6. Ein Graph hat 100 Knoten und 150 Kanten. Wie viele Einträge haben alle Adjazenzlisten zusammen?**

{z{300}}

{h{Jede ungerichtete Kante steht bei beiden Enden.}}
{H{Richtig! Die Matrix hätte 10000 Felder.}}

**7. Woran erkennst du nach einer Tiefensuche, dass ein Graph zusammenhängend ist?**

{r3{Der Stapel ist leer.}}

{r3{!Alle Knoten sind markiert.}}

{r3{Es gibt keinen Kreis.}}

{h{Der Stapel ist am Ende immer leer.}}
{H{Richtig!}}

**8. Bei Dijkstra steht für W die Entfernung 12. V wird mit 7 fertig, die Kante V–W hat das Gewicht 4. Was steht jetzt bei W?**

{z{11}}

{h{Vergleiche 7 + 4 mit 12.}}
{H{Richtig! Der Vorgänger von W ist jetzt V.}}

::::
