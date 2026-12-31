---
title: Rückblick
index: 6
permaid: java-gui-rueckblick
keywords:
  - java
  - qphase
  - lk
---

# Rückblick

:::alert{info}
**Nur Leistungskurs.** Dieser Rückblick gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Knöpfe und Regler sehen in fünf Jahren anders aus als heute, und deine nächste Bibliothek heißt bestimmt anders. Was bleibt, sind die Fragen: Was sagt die Dokumentation? Wer ruft wen auf? Wer darf wen kennen?

## Das kann ich jetzt

- [ ] Ich kann eine unbekannte Klasse allein mit ihrer **Dokumentation** benutzen. ([10.1](./01-dokumentation-lesen))
- [ ] Ich kann Vorschläge, auch von einem KI-System, an der Dokumentation **prüfen**. ([10.1](./01-dokumentation-lesen))
- [ ] Ich kann passende **Bedienelemente** auswählen und ohne Überlappung anordnen. ([10.2](./02-fenster-und-bedienelemente))
- [ ] Ich kann erklären, was ein **Ereignis** ist und wer eine Ereignismethode aufruft. ([10.3](./03-auf-ereignisse-reagieren))
- [ ] Ich kann eine eigene **Schnittstelle** für Meldungen entwerfen und dokumentieren. ([10.3](./03-auf-ereignisse-reagieren))
- [ ] Ich kann **Logik und Oberfläche** trennen und den Nutzen begründen. ([10.4](./04-oberflaeche-und-daten-trennen))
- [ ] Ich kann Sonderfälle und **Fehlermeldungen** systematisch testen. ([10.4](./04-oberflaeche-und-daten-trennen), [10.5](./05-rechnung-teilen))

## Gemischte Aufgaben

Aufgabe 1 ist die Basisaufgabe, Aufgabe 2 die Standardaufgabe und Aufgabe 3 die Knobelaufgabe.

:::snippet{#aufgabe}
**Aufgabe 1: Der Thermostat**

Lies zuerst diesen Auszug aus der Dokumentation von `Slider`, von uns übersetzt:

- `void whenChanged(double value)`: Wird aufgerufen, wenn die Person **vor dem Bildschirm** den Wert ändert, nicht durch `setValue`.
- `void setValue(double value)`: Setzt den Wert. Er wird zwischen dem kleinsten und dem größten Wert gehalten.

a) Was gibt das Programm aus, ohne dass jemand klickt? Notiere es **vor** dem Start.

b) Warum ist es sinnvoll, dass `setValue` kein Ereignis auslöst?

c) Ist `Thermostat` hier Oberfläche oder Logik? Welche Aufgaben sind vermischt?
:::

:::codebude{id="java-gui-rueckblick-thermostat" height="560px" dock="Java: Thermostat"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Thermostat thermostat = new Thermostat();
    IO.println(thermostat.getValue());
    thermostat.setValue(12);
    IO.println(thermostat.getValue());
    thermostat.setValue(40);
    IO.println(thermostat.getValue());

    Window fenster = new Window(480, 360);
    Stage buehne = new Stage();
    buehne.add(thermostat);
    fenster.setStage(buehne);
}
```

```java Thermostat.java
import org.openpatch.scratch.ui.*;

public class Thermostat extends Slider {

    public Thermostat() {
        super("Grad", 5, 30, 20);
        this.setStep(1);
    }

    @Override
    public void whenChanged(double pWert) {
        IO.println("Neu eingestellt: " + pWert);
        if (pWert > 25) {
            IO.println("Das kostet viel Energie.");
        }
    }
}
```

:::

::::collapsible{title="Tipp zu a)"}

Die Parameter des Konstruktors heißen der Reihe nach: Text, kleinster Wert, größter Wert, Anfangswert. Was macht `setValue` mit einem Wert über 30?

::::

:::protect{password="java-q-10-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `20.0`, `12.0`, `30.0`. „Neu eingestellt“ erscheint **nicht**, denn `setValue` löst kein Ereignis aus. Die 40 wird auf den größten Wert 30 begrenzt.

b) Sonst könnten sich zwei Elemente gegenseitig endlos auslösen: Der Regler ändert die Logik, die Logik meldet sich beim Regler, der Regler setzt seinen Wert, das löst wieder ein Ereignis aus …

c) Beides. Die Regel „über 25 Grad kostet viel Energie“ gehört in eine Logikklasse, zum Beispiel `Heizung` mit einer Methode `istTeuer()`.

:::

:::snippet{#aufgabe}
**Aufgabe 2: Die Getränkekasse**

Beim Sportfest verkauft ihr Wasser für 1 Euro und Schorle für 2 Euro. **Jedes fünfte Getränk ist gratis.** Das Programm funktioniert, aber alles steckt in der Bühne.

a) Nenne drei Stellen, an denen Logik und Oberfläche vermischt sind.

b) Schreibe die Klasse `Kasse`, bis die Tests grün sind.

c) Baue die Bühne so um, dass sie nur noch die `Kasse` benutzt.

d) Morgen soll jedes **vierte** Getränk gratis sein. Wie viele Stellen musst du vorher und nachher ändern?
:::

:::codebude{id="java-gui-rueckblick-kasse" height="740px" dock="Java: Getränkekasse"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new KassenBuehne());
}
```

```java KassenBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class KassenBuehne extends Stage {

    private Text verkauft;
    private Text einnahmen;

    public KassenBuehne() {
        this.setColor(225, 235, 245);

        verkauft = new Text("0", -100, 110, 200);
        verkauft.setTextSize(36);
        this.add(verkauft);

        einnahmen = new Text("0", 100, 110, 200);
        einnahmen.setTextSize(36);
        this.add(einnahmen);

        this.add(new Text("Getränke", -100, 70, 200));
        this.add(new Text("Euro", 100, 70, 200));

        Button wasser = new Button("Wasser") {
            @Override
            public void whenPressed() {
                int neu = Integer.parseInt(verkauft.getText()) + 1;
                verkauft.showText("" + neu);
                if (neu % 5 != 0) {
                    einnahmen.showText("" + (Integer.parseInt(einnahmen.getText()) + 1));
                }
            }
        };
        wasser.setPosition(-110, -30);
        this.add(wasser);

        Button schorle = new Button("Schorle") {
            @Override
            public void whenPressed() {
                int neu = Integer.parseInt(verkauft.getText()) + 1;
                verkauft.showText("" + neu);
                if (neu % 5 != 0) {
                    einnahmen.showText("" + (Integer.parseInt(einnahmen.getText()) + 2));
                }
            }
        };
        schorle.setPosition(110, -30);
        this.add(schorle);
    }
}
```

```java Kasse.java
/** Zählt verkaufte Getränke. Jedes fünfte Getränk ist gratis. */
public class Kasse {

    /**
     * Verkauft ein Getränk.
     *
     * @param pPreis der Preis in Euro
     * @return was zu zahlen ist: der Preis oder 0, wenn das Getränk gratis ist
     */
    public int verkaufe(int pPreis) {
        return -1; // ersetze diese Zeile
    }

    public int getVerkauft() {
        return -1; // ersetze diese Zeile
    }

    public int getEinnahmen() {
        return -1; // ersetze diese Zeile
    }
}
```

```java KasseTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class KasseTest {

    @Test
    void anfang() {
        Kasse kasse = new Kasse();
        assertEquals(0, kasse.getVerkauft());
        assertEquals(0, kasse.getEinnahmen());
    }

    @Test
    void normalerVerkauf() {
        Kasse kasse = new Kasse();
        assertEquals(1, kasse.verkaufe(1));
        assertEquals(2, kasse.verkaufe(2));
        assertEquals(2, kasse.getVerkauft());
        assertEquals(3, kasse.getEinnahmen());
    }

    @Test
    void dasFuenfteIstGratis() {
        Kasse kasse = new Kasse();
        for (int i = 1; i <= 4; i++) {
            assertEquals(2, kasse.verkaufe(2), "Getränk Nummer " + i + " kostet 2 Euro.");
        }
        assertEquals(0, kasse.verkaufe(2), "Getränk Nummer 5 ist gratis.");
        assertEquals(2, kasse.verkaufe(2), "Getränk Nummer 6 kostet wieder.");
        assertEquals(6, kasse.getVerkauft());
        assertEquals(10, kasse.getEinnahmen());
    }
}
```

:::

::::collapsible{title="Tipp 1: Welche Attribute?"}

Was stand bisher nur als Text auf dem Bildschirm? Genau das wird ein Attribut der `Kasse`.

::::

::::collapsible{title="Tipp 2: Die Bühne umbauen"}

Beide Knöpfe tun danach fast dasselbe: `kasse.verkaufe(...)` aufrufen und dann die Anzeige auffrischen. Für das Auffrischen reicht **eine** private Methode.

::::

:::protect{password="java-q-10-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Zahl der Getränke und die Einnahmen stehen nur im Text der Anzeige und werden mit `parseInt` wieder eingelesen. Die Regel „jedes fünfte“ steht in der Oberfläche, und zwar doppelt. Auch die Preise stecken in den Ereignismethoden.

b)

```java Kasse.java
/** Zählt verkaufte Getränke. Jedes fünfte Getränk ist gratis. */
public class Kasse {

    private static final int GRATIS_NACH = 5;

    private int verkauft;
    private int einnahmen;

    /**
     * Verkauft ein Getränk.
     *
     * @param pPreis der Preis in Euro
     * @return was zu zahlen ist: der Preis oder 0, wenn das Getränk gratis ist
     */
    public int verkaufe(int pPreis) {
        verkauft++;
        if (verkauft % GRATIS_NACH == 0) {
            return 0;
        }
        einnahmen += pPreis;
        return pPreis;
    }

    public int getVerkauft() {
        return verkauft;
    }

    public int getEinnahmen() {
        return einnahmen;
    }
}
```

c)

```java KassenBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class KassenBuehne extends Stage {

    private Kasse kasse;
    private Text verkauft;
    private Text einnahmen;

    public KassenBuehne() {
        kasse = new Kasse();
        this.setColor(225, 235, 245);

        verkauft = new Text("0", -100, 110, 200);
        verkauft.setTextSize(36);
        this.add(verkauft);

        einnahmen = new Text("0", 100, 110, 200);
        einnahmen.setTextSize(36);
        this.add(einnahmen);

        this.add(new Text("Getränke", -100, 70, 200));
        this.add(new Text("Euro", 100, 70, 200));

        Button wasser = new Button("Wasser") {
            @Override
            public void whenPressed() {
                verkaufe(1);
            }
        };
        wasser.setPosition(-110, -30);
        this.add(wasser);

        Button schorle = new Button("Schorle") {
            @Override
            public void whenPressed() {
                verkaufe(2);
            }
        };
        schorle.setPosition(110, -30);
        this.add(schorle);
    }

    private void verkaufe(int pPreis) {
        kasse.verkaufe(pPreis);
        verkauft.showText("" + kasse.getVerkauft());
        einnahmen.showText("" + kasse.getEinnahmen());
    }
}
```

d) Vorher **zwei** Stellen, bei zehn Getränkesorten wären es zehn. Nachher **eine**: die Konstante `GRATIS_NACH`.

:::

:::snippet{#challenge}
**Aufgabe 3: Ein Test, der selbst klickt**

Die Logik ist getestet, und trotzdem stimmt an der Oberfläche etwas nicht. Solche Fehler findet nur ein Test, der die Oberfläche **bedient**. Dafür gibt es die Klasse `HeadlessGame`. Lies ihre [Dokumentation](https://scratch4j.openpatch.org/reference/HeadlessGame) und schreibe Tests, die auf die drei Knöpfe klicken. Finde den Fehler damit, nicht durch Lesen des Quelltextes.

Überlege danach: Warum schreibt man trotzdem viele Tests für die Logik und nur wenige für die Oberfläche?
:::

:::codebude{id="java-gui-rueckblick-klicktest" height="740px" dock="Java: Test mit Klicks"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new ZaehlerBuehne(new Zaehler()));
}
```

```java ZaehlerTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class ZaehlerTest {

    @Test
    void logik() {
        Zaehler zaehler = new Zaehler();
        zaehler.plus();
        zaehler.plus();
        zaehler.minus();
        assertEquals(1, zaehler.getStand());
        zaehler.zurueck();
        assertEquals(0, zaehler.getStand());
    }

    @Test
    void oberflaeche() {
        Zaehler zaehler = new Zaehler();
        HeadlessGame spiel = new HeadlessGame(480, 360);
        spiel.setStage(new ZaehlerBuehne(zaehler));
        spiel.runTicks(2);
        // Hier fehlen Klicks und Prüfungen.
    }
}
```

```java Zaehler.java
/** Ein Zähler, der nie unter 0 fällt. */
public class Zaehler {

    private int stand;

    public void plus() {
        stand++;
    }

    public void minus() {
        if (stand > 0) {
            stand--;
        }
    }

    public void zurueck() {
        stand = 0;
    }

    public int getStand() {
        return stand;
    }
}
```

```java ZaehlerBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

/** Plus steht bei (-110, 0), Minus bei (110, 0), Zurück bei (0, -80). */
public class ZaehlerBuehne extends Stage {

    private Zaehler zaehler;
    private Text anzeige;

    public ZaehlerBuehne(Zaehler pZaehler) {
        zaehler = pZaehler;
        this.setColor(225, 235, 245);

        anzeige = new Text("0", 0, 100, 460);
        anzeige.setTextSize(40);
        this.add(anzeige);

        Button minus = new Button("minus") {
            @Override
            public void whenPressed() {
                zaehler.minus();
                zeige();
            }
        };
        minus.setPosition(110, 0);
        this.add(minus);

        Button plus = new Button("plus") {
            @Override
            public void whenPressed() {
                zaehler.plus();
                zeige();
            }
        };
        plus.setPosition(-110, 0);
        this.add(plus);

        Button zurueck = new Button("zurück") {
            @Override
            public void whenPressed() {
                zaehler.zurueck();
            }
        };
        zurueck.setPosition(0, -80);
        this.add(zurueck);
    }

    private void zeige() {
        anzeige.showText("" + zaehler.getStand());
    }

    public String getAnzeige() {
        return anzeige.getText();
    }
}
```

:::

::::collapsible{title="Tipp 1: Zeit vergehen lassen"}

Die Bibliothek arbeitet in Schritten (*ticks*). Nach jedem Klick muss etwas Zeit vergehen, zum Beispiel mit `spiel.runTicks(2)`. Sonst ist das Ereignis noch nicht verarbeitet.

Achte auf die Reihenfolge: Eine Bühne lässt sich erst erzeugen, wenn es ein Fenster gibt. `HeadlessGame` ist ein unsichtbares Fenster und kommt deshalb zuerst.

::::

::::collapsible{title="Tipp 2: Was prüfen?"}

Prüfe nach jedem Klick **zweierlei**: den Stand des Zählers und den Text der Anzeige.

::::

:::protect{password="java-q-10-6-3" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java ZaehlerTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class ZaehlerTest {

    private Zaehler zaehler;
    private ZaehlerBuehne buehne;
    private HeadlessGame spiel;

    @BeforeEach
    void starte() {
        zaehler = new Zaehler();
        spiel = new HeadlessGame(480, 360);
        buehne = new ZaehlerBuehne(zaehler);
        spiel.setStage(buehne);
        spiel.runTicks(2);
    }

    void klicke(double pX, double pY) {
        spiel.click(pX, pY);
        spiel.runTicks(2);
    }

    @Test
    void plusUndMinus() {
        klicke(-110, 0);
        klicke(-110, 0);
        klicke(110, 0);
        assertEquals(1, zaehler.getStand());
        assertEquals("1", buehne.getAnzeige());
    }

    @Test
    void zurueck() {
        klicke(-110, 0);
        klicke(0, -80);
        assertEquals(0, zaehler.getStand());
        assertEquals("0", buehne.getAnzeige(), "Die Anzeige wurde nicht aufgefrischt.");
    }
}
```

`@BeforeEach` sorgt dafür, dass die Methode `starte` vor **jedem** Test läuft.

Der zweite Test scheitert: Der Zähler steht auf 0, die Anzeige bleibt aber bei 1. In der Methode des Knopfes „zurück“ fehlt der Aufruf von `zeige()`. Mit einem **Beobachter** wäre das nicht passiert, denn dann meldet der Zähler jede Änderung selbst.

**Warum nur wenige solche Tests?** Sie sind langsamer und empfindlich: Verschiebst du einen Knopf um 100 Pixel, scheitern sie, obwohl nichts kaputt ist. Je mehr Regeln in der Logik stehen, desto weniger muss man an der Oberfläche testen.

:::

<!--
Rückblick zu KLP QPh LK (07.08.2026): Aufgabe 1 zielt auf die Nutzung
selbstrecherchierter Klassenbibliotheken, Aufgabe 2 auf Modellierung und
Trennung, Aufgabe 3 auf Testanwendungen zum systematischen Prüfen der
Funktionalität.
-->

---

## Selbsttest

::::multievent

**1. Welche Reihenfolge hilft, wenn du eine unbekannte Klasse benutzen willst?**

{S1{Paket für den import finden}}

{S1{Konstruktor lesen und ein Objekt erzeugen}}

{S1{Methoden der Klasse und ihrer Oberklassen nachschlagen}}

{h{Ohne Objekt nützen dir die Methoden noch nichts.}}
{H{Richtig!}}

**2. Du überschreibst whenPressed, aber beim Klick passiert nichts. Welche Ursachen sind möglich?** (Mehrfachauswahl)

{c1{!Der Name der Methode ist falsch geschrieben, und @Override fehlt.}}

{c1{!Der Knopf wurde nicht zur Bühne hinzugefügt oder ist abgeschaltet.}}

{c1{Die Methode wurde in main nicht aufgerufen.}}

{h{Wer ruft Ereignismethoden auf?}}
{H{Richtig! Aufrufen musst du sie nicht selbst.}}

**3. Welchen Typ sollte das Attribut haben, in dem eine Logikklasse ihren Beobachter speichert?**

{r1{den Typ der Bühne}}

{r1{!den Typ einer Schnittstelle}}

{r1{den Typ Text}}

{h{Die Logik soll die Oberfläche nicht kennen.}}
{H{Richtig!}}

**4. Welche Aussage über die beiden Oberflächen für den Einlass stimmt?**

{r2{Sie brauchen verschiedene Logikklassen, weil Swing andere Koordinaten benutzt.}}

{r2{!Beide benutzen dieselbe unveränderte Datei Einlass.java.}}

{r2{Die Fassung mit Swing läuft auch im Browser.}}

{h{Was hast du beim Vergleich der Dateien gefunden?}}
{H{Richtig!}}

**5. Erlaubt sind 1 bis 12 Personen. Welche Werte prüfst du unbedingt?** (Mehrfachauswahl)

{c2{!0 und 1}}

{c2{!12 und 13}}

{c2{5 und 6}}

{h{An jeder Grenze: der letzte gültige und der erste ungültige Wert.}}
{H{Richtig!}}

**6. Ein KI-System nennt dir eine Methode, die du in der Dokumentation nicht findest. Was tust du zuerst?**

{r3{Ich benutze sie, denn sie wird schon stimmen.}}

{r3{!Ich sehe in den Oberklassen und in der passenden Version der Dokumentation nach.}}

{r3{Ich schreibe die ganze Bibliothek neu.}}

{h{Zwei harmlose Erklärungen solltest du vorher ausschließen.}}
{H{Richtig! Fehlt sie auch dort, gibt es sie wahrscheinlich nicht.}}

**7. Warum werden Regeln besser in der Logik getestet als über Klicks auf die Oberfläche?**

{r4{Weil Oberflächen keine Fehler enthalten.}}

{r4{Weil Tests keine Klicks auslösen können.}}

{r4{!Weil solche Tests schneller sind und nicht scheitern, wenn sich nur das Aussehen ändert.}}

{h{Was passiert mit einem Klicktest, wenn ein Knopf umzieht?}}
{H{Richtig!}}

::::
