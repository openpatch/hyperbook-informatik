---
name: Kartenspiel reihum
index: 3
lang: de
scripts:
  - /wc/oop-kartenspiel.js
permaid: java-datenstrukturen-knobel-kartenspiel
---

# Kartenspiel reihum

In dieser Aufgabe kommen alle drei Strukturen vor: eine Schlange, zwei Stapel und eine Liste in jedem Spieler-Objekt. Achte beim Nachvollziehen darauf, **welche** Struktur sich gerade ändert.

<!--
Knobelaufgabe: Schlange, Stapel und Liste in einem Sachzusammenhang. b) Analyse einer Methode, die alle
drei benutzt; c) Stapel umschichten; d) Schlange mit Hilfsstapel umkehren und danach rotieren (die
eigentliche Knobelei); e) Beurteilen einer Liste mit Richtungsvariable - NRW-List hat kein previous.
Kartenregeln (gleiche Farbe oder gleicher Wert) sind die eines traditionellen Ablegespiels.
-->

---

:::snippet{#aufgabe}
**Aufgabe: Kartenspiel reihum**

Für ein Ablegespiel soll eine Software entstehen. Die Spielerinnen und Spieler sitzen im Kreis und sind reihum am Zug. Jede Karte hat eine **Farbe** und einen **Wert**. Offen liegt ein **Ablagestapel**, von dem nur die oberste Karte zu sehen ist. Wer am Zug ist, darf eine Karte aus der Hand ablegen, wenn sie in Farbe **oder** Wert zur obersten Karte passt. Wer nicht kann, zieht eine Karte vom verdeckten **Nachziehstapel**. Eine abgelegte **7** kehrt die Spielrichtung um.

```mermaid
classDiagram
    direction LR
    class Spiel {
        +Spiel()
        +setzeHinzu(pSpieler: Spieler)
        +legeAufNachziehstapel(pKarte: Karte)
        +legeAufAblagestapel(pKarte: Karte)
        +ziehe() Karte
        +macheEtwas()
        +mischeNach()
        +kehreUm()
    }
    class Queue~Spieler~
    class Stack~Karte~
    class Spieler {
        -name: String
        +Spieler(pName: String)
        +gibName() String
        +gibHand() List~Karte~
    }
    class List~Karte~
    class Karte {
        -farbe: String
        -wert: int
        +Karte(pFarbe: String, pWert: int)
        +gibFarbe() String
        +gibWert() int
    }
    Spiel --> Queue : -reihe
    Spiel --> Stack : -nachziehstapel
    Spiel --> Stack : -ablagestapel
    Queue --> Spieler : ContentType
    Stack --> Karte : ContentType
    Spieler --> List : -hand
    List --> Karte : ContentType
```

In der Schlange `reihe` steht vorne, wer am Zug ist.

a) Begründe im Sachzusammenhang, warum für die beiden Kartenstapel ein Stapel, für die Hand aber eine Liste gewählt wurde. Erläutere, wie die Schlange `reihe` das Spielen **im Kreis** abbildet, obwohl eine Schlange zwei Enden hat.

b) Die Klasse `Spiel` enthält die folgende Methode.

```java showLineNumbers
public void macheEtwas() {
    Spieler s = reihe.front();
    List<Karte> hand = s.gibHand();
    Karte oben = ablagestapel.top();
    boolean gelegt = false;
    hand.toFirst();
    while (hand.hasAccess() && !gelegt) {
        Karte k = hand.getContent();
        if (k.gibFarbe().equals(oben.gibFarbe()) || k.gibWert() == oben.gibWert()) {
            ablagestapel.push(k);
            hand.remove();
            gelegt = true;
        } else {
            hand.next();
        }
    }
    if (!gelegt) {
        hand.append(ziehe());
    }
    reihe.dequeue();
    reihe.enqueue(s);
    if (gelegt && ablagestapel.top().gibWert() == 7) {
        kehreUm();
    }
}
```

Zu Beginn ist die Lage so:

| | |
| --- | --- |
| `reihe` (vorne zuerst) | Ada, Ben, Cem |
| Ablagestapel | rot 5 |
| Nachziehstapel | gelb 1 |
| Hand von Ada | grün 3, blau 5, rot 7 |
| Hand von Ben | rot 2, grün 9 |
| Hand von Cem | blau 7, gelb 5 |

Die Methode wird **viermal** aufgerufen. Analysiere sie, indem du nach jedem Aufruf die Reihe, beide Stapel und die geänderte Hand angibst. Benutze für `ziehe`, `mischeNach` und `kehreUm` die Dokumentation.

Erläutere die Aufgabe der Methode im Sachzusammenhang. Ada hätte im ersten Zug auch rot 7 legen dürfen – erläutere, nach welcher Regel die Methode die Karte auswählt.

Erläutere, warum `kehreUm()` erst **nach** den Zeilen 20 und 21 aufgerufen wird.

c) Implementiere die Methode `mischeNach()` nach ihrer Dokumentation. Begründe, dass danach die **zuerst** abgelegte Karte oben auf dem Nachziehstapel liegt.

d) Die Reihe ist **Ben, Cem, Dila, Ada**, und Ada hat gerade eine 7 abgelegt. Gib an, wie die Reihe nach `kehreUm()` aussehen muss, und begründe es mit der Sitzordnung im Kreis.

Entwickle ein Verfahren für `kehreUm()`, das mit **einem Hilfsstapel** auskommt, und implementiere die Methode. Erläutere, warum das Umfüllen über den Stapel allein noch nicht genügt.

e) Ein Mitspieler schlägt vor: „Die Sitzordnung ändert sich doch nie. Speichert die Spieler in einer **Liste** und merkt euch in einer Variablen `imUhrzeigersinn`, in welche Richtung gespielt wird. Dann muss `kehreUm` nur die Variable umschalten.“

Beurteile den Vorschlag. Geh dabei auf die Methoden der Klasse `List` ein.
:::

**Zum Ausprobieren:** Hier liegt die Lage aus b) auf dem Tisch. Spiel ein paar Züge und beobachte rechts, wie sich die Schlange `reihe` und die Stapel verändern – besonders nach einer 7 und wenn der Nachziehstapel leer ist. Anders als `macheEtwas` darfst du hier jede passende Karte wählen.

<oop-kartenspiel></oop-kartenspiel>

::::collapsible{title="Dokumentation der Klassen"}

**Klasse `Spiel`**

| | |
| --- | --- |
| `Spiel()` | Ein Spiel mit leerer Reihe und zwei leeren Stapeln wird erzeugt. |
| `void setzeHinzu(Spieler pSpieler)` | `pSpieler` wird hinten in die Reihe gesetzt. |
| `void legeAufNachziehstapel(Karte pKarte)`, `void legeAufAblagestapel(Karte pKarte)` | legt `pKarte` oben auf den jeweiligen Stapel |
| `Karte ziehe()` | Ist der Nachziehstapel leer, wird zuerst `mischeNach()` aufgerufen. Danach wird die oberste Karte des Nachziehstapels entfernt und geliefert. Ist er immer noch leer, wird `null` geliefert. |
| `void macheEtwas()` | *undokumentiert – siehe b)* |
| `void mischeNach()` | Alle Karten des Ablagestapels **außer der obersten** kommen auf den Nachziehstapel, indem sie einzeln von oben heruntergenommen und dort aufgelegt werden. Die oberste Karte bleibt als einzige auf dem Ablagestapel liegen. Ist der Ablagestapel leer, geschieht nichts. Voraussetzung: Der Nachziehstapel ist leer. |
| `void kehreUm()` | Die Spielrichtung wird umgekehrt. Voraussetzung: Wer zuletzt am Zug war, steht hinten in der Reihe. Er bleibt hinten, die anderen stehen danach in umgekehrter Reihenfolge davor. |

**Klasse `Spieler`**

| | |
| --- | --- |
| `Spieler(String pName)` | Ein Spieler mit leerer Hand wird erzeugt. |
| `String gibName()` | liefert den Namen |
| `List<Karte> gibHand()` | liefert die Liste der Handkarten (keine Kopie) |

Die `gib`-Methoden der Klasse `Karte` liefern das gleichnamige Attribut.

::::

::::collapsible{title="Tipp zu d)"}

Was passiert, wenn du **alle** Spieler aus der Reihe auf einen Stapel legst und dann zurück in die Reihe holst? Vergleiche das Ergebnis mit dem, was herauskommen soll. Welcher eine Schritt fehlt noch?

::::

`Main` spielt genau die Lage aus b) durch und gibt nach jedem Aufruf alles aus. Vollständig stimmt die Ausgabe erst, wenn `mischeNach` und `kehreUm` fertig sind. Die Tests prüfen diese beiden Methoden.

:::codebude{id="knobel-kartenspiel" height="640px" dock="Java: Kartenspiel"}

```java Main.java
void main() {
    Spiel spiel = new Spiel();
    Spieler ada = new Spieler("Ada");
    Spieler ben = new Spieler("Ben");
    Spieler cem = new Spieler("Cem");
    ada.gibHand().append(new Karte("gruen", 3));
    ada.gibHand().append(new Karte("blau", 5));
    ada.gibHand().append(new Karte("rot", 7));
    ben.gibHand().append(new Karte("rot", 2));
    ben.gibHand().append(new Karte("gruen", 9));
    cem.gibHand().append(new Karte("blau", 7));
    cem.gibHand().append(new Karte("gelb", 5));
    spiel.setzeHinzu(ada);
    spiel.setzeHinzu(ben);
    spiel.setzeHinzu(cem);
    spiel.legeAufNachziehstapel(new Karte("gelb", 1));
    spiel.legeAufAblagestapel(new Karte("rot", 5));

    for (int i = 1; i <= 4; i++) {
        spiel.macheEtwas();
        IO.println("nach Aufruf " + i + ":");
        IO.println("  Reihe:          " + spiel.gibReihe());
        IO.println("  Ablagestapel:   " + spiel.gibAblagestapel());
        IO.println("  Nachziehstapel: " + spiel.gibNachziehstapel());
        IO.println("  Ada: " + Anzeige.hand(ada) + " | Ben: " + Anzeige.hand(ben) + " | Cem: " + Anzeige.hand(cem));
    }
}
```

```java Spiel.java
import nrw.List;
import nrw.Queue;
import nrw.Stack;

public class Spiel {

    private Queue<Spieler> reihe;
    private Stack<Karte> nachziehstapel;
    private Stack<Karte> ablagestapel;

    public Spiel() {
        reihe = new Queue<Spieler>();
        nachziehstapel = new Stack<Karte>();
        ablagestapel = new Stack<Karte>();
    }

    public void setzeHinzu(Spieler pSpieler) {
        reihe.enqueue(pSpieler);
    }

    public void legeAufNachziehstapel(Karte pKarte) {
        nachziehstapel.push(pKarte);
    }

    public void legeAufAblagestapel(Karte pKarte) {
        ablagestapel.push(pKarte);
    }

    public Karte ziehe() {
        if (nachziehstapel.isEmpty()) {
            mischeNach();
        }
        Karte k = nachziehstapel.top();
        nachziehstapel.pop();
        return k;
    }

    public void macheEtwas() {
        Spieler s = reihe.front();
        List<Karte> hand = s.gibHand();
        Karte oben = ablagestapel.top();
        boolean gelegt = false;
        hand.toFirst();
        while (hand.hasAccess() && !gelegt) {
            Karte k = hand.getContent();
            if (k.gibFarbe().equals(oben.gibFarbe()) || k.gibWert() == oben.gibWert()) {
                ablagestapel.push(k);
                hand.remove();
                gelegt = true;
            } else {
                hand.next();
            }
        }
        if (!gelegt) {
            hand.append(ziehe());
        }
        reihe.dequeue();
        reihe.enqueue(s);
        if (gelegt && ablagestapel.top().gibWert() == 7) {
            kehreUm();
        }
    }

    public void mischeNach() {

    }

    public void kehreUm() {

    }

    /** Nur zur Anzeige: die Reihe, vorne zuerst. Sie bleibt unveraendert. */
    public String gibReihe() {
        return Anzeige.reihe(reihe);
    }

    /** Nur zur Anzeige: der Nachziehstapel, oben zuerst. Er bleibt unveraendert. */
    public String gibNachziehstapel() {
        return Anzeige.karten(nachziehstapel);
    }

    /** Nur zur Anzeige: der Ablagestapel, oben zuerst. Er bleibt unveraendert. */
    public String gibAblagestapel() {
        return Anzeige.karten(ablagestapel);
    }
}
```

```java SpielTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class SpielTest {

    Spiel mitSpielern(String[] pNamen) {
        Spiel s = new Spiel();
        for (int i = 0; i < pNamen.length; i++) {
            s.setzeHinzu(new Spieler(pNamen[i]));
        }
        return s;
    }

    @Test
    void testMischeNach() {
        Spiel s = new Spiel();
        s.legeAufAblagestapel(new Karte("rot", 1));
        s.legeAufAblagestapel(new Karte("blau", 2));
        s.legeAufAblagestapel(new Karte("gelb", 3));
        s.legeAufAblagestapel(new Karte("gruen", 4));
        s.mischeNach();
        assertEquals("gruen 4", s.gibAblagestapel(), "Nur die oberste Karte bleibt liegen.");
        assertEquals("rot 1, blau 2, gelb 3", s.gibNachziehstapel(), "Die zuerst abgelegte Karte liegt oben.");
    }

    @Test
    void testMischeNachGrenzfaelle() {
        Spiel s = new Spiel();
        s.legeAufAblagestapel(new Karte("rot", 1));
        s.mischeNach();
        assertEquals("rot 1", s.gibAblagestapel(), "Eine einzelne Karte bleibt liegen.");
        assertEquals("", s.gibNachziehstapel(), "Es gibt nichts nachzumischen.");
        Spiel leer = new Spiel();
        leer.mischeNach();
        assertEquals("", leer.gibAblagestapel(), "Ein leerer Ablagestapel bleibt leer.");
    }

    @Test
    void testKehreUm() {
        Spiel s = mitSpielern(new String[] {"Ben", "Cem", "Dila", "Ada"});
        s.kehreUm();
        assertEquals("Dila, Cem, Ben, Ada", s.gibReihe(), "Ada bleibt hinten, die anderen drehen sich um.");
    }

    @Test
    void testKehreUmZweimal() {
        Spiel s = mitSpielern(new String[] {"A", "B", "C", "D", "E"});
        s.kehreUm();
        s.kehreUm();
        assertEquals("A, B, C, D, E", s.gibReihe(), "Zweimal umkehren ergibt die alte Reihe.");
    }

    @Test
    void testKehreUmZuZweit() {
        Spiel s = mitSpielern(new String[] {"Ben", "Ada"});
        s.kehreUm();
        assertEquals("Ben, Ada", s.gibReihe(), "Zu zweit aendert die Richtung nichts.");
    }
}
```

```java Spieler.java hidden
import nrw.List;

public class Spieler {

    private String name;
    private List<Karte> hand;

    public Spieler(String pName) {
        name = pName;
        hand = new List<Karte>();
    }

    public String gibName() {
        return name;
    }

    public List<Karte> gibHand() {
        return hand;
    }
}
```

```java Karte.java hidden
public class Karte {

    private String farbe;
    private int wert;

    public Karte(String pFarbe, int pWert) {
        farbe = pFarbe;
        wert = pWert;
    }

    public String gibFarbe() {
        return farbe;
    }

    public int gibWert() {
        return wert;
    }
}
```

```java Anzeige.java hidden
import nrw.List;
import nrw.Queue;
import nrw.Stack;

public class Anzeige {

    /** Liest die Namen aus und stellt die Schlange danach wieder her. */
    public static String reihe(Queue<Spieler> pReihe) {
        Queue<Spieler> hilf = new Queue<Spieler>();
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

    /** Liest die Karten aus (oben zuerst) und stellt den Stapel danach wieder her. */
    public static String karten(Stack<Karte> pStapel) {
        Stack<Karte> hilf = new Stack<Karte>();
        String text = "";
        while (!pStapel.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + pStapel.top().gibFarbe() + " " + pStapel.top().gibWert();
            hilf.push(pStapel.top());
            pStapel.pop();
        }
        while (!hilf.isEmpty()) {
            pStapel.push(hilf.top());
            hilf.pop();
        }
        return text;
    }

    /** Liest die Handkarten aus. */
    public static String hand(Spieler pSpieler) {
        List<Karte> hand = pSpieler.gibHand();
        String text = "";
        hand.toFirst();
        while (hand.hasAccess()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + hand.getContent().gibFarbe() + " " + hand.getContent().gibWert();
            hand.next();
        }
        return text;
    }
}
```

:::

::::protect{password="java-q-4-k-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Von beiden Kartenstapeln ist nur die **oberste** Karte erreichbar: Gezogen wird von oben, abgelegt wird oben, und die zuletzt abgelegte Karte ist die, an die die nächste passen muss. Auf die Karten darunter darf niemand zugreifen – genau das, was ein Stapel erlaubt. Aus der **Hand** dagegen darf man **jede beliebige** Karte ablegen, und gezogene Karten kommen hinzu. Dafür braucht man Zugriff mitten hinein und Entfernen an beliebiger Stelle: eine Liste.

Die Reihe bildet den Kreis ab, weil der Spieler, der fertig ist, vorne entnommen und **hinten wieder eingereiht** wird. Wer gerade gespielt hat, kommt also erst wieder dran, wenn alle anderen einmal dran waren – so, als würde man im Kreis weitergehen.

**b)**

| Aufruf | am Zug | was passiert | Ablagestapel (oben zuerst) | Nachziehstapel | `reihe` danach |
| --- | --- | --- | --- | --- | --- |
| 1 | Ada | grün 3 passt nicht, **blau 5** passt im Wert und wird abgelegt. Hand: grün 3, rot 7 | blau 5, rot 5 | gelb 1 | Ben, Cem, Ada |
| 2 | Ben | Nichts passt zu blau 5. Ben zieht **gelb 1**. Hand: rot 2, grün 9, gelb 1 | blau 5, rot 5 | – | Cem, Ada, Ben |
| 3 | Cem | **blau 7** passt in der Farbe. Hand: gelb 5. Es ist eine 7: `kehreUm()` | blau 7, blau 5, rot 5 | – | Ben, Ada, Cem |
| 4 | Ben | Nichts passt zu blau 7. Der Nachziehstapel ist leer, also `mischeNach()`: blau 7 bleibt liegen, blau 5 und dann rot 5 kommen auf den Nachziehstapel. Ben zieht **rot 5**. Hand: rot 2, grün 9, gelb 1, rot 5 | blau 7 | blau 5 | Ada, Cem, Ben |

Die Methode führt **einen Spielzug** für den Spieler aus, der am Zug ist: Sie legt die erste passende Handkarte ab oder lässt ihn eine Karte ziehen, gibt den Zug an den Nächsten weiter und kehrt nach einer 7 die Richtung um.

Die Hand wird von vorne durchlaufen, und die Schleife endet bei der **ersten** passenden Karte (`!gelegt`). Welche Karte gelegt wird, hängt also nur von der Reihenfolge in der Hand ab, nicht von einer Strategie. Rot 7 steht bei Ada hinter blau 5 und kommt deshalb nicht dran.

`kehreUm()` verlangt laut Dokumentation, dass der Spieler, der die 7 gelegt hat, schon **hinten** steht. Erst nach den Zeilen 20 und 21 ist das der Fall. Riefe man `kehreUm()` vorher auf, stünde Cem noch vorne. Aus Cem, Ada, Ben würde Ada, Cem, Ben – und Zeile 20 entfernte dann **Ada** statt Cem, während Zeile 21 Cem ein zweites Mal einreiht: Ada wäre aus dem Spiel verschwunden, Cem stünde doppelt in der Reihe.

**c)**

```java
public void mischeNach() {
    if (ablagestapel.isEmpty()) {
        return;
    }
    Karte oben = ablagestapel.top();
    ablagestapel.pop();
    while (!ablagestapel.isEmpty()) {
        nachziehstapel.push(ablagestapel.top());
        ablagestapel.pop();
    }
    ablagestapel.push(oben);
}
```

Beim Umlegen von einem Stapel auf einen anderen **dreht sich die Reihenfolge um**: Die oberste Karte des Ablagestapels (die zuletzt abgelegte unter der Deckkarte) kommt zuerst auf den Nachziehstapel und liegt dort ganz unten. Die unterste Karte des Ablagestapels – die zuerst abgelegte – wird als letzte umgelegt und liegt deshalb oben.

**d)** Gespielt wurde bisher in der Reihenfolge Ada → Ben → Cem → Dila → Ada. Nach der 7 geht es von Ada aus in die andere Richtung: **Dila, Cem, Ben**, dann wieder **Ada**. Die Reihe muss also **Dila, Cem, Ben, Ada** lauten.

Verfahren: Alle Spieler werden aus der Reihe auf einen Hilfsstapel gelegt und dann zurück in die Reihe geholt. Weil der Stapel die Reihenfolge umdreht, steht die Reihe danach umgekehrt da: Ada, Dila, Cem, Ben. Jetzt steht aber Ada vorne – sie hat gerade gespielt und wäre sofort wieder dran. Deshalb wird zum Schluss der vorderste Spieler einmal nach hinten gesetzt: Dila, Cem, Ben, Ada.

```java
public void kehreUm() {
    Stack<Spieler> hilf = new Stack<Spieler>();
    while (!reihe.isEmpty()) {
        hilf.push(reihe.front());
        reihe.dequeue();
    }
    while (!hilf.isEmpty()) {
        reihe.enqueue(hilf.top());
        hilf.pop();
    }
    Spieler letzter = reihe.front();
    reihe.dequeue();
    reihe.enqueue(letzter);
}
```

Das reine Umfüllen genügt nicht, weil es **alle** Spieler umdreht, auch den, der hinten bleiben soll. Erst das Weiterreichen um einen Platz stellt ihn wieder ans Ende. Bei zwei Spielern ergibt sich so dieselbe Reihe wie vorher – richtig, denn zu zweit gibt es keine andere Richtung.

**e)** Der Vorschlag passt **gut zum Sachzusammenhang**, ist mit der Klasse `List` aber **unbequem**.

- **Für den Vorschlag:** Die Sitzordnung ändert sich tatsächlich nie, nur die Richtung. Eine Liste mit festem Inhalt und eine Richtungsvariable bilden das genauer ab als eine Schlange, die bei jeder 7 vollständig umgebaut wird. `kehreUm` wird trivial und kostet keinen Durchlauf mehr. Das aktuelle Element der Liste ist der Spieler, der am Zug ist.
- **Gegen den Vorschlag:** Im Uhrzeigersinn geht es mit `next()` weiter; am Ende muss man mit `toFirst()` wieder vorne anfangen. Die Klasse `List` hat aber **kein** `previous()`. Gegen den Uhrzeigersinn muss man sich den aktuellen Spieler merken, mit `toFirst()` neu beginnen und so lange `next()` aufrufen, bis man direkt vor ihm steht – bei jedem Zug ein Durchlauf. Außerdem darf keine andere Methode das aktuelle Element verschieben, sonst weiß niemand mehr, wer dran ist.
- **Abwägung:** Bei höchstens sechs Spielern ist der Aufwand egal. Wichtiger ist, dass der Code für die Gegenrichtung fehleranfälliger ist als ein `dequeue`/`enqueue`.

Fazit: Der Vorschlag ist vertretbar und modelliert die Sitzordnung sogar besser. Die Schlange ist einfacher zu benutzen, solange die Richtung selten wechselt. Mit einer doppelt verketteten Liste, die auch `previous()` anbietet, wäre der Vorschlag klar besser.

::::
