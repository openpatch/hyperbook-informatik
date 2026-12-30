---
name: Rückblick
index: 5
lang: de
permaid: java-datenstrukturen-rueckblick
---

# Rückblick

Schlange, Stapel und Liste unterscheiden sich nicht darin, **was** sie speichern, sondern darin, **welches Element als Nächstes an die Reihe kommt**: das zuerst kam, das zuletzt kam oder das, das du auswählst. Genau diese Frage musst du bei jeder Anwendung stellen – nicht die nach dem Speicherplatz.

## Das kann ich jetzt

- [ ] Ich kann das **FIFO**-Prinzip der Schlange erklären und ihre Operationen benennen. ([Schlange](./warteschlange/einstieg))
- [ ] Ich kann das **LIFO**-Prinzip des Stapels erklären und seine Operationen benennen. ([Stapel](./stapel/einstieg))
- [ ] Ich kann erklären, wie man mit dem **aktuellen Element** einer Liste arbeitet. ([Liste](./liste/einstieg))
- [ ] Ich kann am Objektdiagramm erläutern, was beim Einfügen und Entfernen mit den Verweisen passiert – auch in den Grenzfällen. ([Schlange](./warteschlange/aufbau-und-funktionsweise), [Stapel](./stapel/aufbau-und-funktionsweise), [Liste](./liste/aufbau-und-funktionsweise))
- [ ] Ich kann **im Sachzusammenhang begründen**, warum eine Struktur passt – und warum eine andere nicht.
- [ ] Ich kann eine **unbekannte Methode** an Beispieldaten nachvollziehen und sagen, was sie im Sachzusammenhang leistet.
- [ ] Ich kann Methoden schreiben, die eine Struktur über ihre **Dokumentation** benutzen – und sie dabei erhalten, wenn das verlangt ist. ([Schlange](./warteschlange/handhabung), [Stapel](./stapel/handhabung), [Liste](./liste/handhabung))
- [ ] Ich kann ein Implementationsdiagramm um neue Anforderungen **erweitern**. ([Implementationsdiagramme](../01-vertiefte-objektorientierung/01-implementationsdiagramme))
- [ ] *(LK)* Ich kann die Operationen einer Struktur selbst implementieren. ([Schlange](./warteschlange/implementierung), [Stapel](./stapel/implementierung), [Liste](./liste/implementierung))

## So fragt das Abitur

Im Abitur stehen Schlange, Stapel und Liste nie für sich allein. Es gibt immer einen **Sachzusammenhang** – eine Fähre, eine Warteliste, Wetterdaten –, ein Implementationsdiagramm und eine Dokumentation der Klassen im Anhang. Die Teilaufgaben folgen fast immer demselben Muster:

| Teil | Was verlangt wird | typischer Operator |
| --- | --- | --- |
| a) | Beziehungen im Diagramm beschreiben, die Wahl der Struktur **im Sachzusammenhang** begründen | beschreiben, begründen |
| b) | eine Methode mit nichtssagendem Namen (`macheEtwas`, `ermittleEtwas`) an Beispieldaten nachvollziehen | analysieren, erläutern |
| c) | eine neue Methode erst als Verfahren entwerfen, dann in Java schreiben | entwickeln, implementieren |
| d) | das Implementationsdiagramm um neue Anforderungen erweitern | modellieren |
| e) | einen Vorschlag eines „Praktikanten“ oder „Mitarbeiters“ bewerten | beurteilen |

:::snippet{#merken}
**Begründen im Sachzusammenhang** heißt: nicht „weil eine Schlange FIFO ist“, sondern „weil die Besucherinnen und Besucher in der Reihenfolge ihrer Ankunft einsteigen sollen und niemand sich vordrängeln darf“. Erst der Bezug auf die Situation bringt die Punkte.

**Beurteilen** heißt: Vor- **und** Nachteile abwägen und am Ende ein eigenes, begründetes Urteil fällen.
:::

Die drei Aufgaben unten sind nach diesem Muster gebaut, die Sachzusammenhänge sind neu. Die Punkte zeigen, wie viel Gewicht ein Teil im Abitur ungefähr hätte. Im Abitur selbst wirst du gesiezt („Begründen Sie …“) – gemeint ist dasselbe.

<!--
Aufgabenformat nach den Abiturprüfungen NRW (Sachzusammenhang, Implementationsdiagramm,
Dokumentation, Teilaufgaben a-e mit Operatoren). Szenarien, Klassen, Methoden und Daten
sind eigens für das Hyperbook entworfen und nicht aus Abituraufgaben übernommen.
Stapel kommen im Abitur seltener vor als Schlange und Liste; Aufgabe 3 d) ist LK-Vertiefung.
-->

---

## Aufgabe 1: Achterbahn mit Expressreihe

:::snippet{#aufgabe}
**Aufgabe 1: Achterbahn mit Expressreihe**

An der Achterbahn eines Freizeitparks gibt es zwei Wartereihen: die normale **Wartereihe** und die **Expressreihe** für Besucherinnen und Besucher mit Expressticket. Wer sich anstellt, kommt hinten in die passende Reihe. Ein Zug hat eine feste Anzahl von Plätzen. Mitfahren darf nur, wer mindestens so groß ist, wie die Achterbahn vorschreibt.

```mermaid
classDiagram
    direction LR
    class Attraktion {
        -mindestgroesse: int
        +Attraktion(pMindestgroesse: int)
        +stelleAn(pBesucher: Besucher)
        +macheEtwas(pZug: Zug)
        +gibPosition(pName: String) int
    }
    class Queue~Besucher~
    class Besucher {
        -name: String
        -groesse: int
        -express: boolean
        +Besucher(pName: String, pGroesse: int, pExpress: boolean)
        +gibName() String
        +gibGroesse() int
        +hatExpress() boolean
    }
    class Zug {
        -plaetze: Besucher[]
        -anzahl: int
        +Zug(pPlaetze: int)
        +istVoll() boolean
        +steigeEin(pBesucher: Besucher)
        +gibAnzahlFahrgaeste() int
    }
    Attraktion --> Queue : -wartereihe
    Attraktion --> Queue : -expressreihe
    Queue --> Besucher : ContentType
    Zug --> Besucher : -plaetze
```

a) Beschreibe die Beziehungen zwischen den Klassen `Attraktion`, `Besucher` und `Zug`. Begründe im Sachzusammenhang, warum die beiden Reihen als Schlange realisiert sind, und erläutere, warum für die Plätze im Zug ein Feld (Array) genügt. *(5 Punkte)*

b) Die Klasse `Attraktion` enthält die folgende Methode.

```java showLineNumbers
public void macheEtwas(Zug pZug) {
    int zaehler = 0;
    while (!pZug.istVoll() && (!expressreihe.isEmpty() || !wartereihe.isEmpty())) {
        Queue<Besucher> reihe = wartereihe;
        if (!expressreihe.isEmpty() && (zaehler < 2 || wartereihe.isEmpty())) {
            reihe = expressreihe;
            zaehler = zaehler + 1;
        } else {
            zaehler = 0;
        }
        Besucher b = reihe.front();
        if (b.gibGroesse() >= mindestgroesse) {
            pZug.steigeEin(b);
        }
        reihe.dequeue();
    }
}
```

Die Mindestgröße beträgt 130 cm, der Zug ist leer und hat **4 Plätze**. Die Reihen sind so belegt (vorne zuerst):

| Expressreihe | Wartereihe |
| --- | --- |
| Ada (150 cm) | Dana (170 cm) |
| Ben (120 cm) | Emil (110 cm) |
| Cem (160 cm) | Finn (140 cm) |
| | Greta (155 cm) |

Analysiere die Methode, indem du sie auf diese Belegung anwendest. Gib an, wer in welcher Reihenfolge im Zug sitzt und wie die beiden Reihen danach belegt sind. Erläutere die Bedeutung der Variablen `zaehler` im Sachzusammenhang und die Aufgabe der Methode insgesamt.

Gib eine Belegung der beiden Reihen an, bei der die Methode endet, obwohl im Zug noch Plätze frei sind, und erläutere, woran das liegt.

Beurteile, ob man Zeile 15 (`reihe.dequeue();`) in den `if`-Block hinter `pZug.steigeEin(b);` verschieben könnte. *(14 Punkte)*

c) Wer in der normalen Wartereihe steht, möchte wissen, an welcher Stelle sie oder er gerade steht. Die Klasse `Attraktion` soll dazu die Methode

```java
public int gibPosition(String pName)
```

erhalten. Sie liefert die Position der Person mit dem Namen `pName` in der Wartereihe (die vorderste Person hat die Position 1) oder `-1`, wenn niemand mit diesem Namen dort steht. Die Wartereihe muss danach **genauso** belegt sein wie vorher.

Entwickle ein Verfahren für die Methode und implementiere sie. Begründe, dass die Reihenfolge in der Wartereihe erhalten bleibt. *(12 Punkte)*

d) Eine Mitarbeiterin schlägt vor, aus der Position die Wartezeit zu berechnen: „Alle drei Minuten fährt ein Zug mit vier Plätzen ab, also wartet man `position / 4 * 3` Minuten.“ Beurteile den Vorschlag mit Blick auf `macheEtwas`. *(5 Punkte)*
:::

::::collapsible{title="Dokumentation der Klassen"}

**Klasse `Attraktion`**

| | |
| --- | --- |
| `Attraktion(int pMindestgroesse)` | Eine Attraktion mit zwei leeren Reihen wird erzeugt. |
| `void stelleAn(Besucher pBesucher)` | Hat `pBesucher` ein Expressticket, kommt er hinten in die Expressreihe, sonst hinten in die Wartereihe. |
| `void macheEtwas(Zug pZug)` | *undokumentiert – siehe b)* |
| `int gibPosition(String pName)` | *siehe c)* |

**Klasse `Besucher`**

| | |
| --- | --- |
| `Besucher(String pName, int pGroesse, boolean pExpress)` | Ein Besucher wird erzeugt. Die Größe wird in Zentimetern angegeben. |
| `String gibName()` | liefert den Namen |
| `int gibGroesse()` | liefert die Größe in Zentimetern |
| `boolean hatExpress()` | liefert `true`, wenn der Besucher ein Expressticket hat |

**Klasse `Zug`**

| | |
| --- | --- |
| `Zug(int pPlaetze)` | Ein leerer Zug mit `pPlaetze` Plätzen wird erzeugt. |
| `boolean istVoll()` | liefert `true`, wenn alle Plätze besetzt sind |
| `void steigeEin(Besucher pBesucher)` | `pBesucher` besetzt den nächsten freien Platz. Ist der Zug voll oder `pBesucher` gleich `null`, geschieht nichts. |
| `int gibAnzahlFahrgaeste()` | liefert die Anzahl der besetzten Plätze |

::::

::::collapsible{title="Tipp zu b)"}

Leg dir eine Tabelle mit den Spalten **Durchlauf**, **zaehler vorher**, **gewählte Reihe**, **b**, **steigt ein?** an und arbeite Zeile für Zeile.

::::

::::collapsible{title="Tipp zu c)"}

Du musst die ganze Wartereihe durchlaufen – auch wenn du die Person schon gefunden hast. Sonst kannst du sie nicht wiederherstellen. Merk dir die Position in einer Variablen und zähle beim Durchlaufen mit.

::::

Arbeite b) zuerst auf Papier. `Main` baut genau die Belegung aus b) auf – führe es erst danach aus, um deine Tabelle zu prüfen. In `Attraktion` schreibst du `gibPosition`; die Tests prüfen sie.

:::codebude{id="rueckblick-achterbahn" height="640px" dock="Java: Achterbahn"}

```java Main.java
void main() {
    Attraktion bahn = new Attraktion(130);
    bahn.stelleAn(new Besucher("Ada", 150, true));
    bahn.stelleAn(new Besucher("Dana", 170, false));
    bahn.stelleAn(new Besucher("Ben", 120, true));
    bahn.stelleAn(new Besucher("Emil", 110, false));
    bahn.stelleAn(new Besucher("Cem", 160, true));
    bahn.stelleAn(new Besucher("Finn", 140, false));
    bahn.stelleAn(new Besucher("Greta", 155, false));

    IO.println("Finn steht an Position " + bahn.gibPosition("Finn"));

    Zug zug = new Zug(4);
    bahn.macheEtwas(zug);
    IO.println("Im Zug:       " + zug.beschreibung());
    IO.println("Expressreihe: " + bahn.beschreibung(true));
    IO.println("Wartereihe:   " + bahn.beschreibung(false));
}
```

```java Attraktion.java
import nrw.Queue;

public class Attraktion {

    private int mindestgroesse;
    private Queue<Besucher> wartereihe;
    private Queue<Besucher> expressreihe;

    public Attraktion(int pMindestgroesse) {
        mindestgroesse = pMindestgroesse;
        wartereihe = new Queue<Besucher>();
        expressreihe = new Queue<Besucher>();
    }

    public void stelleAn(Besucher pBesucher) {
        if (pBesucher.hatExpress()) {
            expressreihe.enqueue(pBesucher);
        } else {
            wartereihe.enqueue(pBesucher);
        }
    }

    public void macheEtwas(Zug pZug) {
        int zaehler = 0;
        while (!pZug.istVoll() && (!expressreihe.isEmpty() || !wartereihe.isEmpty())) {
            Queue<Besucher> reihe = wartereihe;
            if (!expressreihe.isEmpty() && (zaehler < 2 || wartereihe.isEmpty())) {
                reihe = expressreihe;
                zaehler = zaehler + 1;
            } else {
                zaehler = 0;
            }
            Besucher b = reihe.front();
            if (b.gibGroesse() >= mindestgroesse) {
                pZug.steigeEin(b);
            }
            reihe.dequeue();
        }
    }

    public int gibPosition(String pName) {
        return -1; // ersetze diese Zeile
    }

    /** Nur zur Anzeige: die Namen in der Express- oder der Wartereihe. */
    public String beschreibung(boolean pExpress) {
        if (pExpress) {
            return Anzeige.namen(expressreihe);
        }
        return Anzeige.namen(wartereihe);
    }
}
```

```java AttraktionTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class AttraktionTest {

    Attraktion beispiel() {
        Attraktion bahn = new Attraktion(130);
        bahn.stelleAn(new Besucher("Ada", 150, true));
        bahn.stelleAn(new Besucher("Dana", 170, false));
        bahn.stelleAn(new Besucher("Emil", 110, false));
        bahn.stelleAn(new Besucher("Finn", 140, false));
        bahn.stelleAn(new Besucher("Greta", 155, false));
        return bahn;
    }

    @Test
    void testPosition() {
        Attraktion bahn = beispiel();
        assertEquals(1, bahn.gibPosition("Dana"), "Dana steht ganz vorne.");
        assertEquals(3, bahn.gibPosition("Finn"), "Finn steht an dritter Stelle.");
        assertEquals(4, bahn.gibPosition("Greta"), "Greta steht ganz hinten.");
    }

    @Test
    void testNichtGefunden() {
        Attraktion bahn = beispiel();
        assertEquals(-1, bahn.gibPosition("Xaver"), "Xaver steht nicht an.");
        assertEquals(-1, bahn.gibPosition("Ada"), "Ada steht in der Expressreihe, nicht in der Wartereihe.");
        assertEquals(-1, new Attraktion(130).gibPosition("Dana"), "In einer leeren Wartereihe steht niemand.");
    }

    @Test
    void testReihenfolgeBleibt() {
        Attraktion bahn = beispiel();
        bahn.gibPosition("Emil");
        bahn.gibPosition("Xaver");
        assertEquals("Dana, Emil, Finn, Greta", bahn.beschreibung(false), "Die Wartereihe ist danach unveraendert.");
        assertEquals("Ada", bahn.beschreibung(true), "Die Expressreihe bleibt unberuehrt.");
    }
}
```

```java Besucher.java hidden
public class Besucher {

    private String name;
    private int groesse;
    private boolean express;

    public Besucher(String pName, int pGroesse, boolean pExpress) {
        name = pName;
        groesse = pGroesse;
        express = pExpress;
    }

    public String gibName() {
        return name;
    }

    public int gibGroesse() {
        return groesse;
    }

    public boolean hatExpress() {
        return express;
    }
}
```

```java Zug.java hidden
public class Zug {

    private Besucher[] plaetze;
    private int anzahl;

    public Zug(int pPlaetze) {
        plaetze = new Besucher[pPlaetze];
        anzahl = 0;
    }

    public boolean istVoll() {
        return anzahl == plaetze.length;
    }

    public void steigeEin(Besucher pBesucher) {
        if (pBesucher != null && !istVoll()) {
            plaetze[anzahl] = pBesucher;
            anzahl = anzahl + 1;
        }
    }

    public int gibAnzahlFahrgaeste() {
        return anzahl;
    }

    public String beschreibung() {
        String text = "";
        for (int i = 0; i < anzahl; i++) {
            if (i > 0) {
                text = text + ", ";
            }
            text = text + plaetze[i].gibName();
        }
        return text;
    }
}
```

```java Anzeige.java hidden
import nrw.Queue;

public class Anzeige {

    /** Liest die Namen aus und stellt die Schlange danach wieder her. */
    public static String namen(Queue<Besucher> pReihe) {
        Queue<Besucher> hilf = new Queue<Besucher>();
        String text = "";
        while (!pReihe.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + pReihe.front().gibName();
            hilf.enqueue(pReihe.front());
            pReihe.dequeue();
        }
        while (!hilf.isEmpty()) {
            pReihe.enqueue(hilf.front());
            hilf.dequeue();
        }
        return text;
    }
}
```

:::

::::protect{password="java-q-4-r-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Eine `Attraktion` verwaltet zwei Objekte der Klasse `Queue` mit dem Inhaltstyp `Besucher` – die Wartereihe und die Expressreihe. Über sie kennt sie beliebig viele Besucher. Ein `Zug` kennt über das Feld `plaetze` höchstens so viele Besucher, wie er Plätze hat. Die `Attraktion` kennt keinen Zug dauerhaft; sie bekommt ihn in `macheEtwas` nur als Parameter übergeben.

Eine Schlange passt, weil **in der Reihenfolge der Ankunft eingestiegen** wird: Wer sich zuerst angestellt hat, fährt zuerst. Neue Besucher kommen nur hinten dazu, es steigt nur von vorne jemand aus der Reihe – Vordrängeln ist mit der Schnittstelle gar nicht möglich. Wie viele sich anstellen, steht vorher nicht fest; die Schlange wächst dynamisch mit.

Beim Zug dagegen steht die Anzahl der Plätze **fest**, sobald er gebaut ist, und auf einen Platz greift man über seine Nummer zu. Dafür ist ein Feld die natürliche Wahl.

**b)**

| Durchlauf | zaehler vorher | gewählte Reihe | b | steigt ein? | zaehler danach |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | Express | Ada (150) | ja | 1 |
| 2 | 1 | Express | Ben (120) | **nein**, zu klein | 2 |
| 3 | 2 | Warte | Dana (170) | ja | 0 |
| 4 | 0 | Express | Cem (160) | ja | 1 |
| 5 | 1 | Warte (Express leer) | Emil (110) | **nein**, zu klein | 0 |
| 6 | 0 | Warte | Finn (140) | ja | 0 |

Danach ist der Zug voll und die Schleife endet. Im Zug sitzen **Ada, Dana, Cem, Finn**. Die Expressreihe ist **leer**, in der Wartereihe steht nur noch **Greta**. Ben und Emil haben ihre Reihe verlassen, ohne mitzufahren.

`zaehler` zählt, wie viele Besucher **nacheinander aus der Expressreihe** geholt wurden. Ab zwei kommt einmal die Wartereihe dran, dann wird wieder auf 0 gesetzt. So bekommt die Expressreihe **zwei von drei** Plätzen, die Wartereihe geht aber nicht leer aus. Ist eine der Reihen leer, wird aus der anderen nachgefüllt.

Insgesamt **füllt die Methode einen Zug**: abwechselnd zwei aus der Expressreihe, einer aus der Wartereihe, und wer zu klein ist, wird aus der Reihe genommen, ohne einzusteigen.

Die Methode endet mit freien Plätzen, sobald **beide Reihen leer** sind – etwa wenn nur Ada und Dana anstehen, oder wenn genug Personen zu klein sind: Bei Ben und Emil allein bleibt der Zug ganz leer, beide werden abgewiesen. Der Zug fährt also nicht erst, wenn er voll ist, sondern auch, wenn niemand mehr wartet. Im Sachzusammenhang ist das sinnvoll; sonst stünde der Zug bei wenig Andrang beliebig lange.

Das Verschieben ist **nicht** möglich. Ein zu kleiner Besucher würde dann vorne in seiner Reihe stehen bleiben. Bei jedem weiteren Durchlauf würde er erneut geprüft und erneut abgewiesen; steht er in der einzigen nicht leeren Reihe, ändert sich nichts mehr, und die Schleife läuft **endlos**. Wer zu klein ist, muss die Reihe also verlassen – im Sachzusammenhang: Er wird am Einstieg abgewiesen.

**c)** Verfahren: Die Wartereihe wird vollständig in eine Hilfsschlange umgefüllt. Dabei wird mitgezählt, der wievielte Besucher gerade vorne steht. Hat er den gesuchten Namen und ist noch keine Position gefunden, wird die Zählung als Position gemerkt. Danach wird die Hilfsschlange vollständig in die Wartereihe zurückgefüllt.

```java
public int gibPosition(String pName) {
    Queue<Besucher> hilf = new Queue<Besucher>();
    int position = -1;
    int zaehler = 0;
    while (!wartereihe.isEmpty()) {
        zaehler = zaehler + 1;
        Besucher b = wartereihe.front();
        if (position == -1 && b.gibName().equals(pName)) {
            position = zaehler;
        }
        hilf.enqueue(b);
        wartereihe.dequeue();
    }
    while (!hilf.isEmpty()) {
        wartereihe.enqueue(hilf.front());
        hilf.dequeue();
    }
    return position;
}
```

Die Reihenfolge bleibt erhalten, weil **beide** Schlangen nach FIFO arbeiten: Wer zuerst aus der Wartereihe genommen wird, kommt zuerst in die Hilfsschlange, kommt dort zuerst wieder heraus und steht deshalb wieder vorn. Wichtig ist, dass die erste Schleife **nicht** abbricht, wenn die Person gefunden ist – sonst lägen die vorderen Besucher in der Hilfsschlange, die hinteren in der Wartereihe, und das Zurückfüllen würde sie hinten anhängen.

**d)** Der Vorschlag ist nur eine **grobe** Schätzung und zu optimistisch:

- Aus der Wartereihe kommt in jedem Zug nur **einer von drei** Plätzen, solange die Expressreihe nicht leer ist. Mit vier Plätzen pro Zug sind das meist ein bis zwei Personen aus der Wartereihe, nicht vier.
- Zu kleine Besucher vor einem werden abgewiesen, ohne einen Platz zu belegen. Das verkürzt die Wartezeit wieder.
- Wer sich nach einem mit Expressticket anstellt, kommt trotzdem vor einem an die Reihe. Die Wartezeit hängt also von Personen ab, die zum Zeitpunkt der Rechnung noch gar nicht da sind.

Wer eine verlässlichere Angabe will, müsste `macheEtwas` mit dem aktuellen Stand nachspielen – und auch das gilt nur, solange niemand Neues in die Expressreihe kommt. Die Formel ist als Anzeige für die Wartereihe deshalb nur brauchbar, wenn man sie als Mindestwartezeit **ohne** Expressbetrieb kennzeichnet.

::::

---

## Aufgabe 2: Ergebnisliste beim Stadtlauf

:::snippet{#aufgabe}
**Aufgabe 2: Ergebnisliste beim Stadtlauf**

Beim Stadtlauf werden die Ergebnisse elektronisch erfasst. Jede Läuferin und jeder Läufer hat eine eindeutige Startnummer und startet für einen Verein. Die Zeitnahme verwaltet die Ergebnisse in einer Liste, die immer **nach der Laufzeit aufsteigend sortiert** ist: vorne die Schnellsten.

```mermaid
classDiagram
    direction LR
    class Zeitnahme {
        +Zeitnahme()
        +traegeEin(pLaeufer: Laeufer)
        +gibErgebnisse() List~Laeufer~
        +erstelleEtwas() List~String~
        +korrigiereZeit(pStartnummer: int, pNeueZeit: int) boolean
    }
    class List~Laeufer~
    class Laeufer {
        -startnummer: int
        -name: String
        -verein: String
        -zeit: int
        +Laeufer(pStartnummer: int, pName: String, pVerein: String, pZeit: int)
        +gibStartnummer() int
        +gibName() String
        +gibVerein() String
        +gibZeit() int
        +setzeZeit(pZeit: int)
    }
    Zeitnahme --> List : -ergebnisse
    List --> Laeufer : ContentType
```

a) Beschreibe die Beziehungen zwischen den Klassen. Begründe im Sachzusammenhang, warum die Ergebnisse als Liste und nicht als Feld (Array) verwaltet werden. *(5 Punkte)*

b) Die Liste `ergebnisse` enthält nach dem Lauf diese Einträge:

| Platz | Startnummer | Name | Verein | Zeit (s) |
| --- | --- | --- | --- | --- |
| 1 | 17 | Ada | LG Soest | 2310 |
| 2 | 4 | Ben | TV Werl | 2395 |
| 3 | 23 | Cem | LG Soest | 2402 |
| 4 | 9 | Dana | SC Lippstadt | 2450 |
| 5 | 31 | Emil | TV Werl | 2511 |
| 6 | 12 | Finn | SC Lippstadt | 2600 |

In der Klasse `Zeitnahme` findet sich die folgende Methode.

```java showLineNumbers
public List<String> erstelleEtwas() {
    List<String> ergebnis = new List<String>();
    ergebnisse.toFirst();
    while (ergebnisse.hasAccess()) {
        String verein = ergebnisse.getContent().gibVerein();
        boolean gefunden = false;
        ergebnis.toFirst();
        while (ergebnis.hasAccess() && !gefunden) {
            if (ergebnis.getContent().equals(verein)) {
                gefunden = true;
            }
            ergebnis.next();
        }
        if (!gefunden) {
            ergebnis.append(verein);
        }
        ergebnisse.next();
    }
    return ergebnis;
}
```

Analysiere die Methode, indem du für die Beispieldaten die zurückgegebene Liste angibst. Erläutere die Bedeutung der Schleifen ab Zeile 4 und ab Zeile 8 sowie der Variablen `gefunden`.

Erläutere, welche Information die Methode im Sachzusammenhang liefert, und begründe, warum diese Information nur deshalb stimmt, weil `ergebnisse` nach der Zeit sortiert ist. *(12 Punkte)*

c) Bei der Kontrolle der Zeitmessung fällt auf, dass manche Zeiten falsch erfasst wurden – etwa weil ein Chip am Start nicht ausgelöst hat. Die Klasse `Zeitnahme` soll dazu die Methode

```java
public boolean korrigiereZeit(int pStartnummer, int pNeueZeit)
```

erhalten. Sie setzt die Zeit des Läufers mit der Startnummer `pStartnummer` auf `pNeueZeit` und liefert `true`. Gibt es keinen Läufer mit dieser Startnummer, ändert sich nichts und sie liefert `false`. Danach muss `ergebnisse` wieder nach der Zeit sortiert sein.

Erläutere, warum es nicht genügt, den Läufer zu suchen und nur `setzeZeit` aufzurufen. Entwickle ein Verfahren für die Methode, stelle es in geeigneter Form dar und implementiere sie. *(12 Punkte)*

d) Die Zeitnahme soll erweitert werden:

1. Ein Verein soll nicht mehr nur als Name gespeichert werden, sondern mit Name und Ort. Jeder Läufer startet für höchstens einen Verein.
2. Zu einem Verein sollen alle seine Läufer abgefragt werden können.
3. Für jeden Läufer sollen beliebig viele **Zwischenzeiten** gespeichert werden – jeweils der Kilometer und die Zeit bis dahin –, und zwar in der Reihenfolge, in der sie gemessen werden.
4. Die Zeitnahme soll zu einem Verein die durchschnittliche Laufzeit seiner Läufer liefern können.

Modelliere diese Anforderungen als Erweiterung des Implementationsdiagramms. Unveränderte Klassen, Attribute und Methoden musst du nicht erneut angeben. Erläutere, wie du die Anforderungen 2 und 3 umsetzt. *(12 Punkte)*

e) Ein Helfer schlägt vor: „Die Läufer kommen doch in der Reihenfolge ins Ziel, in der sie im Ergebnis stehen. Also reicht eine Schlange: Wer ins Ziel kommt, wird hinten eingereiht.“ Beurteile den Vorschlag. *(5 Punkte)*
:::

::::collapsible{title="Dokumentation der Klasse Zeitnahme"}

| | |
| --- | --- |
| `Zeitnahme()` | Eine Zeitnahme mit leerer Ergebnisliste wird erzeugt. |
| `void traegeEin(Laeufer pLaeufer)` | `pLaeufer` wird so in `ergebnisse` eingefügt, dass die Liste nach der Zeit aufsteigend sortiert bleibt. |
| `List<Laeufer> gibErgebnisse()` | liefert die Liste `ergebnisse` |
| `List<String> erstelleEtwas()` | *undokumentiert – siehe b)* |
| `boolean korrigiereZeit(int pStartnummer, int pNeueZeit)` | *siehe c)* |

Die `gib`-Methoden der Klasse `Laeufer` liefern jeweils das gleichnamige Attribut, `setzeZeit` ändert die Zeit. Zeiten werden in Sekunden angegeben.

::::

::::collapsible{title="Tipp zu c)"}

Du darfst `traegeEin` benutzen. Überlege, in welcher Reihenfolge du Entfernen, Ändern und Einfügen ausführen musst – und was passiert, wenn du den Läufer einfügst, bevor du ihn entfernt hast.

::::

Arbeite b) zuerst auf Papier – `Main` zeigt auch das Ergebnis von `erstelleEtwas`. In `Zeitnahme` schreibst du `korrigiereZeit`; die Tests prüfen sie.

:::codebude{id="rueckblick-stadtlauf" height="640px" dock="Java: Stadtlauf"}

```java Main.java
void main() {
    Zeitnahme z = new Zeitnahme();
    z.traegeEin(new Laeufer(9, "Dana", "SC Lippstadt", 2450));
    z.traegeEin(new Laeufer(17, "Ada", "LG Soest", 2310));
    z.traegeEin(new Laeufer(31, "Emil", "TV Werl", 2511));
    z.traegeEin(new Laeufer(4, "Ben", "TV Werl", 2395));
    z.traegeEin(new Laeufer(12, "Finn", "SC Lippstadt", 2600));
    z.traegeEin(new Laeufer(23, "Cem", "LG Soest", 2402));
    IO.println("Ergebnis:      " + z.beschreibung());
    IO.println("Vereine:       " + z.vereine());

    z.korrigiereZeit(12, 2300);
    IO.println("Korrigiert:    " + z.beschreibung());
    IO.println("Vereine:       " + z.vereine());
}
```

```java Zeitnahme.java
import nrw.List;

public class Zeitnahme {

    private List<Laeufer> ergebnisse;

    public Zeitnahme() {
        ergebnisse = new List<Laeufer>();
    }

    public void traegeEin(Laeufer pLaeufer) {
        ergebnisse.toFirst();
        while (ergebnisse.hasAccess() && ergebnisse.getContent().gibZeit() <= pLaeufer.gibZeit()) {
            ergebnisse.next();
        }
        if (ergebnisse.hasAccess()) {
            ergebnisse.insert(pLaeufer);
        } else {
            ergebnisse.append(pLaeufer);
        }
    }

    public List<Laeufer> gibErgebnisse() {
        return ergebnisse;
    }

    public List<String> erstelleEtwas() {
        List<String> ergebnis = new List<String>();
        ergebnisse.toFirst();
        while (ergebnisse.hasAccess()) {
            String verein = ergebnisse.getContent().gibVerein();
            boolean gefunden = false;
            ergebnis.toFirst();
            while (ergebnis.hasAccess() && !gefunden) {
                if (ergebnis.getContent().equals(verein)) {
                    gefunden = true;
                }
                ergebnis.next();
            }
            if (!gefunden) {
                ergebnis.append(verein);
            }
            ergebnisse.next();
        }
        return ergebnis;
    }

    public boolean korrigiereZeit(int pStartnummer, int pNeueZeit) {
        return false; // ersetze diese Zeile
    }

    /** Nur zur Anzeige: die Namen in der Reihenfolge der Ergebnisliste. */
    public String beschreibung() {
        String text = "";
        ergebnisse.toFirst();
        while (ergebnisse.hasAccess()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + ergebnisse.getContent().gibName();
            ergebnisse.next();
        }
        return text;
    }

    /** Nur zur Anzeige: das Ergebnis von erstelleEtwas als Text. */
    public String vereine() {
        List<String> liste = erstelleEtwas();
        String text = "";
        liste.toFirst();
        while (liste.hasAccess()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + liste.getContent();
            liste.next();
        }
        return text;
    }
}
```

```java ZeitnahmeTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class ZeitnahmeTest {

    Zeitnahme beispiel() {
        Zeitnahme z = new Zeitnahme();
        z.traegeEin(new Laeufer(9, "Dana", "SC Lippstadt", 2450));
        z.traegeEin(new Laeufer(17, "Ada", "LG Soest", 2310));
        z.traegeEin(new Laeufer(31, "Emil", "TV Werl", 2511));
        z.traegeEin(new Laeufer(4, "Ben", "TV Werl", 2395));
        z.traegeEin(new Laeufer(12, "Finn", "SC Lippstadt", 2600));
        z.traegeEin(new Laeufer(23, "Cem", "LG Soest", 2402));
        return z;
    }

    @Test
    void testNachVorne() {
        Zeitnahme z = beispiel();
        assertTrue(z.korrigiereZeit(12, 2300), "Finn gibt es.");
        assertEquals("Finn, Ada, Ben, Cem, Dana, Emil", z.beschreibung(), "Finn ist jetzt der Schnellste.");
    }

    @Test
    void testNachHinten() {
        Zeitnahme z = beispiel();
        assertTrue(z.korrigiereZeit(17, 2500), "Ada gibt es.");
        assertEquals("Ben, Cem, Dana, Ada, Emil, Finn", z.beschreibung(), "Ada rutscht hinter Dana.");
    }

    @Test
    void testZeitWirdGesetzt() {
        Zeitnahme z = beispiel();
        z.korrigiereZeit(9, 2000);
        z.gibErgebnisse().toFirst();
        assertEquals(2000, z.gibErgebnisse().getContent().gibZeit(), "Dana steht vorne und hat die neue Zeit.");
    }

    @Test
    void testUnbekannt() {
        Zeitnahme z = beispiel();
        assertFalse(z.korrigiereZeit(99, 2000), "Startnummer 99 gibt es nicht.");
        assertEquals("Ada, Ben, Cem, Dana, Emil, Finn", z.beschreibung(), "Nichts hat sich geaendert.");
        assertFalse(new Zeitnahme().korrigiereZeit(17, 2000), "In einer leeren Ergebnisliste gibt es niemanden.");
    }
}
```

```java Laeufer.java hidden
public class Laeufer {

    private int startnummer;
    private String name;
    private String verein;
    private int zeit;

    public Laeufer(int pStartnummer, String pName, String pVerein, int pZeit) {
        startnummer = pStartnummer;
        name = pName;
        verein = pVerein;
        zeit = pZeit;
    }

    public int gibStartnummer() {
        return startnummer;
    }

    public String gibName() {
        return name;
    }

    public String gibVerein() {
        return verein;
    }

    public int gibZeit() {
        return zeit;
    }

    public void setzeZeit(int pZeit) {
        zeit = pZeit;
    }
}
```

:::

::::protect{password="java-q-4-r-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Die `Zeitnahme` verwaltet ein Objekt der Klasse `List` mit dem Inhaltstyp `Laeufer` und kennt darüber beliebig viele Läufer. Ein `Laeufer` kennt die Zeitnahme nicht. `erstelleEtwas` erzeugt zusätzlich eine Liste von Zeichenketten, die nur als Rückgabewert vorkommt.

Eine Liste passt, weil die Zahl der Teilnehmenden vorher nicht feststeht – Nachmeldungen am Lauftag sind üblich – und die Liste mit jedem Zieleinlauf wächst. Vor allem wird **mitten hinein** eingefügt (`traegeEin` sortiert nach der Zeit ein) und **aus der Mitte** entfernt (Korrekturen, Disqualifikationen). In einem Feld müsste man dafür jedes Mal alle folgenden Einträge verschieben und vorher eine Größe festlegen.

**b)** Die Methode liefert die Liste **LG Soest, TV Werl, SC Lippstadt**.

Die äußere Schleife ab Zeile 4 durchläuft die Ergebnisse von vorn, also vom Schnellsten zum Langsamsten. Für jeden Läufer sucht die innere Schleife ab Zeile 8 in der neuen Liste, ob sein Verein dort schon steht. `gefunden` merkt sich das Ergebnis der Suche und bricht die innere Schleife ab, sobald der Verein gefunden ist. Nur wenn er noch nicht vorkommt, wird er hinten angehängt. Jeder Verein steht also **genau einmal** in der Liste – an der Stelle, an der er zum ersten Mal auftaucht.

Im Sachzusammenhang ist das eine **Vereinswertung nach dem besten Läufer**: Vorne steht der Verein mit dem schnellsten Läufer, dahinter der Verein, dessen bester Läufer am zweitschnellsten war, und so weiter.

Das stimmt nur, weil `ergebnisse` sortiert ist. Der erste Läufer eines Vereins in der Liste ist dann auch sein **schnellster**. Wäre die Liste etwa nach Startnummern sortiert, stünde ein Verein dort, wo sein Läufer mit der kleinsten Startnummer steht – das sagt nichts über die Leistung.

**c)** Verfahren als Struktogramm:

:::struktolab{fontSize=15}
```
funktion korrigiereZeit(pStartnummer, pNeueZeit):
    ergebnisse.toFirst()
    wiederhole solange ergebnisse.hasAccess() und ergebnisse.getContent().gibStartnummer() != pStartnummer:
        ergebnisse.next()
    falls nicht ergebnisse.hasAccess():
        gib falsch zurück
    l = ergebnisse.getContent()
    ergebnisse.remove()
    l.setzeZeit(pNeueZeit)
    traegeEin(l)
    gib wahr zurück
```
:::

```java
public boolean korrigiereZeit(int pStartnummer, int pNeueZeit) {
    ergebnisse.toFirst();
    while (ergebnisse.hasAccess() && ergebnisse.getContent().gibStartnummer() != pStartnummer) {
        ergebnisse.next();
    }
    if (!ergebnisse.hasAccess()) {
        return false;
    }
    Laeufer l = ergebnisse.getContent();
    ergebnisse.remove();
    l.setzeZeit(pNeueZeit);
    traegeEin(l);
    return true;
}
```

Nur `setzeZeit` aufzurufen genügt nicht: Der Läufer bliebe an seinem alten Platz stehen, obwohl er jetzt schneller oder langsamer ist. Die Liste wäre nicht mehr sortiert – und alles, was sich darauf verlässt, liefert falsche Ergebnisse: `traegeEin` sortiert spätere Läufer falsch ein, `erstelleEtwas` die Vereine.

Deshalb wird der Läufer gesucht, **aus der Liste genommen**, seine Zeit geändert und mit `traegeEin` an der richtigen Stelle wieder eingefügt. Die Reihenfolge ist wichtig: Würde man ihn einfügen, bevor er entfernt ist, stünde dasselbe Objekt zweimal in der Liste. Findet die Suche niemanden, ist am Ende kein Element aktuell, und die Methode bricht mit `false` ab.

Mit den Beispieldaten und `korrigiereZeit(12, 2300)` rückt Finn ganz nach vorn – und `erstelleEtwas` liefert danach **SC Lippstadt, LG Soest, TV Werl**.

**d)** Eine mögliche Erweiterung:

```mermaid
classDiagram
    direction LR
    class Zeitnahme {
        -vereine: List~Verein~
        +gibDurchschnittszeit(pVerein: Verein) double
    }
    class Verein {
        -name: String
        -ort: String
        +Verein(pName: String, pOrt: String)
        +gibName() String
        +gibOrt() String
        +fuegeHinzu(pLaeufer: Laeufer)
        +gibLaeufer() List~Laeufer~
    }
    class Laeufer {
        +Laeufer(pStartnummer: int, pName: String, pVerein: Verein, pZeit: int)
        +gibVerein() Verein
        +fuegeZwischenzeitHinzu(pZwischenzeit: Zwischenzeit)
        +gibZwischenzeiten() List~Zwischenzeit~
    }
    class Zwischenzeit {
        -kilometer: double
        -zeit: int
        +Zwischenzeit(pKilometer: double, pZeit: int)
        +gibKilometer() double
        +gibZeit() int
    }
    Zeitnahme --> Verein : -vereine
    Laeufer --> Verein : -verein
    Verein --> Laeufer : -laeufer
    Laeufer --> Zwischenzeit : -zwischenzeiten
```

1. Die neue Klasse `Verein` speichert Name und Ort. Das Attribut `verein` in `Laeufer` hat jetzt den Typ `Verein` statt `String`; `null` bedeutet „ohne Verein“.
2. Jeder `Verein` verwaltet seine Läufer in einer `List<Laeufer>`. `fuegeHinzu` hängt einen Läufer an, `gibLaeufer` liefert die Liste. Damit gibt es die Beziehung in **beiden** Richtungen: Der Läufer kennt seinen Verein, der Verein seine Läufer.
3. Eine Zwischenzeit ist eine eigene Klasse mit Kilometer und Zeit. Jeder `Laeufer` verwaltet seine Zwischenzeiten in einer `List<Zwischenzeit>`; `fuegeZwischenzeitHinzu` hängt hinten an, also bleibt die Reihenfolge der Messung erhalten. Eine Schlange wäre hier ungeeignet, weil man die Zwischenzeiten **lesen** will, ohne sie zu entfernen.
4. `gibDurchschnittszeit` durchläuft die Läuferliste des Vereins und bildet den Mittelwert der Zeiten.

Andere Lösungen sind möglich – etwa die Zwischenzeiten als Feld, wenn die Messpunkte für alle Läufer dieselben sind. Entscheidend ist, dass jede Anforderung erkennbar umgesetzt und die Wahl der Struktur begründet ist.

**e)** Der Vorschlag ist **abzulehnen**.

- Die Reihenfolge im Ziel ist nicht die Reihenfolge nach der Zeit. Bei großen Läufen wird in **Startwellen** gestartet und die Zeit ab dem eigenen Überqueren der Startlinie gemessen. Wer später ins Ziel kommt, kann trotzdem schneller gewesen sein. Die Liste muss deshalb **mitten hinein** einsortieren können.
- Eine Zeitkorrektur oder Disqualifikation nimmt einen Läufer **aus der Mitte**. Mit einer Schlange müsste man dafür alle Einträge umfüllen.
- Auch zum Lesen – für die Siegerehrung, für `erstelleEtwas` – müsste man die Schlange jedes Mal leeren und wiederherstellen. Die Liste erlaubt einen Durchlauf, ohne etwas zu verändern.

Richtig am Vorschlag ist nur: Kämen die Ergebnisse tatsächlich schon sortiert an und würde nie etwas entfernt, wäre `append` bei einer Liste dasselbe wie `enqueue`. Diese Voraussetzungen sind beim Stadtlauf aber nicht erfüllt.

::::

---

## Aufgabe 3: Rückgängig und Wiederholen

:::snippet{#aufgabe}
**Aufgabe 3: Rückgängig und Wiederholen**

Ein Zeichenprogramm merkt sich jede Aktion des Benutzers, damit sie rückgängig gemacht und danach wiederholt werden kann. Eine Aktion wird hier vereinfacht durch ihren Namen dargestellt, etwa `"Kreis"` oder `"Linie"`.

```java
public class Verlauf {

    private Stack<String> rueckgaengig;
    private Stack<String> wiederholen;

    public Verlauf() {
        rueckgaengig = new Stack<String>();
        wiederholen = new Stack<String>();
    }

    public void fuehreAus(String pAktion) {
        rueckgaengig.push(pAktion);
        while (!wiederholen.isEmpty()) {
            wiederholen.pop();
        }
    }

    public void macheRueckgaengig() {
        if (!rueckgaengig.isEmpty()) {
            wiederholen.push(rueckgaengig.top());
            rueckgaengig.pop();
        }
    }

    public void wiederhole() {
        if (!wiederholen.isEmpty()) {
            rueckgaengig.push(wiederholen.top());
            wiederholen.pop();
        }
    }
}
```

a) Begründe im Sachzusammenhang, warum für beide Verläufe ein Stapel geeignet ist. Erläutere, warum man **zwei** Stapel braucht. *(4 Punkte)*

b) Ein neuer `Verlauf` erhält nacheinander diese Aufrufe:

`fuehreAus("Kreis")`, `fuehreAus("Linie")`, `fuehreAus("Text")`, `macheRueckgaengig()`, `macheRueckgaengig()`, `wiederhole()`, `fuehreAus("Farbe")`, `wiederhole()`

Stelle die Belegung beider Stapel nach jedem Aufruf in einer Tabelle dar. Erläutere, warum `fuehreAus` den Stapel `wiederholen` leert, und was im Sachzusammenhang passieren würde, wenn diese Schleife fehlte. *(8 Punkte)*

c) Damit der Speicher nicht volläuft, sollen nur die **neuesten** `pMax` Aktionen rückgängig gemacht werden können. Die Klasse `Verlauf` soll dazu die Methode

```java
public void begrenze(int pMax)
```

erhalten. Sie entfernt aus `rueckgaengig` alle Aktionen bis auf die `pMax` neuesten. Deren Reihenfolge bleibt erhalten. Enthält der Stapel höchstens `pMax` Aktionen, ändert sich nichts.

Entwirf zuerst ein Struktogramm im Editor und implementiere die Methode dann. *(10 Punkte)*

d) *(LK)* `begrenze` soll nach jedem `fuehreAus` aufgerufen werden. Eine Kollegin meint: „Dann ist ein Stapel die falsche Wahl. Mit einer Liste geht das viel einfacher.“ Beurteile diese Aussage. Geh dabei auf den Aufwand von `begrenze` und auf das Zugriffsprinzip ein. *(6 Punkte)*
:::

:::struktolab{mode="edit" fontSize=15 id="rueckblick-struktogramm-begrenze" dock="Struktogramm: Rückgängig und Wiederholen"}
```
funktion begrenze(pMax):
```
:::

::::collapsible{title="Tipp zu c)"}

An das unterste Element eines Stapels kommst du nur, wenn du alles darüber herunternimmst. Leg die neuesten `pMax` Aktionen auf einen Hilfsstapel, wirf den Rest weg und leg die Aktionen vom Hilfsstapel zurück. Der Hilfsstapel dreht die Reihenfolge um – das zweite Umlegen dreht sie zurück.

::::

:::codebude{id="rueckblick-verlauf" height="640px" dock="Java: Rückgängig und Wiederholen"}

```java Main.java
void main() {
    Verlauf v = new Verlauf();
    v.fuehreAus("Kreis");
    v.fuehreAus("Linie");
    v.fuehreAus("Text");
    v.fuehreAus("Farbe");
    v.fuehreAus("Radierer");
    IO.println("vorher:  " + v.beschreibung());
    v.begrenze(3);
    IO.println("nachher: " + v.beschreibung());
}
```

```java Verlauf.java
import nrw.Stack;

public class Verlauf {

    private Stack<String> rueckgaengig;
    private Stack<String> wiederholen;

    public Verlauf() {
        rueckgaengig = new Stack<String>();
        wiederholen = new Stack<String>();
    }

    public void fuehreAus(String pAktion) {
        rueckgaengig.push(pAktion);
        while (!wiederholen.isEmpty()) {
            wiederholen.pop();
        }
    }

    public void macheRueckgaengig() {
        if (!rueckgaengig.isEmpty()) {
            wiederholen.push(rueckgaengig.top());
            rueckgaengig.pop();
        }
    }

    public void wiederhole() {
        if (!wiederholen.isEmpty()) {
            rueckgaengig.push(wiederholen.top());
            wiederholen.pop();
        }
    }

    public void begrenze(int pMax) {

    }

    /** Nur zur Anzeige: der Stapel rueckgaengig, oben zuerst. Er bleibt unveraendert. */
    public String beschreibung() {
        Stack<String> hilf = new Stack<String>();
        String text = "";
        while (!rueckgaengig.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + rueckgaengig.top();
            hilf.push(rueckgaengig.top());
            rueckgaengig.pop();
        }
        while (!hilf.isEmpty()) {
            rueckgaengig.push(hilf.top());
            hilf.pop();
        }
        return text;
    }
}
```

```java VerlaufTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class VerlaufTest {

    Verlauf fuenf() {
        Verlauf v = new Verlauf();
        v.fuehreAus("A");
        v.fuehreAus("B");
        v.fuehreAus("C");
        v.fuehreAus("D");
        v.fuehreAus("E");
        return v;
    }

    @Test
    void testBegrenzen() {
        Verlauf v = fuenf();
        v.begrenze(3);
        assertEquals("E, D, C", v.beschreibung(), "Die drei neuesten bleiben in ihrer Reihenfolge.");
    }

    @Test
    void testNichtsZuTun() {
        Verlauf v = fuenf();
        v.begrenze(5);
        assertEquals("E, D, C, B, A", v.beschreibung(), "Genau fuenf: nichts aendert sich.");
        v.begrenze(10);
        assertEquals("E, D, C, B, A", v.beschreibung(), "Weniger als pMax: nichts aendert sich.");
    }

    @Test
    void testGrenzfaelle() {
        Verlauf v = fuenf();
        v.begrenze(0);
        assertEquals("", v.beschreibung(), "Bei 0 bleibt nichts uebrig.");
        Verlauf leer = new Verlauf();
        leer.begrenze(3);
        assertEquals("", leer.beschreibung(), "Ein leerer Verlauf bleibt leer.");
    }

    @Test
    void testRueckgaengigDanach() {
        Verlauf v = fuenf();
        v.begrenze(2);
        v.macheRueckgaengig();
        v.macheRueckgaengig();
        v.macheRueckgaengig();
        assertEquals("", v.beschreibung(), "Nur zwei Aktionen konnten rueckgaengig gemacht werden.");
    }
}
```

:::

::::protect{password="java-q-4-r-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Rückgängig gemacht wird immer die Aktion, die **zuletzt** ausgeführt wurde – erst danach die davor. Das ist genau LIFO. Auf die älteren Aktionen braucht man keinen direkten Zugriff, sie kommen erst an die Reihe, wenn alles Neuere zurückgenommen ist. Dasselbe gilt für das Wiederholen: Wiederholt wird zuerst die Aktion, die als letzte rückgängig gemacht wurde.

Zwei Stapel braucht man, weil eine rückgängig gemachte Aktion nicht verloren gehen darf: Sie wandert vom einen auf den anderen Stapel und kann von dort zurückgeholt werden. Ein einziger Stapel könnte nicht unterscheiden, was gerade gilt und was nur zurückgenommen wurde.

**b)** (oben zuerst)

| Aufruf | `rueckgaengig` | `wiederholen` |
| --- | --- | --- |
| `fuehreAus("Kreis")` | Kreis | – |
| `fuehreAus("Linie")` | Linie, Kreis | – |
| `fuehreAus("Text")` | Text, Linie, Kreis | – |
| `macheRueckgaengig()` | Linie, Kreis | Text |
| `macheRueckgaengig()` | Kreis | Linie, Text |
| `wiederhole()` | Linie, Kreis | Text |
| `fuehreAus("Farbe")` | Farbe, Linie, Kreis | – |
| `wiederhole()` | Farbe, Linie, Kreis | – |

Der letzte Aufruf bewirkt nichts, weil `wiederholen` leer ist.

`fuehreAus` leert `wiederholen`, weil mit einer **neuen** Aktion ein neuer Verlauf beginnt. „Text“ wurde auf einem Bild ohne „Farbe“ erstellt. Ohne die Schleife könnte man „Text“ nach „Farbe“ wiederholen und bekäme ein Bild, das es so nie gegeben hat – im schlimmsten Fall bezieht sich die wiederholte Aktion auf ein Objekt, das gar nicht mehr existiert.

**c)** Struktogramm:

:::struktolab{fontSize=15}
```
funktion begrenze(pMax):
    hilf = neuer Stapel
    anzahl = 0
    wiederhole solange nicht rueckgaengig.isEmpty() und anzahl < pMax:
        hilf.push(rueckgaengig.top())
        rueckgaengig.pop()
        anzahl = anzahl + 1
    wiederhole solange nicht rueckgaengig.isEmpty():
        rueckgaengig.pop()
    wiederhole solange nicht hilf.isEmpty():
        rueckgaengig.push(hilf.top())
        hilf.pop()
```
:::

```java
public void begrenze(int pMax) {
    Stack<String> hilf = new Stack<String>();
    int anzahl = 0;
    while (!rueckgaengig.isEmpty() && anzahl < pMax) {
        hilf.push(rueckgaengig.top());
        rueckgaengig.pop();
        anzahl = anzahl + 1;
    }
    while (!rueckgaengig.isEmpty()) {
        rueckgaengig.pop();
    }
    while (!hilf.isEmpty()) {
        rueckgaengig.push(hilf.top());
        hilf.pop();
    }
}
```

Die erste Schleife legt höchstens `pMax` Aktionen um – die neuesten, weil sie oben liegen. Die zweite wirft alle älteren weg. Die dritte legt die geretteten zurück; weil sie dabei ein zweites Mal umgedreht werden, liegen sie in der ursprünglichen Reihenfolge.

**d)** Die Kollegin hat **beim Aufwand recht**, beim Zugriffsprinzip nicht ganz.

- **Aufwand:** `begrenze` muss bei einem Stapel jedes Mal `pMax` Aktionen herunternehmen und wieder auflegen, um an die älteste zu kommen. Wird es nach jedem `fuehreAus` aufgerufen, kostet jede einzelne Aktion etwa `2 · pMax` Operationen – bei `pMax = 100` also rund 200, obwohl nur **ein** Element entfernt werden muss. Mit einer Liste, an deren Ende neue Aktionen angehängt werden, genügt `toFirst()` und `remove()`, um die älteste zu entfernen.
- **Zugriffsprinzip:** Für das Rückgängigmachen selbst bleibt es bei LIFO. Mit einer Liste muss man das von Hand einhalten: `toLast()`, `getContent()`, `remove()`. Die Liste erlaubt aber auch Zugriffe mitten hinein, die hier nie vorkommen dürfen – ein Programmierfehler fällt also nicht mehr durch die Schnittstelle auf.

Fazit: Ohne Begrenzung ist der Stapel die bessere Wahl, weil er genau die benötigten Operationen anbietet. Muss an **beiden** Enden gearbeitet werden – oben hinzufügen und zurücknehmen, unten wegwerfen –, ist die Liste angemessen. Am saubersten ist eine eigene Klasse, die intern eine Liste benutzt, nach außen aber nur `fuehreAus`, `macheRueckgaengig` und `wiederhole` anbietet.

::::

<!--
Rückblick zum Inhaltsfeld Daten und ihre Strukturierung: Schlange, Stapel,
Liste; Operationen dynamischer Datenstrukturen anwenden (I), die passende
Struktur im Sachzusammenhang begründet auswählen (A/M), Implementationsdiagramme
erweitern (M). Aufgabenformat nach den Abiturprüfungen NRW (Teilaufgaben a-e mit
Operatoren beschreiben/begründen, analysieren, entwickeln/implementieren,
modellieren, beurteilen).
-->

---

## Selbsttest

::::multievent

**1. Was bedeutet LIFO?**

{r1{Wer zuerst kommt, geht zuerst.}}

{r1{!Was zuletzt hineinkam, kommt zuerst heraus.}}

{r1{Die Elemente sind sortiert.}}

{r1{Jedes Element kennt seinen Nachfolger.}}

{h{Last in, first out.}}
{H{Richtig – das ist der Stapel.}}

**2. Auf einen leeren Stapel kommen A, B und C. Was liefert danach top?**

{r2{A}}

{r2{B}}

{r2{!C}}

{r2{das lässt sich nicht sagen}}

{h{Das zuletzt Gelegte liegt oben.}}
{H{Richtig.}}

**3. Dieselbe Folge bei einer Schlange. Was liefert danach front?**

{r3{!A}}

{r3{B}}

{r3{C}}

{r3{das lässt sich nicht sagen}}

{h{Wer zuerst kam, geht zuerst.}}
{H{Richtig – dieselben Eingaben, ein anderes Ergebnis.}}

**4. Welche Struktur verwaltet die Rücksprungstellen rekursiver Aufrufe?**

{r4{!ein Stapel}}

{r4{eine Schlange}}

{r4{eine Liste}}

{r4{ein Baum}}

{h{Warum heißt der Absturz bei fehlendem Basisfall Stapelüberlauf?}}
{H{Richtig.}}

**5. Was liefert pop in der Abiturklasse Stack zurück?**

{r5{das entfernte Element}}

{r5{!nichts}}

{r5{die neue Höhe des Stapels}}

{r5{true oder false}}

{h{Zum Lesen gibt es eine eigene Methode.}}
{H{Richtig – deshalb erst top, dann pop.}}

**6. Was muss man prüfen, bevor man mit dem Ergebnis von top weiterarbeitet?**

{r6{ob die Struktur sortiert ist}}

{r6{!ob sie überhaupt ein Element enthält}}

{r6{ob genug Speicher frei ist}}

{r6{nichts}}

{h{Was liefert top auf einem leeren Stapel?}}
{H{Richtig – dafür gibt es isEmpty.}}

**7. Für welche Aufgabe passt eine Liste, aber weder Stapel noch Schlange?**

{r7{die Rückgängig-Funktion}}

{r7{der Druckauftrag}}

{r7{!eine Reihenfolge, in die an beliebiger Stelle eingefügt werden soll}}

{r7{der Aufrufstapel}}

{h{Stapel und Schlange lassen nur an den Enden zu.}}
{H{Richtig.}}

**8. Eine Methode soll eine Schlange durchsuchen und sie danach unverändert lassen. Was ist nötig?**

{r8{Man bricht ab, sobald das Element gefunden ist.}}

{r8{!Man füllt alle Elemente in eine Hilfsschlange um und danach vollständig zurück.}}

{r8{Man benutzt einen Hilfsstapel.}}

{r8{Das ist nicht möglich.}}

{h{Was passiert mit den Elementen, die noch hinter dem gefundenen stehen?}}
{H{Richtig – und zwar auch dann, wenn das Element schon früh gefunden wurde.}}

**9. Eine Aufgabe verlangt: „Begründe im Sachzusammenhang, warum eine Schlange sinnvoll ist.“ Welche Antwort bringt die Punkte?**

{r9{Eine Schlange arbeitet nach dem FIFO-Prinzip.}}

{r9{Eine Schlange ist dynamisch.}}

{r9{!Die Fahrgäste sollen in der Reihenfolge ihrer Ankunft einsteigen, und niemand darf sich vordrängeln.}}

{r9{Eine Schlange ist schneller als eine Liste.}}

{h{Was hat die Antwort mit der Situation zu tun?}}
{H{Richtig – erst der Bezug auf die Situation macht aus einer Definition eine Begründung.}}

::::
