---
name: Rangierbahnhof
index: 1
lang: de
scripts:
  - /wc/oop-rangierbahnhof.js
permaid: java-datenstrukturen-knobel-rangierbahnhof
---

# Rangierbahnhof

Die drei Knobelaufgaben in diesem Abschnitt sind schwerer als die im [Rückblick](../rueckblick). In jeder arbeiten **mehrere Datenstrukturen zusammen**, und du musst öfter selbst entscheiden, wie du vorgehst – oder sogar, wie du modellierst. Plane für jede Aufgabe mehr als eine Stunde ein.

<!--
Knobelaufgaben zum Inhaltsfeld Daten und ihre Strukturierung. Format angelehnt an die Abiturprüfungen NRW
(Sachzusammenhang, Implementationsdiagramm, Teilaufgaben mit Operatoren), Szenarien eigens entworfen.
Rangierbahnhof: Schlange und Stapel kombiniert; Kern ist die Einsicht, wann ein Wagen das Abstellgleis
verlassen darf (Greedy), und das Begründen, warum eine Reihenfolge unmöglich ist (Muster 2-3-1, LK).
-->

---

:::snippet{#aufgabe}
**Aufgabe: Rangierbahnhof**

Ein Güterzug fährt in einen Rangierbahnhof ein. Seine Wagen sind von **1 bis n** durchnummeriert, stehen aber in beliebiger Reihenfolge. Der Zug soll den Bahnhof so verlassen, dass die Wagen in der Reihenfolge **1, 2, …, n** fahren – Wagen 1 vorne –, denn an jedem Zielbahnhof wird der vorderste Wagen abgekoppelt.

Zum Umsortieren gibt es nur ein einziges **Abstellgleis**. Es ist ein Stumpfgleis: Es endet an einem Prellbock, Wagen fahren also an derselben Seite hinein und hinaus. Es gibt genau zwei Rangierschritte:

- **A** – den vordersten Wagen des Einfahrgleises auf das Abstellgleis schieben,
- **Z** – den Wagen, der auf dem Abstellgleis vorne steht, ans Ende des Ausfahrgleises ziehen.

Ein Wagen, der direkt durchfahren soll, nimmt also die Schritte **A Z** hintereinander.

```mermaid
classDiagram
    direction LR
    class Stellwerk {
        +Stellwerk()
        +fahreEin(pWagen: Wagen)
        +rangiere() boolean
    }
    class Queue~Wagen~
    class Stack~Wagen~
    class Wagen {
        -nummer: int
        -ladung: String
        +Wagen(pNummer: int, pLadung: String)
        +gibNummer() int
        +gibLadung() String
    }
    Stellwerk --> Queue : -einfahrt
    Stellwerk --> Stack : -abstellgleis
    Stellwerk --> Queue : -ausfahrt
    Queue --> Wagen : ContentType
    Stack --> Wagen : ContentType
```

a) Begründe im Sachzusammenhang, warum das Einfahr- und das Ausfahrgleis als Schlange, das Abstellgleis aber als Stapel modelliert sind. *(4 Punkte)*

b) Auf dem Einfahrgleis stehen die Wagen **3, 1, 2, 5, 4** (vorne zuerst).

Gib eine Folge von Rangierschritten an, mit der der Zug richtig sortiert ausfährt, und stelle die Belegung aller drei Gleise nach jedem **Z** in einer Tabelle dar.

Zeige, dass sich der Zug **2, 3, 1** nicht sortieren lässt, und erläutere, woran es liegt. *(8 Punkte)*

c) Die Methode

```java
public boolean rangiere()
```

soll den Zug mit den Schritten **A** und **Z** vom Einfahrgleis auf das Ausfahrgleis bringen, sodass die Wagen dort in der Reihenfolge 1, 2, …, n stehen, und dann `true` liefern. Ist das nicht möglich, liefert sie `false`; wie die Gleise danach belegt sind, ist dann egal. Die Anzahl n der Wagen ist vorher nicht bekannt.

Erläutere, wann ein Wagen das Abstellgleis verlassen **muss** und wann er dort **bleiben muss**. Entwickle daraus ein Verfahren, stelle es in geeigneter Form dar und implementiere die Methode. *(12 Punkte)*

d) 🧠 *(LK)* Begründe allgemein: Wenn auf dem Einfahrgleis irgendwo ein Wagen x vor einem Wagen y steht und danach ein Wagen z folgt, mit **z < x < y**, dann lässt sich der Zug nicht sortieren. *(5 Punkte)*

e) Ein Mitarbeiter schlägt vor: „Wir bauen ein **zweites** Abstellgleis daneben. Dann lässt sich jeder Zug sortieren.“ Beurteile den Vorschlag. *(5 Punkte)*
:::

**Zum Ausprobieren:** Rangiere den Zug aus b) mit den Knöpfen **A** und **Z**. Unten kannst du eigene Züge eingeben – etwa 2, 3, 1 oder die Züge, die du für d) und e) brauchst.

<oop-rangierbahnhof zug="3,1,2,5,4" eigene></oop-rangierbahnhof>

::::collapsible{title="Dokumentation der Klassen"}

**Klasse `Stellwerk`**

| | |
| --- | --- |
| `Stellwerk()` | Ein Stellwerk mit drei leeren Gleisen wird erzeugt. |
| `void fahreEin(Wagen pWagen)` | `pWagen` wird hinten an den Zug auf dem Einfahrgleis gekoppelt. |
| `boolean rangiere()` | *siehe c)* |

**Klasse `Wagen`**

| | |
| --- | --- |
| `Wagen(int pNummer, String pLadung)` | Ein Wagen wird erzeugt. |
| `int gibNummer()` | liefert die Nummer des Wagens |
| `String gibLadung()` | liefert die Ladung, etwa `"Holz"` |

::::

::::collapsible{title="Tipp zu c)"}

Merk dir in einer Variablen die Nummer des Wagens, der als **nächster** aufs Ausfahrgleis muss. Am Anfang ist das 1. Ein Wagen, der vorne auf dem Abstellgleis steht und diese Nummer trägt, kann sofort weiter. Jeder andere Wagen muss warten – und jeder Wagen vom Einfahrgleis muss sowieso zuerst aufs Abstellgleis.

Wann weißt du sicher, dass es nicht klappt?

::::

Arbeite b) zuerst auf Papier. In `Stellwerk` schreibst du `rangiere`; `Main` zeigt dir die Gleise vorher und nachher, die Tests prüfen die Methode an weiteren Zügen.

:::onlineide{libraries="nrw" height="640px" speed="1000000" id="knobel-rangierbahnhof" dock="Java: Rangierbahnhof"}

```java Main.java
void main() {
    Stellwerk stellwerk = new Stellwerk();
    stellwerk.fahreEin(new Wagen(3, "Holz"));
    stellwerk.fahreEin(new Wagen(1, "Kohle"));
    stellwerk.fahreEin(new Wagen(2, "Stahl"));
    stellwerk.fahreEin(new Wagen(5, "Getreide"));
    stellwerk.fahreEin(new Wagen(4, "Autos"));
    IO.println("vorher:  " + stellwerk.beschreibung());
    IO.println("rangiert: " + stellwerk.rangiere());
    IO.println("nachher: " + stellwerk.beschreibung());
}
```

```java Stellwerk.java
public class Stellwerk {

    private Queue<Wagen> einfahrt;
    private Stack<Wagen> abstellgleis;
    private Queue<Wagen> ausfahrt;

    public Stellwerk() {
        einfahrt = new Queue<Wagen>();
        abstellgleis = new Stack<Wagen>();
        ausfahrt = new Queue<Wagen>();
    }

    public void fahreEin(Wagen pWagen) {
        einfahrt.enqueue(pWagen);
    }

    public boolean rangiere() {
        return false; // ersetze diese Zeile
    }

    /** Nur zur Anzeige: die Wagennummern auf allen drei Gleisen. Die Gleise bleiben unveraendert. */
    public String beschreibung() {
        return "Einfahrt: " + Anzeige.nummern(einfahrt)
            + " | Abstellgleis: " + Anzeige.nummern(abstellgleis)
            + " | Ausfahrt: " + Anzeige.nummern(ausfahrt);
    }

    /** Nur zur Anzeige: die Wagennummern auf dem Ausfahrgleis, vorne zuerst. */
    public String gibAusfahrt() {
        return Anzeige.nummern(ausfahrt);
    }
}
```

```java StellwerkTest.java
@Test
class StellwerkTest {

    Stellwerk zug(int[] pNummern) {
        Stellwerk s = new Stellwerk();
        for (int i = 0; i < pNummern.length; i++) {
            s.fahreEin(new Wagen(pNummern[i], "Holz"));
        }
        return s;
    }

    @Test
    void testBeispiel() {
        Stellwerk s = zug(new int[] {3, 1, 2, 5, 4});
        assertTrue(s.rangiere(), "3, 1, 2, 5, 4 laesst sich sortieren.");
        assertEquals("1, 2, 3, 4, 5", s.gibAusfahrt(), "Auf dem Ausfahrgleis stehen die Wagen sortiert.");
    }

    @Test
    void testSchonSortiertUndUmgekehrt() {
        Stellwerk s = zug(new int[] {1, 2, 3});
        assertTrue(s.rangiere(), "Ein sortierter Zug faehrt einfach durch.");
        assertEquals("1, 2, 3", s.gibAusfahrt(), "Die Reihenfolge bleibt.");
        s = zug(new int[] {3, 2, 1});
        assertTrue(s.rangiere(), "3, 2, 1 laesst sich sortieren.");
        assertEquals("1, 2, 3", s.gibAusfahrt(), "Das Abstellgleis dreht die Reihenfolge um.");
    }

    @Test
    void testLaengererZug() {
        Stellwerk s = zug(new int[] {4, 1, 3, 2, 6, 5});
        assertTrue(s.rangiere(), "4, 1, 3, 2, 6, 5 laesst sich sortieren.");
        assertEquals("1, 2, 3, 4, 5, 6", s.gibAusfahrt(), "Auf dem Ausfahrgleis stehen die Wagen sortiert.");
    }

    @Test
    void testUnmoeglich() {
        assertFalse(zug(new int[] {2, 3, 1}).rangiere(), "2, 3, 1 laesst sich nicht sortieren.");
        assertFalse(zug(new int[] {2, 4, 1, 3}).rangiere(), "2, 4, 1, 3 laesst sich nicht sortieren.");
    }

    @Test
    void testLeererZug() {
        Stellwerk s = new Stellwerk();
        assertTrue(s.rangiere(), "Ohne Wagen gibt es nichts zu tun.");
        assertEquals("", s.gibAusfahrt(), "Das Ausfahrgleis bleibt leer.");
    }
}
```

```java Wagen.java hidden
public class Wagen {

    private int nummer;
    private String ladung;

    public Wagen(int pNummer, String pLadung) {
        nummer = pNummer;
        ladung = pLadung;
    }

    public int gibNummer() {
        return nummer;
    }

    public String gibLadung() {
        return ladung;
    }
}
```

```java Anzeige.java hidden
public class Anzeige {

    /** Liest die Nummern aus und stellt die Schlange danach wieder her. */
    public static String nummern(Queue<Wagen> pGleis) {
        Queue<Wagen> hilf = new Queue<Wagen>();
        String text = "";
        while (!pGleis.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + pGleis.front().gibNummer();
            hilf.enqueue(pGleis.front());
            pGleis.dequeue();
        }
        while (!hilf.isEmpty()) {
            pGleis.enqueue(hilf.front());
            hilf.dequeue();
        }
        return text;
    }

    /** Liest die Nummern aus (vorne zuerst) und stellt den Stapel danach wieder her. */
    public static String nummern(Stack<Wagen> pGleis) {
        Stack<Wagen> hilf = new Stack<Wagen>();
        String text = "";
        while (!pGleis.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + pGleis.top().gibNummer();
            hilf.push(pGleis.top());
            pGleis.pop();
        }
        while (!hilf.isEmpty()) {
            pGleis.push(hilf.top());
            hilf.pop();
        }
        return text;
    }
}
```

:::

::::protect{password="java-q-4-k-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Auf dem **Einfahrgleis** kommen die Wagen in der Reihenfolge an, in der sie gekoppelt sind; der Rangierer kann immer nur den vordersten abziehen. Auf dem **Ausfahrgleis** wird jeder Wagen hinten angehängt, und am Ziel wird der vorderste zuerst abgekoppelt. Beide Gleise werden also an einem Ende befüllt und am anderen geleert – das ist eine Schlange.

Das **Abstellgleis** ist ein Stumpfgleis. Ein Wagen kann es nur an der Seite verlassen, an der er hineingefahren ist, und dort steht immer der zuletzt hineingeschobene. An einen Wagen weiter hinten kommt man erst, wenn alle davor wieder herausgezogen sind – das ist ein Stapel.

**b)** Eine mögliche Folge: **A A Z A Z Z A A Z Z** – Wagen 3 wird abgestellt, 1 fährt durch, 2 fährt durch, danach kann 3 folgen; 5 wird abgestellt, 4 fährt durch, dann folgt 5. In der Tabelle steht das Abstellgleis mit dem vorderen Wagen zuerst.

| nach dem Schritt | Einfahrgleis | Abstellgleis | Ausfahrgleis |
| --- | --- | --- | --- |
| A A Z | 2, 5, 4 | 3 | 1 |
| A Z | 5, 4 | 3 | 1, 2 |
| Z | 5, 4 | – | 1, 2, 3 |
| A A Z | – | 5 | 1, 2, 3, 4 |
| Z | – | – | 1, 2, 3, 4, 5 |

Beim Zug **2, 3, 1** muss Wagen 1 zuerst hinaus, steht aber ganz hinten. Wagen 2 und 3 müssen also beide aufs Abstellgleis, und zwar in der Reihenfolge, in der sie ankommen: erst 2, dann 3. Danach steht 3 **vor** 2 auf dem Abstellgleis. Nachdem 1 durchgefahren ist, wird 2 gebraucht – Wagen 3 versperrt aber den Weg, und aufs Ausfahrgleis darf er noch nicht. Es gibt keinen erlaubten Schritt mehr.

**c)** Ein Wagen **muss** das Abstellgleis verlassen, sobald er vorne steht und als nächster gebraucht wird – es gibt keinen Grund zu warten, und ein später abgestellter Wagen würde ihn nur zuparken. Er **muss bleiben**, solange er nicht der nächste ist: Er darf nicht zu früh aufs Ausfahrgleis. Daraus folgt ein Verfahren ohne jede Wahl: Jeder Wagen vom Einfahrgleis kommt aufs Abstellgleis; danach werden so lange Wagen vom Abstellgleis aufs Ausfahrgleis gezogen, wie der vordere der nächste gesuchte ist. Ist das Einfahrgleis leer und steht noch etwas auf dem Abstellgleis, versperrt dort ein Wagen einen kleineren – es ist unmöglich.

:::struktolab{fontSize=15}
```
funktion rangiere():
    naechster = 1
    wiederhole solange nicht einfahrt.isEmpty():
        abstellgleis.push(einfahrt.front())
        einfahrt.dequeue()
        wiederhole solange nicht abstellgleis.isEmpty() und abstellgleis.top().gibNummer() == naechster:
            ausfahrt.enqueue(abstellgleis.top())
            abstellgleis.pop()
            naechster = naechster + 1
    gib abstellgleis.isEmpty() zurück
```
:::

```java
public boolean rangiere() {
    int naechster = 1;
    while (!einfahrt.isEmpty()) {
        abstellgleis.push(einfahrt.front());
        einfahrt.dequeue();
        while (!abstellgleis.isEmpty() && abstellgleis.top().gibNummer() == naechster) {
            ausfahrt.enqueue(abstellgleis.top());
            abstellgleis.pop();
            naechster = naechster + 1;
        }
    }
    return abstellgleis.isEmpty();
}
```

Die innere Bedingung prüft zuerst `isEmpty()`: Auf einem leeren Stapel liefert `top()` den Wert `null`, und `gibNummer()` würde abstürzen. Die Anzahl n braucht die Methode nicht – sie ist fertig, wenn das Einfahrgleis leer ist.

**d)** Wagen x kommt vor z, muss aber nach z hinaus (z < x). Also muss x aufs Abstellgleis und dort warten, bis z durch ist. Wagen y kommt nach x, aber ebenfalls vor z, und muss auch nach z hinaus (z < y). Also steht y ebenfalls auf dem Abstellgleis, und zwar **vor** x, weil er später hineingeschoben wurde. Nachdem z durch ist, wird x vor y gebraucht (x < y), y versperrt aber den Weg und darf noch nicht hinaus. Daran ändern auch andere Wagen nichts: Sie können y nur weiter zuparken. Der Zug lässt sich also nicht sortieren.

*(Umgekehrt gilt auch: Fehlt dieses Muster, klappt das Verfahren aus c) – das musst du nicht zeigen.)*

**e)** Der Vorschlag ist **zu optimistisch**, verbessert aber die Lage.

- **Vorteil:** Manche Züge, die vorher unmöglich waren, gehen jetzt. Bei 2, 3, 1 stellt man 2 auf Gleis I und 3 auf Gleis II; danach fahren 1, 2 und 3 nacheinander aus.
- **Gegenbeispiel:** Beim Zug **2, 3, 4, 1** müssen 2, 3 und 4 alle warten, bis 1 durch ist. Drei Wagen auf zwei Gleisen – auf einem Gleis stehen also zwei davon. Sie kommen in aufsteigender Reihenfolge an, also steht der größere vorne und versperrt den kleineren, der früher gebraucht wird. Es geht nicht.
- **Verallgemeinerung:** Mit k Abstellgleisen scheitert auf dieselbe Weise der Zug 2, 3, …, k + 2, 1. Solange es nur die Schritte A und Z gibt, sortiert also kein Gleisfeld **jeden** Zug.
- **Aber:** Darf die Lok Wagen auch **von einem Abstellgleis auf das andere** umsetzen, reichen zwei Gleise für jeden Zug – man kann dann jeden versperrenden Wagen beiseiteräumen. Das kostet allerdings viele zusätzliche Rangierfahrten.

Fazit: Ein zweites Gleis lohnt sich, wenn sonst viele Züge scheitern würden. „Jeder Zug“ stimmt aber nur, wenn zusätzlich zwischen den Abstellgleisen umgesetzt wird – und dann steigt der Aufwand deutlich. Der Mitarbeiter muss also sagen, welche Rangierschritte er erlauben will.

::::
