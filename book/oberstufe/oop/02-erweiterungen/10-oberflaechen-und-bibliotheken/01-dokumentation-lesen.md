---
title: Dokumentation lesen
index: 1
permaid: java-dokumentation-lesen
keywords:
  - java
  - qphase
  - lk
---

# Dokumentation lesen

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I) -->

Beim Sommerfest dürfen höchstens 120 Personen gleichzeitig in die Aula. An der Tür soll ein Tablet mitzählen: ein Knopf für „kommt“, einer für „geht“. Einen Knopf hast du noch nie programmiert. Niemand erklärt dir, wie es geht. Du hast nur einen Hinweis: „Nimm das Paket `org.openpatch.scratch.ui`, da ist einer drin.“

:::snippet{#definition}
Eine :t[Klassenbibliothek]{#klassenbibliothek} ist eine Sammlung fertiger Klassen für fremde Programme. Ihre **Dokumentation** beschreibt, **was** die Klassen können und **wie** man sie benutzt. Den Quelltext musst du dafür nicht kennen.
:::

## Fünf Fragen an eine unbekannte Klasse

Lies eine Dokumentation nicht von vorne bis hinten. Stell ihr Fragen:

1. **Woher kommt sie?** Das *Paket* brauchst du für den `import`.
2. **Wie erzeuge ich ein Objekt?** Das sagt der *Konstruktor*.
3. **Was kann das Objekt?** Das sagen die *Methoden* mit Parametern und Rückgabetyp.
4. **Was hat es geerbt?** Methoden der *Oberklassen* gehören dazu, stehen aber oft auf einer anderen Seite.
5. **Gibt es ein Beispiel?** Starte es, bevor du etwas Eigenes baust.

Hier ist ein Auszug aus der Dokumentation, von uns übersetzt. Das englische Original findest du unter [Button](https://scratch4j.openpatch.org/reference/ui/Button).

| Klasse `Button` | Paket `org.openpatch.scratch.ui` |
| --- | --- |
| Vererbung | `Button` erbt von `Widget`, `Widget` von `DrawingSprite`, `DrawingSprite` von `Sprite` |
| `Button(String text)` | Ein Knopf, 200 × 40 Pixel groß. `text` ist die Aufschrift. |
| `void whenPressed()` | Wird aufgerufen, wenn der Knopf gedrückt wird. Überschreibe die Methode mit dem, was der Knopf tun soll. |

Dazu ein Auszug aus den geerbten Methoden:

| Methode | aus | Wirkung |
| --- | --- | --- |
| `void setLabel(String text)` | `Widget` | ändert die Aufschrift |
| `String getLabel()` | `Widget` | liefert die Aufschrift |
| `void setEnabled(boolean enabled)` | `Widget` | Mit `false` wird das Element blass und lässt sich nicht bedienen. |
| `void setPosition(double x, double y)` | `Sprite` | setzt die **Mitte** des Elements; (0, 0) ist die Mitte der Bühne, y zeigt nach oben |

## Vorhersagen, dann ausprobieren

:::snippet{#aufgabe}
Lies das Programm und die beiden Tabellen. Notiere **vor** dem Start:

a) Wo auf der Bühne steht der Knopf?

b) Was passiert beim ersten Klick, was beim zweiten?

c) Welche der benutzten Methoden stehen **nicht** in der Klasse `Button` selbst?
:::

::textinput{id="java-dokumentation-lesen-vorhersage" placeholder="a) ... b) ... c) ..." height="110px"}

:::codebude{id="java-dokumentation-lesen-knopf" height="640px" dock="Java: Der erste Knopf"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Tuer());
}
```

```java Tuer.java
import org.openpatch.scratch.*;

public class Tuer extends Stage {

    public Tuer() {
        this.setColor(225, 235, 245);
        KommtKnopf knopf = new KommtKnopf();
        knopf.setPosition(0, 100);
        this.add(knopf);
    }
}
```

```java KommtKnopf.java
import org.openpatch.scratch.ui.*;

/** Ein Knopf, der sich nach dem ersten Druck abschaltet. */
public class KommtKnopf extends Button {

    public KommtKnopf() {
        super("Jemand kommt");
    }

    @Override
    public void whenPressed() {
        IO.println("Gedrückt!");
        this.setLabel("Danke!");
        this.setEnabled(false);
    }
}
```

:::

::::collapsible{title="Auflösung"}

a) Oben in der Mitte: 100 Pixel über dem Mittelpunkt der Bühne.

b) Beim ersten Klick erscheint „Gedrückt!“ in der Ausgabe, die Aufschrift wechselt zu „Danke!“ und der Knopf wird blass. Beim zweiten Klick passiert nichts, denn der Knopf ist abgeschaltet.

c) `setPosition` stammt aus `Sprite`, `setLabel` und `setEnabled` stammen aus `Widget`. In `Button` stehen nur der Konstruktor und `whenPressed`.

::::

:::snippet{#merken}
**`@Override` schützt dich vor Tippfehlern.** Heißt deine Methode versehentlich `whenPresed`, meldet der Übersetzer einen Fehler. Ohne `@Override` hättest du eine neue Methode geschrieben, die niemand aufruft. Der Knopf bliebe einfach stumm.
:::

## Basisaufgabe: Regler und Schalter

:::snippet{#aufgabe}
Die Aula bekommt ein Bedienfeld für das Licht. Lies den Auszug und ergänze den Konstruktor von `Bedienfeld`:

- einen Schalter „Licht“, der am Anfang **an** ist, auf Höhe 60
- einen Regler „Helligkeit“ von 0 bis 10, der bei 4 beginnt und in Schritten von 1 läuft, auf Höhe −20

Die Tests prüfen deine Lösung.
:::

| Konstruktor oder Methode | Beschreibung |
| --- | --- |
| `Toggle(String text, boolean on)` | Ein Schalter. `on` sagt, ob er am Anfang an ist. |
| `boolean isOn()` | ob der Schalter an ist |
| `Slider(String text, double min, double max, double value)` | Ein Regler, 300 × 40 Pixel groß, mit 20 Schritten. `min` und `max` sind der kleinste und der größte Wert, `value` ist der Anfangswert. |
| `void setStep(double step)` | Schrittweite des Reglers; auch die Maus rastet darauf ein |
| `double getValue()` | der eingestellte Wert |

Originale: [Toggle](https://scratch4j.openpatch.org/reference/ui/Toggle), [Slider](https://scratch4j.openpatch.org/reference/ui/Slider)

:::codebude{id="java-dokumentation-lesen-bedienfeld" height="680px" dock="Java: Bedienfeld"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Bedienfeld());
}
```

```java Bedienfeld.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Bedienfeld extends Stage {

    private Toggle licht;
    private Slider helligkeit;

    public Bedienfeld() {
        this.setColor(225, 235, 245);
        // 1. Erzeuge den Schalter, setze seine Position, füge ihn hinzu.
        // 2. Dasselbe für den Regler. Denke an die Schrittweite.
    }

    public Toggle getLicht() {
        return licht;
    }

    public Slider getHelligkeit() {
        return helligkeit;
    }
}
```

```java BedienfeldTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class BedienfeldTest {

    /** Eine Bühne braucht ein Fenster. Für Tests reicht ein unsichtbares. */
    @BeforeEach
    void fenster() {
        new HeadlessGame(480, 360);
    }

    @Test
    void schalter() {
        Bedienfeld feld = new Bedienfeld();
        assertNotNull(feld.getLicht(), "Der Schalter wurde noch nicht erzeugt.");
        assertEquals("Licht", feld.getLicht().getLabel());
        assertTrue(feld.getLicht().isOn(), "Das Licht soll am Anfang an sein.");
        assertEquals(60, feld.getLicht().getY());
        assertNotNull(feld.getLicht().getStage(), "Der Schalter ist noch nicht auf der Bühne.");
    }

    @Test
    void regler() {
        Bedienfeld feld = new Bedienfeld();
        assertNotNull(feld.getHelligkeit(), "Der Regler wurde noch nicht erzeugt.");
        assertEquals("Helligkeit", feld.getHelligkeit().getLabel());
        assertEquals(4, feld.getHelligkeit().getValue());
        assertEquals(1, feld.getHelligkeit().getStep());
        assertEquals(-20, feld.getHelligkeit().getY());
        assertNotNull(feld.getHelligkeit().getStage(), "Der Regler ist noch nicht auf der Bühne.");
    }

    @Test
    void grenzen() {
        Bedienfeld feld = new Bedienfeld();
        assertNotNull(feld.getHelligkeit(), "Der Regler wurde noch nicht erzeugt.");
        feld.getHelligkeit().setValue(99);
        assertEquals(10, feld.getHelligkeit().getValue(), "Der größte Wert ist 10.");
        feld.getHelligkeit().setValue(-99);
        assertEquals(0, feld.getHelligkeit().getValue(), "Der kleinste Wert ist 0.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Welche Frage zuerst?"}

Beginne mit Frage 2: Wie erzeuge ich ein Objekt? Vergleiche die Parameter in der Tabelle der Reihe nach mit der Aufgabe.

::::

::::collapsible{title="Tipp 2: Drei Schritte je Element"}

Jedes Element braucht dieselben drei Zeilen: erzeugen, Position setzen, hinzufügen. Sieh in der Klasse `Tuer` oben nach. Diesmal speicherst du das Objekt aber in einem **Attribut**.

::::

::::collapsible{title="Tipp 3: Der Schalter"}

```java
licht = new Toggle("Licht", true);
licht.setPosition(0, 60);
this.add(licht);
```

Beim Regler gehst du genauso vor. Er bekommt vier Werte und zusätzlich einen Aufruf von `setStep`.

::::

:::protect{password="java-q-10-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Bedienfeld.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Bedienfeld extends Stage {

    private Toggle licht;
    private Slider helligkeit;

    public Bedienfeld() {
        this.setColor(225, 235, 245);

        licht = new Toggle("Licht", true);
        licht.setPosition(0, 60);
        this.add(licht);

        helligkeit = new Slider("Helligkeit", 0, 10, 4);
        helligkeit.setStep(1);
        helligkeit.setPosition(0, -20);
        this.add(helligkeit);
    }

    public Toggle getLicht() {
        return licht;
    }

    public Slider getHelligkeit() {
        return helligkeit;
    }
}
```

:::

## Standardaufgabe: Selbst nachschlagen

:::snippet{#aufgabe}
Zum Quizabend geben die Teams ihren Namen in ein Textfeld ein. Arbeite mit der **echten** Dokumentation: [TextField](https://scratch4j.openpatch.org/reference/ui/TextField). Klicke dort auf die Methoden, um die Beschreibungen zu lesen.

a) Was bedeutet der Parameter des Konstruktors?

b) Worin unterscheiden sich `whenChanged` und `whenSubmitted`?

c) Wie begrenzt du die Länge der Eingabe?

d) Schreibe die Klasse `Namensfeld`: Der Platzhalter lautet „Teamname“, mehr als 12 Zeichen sind nicht möglich. Nach dem Abschicken merkt sich das Feld den Namen **ohne** Leerzeichen am Rand. Bleibt nichts übrig, heißt das Team „Team ohne Namen“.
:::

::textinput{id="java-dokumentation-lesen-textfeld" placeholder="a) ... b) ... c) ..." height="130px"}

:::codebude{id="java-dokumentation-lesen-namensfeld" height="680px" dock="Java: Namensfeld"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    Stage buehne = new Stage();
    buehne.setColor(225, 235, 245);
    buehne.add(new Namensfeld());
    fenster.setStage(buehne);
}
```

```java Namensfeld.java
import org.openpatch.scratch.ui.*;

/** Ein Textfeld für den Namen eines Quizteams. */
public class Namensfeld extends TextField {

    private String teamname;

    public Namensfeld() {
        super("?");
        teamname = "";
    }

    /** Liefert den zuletzt abgeschickten Namen. */
    public String getTeamname() {
        return teamname;
    }
}
```

```java NamensfeldTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class NamensfeldTest {

    @Test
    void aufbau() {
        Namensfeld feld = new Namensfeld();
        assertEquals("Teamname", feld.getLabel(), "Der Platzhalter fehlt noch.");
        assertEquals(12, feld.getMaxLength());
    }

    @Test
    void normalerName() {
        Namensfeld feld = new Namensfeld();
        feld.whenSubmitted("Die Bits");
        assertEquals("Die Bits", feld.getTeamname());
    }

    @Test
    void leerzeichenAmRand() {
        Namensfeld feld = new Namensfeld();
        feld.whenSubmitted("  Null Pointer ");
        assertEquals("Null Pointer", feld.getTeamname());
    }

    @Test
    void leereEingabe() {
        Namensfeld feld = new Namensfeld();
        feld.whenSubmitted("   ");
        assertEquals("Team ohne Namen", feld.getTeamname());
    }
}
```

:::

::::collapsible{title="Tipp 1: Welche Methode überschreiben?"}

Der Name soll erst übernommen werden, wenn die Eingabe **fertig** ist. Welche der beiden Methoden aus b) passt dazu?

::::

::::collapsible{title="Tipp 2: Leerzeichen entfernen"}

Auch `String` hat eine Dokumentation. Die Methode `trim()` liefert den Text ohne Leerzeichen am Rand, `isEmpty()` sagt, ob nichts mehr übrig ist.

::::

:::protect{password="java-q-10-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `placeholder` ist der blasse Text, der im leeren Feld steht. Er ist **nicht** der Inhalt des Feldes.

b) `whenChanged` wird bei **jeder** Änderung aufgerufen, also nach jedem Zeichen. `whenSubmitted` wird erst aufgerufen, wenn die Eingabe mit Enter oder durch einen Klick daneben endet.

c) Mit `setMaxLength(12)`.

d)

```java Namensfeld.java
import org.openpatch.scratch.ui.*;

/** Ein Textfeld für den Namen eines Quizteams. */
public class Namensfeld extends TextField {

    private String teamname;

    public Namensfeld() {
        super("Teamname");
        this.setMaxLength(12);
        teamname = "";
    }

    @Override
    public void whenSubmitted(String pText) {
        teamname = pText.trim();
        if (teamname.isEmpty()) {
            teamname = "Team ohne Namen";
        }
    }

    /** Liefert den zuletzt abgeschickten Namen. */
    public String getTeamname() {
        return teamname;
    }
}
```

:::

## Vorschläge prüfen

Auch ein KI-System kann dir Klassen und Methoden vorschlagen. Es schreibt aber manchmal Methoden hin, die gut klingen und **nicht existieren**. Entscheidend ist immer die Dokumentation.

:::snippet{#aufgabe}
Diesen Vorschlag haben **wir** geschrieben. Er zeigt, wie eine KI-Antwort aussehen könnte:

```java
Button start = new Button("Start", 0, 100);
start.setText("Los!");
start.setBackgroundColor(new Color(40, 120, 60));
start.setOnClick(...);
```

Prüfe jede Zeile an der Dokumentation von [Button](https://scratch4j.openpatch.org/reference/ui/Button) und [Widget](https://scratch4j.openpatch.org/reference/ui/Widget). Was gibt es, was nicht? Wie heißt es richtig?
:::

:::protect{password="java-q-10-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Zeile | Urteil |
| --- | --- |
| `new Button("Start", 0, 100)` | **Falsch.** Der Konstruktor kennt nur die Aufschrift. Die Position setzt `setPosition(0, 100)`. |
| `setText("Los!")` | **Gibt es nicht.** Die Methode heißt `setLabel`. |
| `setBackgroundColor(...)` | **Richtig**, geerbt von `Widget`. |
| `setOnClick(...)` | **Gibt es nicht.** Hier überschreibt man `whenPressed()`. |

Die falschen Zeilen sind nicht völlig ausgedacht. Ähnliche Namen kommen in anderen Bibliotheken vor, in Swing zum Beispiel `setText`. Genau deshalb klingen sie so überzeugend.

:::

## Knobelaufgabe

:::snippet{#challenge}
**Finde ein Element, das in dieser Lektion nicht vorkommt.** Stöbere in der [Übersicht der Klassen](https://scratch4j.openpatch.org/reference) und baue etwas Kleines damit, zum Beispiel eine Auswahl der Getränke, eine Anzeige der vergangenen Sekunden oder etwas mit Klang.

Schreibe danach eine eigene Kurzdokumentation in **fünf Zeilen**, eine je Frage aus der Liste oben. Kann eine andere Person die Klasse allein mit deinen fünf Zeilen benutzen?
:::

:::codebude{id="java-dokumentation-lesen-knobeln" height="600px" dock="Java: Eigenes Element" files="create,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Entdeckung());
}
```

```java Entdeckung.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Entdeckung extends Stage {

    public Entdeckung() {
        this.setColor(225, 235, 245);
        // Dein Fundstück
    }
}
```

:::

::textinput{id="java-dokumentation-lesen-kurzdoku" placeholder="1. Paket: ... 2. Erzeugen: ... 3. Methoden: ... 4. Geerbt: ... 5. Beispiel: ..." height="150px"}

:::protect{password="java-q-10-1-4" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

Ein mögliches Fundstück ist `Choice`, eine Auswahl aus mehreren Möglichkeiten:

```java Entdeckung.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Entdeckung extends Stage {

    public Entdeckung() {
        this.setColor(225, 235, 245);
        Getraenkewahl wahl = new Getraenkewahl();
        this.add(wahl);
        IO.println("Am Anfang: " + wahl.getSelected());
    }
}

class Getraenkewahl extends Choice {

    public Getraenkewahl() {
        super("Getränk", "Wasser", "Schorle", "Kakao");
    }

    @Override
    public void whenChanged(String pOption) {
        IO.println("Gewählt: " + pOption);
    }
}
```

1. **Paket:** `org.openpatch.scratch.ui`
2. **Erzeugen:** `Choice(String text, String... options)`. Die drei Punkte bedeuten: Hier dürfen beliebig viele Texte stehen, durch Kommas getrennt. Mindestens einer ist nötig.
3. **Methoden:** `getSelected()`, `getIndex()`, `setSelected(String option)`, `whenChanged(String option)`
4. **Geerbt:** von `Widget`, also auch `setLabel`, `setEnabled` und `setPosition`
5. **Beispiel:** siehe oben

:::

:::snippet{#merken}
**Bevor du eine fremde Bibliothek in ein echtes Projekt holst, prüfe vier Dinge:**

- **Dokumentation:** Verstehst du, wie man sie benutzt?
- **Lizenz:** Darfst du sie so verwenden, wie du es vorhast?
- **Pflege:** Wann kam die letzte Version? Werden Fehler behoben?
- **Version:** Passt die Dokumentation zu der Version, die du benutzt?
:::

---

## Selbsttest

::::multievent

**1. Du willst wissen, wie man ein Objekt einer fremden Klasse erzeugt. Wo siehst du nach?**

{r1{!beim Konstruktor}}

{r1{beim Paket}}

{r1{beim Rückgabetyp der ersten Methode}}

{h{Gesucht ist der Teil, der zum Schlüsselwort new gehört.}}
{H{Richtig! Er nennt dir auch Anzahl, Reihenfolge und Typen der Parameter.}}

**2. In der Dokumentation von Button fehlt setPosition. Warum kannst du die Methode trotzdem aufrufen?**

{r2{Jede Java-Klasse hat eine Methode setPosition.}}

{r2{!Button hat sie von einer Oberklasse geerbt.}}

{r2{Der Übersetzer ergänzt fehlende Methoden.}}

{h{Verfolge die Vererbung: Button, Widget, DrawingSprite …}}
{H{Richtig! Sieh deshalb immer auch bei den Oberklassen nach.}}

**3. Ein Regler wird mit den Werten `"Tempo", 10, 50, 20` erzeugt. Welchen Wert zeigt er am Anfang?**

{z{20}}

{h{Die Reihenfolge der Parameter ist: Text, kleinster Wert, größter Wert, Anfangswert.}}
{H{Richtig!}}

**4. Wovor schützt dich die Angabe @Override?**

{r3{vor einem falschen Rückgabewert}}

{r3{!vor einem Tippfehler im Namen der überschriebenen Methode}}

{r3{vor einer Klasse ohne Konstruktor}}

{h{Was passiert ohne die Angabe, wenn du whenPresed schreibst?}}
{H{Richtig! Der Übersetzer prüft, ob es die Methode in einer Oberklasse gibt.}}

**5. Welche Methode eines Textfelds wird nach jedem getippten Zeichen aufgerufen?**

{r4{!whenChanged}}

{r4{whenSubmitted}}

{r4{stopEditing}}

{h{Nach jedem Zeichen hat sich etwas geändert.}}
{H{Richtig! whenSubmitted kommt erst, wenn die Eingabe beendet ist.}}

**6. Was prüfst du, bevor du eine fremde Bibliothek in dein Projekt übernimmst?** (Mehrfachauswahl)

{c1{!ob ihre Lizenz deine Verwendung erlaubt}}

{c1{!ob die Dokumentation zu deiner Version passt}}

{c1{!ob sie noch gepflegt wird}}

{c1{ob jede Methode höchstens zehn Zeilen lang ist}}

{h{Den Quelltext musst du nicht Zeile für Zeile bewerten.}}
{H{Richtig!}}

::::
