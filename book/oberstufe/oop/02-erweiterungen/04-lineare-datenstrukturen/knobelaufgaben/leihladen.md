---
name: Leihladen
index: 2
lang: de
scripts:
  - /wc/oop-leihladen.js
permaid: java-datenstrukturen-knobel-leihladen
---

# Leihladen

In dieser Aufgabe gibt es **kein** Implementationsdiagramm. Du entwirfst es selbst – und entscheidest dabei, welche Datenstruktur wohin gehört. Erst danach arbeitest du mit einem vorgegebenen Modell weiter, damit die Tests laufen.

<!--
Knobelaufgabe: eigene Modellierung mit begründeter Strukturwahl (M), danach Implementierung an einer
verschachtelten Struktur (Liste von Objekten, die je eine Schlange besitzen). gibZurueck verlangt das
Überspringen in einer Schlange unter Erhalt der Reihenfolge, entferneMitglied das Filtern aller Schlangen.
-->

---

:::snippet{#aufgabe}
**Aufgabe: Leihladen**

Im Leihladen der Stadt kann man Dinge ausleihen, die man nur selten braucht: Bohrmaschinen, Zelte, Beamer, Waffeleisen. Für die Verwaltung soll eine Software entstehen. Folgende Anforderungen sind bekannt:

1. Der **Bestand** ändert sich ständig: Neue Gegenstände kommen hinzu, kaputte werden ausgesondert. Ein Gegenstand wird über seine eindeutige **Inventarnummer** gefunden.
2. Jeder Gegenstand hat eine Bezeichnung. Er ist entweder **verfügbar** oder an **genau ein** Mitglied verliehen.
3. Ist ein Gegenstand verliehen, können Mitglieder ihn **vormerken**. Wird er zurückgegeben, bekommt ihn das Mitglied, das ihn **am längsten** vorgemerkt hat.
4. Jedes Mitglied hat einen Namen. Es darf höchstens **drei** Gegenstände gleichzeitig ausgeliehen haben.
5. Für jedes Mitglied werden die Gegenstände gespeichert, die es zurückgegeben hat. Nach jeder Rückgabe wird das Mitglied gebeten, Gegenstände zu bewerten – angefangen mit dem **zuletzt** zurückgegebenen.

a) Modelliere ein Implementationsdiagramm für diese Anforderungen: Klassen, Attribute, Beziehungen mit Rollennamen und die Methoden, die für die Anforderungen nötig sind. Begründe jede Datenstruktur, die du verwendest, **im Sachzusammenhang**. Für Anforderung 5 kommen ein Stapel und eine Liste in Frage – entscheide dich und begründe.

**Für b) bis d) gilt das Modell im Kasten „Modell für b) bis d)“ unter der Aufgabe.** Öffne ihn erst, wenn a) fertig ist.

b) Ein Gegenstand wird zurückgegeben. Die Klasse `Leihladen` soll dazu die Methode

```java
public void gibZurueck(int pNummer)
```

erhalten. Ist der Gegenstand mit der Nummer `pNummer` verliehen, gibt sein Ausleiher ihn ab. Danach bekommt ihn **das erste Mitglied in seinen Vormerkungen, das noch ausleihen darf**; es wird aus den Vormerkungen entfernt. Wer davor steht, aber schon drei Gegenstände hat, behält seine Vormerkung **und seinen Platz** in der Reihenfolge. Darf niemand ausleihen, ist der Gegenstand verfügbar.

Erläutere an einem Beispiel, warum es nicht genügt, nur das vorderste Mitglied der Vormerkungen zu betrachten. Entwickle ein Verfahren und implementiere die Methode.

c) Ein Mitglied kündigt. Die Klasse `Leihladen` soll die Methode

```java
public void entferneMitglied(Mitglied pMitglied)
```

erhalten, die `pMitglied` aus den Vormerkungen **aller** Gegenstände streicht. Ein Mitglied kann einen Gegenstand auch mehrfach vorgemerkt haben. Die Reihenfolge der übrigen Vormerkungen bleibt erhalten. Du kannst davon ausgehen, dass `pMitglied` nichts mehr ausgeliehen hat.

Implementiere die Methode. Erläutere, welche Strukturen sie in welcher Reihenfolge durchläuft.

d) Eine Kollegin schlägt vor, die Vormerkungen anders zu speichern: „Statt einer Schlange in jedem Gegenstand führt der Leihladen **eine einzige Liste** mit Objekten der Klasse `Vormerkung`, die je ein Mitglied und einen Gegenstand kennen. Neue Vormerkungen werden hinten angehängt.“

Beurteile den Vorschlag. Geh dabei auf `gibZurueck` und `entferneMitglied` ein.
:::

::::collapsible{title="Modell für b) bis d)"}

```mermaid
classDiagram
    direction LR
    class Leihladen {
        +Leihladen()
        +nimmAuf(pGegenstand: Gegenstand)
        +gibGegenstand(pNummer: int) Gegenstand
        +leiheAus(pNummer: int, pMitglied: Mitglied) boolean
        +merkeVor(pNummer: int, pMitglied: Mitglied) boolean
        +gibZurueck(pNummer: int)
        +entferneMitglied(pMitglied: Mitglied)
    }
    class List~Gegenstand~
    class Gegenstand {
        -nummer: int
        -bezeichnung: String
        +Gegenstand(pNummer: int, pBezeichnung: String)
        +gibNummer() int
        +gibBezeichnung() String
        +istVerfuegbar() boolean
        +gibAusleiher() Mitglied
        +setzeAusleiher(pMitglied: Mitglied)
        +gibVormerkungen() Queue~Mitglied~
    }
    class Queue~Mitglied~
    class Mitglied {
        -name: String
        -anzahlAusgeliehen: int
        +Mitglied(pName: String)
        +gibName() String
        +darfAusleihen() boolean
        +nimm(pGegenstand: Gegenstand)
        +gibAb(pGegenstand: Gegenstand)
        +gibRueckgaben() Stack~Gegenstand~
    }
    class Stack~Gegenstand~
    Leihladen --> List : -bestand
    List --> Gegenstand : ContentType
    Gegenstand --> Mitglied : -ausleiher
    Gegenstand --> Queue : -vormerkungen
    Queue --> Mitglied : ContentType
    Mitglied --> Stack : -rueckgaben
    Stack --> Gegenstand : ContentType
```

**Klasse `Leihladen`**

| | |
| --- | --- |
| `Leihladen()` | Ein Leihladen mit leerem Bestand wird erzeugt. |
| `void nimmAuf(Gegenstand pGegenstand)` | `pGegenstand` wird hinten an den Bestand angehängt. |
| `Gegenstand gibGegenstand(int pNummer)` | liefert den Gegenstand mit der Inventarnummer `pNummer` oder `null`, wenn es ihn nicht gibt |
| `boolean leiheAus(int pNummer, Mitglied pMitglied)` | Ist der Gegenstand verfügbar und darf `pMitglied` ausleihen, wird er verliehen und es wird `true` geliefert, sonst `false`. |
| `boolean merkeVor(int pNummer, Mitglied pMitglied)` | Ist der Gegenstand verliehen, wird `pMitglied` hinten in seine Vormerkungen eingereiht und es wird `true` geliefert, sonst `false`. |
| `void gibZurueck(int pNummer)` | *siehe b)* |
| `void entferneMitglied(Mitglied pMitglied)` | *siehe c)* |

**Klasse `Gegenstand`**

| | |
| --- | --- |
| `boolean istVerfuegbar()` | liefert `true`, wenn der Gegenstand an niemanden verliehen ist |
| `Mitglied gibAusleiher()` | liefert das Mitglied, das den Gegenstand gerade hat, oder `null` |
| `void setzeAusleiher(Mitglied pMitglied)` | `pMitglied` hat den Gegenstand jetzt. Mit `null` wird er verfügbar. |
| `Queue<Mitglied> gibVormerkungen()` | liefert die Schlange der Vormerkungen (**keine** Kopie – Änderungen wirken sich auf den Gegenstand aus) |

Die übrigen `gib`-Methoden liefern das gleichnamige Attribut.

**Klasse `Mitglied`**

| | |
| --- | --- |
| `boolean darfAusleihen()` | liefert `true`, wenn das Mitglied weniger als drei Gegenstände hat |
| `void nimm(Gegenstand pGegenstand)` | Das Mitglied hat einen Gegenstand mehr. |
| `void gibAb(Gegenstand pGegenstand)` | Das Mitglied hat einen Gegenstand weniger; `pGegenstand` wird oben auf `rueckgaben` gelegt. |
| `Stack<Gegenstand> gibRueckgaben()` | liefert den Stapel der zurückgegebenen Gegenstände |

`nimm` und `gibAb` ändern **nur** das Mitglied. Dass der Gegenstand einen anderen Ausleiher hat, musst du mit `setzeAusleiher` selbst eintragen.

::::

**Zum Ausprobieren:** Die Lage entspricht `Main` in der IDE unten. Wähle rechts ein Mitglied, leihe aus, merke vor und gib zurück. Achte darauf, wer die Bohrmaschine bekommt, wenn Anna sie zurückgibt – und wo Ben danach steht.

<oop-leihladen></oop-leihladen>

::::collapsible{title="Tipp zu b)"}

Du musst die Vormerkungen **vollständig** durchlaufen, auch wenn du schon jemanden gefunden hast – sonst stimmt die Reihenfolge danach nicht. Fülle sie in eine Hilfsschlange um und lass dabei genau ein Mitglied weg: das erste, das ausleihen darf. Woran erkennst du beim Durchlaufen, ob du schon jemanden gefunden hast?

::::

::::collapsible{title="Tipp zu c)"}

Außen läufst du durch die Liste `bestand`, innen durch die Schlange des aktuellen Gegenstands. Mitglieder vergleichst du mit `!=` – es geht um **dasselbe** Objekt.

::::

In `Leihladen` schreibst du `gibZurueck` und `entferneMitglied`. `Main` spielt eine Rückgabe durch, die Tests prüfen beide Methoden.

:::codebude{id="knobel-leihladen" height="640px" dock="Java: Leihladen"}

```java Main.java
void main() {
    Leihladen laden = new Leihladen();
    laden.nimmAuf(new Gegenstand(1, "Bohrmaschine"));
    laden.nimmAuf(new Gegenstand(2, "Zelt"));
    laden.nimmAuf(new Gegenstand(3, "Beamer"));
    laden.nimmAuf(new Gegenstand(4, "Waffeleisen"));

    Mitglied anna = new Mitglied("Anna");
    Mitglied ben = new Mitglied("Ben");
    Mitglied cem = new Mitglied("Cem");
    Mitglied dila = new Mitglied("Dila");

    laden.leiheAus(2, ben);
    laden.leiheAus(3, ben);
    laden.leiheAus(4, ben);
    laden.leiheAus(1, anna);
    laden.merkeVor(1, ben);
    laden.merkeVor(1, cem);
    laden.merkeVor(1, dila);

    IO.println("vorher:  " + laden.beschreibung(1));
    laden.gibZurueck(1);
    IO.println("nachher: " + laden.beschreibung(1));
}
```

```java Leihladen.java
import nrw.List;

public class Leihladen {

    private List<Gegenstand> bestand;

    public Leihladen() {
        bestand = new List<Gegenstand>();
    }

    public void nimmAuf(Gegenstand pGegenstand) {
        bestand.append(pGegenstand);
    }

    public Gegenstand gibGegenstand(int pNummer) {
        bestand.toFirst();
        while (bestand.hasAccess()) {
            if (bestand.getContent().gibNummer() == pNummer) {
                return bestand.getContent();
            }
            bestand.next();
        }
        return null;
    }

    public boolean leiheAus(int pNummer, Mitglied pMitglied) {
        Gegenstand g = gibGegenstand(pNummer);
        if (g == null || !g.istVerfuegbar() || !pMitglied.darfAusleihen()) {
            return false;
        }
        g.setzeAusleiher(pMitglied);
        pMitglied.nimm(g);
        return true;
    }

    public boolean merkeVor(int pNummer, Mitglied pMitglied) {
        Gegenstand g = gibGegenstand(pNummer);
        if (g == null || g.istVerfuegbar()) {
            return false;
        }
        g.gibVormerkungen().enqueue(pMitglied);
        return true;
    }

    public void gibZurueck(int pNummer) {

    }

    public void entferneMitglied(Mitglied pMitglied) {

    }

    /** Nur zur Anzeige: wer den Gegenstand hat und wer ihn vorgemerkt hat. */
    public String beschreibung(int pNummer) {
        Gegenstand g = gibGegenstand(pNummer);
        String ausleiher = "-";
        if (!g.istVerfuegbar()) {
            ausleiher = g.gibAusleiher().gibName();
        }
        return g.gibBezeichnung() + ": bei " + ausleiher + ", vorgemerkt: " + Anzeige.namen(g.gibVormerkungen());
    }
}
```

```java LeihladenTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class LeihladenTest {

    Leihladen laden;
    Mitglied anna;
    Mitglied ben;
    Mitglied cem;
    Mitglied dila;

    void aufbauen() {
        laden = new Leihladen();
        laden.nimmAuf(new Gegenstand(1, "Bohrmaschine"));
        laden.nimmAuf(new Gegenstand(2, "Zelt"));
        laden.nimmAuf(new Gegenstand(3, "Beamer"));
        laden.nimmAuf(new Gegenstand(4, "Leiter"));
        anna = new Mitglied("Anna");
        ben = new Mitglied("Ben");
        cem = new Mitglied("Cem");
        dila = new Mitglied("Dila");
    }

    @Test
    void testErsteVormerkung() {
        aufbauen();
        laden.leiheAus(1, anna);
        laden.merkeVor(1, ben);
        laden.merkeVor(1, cem);
        laden.gibZurueck(1);
        assertEquals("Bohrmaschine: bei Ben, vorgemerkt: Cem", laden.beschreibung(1), "Ben hat am laengsten gewartet.");
        assertEquals("Bohrmaschine", anna.gibRueckgaben().top().gibBezeichnung(), "Anna hat die Bohrmaschine abgegeben.");
        assertTrue(laden.leiheAus(2, anna), "Anna darf wieder ausleihen.");
    }

    @Test
    void testUeberspringen() {
        aufbauen();
        laden.leiheAus(2, ben);
        laden.leiheAus(3, ben);
        laden.leiheAus(4, ben);
        laden.leiheAus(1, anna);
        laden.merkeVor(1, ben);
        laden.merkeVor(1, cem);
        laden.merkeVor(1, dila);
        laden.gibZurueck(1);
        assertEquals("Bohrmaschine: bei Cem, vorgemerkt: Ben, Dila", laden.beschreibung(1), "Ben hat schon drei Dinge und behaelt seinen Platz.");
    }

    @Test
    void testNiemandDarf() {
        aufbauen();
        laden.leiheAus(2, ben);
        laden.leiheAus(3, ben);
        laden.leiheAus(4, ben);
        laden.leiheAus(1, anna);
        laden.merkeVor(1, ben);
        laden.gibZurueck(1);
        assertEquals("Bohrmaschine: bei -, vorgemerkt: Ben", laden.beschreibung(1), "Niemand darf ausleihen: Der Gegenstand ist verfuegbar.");
    }

    @Test
    void testOhneVormerkung() {
        aufbauen();
        laden.leiheAus(1, anna);
        laden.gibZurueck(1);
        assertEquals("Bohrmaschine: bei -, vorgemerkt: -", laden.beschreibung(1), "Ohne Vormerkung ist der Gegenstand verfuegbar.");
        assertTrue(laden.leiheAus(1, cem), "Danach kann ihn jemand ausleihen.");
        laden.gibZurueck(2);
        laden.gibZurueck(99);
        assertEquals("Zelt: bei -, vorgemerkt: -", laden.beschreibung(2), "Ein verfuegbarer Gegenstand kann nicht zurueckgegeben werden.");
    }

    @Test
    void testEntferneMitglied() {
        aufbauen();
        laden.leiheAus(1, anna);
        laden.leiheAus(2, anna);
        laden.leiheAus(3, dila);
        laden.merkeVor(1, ben);
        laden.merkeVor(1, cem);
        laden.merkeVor(1, ben);
        laden.merkeVor(2, cem);
        laden.merkeVor(3, ben);
        laden.entferneMitglied(ben);
        assertEquals("Bohrmaschine: bei Anna, vorgemerkt: Cem", laden.beschreibung(1), "Beide Vormerkungen von Ben sind weg.");
        assertEquals("Zelt: bei Anna, vorgemerkt: Cem", laden.beschreibung(2), "Andere Vormerkungen bleiben.");
        assertEquals("Beamer: bei Dila, vorgemerkt: -", laden.beschreibung(3), "Auch beim Beamer ist Ben gestrichen.");
    }
}
```

```java Gegenstand.java hidden
import nrw.Queue;

public class Gegenstand {

    private int nummer;
    private String bezeichnung;
    private Mitglied ausleiher;
    private Queue<Mitglied> vormerkungen;

    public Gegenstand(int pNummer, String pBezeichnung) {
        nummer = pNummer;
        bezeichnung = pBezeichnung;
        ausleiher = null;
        vormerkungen = new Queue<Mitglied>();
    }

    public int gibNummer() {
        return nummer;
    }

    public String gibBezeichnung() {
        return bezeichnung;
    }

    public boolean istVerfuegbar() {
        return ausleiher == null;
    }

    public Mitglied gibAusleiher() {
        return ausleiher;
    }

    public void setzeAusleiher(Mitglied pMitglied) {
        ausleiher = pMitglied;
    }

    public Queue<Mitglied> gibVormerkungen() {
        return vormerkungen;
    }
}
```

```java Mitglied.java hidden
import nrw.Stack;

public class Mitglied {

    private String name;
    private int anzahlAusgeliehen;
    private Stack<Gegenstand> rueckgaben;

    public Mitglied(String pName) {
        name = pName;
        anzahlAusgeliehen = 0;
        rueckgaben = new Stack<Gegenstand>();
    }

    public String gibName() {
        return name;
    }

    public boolean darfAusleihen() {
        return anzahlAusgeliehen < 3;
    }

    public void nimm(Gegenstand pGegenstand) {
        anzahlAusgeliehen = anzahlAusgeliehen + 1;
    }

    public void gibAb(Gegenstand pGegenstand) {
        anzahlAusgeliehen = anzahlAusgeliehen - 1;
        rueckgaben.push(pGegenstand);
    }

    public Stack<Gegenstand> gibRueckgaben() {
        return rueckgaben;
    }
}
```

```java Anzeige.java hidden
import nrw.Queue;

public class Anzeige {

    /** Liest die Namen aus und stellt die Schlange danach wieder her. */
    public static String namen(Queue<Mitglied> pSchlange) {
        Queue<Mitglied> hilf = new Queue<Mitglied>();
        String text = "";
        while (!pSchlange.isEmpty()) {
            if (!text.equals("")) {
                text = text + ", ";
            }
            text = text + pSchlange.front().gibName();
            hilf.enqueue(pSchlange.front());
            pSchlange.dequeue();
        }
        while (!hilf.isEmpty()) {
            pSchlange.enqueue(hilf.front());
            hilf.dequeue();
        }
        if (text.equals("")) {
            return "-";
        }
        return text;
    }
}
```

:::

::::protect{password="java-q-4-k-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**a)** Eine mögliche Modellierung ist das Modell im Kasten oben. Andere Lösungen sind richtig, wenn sie die Anforderungen erfüllen und die Strukturwahl begründen. Die Begründungen im Sachzusammenhang:

- **Bestand als Liste** (Anforderung 1): Wie viele Gegenstände es gibt, steht nicht fest – ein Feld hätte eine feste Größe. Gegenstände werden **mitten heraus** ausgesondert und über ihre Nummer gesucht; Schlange und Stapel erlauben beides nicht.
- **Ausleiher als einfache Referenz** (Anforderung 2): Ein Gegenstand ist an höchstens ein Mitglied verliehen. Ist er verfügbar, ist die Referenz `null`. Eine Datenstruktur wäre hier zu viel.
- **Vormerkungen als Schlange in jedem Gegenstand** (Anforderung 3): Wer am längsten vorgemerkt hat, kommt zuerst dran – Neue reihen sich hinten ein, vergeben wird von vorne. Weil jeder Gegenstand seine eigenen Wartenden hat, gehört die Schlange zum Gegenstand, nicht zum Laden.
- **Höchstens drei Gegenstände** (Anforderung 4): Dafür reicht ein Zähler im Mitglied. Will man auch wissen, **welche** Gegenstände ein Mitglied hat, ist eine Liste nötig, aus der man bei der Rückgabe mitten heraus entfernen kann – nicht verlangt, aber auch richtig.
- **Rückgaben** (Anforderung 5): Bewertet wird zuerst das zuletzt Zurückgegebene – das ist LIFO, also ein **Stapel**. Für eine **Liste** spricht, dass man später vielleicht alle Rückgaben anzeigen möchte, ohne den Verlauf dabei abzubauen, oder dass das Mitglied einen Gegenstand aus der Mitte bewerten will. Beide Entscheidungen sind mit Begründung richtig; bei der Liste muss klar sein, an welchem Ende eingefügt wird.

Typische Fehler: eine einzige Schlange für alle Vormerkungen im Laden (welcher Gegenstand ist gemeint?), die Vormerkungen im Mitglied statt im Gegenstand (wer bekommt dann die Bohrmaschine?), ein Feld der Größe 3 für ausgeliehene Gegenstände ohne Begründung, wie Lücken nach einer Rückgabe behandelt werden.

**b)** Beispiel: Ben hat schon drei Gegenstände und steht in den Vormerkungen der Bohrmaschine vorne, dahinter Cem. Bekäme nur der vorderste den Gegenstand, ginge die Bohrmaschine leer aus oder an Ben, der sie nicht haben darf – obwohl Cem wartet. Ben ganz herauszunehmen wäre aber unfair: Sobald er etwas zurückgibt, soll er wieder vorne stehen.

Verfahren: Der Ausleiher gibt den Gegenstand ab, der Gegenstand wird verfügbar. Dann werden die Vormerkungen vollständig in eine Hilfsschlange umgefüllt. Ist der Gegenstand dabei noch verfügbar und darf das vordere Mitglied ausleihen, bekommt es den Gegenstand und wird **nicht** umgefüllt. Alle anderen werden umgefüllt. Zum Schluss werden sie zurückgefüllt.

```java
public void gibZurueck(int pNummer) {
    Gegenstand g = gibGegenstand(pNummer);
    if (g == null || g.istVerfuegbar()) {
        return;
    }
    g.gibAusleiher().gibAb(g);
    g.setzeAusleiher(null);
    Queue<Mitglied> vormerkungen = g.gibVormerkungen();
    Queue<Mitglied> hilf = new Queue<Mitglied>();
    while (!vormerkungen.isEmpty()) {
        Mitglied m = vormerkungen.front();
        vormerkungen.dequeue();
        if (g.istVerfuegbar() && m.darfAusleihen()) {
            g.setzeAusleiher(m);
            m.nimm(g);
        } else {
            hilf.enqueue(m);
        }
    }
    while (!hilf.isEmpty()) {
        vormerkungen.enqueue(hilf.front());
        hilf.dequeue();
    }
}
```

`g.istVerfuegbar()` übernimmt hier die Rolle einer Variablen `gefunden`: Sobald jemand den Gegenstand bekommen hat, ist er nicht mehr verfügbar, und alle weiteren werden nur noch umgefüllt.

**c)**

```java
public void entferneMitglied(Mitglied pMitglied) {
    bestand.toFirst();
    while (bestand.hasAccess()) {
        Queue<Mitglied> vormerkungen = bestand.getContent().gibVormerkungen();
        Queue<Mitglied> hilf = new Queue<Mitglied>();
        while (!vormerkungen.isEmpty()) {
            if (vormerkungen.front() != pMitglied) {
                hilf.enqueue(vormerkungen.front());
            }
            vormerkungen.dequeue();
        }
        while (!hilf.isEmpty()) {
            vormerkungen.enqueue(hilf.front());
            hilf.dequeue();
        }
        bestand.next();
    }
}
```

Die äußere Schleife läuft einmal durch die Liste `bestand`. Für jeden Gegenstand wird dessen Schlange vollständig in eine Hilfsschlange umgefüllt, wobei `pMitglied` übersprungen wird – so verschwinden auch mehrfache Vormerkungen. Danach wird zurückgefüllt; weil beide Schlangen FIFO sind, bleibt die Reihenfolge erhalten. `gibVormerkungen()` liefert die Schlange selbst, keine Kopie – deshalb wirken die Änderungen auf den Gegenstand.

**d)** Der Vorschlag hat **einen Vorteil und mehrere Nachteile**.

- **Vorteil `entferneMitglied`:** Alle Vormerkungen eines Mitglieds stehen in einer Liste. Ein Durchlauf mit `remove()` genügt, statt jeden Gegenstand und seine Schlange einzeln umzufüllen.
- **Nachteil `gibZurueck`:** Um die Wartenden eines Gegenstands zu finden, muss die **gesamte** Liste aller Vormerkungen im Laden durchsucht werden, auch die vieler anderer Gegenstände. Bisher genügte die Schlange des einen Gegenstands. Bei einem großen Laden ist das deutlich mehr Aufwand, und `gibZurueck` passiert viel häufiger als eine Kündigung.
- **Nachteil Zugriffsprinzip:** Die Liste garantiert FIFO nicht mehr von selbst. Man muss darauf achten, immer hinten anzuhängen und die erste **passende** Vormerkung zu nehmen. Mit der Schlange war das durch die Schnittstelle sichergestellt.
- **Nachteil Modell:** Die Vormerkungen gehören fachlich zum Gegenstand – das sieht man im neuen Modell nicht mehr.

Fazit: Die Schlange im Gegenstand passt besser zur häufigen Operation und zum Sachzusammenhang. Der Vorschlag lohnt sich nur, wenn Mitglieder oft kündigen oder man oft „alle Vormerkungen von Anna“ anzeigen will. Dann könnte man **zusätzlich** jedem Mitglied eine Liste seiner vorgemerkten Gegenstände geben – das kostet aber Aufwand, beides konsistent zu halten.

::::
