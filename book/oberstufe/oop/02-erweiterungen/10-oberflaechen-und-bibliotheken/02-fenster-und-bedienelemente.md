---
title: Fenster und Bedienelemente
index: 2
permaid: java-bedienelemente
keywords:
  - java
  - qphase
  - lk
---

# Fenster und Bedienelemente

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I) -->

Das Tablet an der Tür der Aula wird von wechselnden Personen bedient, im Stehen und im Gedränge. Wer es in die Hand nimmt, muss in zwei Sekunden verstehen, was zu tun ist. Welche Elemente braucht man dafür, und wohin gehören sie?

## Aus welchen Teilen besteht eine Oberfläche?

:::snippet{#definition}
Eine :t[grafische Oberfläche]{#grafische-oberflaeche} (englisch *graphical user interface*, kurz **GUI**) besteht aus einem **Fenster** und :t[Bedienelementen]{#bedienelement}. Bedienelemente zeigen etwas an oder nehmen Eingaben entgegen.
:::

Fast jede Bibliothek für Oberflächen kennt dieselben Teile, nur unter anderen Namen:

| Zweck | Scratch for Java | Swing |
| --- | --- | --- |
| Fenster | `Window` | `JFrame` |
| Fläche für die Elemente | `Stage` | `JPanel` |
| Text anzeigen | `Text` | `JLabel` |
| etwas auslösen | `Button` | `JButton` |
| an oder aus | `Toggle` | `JCheckBox` |
| Zahl aus einem Bereich | `Slider` | `JSlider` |
| eines von mehreren | `Choice` | `JComboBox` |
| freier Text | `TextField` | `JTextField` |

:::snippet{#aufgabe}
**Welches Element passt?** Entscheide und begründe kurz.

a) Lautstärke eines Players · b) Name einer Playlist · c) Nachtmodus · d) Sprache der App (vier Möglichkeiten) · e) alles löschen
:::

::textinput{id="java-bedienelemente-auswahl" placeholder="a) ... weil ..." height="130px"}

::::collapsible{title="Auflösung"}

a) Regler: eine Zahl aus einem festen Bereich, der genaue Wert ist unwichtig.

b) Textfeld: Es gibt beliebig viele mögliche Namen.

c) Schalter: Es gibt genau zwei Zustände.

d) Auswahl: wenige feste Möglichkeiten. Bei einem Textfeld könnte man sich vertippen.

e) Knopf: Er löst eine Handlung aus. Weil sie sich nicht zurücknehmen lässt, sollte das Programm vorher nachfragen.

**Die Regel dahinter:** Nimm das Element, bei dem falsche Eingaben gar nicht erst möglich sind.

::::

## Elemente anordnen

Die Bühne ist 480 × 360 Pixel groß. (0, 0) liegt in der **Mitte**, y zeigt nach **oben**. Auch die Position eines Elements meint seine **Mitte**.

:::snippet{#aufgabe}
Skizziere die Oberfläche **auf Papier**, bevor du startest. Ein Knopf ist ohne weitere Angabe 200 × 40 Pixel groß. Was wird hier schiefgehen?
:::

:::codebude{id="java-bedienelemente-anordnen" height="640px" dock="Java: Elemente anordnen"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Anzeigetafel());
}
```

```java Anzeigetafel.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Anzeigetafel extends Stage {

    public Anzeigetafel() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Aula: 0 von 120", 0, 130, 460);
        titel.setTextSize(28);
        this.add(titel);

        Button kommt = new Button("kommt");
        kommt.setPosition(-60, 0);
        this.add(kommt);

        Button geht = new Button("geht");
        geht.setPosition(60, 0);
        this.add(geht);
    }
}
```

:::

::::collapsible{title="Auflösung"}

Die Knöpfe überlappen. „kommt“ reicht von −60 − 100 = −160 bis −60 + 100 = **40**. „geht“ beginnt schon bei 60 − 100 = **−40**. Auf 80 Pixeln Breite liegen beide übereinander.

**Merke dir die Rechnung:** Zwei Elemente nebeneinander brauchen einen Abstand ihrer Mitten von mindestens der halben Breite des ersten plus der halben Breite des zweiten. Hier sind das 200 Pixel, dazu etwas Luft.

::::

## Basisaufgabe: Das Tablet an der Tür

:::snippet{#aufgabe}
Ergänze die Klasse `TuerAnzeige`. Auf Höhe −40 stehen zwei Knöpfe nebeneinander: links „kommt“, rechts „geht“. Jeder ist **180 Pixel breit** und **80 Pixel hoch**. Zwischen ihnen bleiben genau **20 Pixel** frei, und beide zusammen stehen in der Mitte.

Berechne die beiden x-Werte zuerst auf Papier. Breite und Höhe setzt du mit `setWidth(...)` und `setHeight(...)`.
:::

:::codebude{id="java-bedienelemente-tuer" height="660px" dock="Java: Tablet an der Tür"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new TuerAnzeige());
}
```

```java TuerAnzeige.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class TuerAnzeige extends Stage {

    private Button kommt;
    private Button geht;

    public TuerAnzeige() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Aula: 0 von 120", 0, 110, 460);
        titel.setTextSize(28);
        this.add(titel);

        kommt = new Button("kommt");
        this.add(kommt);

        geht = new Button("geht");
        this.add(geht);

        // Setze Größe und Position beider Knöpfe.
    }

    public Button getKommt() {
        return kommt;
    }

    public Button getGeht() {
        return geht;
    }
}
```

```java TuerAnzeigeTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

class TuerAnzeigeTest {

    /** Eine Bühne braucht ein Fenster. Für Tests reicht ein unsichtbares. */
    @BeforeEach
    void fenster() {
        new HeadlessGame(480, 360);
    }

    @Test
    void groesse() {
        TuerAnzeige anzeige = new TuerAnzeige();
        assertEquals(180, anzeige.getKommt().getWidth(), "Breite von kommt");
        assertEquals(80, anzeige.getKommt().getHeight(), "Höhe von kommt");
        assertEquals(180, anzeige.getGeht().getWidth(), "Breite von geht");
        assertEquals(80, anzeige.getGeht().getHeight(), "Höhe von geht");
    }

    @Test
    void hoehe() {
        TuerAnzeige anzeige = new TuerAnzeige();
        assertEquals(-40, anzeige.getKommt().getY());
        assertEquals(-40, anzeige.getGeht().getY());
    }

    @Test
    void abstand() {
        TuerAnzeige anzeige = new TuerAnzeige();
        Button links = anzeige.getKommt();
        Button rechts = anzeige.getGeht();
        double luecke = (rechts.getX() - rechts.getWidth() / 2) - (links.getX() + links.getWidth() / 2);
        assertEquals(20, luecke, "Zwischen den Knöpfen sollen 20 Pixel frei sein.");
        assertEquals(0, links.getX() + rechts.getX(), "Beide zusammen sollen in der Mitte stehen.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Von der Mitte aus denken"}

Die Lücke von 20 Pixeln liegt um x = 0 herum. Wo beginnt dann der rechte Knopf?

::::

::::collapsible{title="Tipp 2: Vom Rand zur Mitte"}

Der rechte Knopf beginnt bei x = 10. Seine Mitte liegt eine halbe Breite weiter rechts.

::::

::::collapsible{title="Tipp 3: Der rechte Knopf"}

```java
geht.setWidth(180);
geht.setHeight(80);
geht.setPosition(100, -40);
```

::::

:::protect{password="java-q-10-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Rechter Knopf: linker Rand bei 10, Mitte bei 10 + 90 = **100**. Der linke Knopf steht spiegelbildlich bei **−100**.

```java TuerAnzeige.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class TuerAnzeige extends Stage {

    private Button kommt;
    private Button geht;

    public TuerAnzeige() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Aula: 0 von 120", 0, 110, 460);
        titel.setTextSize(28);
        this.add(titel);

        kommt = new Button("kommt");
        kommt.setWidth(180);
        kommt.setHeight(80);
        kommt.setPosition(-100, -40);
        this.add(kommt);

        geht = new Button("geht");
        geht.setWidth(180);
        geht.setHeight(80);
        geht.setPosition(100, -40);
        this.add(geht);
    }

    public Button getKommt() {
        return kommt;
    }

    public Button getGeht() {
        return geht;
    }
}
```

:::

## Standardaufgabe: Selbst entwerfen

:::snippet{#aufgabe}
Entwirf die Oberfläche für **eine** dieser Anwendungen:

- **Trainingstimer:** Übung wählen, Dauer einstellen, starten und stoppen
- **Playlist-Planer:** Name, Stimmung, Anzahl der Lieder, zufällige Reihenfolge an oder aus
- **Kuchenbasar:** Kuchen wählen, Stückzahl einstellen, Preis anzeigen, verkaufen

a) Notiere: Was soll man **sehen**? Was soll man **tun** können? Welches Element passt jeweils?

b) Skizziere die Anordnung.

c) Baue die Oberfläche mit mindestens **vier** Elementen aus **drei** verschiedenen Klassen. Sie darf noch ohne Funktion sein.

d) Tausche mit jemandem. Versteht die andere Person ohne Erklärung, was zu tun ist?
:::

::textinput{id="java-bedienelemente-entwurf" placeholder="Sehen: ... Tun: ... Elemente: ..." height="130px"}

::excalidraw{id="java-bedienelemente-skizze" src="./02-skizze.excalidraw" edit=true aspectRatio="4/3"}

:::codebude{id="java-bedienelemente-eigener-entwurf" height="640px" dock="Java: Mein Entwurf"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new Entwurf());
}
```

```java Entwurf.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Entwurf extends Stage {

    public Entwurf() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Mein Entwurf", 0, 150, 460);
        titel.setTextSize(24);
        this.add(titel);

        // Deine Elemente
    }
}
```

:::

::::collapsible{title="Tipp 1: Eine Aufteilung finden"}

Teile die Bühne in Zeilen: oben der Titel bei y = 150, darunter je Element eine Zeile. Ein Abstand von 50 bis 60 Pixeln zwischen den Mitten sieht bei einer Höhe von 40 gut aus.

::::

::::collapsible{title="Tipp 2: Die Klassen"}

`Button`, `Toggle`, `Slider` und `TextField` kennst du. Eine Auswahl erzeugst du mit `new Choice("Übung", "Liegestütz", "Planke", "Kniebeuge")`.

::::

:::protect{password="java-q-10-2-2" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung für den Kuchenbasar. Sehen: den Preis. Tun: Kuchen wählen, Anzahl einstellen, verkaufen.

```java Entwurf.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class Entwurf extends Stage {

    public Entwurf() {
        this.setColor(225, 235, 245);

        Text titel = new Text("Kuchenbasar", 0, 150, 460);
        titel.setTextSize(24);
        this.add(titel);

        Choice kuchen = new Choice("Kuchen", "Apfel", "Marmor", "Zitrone");
        kuchen.setPosition(0, 90);
        this.add(kuchen);

        Slider anzahl = new Slider("Stück", 1, 10, 1);
        anzahl.setStep(1);
        anzahl.setPosition(0, 35);
        this.add(anzahl);

        Text preis = new Text("Preis: 1,50 Euro", 0, -30, 460);
        preis.setTextSize(24);
        this.add(preis);

        Button verkaufen = new Button("Verkaufen");
        verkaufen.setPosition(0, -100);
        this.add(verkaufen);
    }
}
```

Prüfe deinen Entwurf mit diesen Fragen:

- Steht das Wichtigste am auffälligsten?
- Sagt jede Aufschrift, was passiert? „Verkaufen“ ist besser als „OK“.
- Stehen zusammengehörige Elemente nah beieinander?
- Verhindern die Elemente unsinnige Eingaben, zum Beispiel null Stück Kuchen?

:::

## Knobelaufgabe

:::snippet{#challenge}
**Nie wieder Koordinaten zählen.** Schreibe eine Klasse `Spalte`, die Elemente gleicher Höhe gleichmäßig untereinander verteilt. Gegeben sind der obere und der untere Rand, die Anzahl der Elemente und ihre Höhe. Die Methode `y(int pNummer)` liefert die Mitte des Elements mit dieser Nummer, gezählt ab 0. Das oberste Element berührt den oberen Rand, das unterste den unteren.

Was soll bei **einem** Element herauskommen? Und woran erkennst du, dass die Elemente gar nicht hineinpassen?

Zum Weiterdenken: Swing löst das mit *Layout-Managern*. Welchen Vorteil haben sie, wenn jemand das Fenster größer zieht?
:::

:::codebude{id="java-bedienelemente-spalte" height="680px" dock="Java: Spalte"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new SpaltenDemo());
}
```

```java SpaltenDemo.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class SpaltenDemo extends Stage {

    public SpaltenDemo() {
        this.setColor(225, 235, 245);
        String[] texte = {"eins", "zwei", "drei", "vier", "fünf"};
        Spalte spalte = new Spalte(160, -160, texte.length, 40);
        for (int i = 0; i < texte.length; i++) {
            Button knopf = new Button(texte[i]);
            knopf.setPosition(0, spalte.y(i));
            this.add(knopf);
        }
    }
}
```

```java Spalte.java
/** Verteilt Elemente gleicher Höhe gleichmäßig untereinander. */
public class Spalte {

    private double oben;
    private double unten;
    private int anzahl;
    private double hoehe;

    public Spalte(double pOben, double pUnten, int pAnzahl, double pHoehe) {
        oben = pOben;
        unten = pUnten;
        anzahl = pAnzahl;
        hoehe = pHoehe;
    }

    /** Liefert die Mitte des Elements mit dieser Nummer, gezählt ab 0. */
    public double y(int pNummer) {
        return 0; // ersetze diese Zeile
    }

    /** Liefert true, wenn alle Elemente ohne Überlappung hineinpassen. */
    public boolean passt() {
        return true; // ersetze diese Zeile
    }
}
```

```java SpalteTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class SpalteTest {

    @Test
    void dreiElemente() {
        Spalte s = new Spalte(100, -100, 3, 40);
        assertEquals(80, s.y(0), "Das oberste Element berührt den oberen Rand.");
        assertEquals(0, s.y(1), "Das mittlere steht genau dazwischen.");
        assertEquals(-80, s.y(2), "Das unterste berührt den unteren Rand.");
    }

    @Test
    void fuenfElemente() {
        Spalte s = new Spalte(160, -160, 5, 40);
        assertEquals(140, s.y(0));
        assertEquals(70, s.y(1));
        assertEquals(-140, s.y(4));
    }

    @Test
    void einElement() {
        Spalte s = new Spalte(100, 0, 1, 40);
        assertEquals(50, s.y(0), "Ein einzelnes Element steht in der Mitte.");
    }

    @Test
    void passt() {
        assertTrue(new Spalte(100, -100, 5, 40).passt(), "5 mal 40 sind genau 200.");
        assertFalse(new Spalte(100, -100, 6, 40).passt(), "6 mal 40 sind 240, das ist zu viel.");
    }
}
```

:::

:::protect{password="java-q-10-2-3" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

Die oberste Mitte liegt bei `oben - hoehe / 2`, die unterste bei `unten + hoehe / 2`. Dazwischen liegen `anzahl - 1` gleich große Schritte. Bei einem Element gäbe es **null** Schritte, also eine Division durch 0. Dieser Sonderfall wird vorher behandelt.

```java Spalte.java
/** Verteilt Elemente gleicher Höhe gleichmäßig untereinander. */
public class Spalte {

    private double oben;
    private double unten;
    private int anzahl;
    private double hoehe;

    public Spalte(double pOben, double pUnten, int pAnzahl, double pHoehe) {
        oben = pOben;
        unten = pUnten;
        anzahl = pAnzahl;
        hoehe = pHoehe;
    }

    /** Liefert die Mitte des Elements mit dieser Nummer, gezählt ab 0. */
    public double y(int pNummer) {
        if (anzahl == 1) {
            return (oben + unten) / 2;
        }
        double erste = oben - hoehe / 2;
        double letzte = unten + hoehe / 2;
        double schritt = (erste - letzte) / (anzahl - 1);
        return erste - pNummer * schritt;
    }

    /** Liefert true, wenn alle Elemente ohne Überlappung hineinpassen. */
    public boolean passt() {
        return anzahl * hoehe <= oben - unten;
    }
}
```

Ein Layout-Manager rechnet jedes Mal neu, wenn sich die Größe des Fensters ändert. Feste Koordinaten bleiben stehen: Dann ist rechts und unten leerer Platz, oder Elemente verschwinden.

:::

---

## Selbsttest

::::multievent

**1. Wofür eignet sich ein Regler besser als ein Textfeld?**

{r1{für einen Namen}}

{r1{!für eine Zahl aus einem festen Bereich}}

{r1{für eine Telefonnummer}}

{h{Beim Regler sind Werte außerhalb des Bereichs gar nicht möglich.}}
{H{Richtig!}}

**2. Wo liegt der Punkt (0, 0) einer Bühne in Scratch for Java?**

{r2{oben links}}

{r2{unten links}}

{r2{!in der Mitte}}

{h{Positive und negative Werte sind in beiden Richtungen möglich.}}
{H{Richtig! In Swing liegt er dagegen oben links, und y zeigt nach unten.}}

**3. Ein 200 Pixel breiter Knopf steht bei x gleich 50. Bei welchem x-Wert liegt sein rechter Rand?**

{z{150}}

{h{Die Position meint die Mitte. Rechne die halbe Breite dazu.}}
{H{Richtig!}}

**4. Zwei Knöpfe sind je 100 Pixel breit. Wie weit müssen ihre Mitten mindestens auseinanderliegen, damit sie sich nicht überlappen?**

{z{100}}

{h{Halbe Breite des ersten plus halbe Breite des zweiten.}}
{H{Richtig! Mit etwas Abstand sieht es besser aus.}}

**5. Welche Klasse aus Swing entspricht dem Window?**

{r3{JPanel}}

{r3{!JFrame}}

{r3{JLabel}}

{h{Ein Frame ist ein Rahmen.}}
{H{Richtig!}}

**6. Welche Aufschrift hilft am meisten?**

{r4{OK}}

{r4{Weiter}}

{r4{!Drei Karten kaufen}}

{h{Wer nur den Knopf liest, soll wissen, was passiert.}}
{H{Richtig! Die Aufschrift nennt die Handlung.}}

::::
