---
title: "Kleines Projekt: Rechnung teilen"
index: 5
permaid: java-rechnung-teilen
keywords:
  - java
  - qphase
  - lk
scripts:
  - /wc/oop-testfaelle.js
---

# Kleines Projekt: Rechnung teilen

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: implementieren Klassen und Schnittstellen in einer Programmiersprache auch unter Nutzung selbstrecherchierter Klassenbibliotheken (I). Algorithmen: entwickeln Testanwendungen zum systematischen Prüfen der Funktionalität von Programmen auch unter Berücksichtigung von Sonderfällen und Fehlermeldungen (I) -->

Pizza mit Freunden: 47,30 Euro, fünf Leute, 10 % Trinkgeld. Wer zahlt wie viel? Jetzt baust du eine kleine App, die das ausrechnet und die **nicht abstürzt**, wenn jemand „viel“ statt einer Zahl eintippt.

## Der Auftrag

:::snippet{#aufgabe}
**Die App „Rechnung teilen“**

- Den Betrag tippt man ein, zum Beispiel `47,30`. Erlaubt sind 1 bis 4 Ziffern vor dem Komma und höchstens zwei dahinter.
- Bei einer ungültigen Eingabe bleibt der **alte** Betrag stehen, und eine Meldung erklärt, wie es richtig geht.
- Es teilen sich 1 bis 12 Personen die Rechnung.
- Als Trinkgeld kann man 0, 5 oder 10 Prozent wählen.
- Angezeigt wird, was jede Person zahlt. Es wird auf den nächsten Cent **aufgerundet**, damit das Geld sicher reicht.
:::

Bevor du anfängst, entscheide: Welche Sätze beschreiben **Regeln**, welche das **Aussehen**?

::textinput{id="java-rechnung-teilen-planung" placeholder="Logik: ... Oberfläche: ..." height="120px"}

::::collapsible{title="Auflösung"}

**Logik:** gültige Schreibweise des Betrags, alter Betrag bleibt stehen, 1 bis 12 Personen, Trinkgeld berechnen, aufrunden.

**Oberfläche:** welche Elemente es gibt, wo sie stehen, wie die Meldung erscheint, welche Trinkgelder zur Auswahl stehen.

::::

## Erst testen, dann bauen

Geldbeträge speichert man als **ganze Zahl in Cent**. Mit `double` entstehen Rundungsfehler: In Java ergibt `0.1 + 0.2` den Wert `0.30000000000000004`.

Die Methode `leseBetrag` wandelt eine Eingabe in Cent um und liefert −1, wenn sie ungültig ist. Hier ist eine **fehlerhafte** erste Fassung. Wähle Testfälle aus, die ihre Fehler aufdecken.

<oop-testfaelle id="java-rechnung-teilen-testfaelle" aufgabe="Wähle möglichst wenige Testfälle, die alle Äquivalenzklassen abdecken und beide Fehler finden." spezifikation="leseBetrag(text) liefert den Betrag in Cent. Erlaubt sind 1 bis 4 Ziffern, danach höchstens ein Komma mit 1 oder 2 Ziffern. Sonst ist das Ergebnis -1." faelle="47,30 | 4730 | 4730 | zwei Nachkommastellen | nein; 7 | 700 | 700 | ohne Komma | nein; 9999 | 999900 | 999900 | ohne Komma | ja; 12,5 | 1250 | 1205 | eine Nachkommastelle | ja; 10000 | -1 | 1000000 | zu groß | ja; viel | -1 | -1 | keine Zahl | nein; -5 | -1 | -1 | keine Zahl | ja"></oop-testfaelle>

:::snippet{#aufgabe}
Beschreibe die beiden Fehler in je einem Satz. Welche Eingaben fehlen in der Liste noch? Nenne mindestens zwei.
:::

::::collapsible{title="Auflösung"}

1. Bei **einer** Nachkommastelle wird falsch gerechnet: `12,5` sind 12 Euro und **50** Cent, nicht 5 Cent.
2. Zu große Beträge werden angenommen.

Es fehlen zum Beispiel die leere Eingabe, `12,345` mit drei Nachkommastellen, `3.50` mit Punkt, `,50` ohne Ziffer davor und ` 7 ` mit Leerzeichen am Rand.

::::

## Wähle deinen Weg

| Weg | Das machst du |
| --- | --- |
| **Basis** | Die Logik ist fertig. Du verbindest sie mit der vorgegebenen Oberfläche. |
| **Standard** | Du schreibst die Logik mit Tests und entwirfst die Oberfläche selbst. |
| **Knobeln** | Du nimmst eine Bibliothek deiner Wahl. |

## Basisaufgabe: Verbinden

:::snippet{#aufgabe}
Alle Elemente sind auf der Bühne, aber nichts passiert. Ergänze in `RechnungsBuehne` die drei markierten Stellen. Lies dafür zuerst die Dokumentation der Klasse `Rechnung`.

1. `betragEingegeben`: Gib den Text an die Rechnung weiter. Zeige die Meldung oder, wenn alles stimmt, das Ergebnis.
2. `personenGeaendert`: Gib die Anzahl weiter und zeige das Ergebnis.
3. `zeigeErgebnis`: Zeige zum Beispiel „Jede Person zahlt 10,41 Euro“.
:::

:::codebude{id="java-rechnung-teilen-verbinden" height="740px" dock="Java: Rechnung teilen, Basis"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new RechnungsBuehne(new Rechnung()));
}
```

```java RechnungsBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

/** Die Oberfläche für eine Rechnung. */
public class RechnungsBuehne extends Stage {

    private Rechnung rechnung;
    private Text ausgabe;

    public RechnungsBuehne(Rechnung pRechnung) {
        rechnung = pRechnung;
        this.setColor(225, 235, 245);

        TextField betrag = new TextField("Betrag, z. B. 47,30") {
            @Override
            public void whenSubmitted(String pText) {
                betragEingegeben(pText);
            }
        };
        betrag.setPosition(0, 120);
        this.add(betrag);

        Slider personen = new Slider("Personen", 1, 12, 1) {
            @Override
            public void whenChanged(double pWert) {
                personenGeaendert((int) pWert);
            }
        };
        personen.setStep(1);
        personen.setPosition(0, 60);
        this.add(personen);

        Choice trinkgeld = new Choice("Trinkgeld", "0 %", "5 %", "10 %") {
            @Override
            public void whenChanged(String pOption) {
                trinkgeldGewaehlt(this.getIndex() * 5);
            }
        };
        trinkgeld.setPosition(0, 0);
        this.add(trinkgeld);

        ausgabe = new Text("Gib einen Betrag ein.", 0, -90, 440);
        ausgabe.setTextSize(20);
        this.add(ausgabe);
    }

    public void betragEingegeben(String pText) {
        // 1. Deine Lösung
    }

    public void personenGeaendert(int pAnzahl) {
        // 2. Deine Lösung
    }

    /** So sieht eine fertige Methode aus. */
    public void trinkgeldGewaehlt(int pProzent) {
        rechnung.setzeTrinkgeld(pProzent);
        this.zeigeErgebnis();
    }

    private void zeigeErgebnis() {
        // 3. Deine Lösung
    }

    public String getAusgabe() {
        return ausgabe.getText();
    }
}
```

```java Rechnung.java
/** Teilt eine Rechnung auf. Alle Beträge sind ganze Zahlen in Cent. */
public class Rechnung {

    private int betrag;
    private int personen;
    private int trinkgeld;
    private String meldung;

    public Rechnung() {
        betrag = 0;
        personen = 1;
        trinkgeld = 0;
        meldung = "";
    }

    /**
     * Wandelt eine Eingabe wie "47,30" in Cent um.
     *
     * @return der Betrag in Cent oder -1, wenn die Eingabe ungültig ist
     */
    public int leseBetrag(String pText) {
        String text = pText.trim();
        if (!text.matches("[0-9]{1,4}(,[0-9]{1,2})?")) {
            return -1;
        }
        int komma = text.indexOf(",");
        if (komma == -1) {
            return Integer.parseInt(text) * 100;
        }
        int euro = Integer.parseInt(text.substring(0, komma));
        String hinten = text.substring(komma + 1);
        int cent = Integer.parseInt(hinten);
        if (hinten.length() == 1) {
            cent = cent * 10;
        }
        return euro * 100 + cent;
    }

    /** Übernimmt den Betrag. Liefert false und setzt eine Meldung, wenn die Eingabe ungültig ist. */
    public boolean setzeBetrag(String pText) {
        int cent = this.leseBetrag(pText);
        if (cent == -1) {
            meldung = "Schreibe den Betrag so: 47,30";
            return false;
        }
        betrag = cent;
        meldung = "";
        return true;
    }

    /** Erlaubt sind 1 bis 12 Personen. Sonst ändert sich nichts, und das Ergebnis ist false. */
    public boolean setzePersonen(int pAnzahl) {
        if (pAnzahl < 1 || pAnzahl > 12) {
            return false;
        }
        personen = pAnzahl;
        return true;
    }

    /** Setzt das Trinkgeld in Prozent, mindestens 0. */
    public void setzeTrinkgeld(int pProzent) {
        trinkgeld = Math.max(0, pProzent);
    }

    public int getBetrag() {
        return betrag;
    }

    /** Liefert Betrag plus Trinkgeld, kaufmännisch auf Cent gerundet. */
    public int getGesamt() {
        return betrag + (betrag * trinkgeld + 50) / 100;
    }

    /** Liefert den Anteil einer Person, aufgerundet auf den nächsten Cent. */
    public int getAnteil() {
        return (this.getGesamt() + personen - 1) / personen;
    }

    /** Liefert die Meldung zur letzten Eingabe, leer bei einer gültigen Eingabe. */
    public String getMeldung() {
        return meldung;
    }

    /** Macht aus 1041 den Text "10,41 Euro". */
    public String alsText(int pCent) {
        int cent = pCent % 100;
        String fuehrendeNull = cent < 10 ? "0" : "";
        return pCent / 100 + "," + fuehrendeNull + cent + " Euro";
    }
}
```

```java RechnungsBuehneTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import org.openpatch.scratch.*;

class RechnungsBuehneTest {

    /** Eine Bühne braucht ein Fenster. Für Tests reicht ein unsichtbares. */
    @BeforeEach
    void fenster() {
        new HeadlessGame(480, 360);
    }

    @Test
    void normalerAblauf() {
        RechnungsBuehne buehne = new RechnungsBuehne(new Rechnung());
        buehne.betragEingegeben("47,30");
        buehne.personenGeaendert(5);
        buehne.trinkgeldGewaehlt(10);
        assertTrue(buehne.getAusgabe().contains("10,41"), "Erwartet wird ein Text mit 10,41. Angezeigt wird: " + buehne.getAusgabe());
    }

    @Test
    void ungueltigeEingabe() {
        Rechnung rechnung = new Rechnung();
        RechnungsBuehne buehne = new RechnungsBuehne(rechnung);
        buehne.betragEingegeben("20");
        buehne.betragEingegeben("viel");
        assertEquals(rechnung.getMeldung(), buehne.getAusgabe(), "Bei einer ungültigen Eingabe erscheint die Meldung.");
        buehne.personenGeaendert(2);
        assertTrue(buehne.getAusgabe().contains("10,00"), "Der alte Betrag von 20 Euro gilt weiter.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Der Rückgabewert hilft"}

`setzeBetrag` liefert `true` oder `false`. Damit kannst du entscheiden, ob du das Ergebnis oder die Meldung zeigst.

::::

::::collapsible{title="Tipp 2: Cent als Text"}

Die Klasse `Rechnung` hat eine Methode `alsText`, die aus 1041 den Text „10,41 Euro“ macht.

::::

::::collapsible{title="Tipp 3: Gerüst für die erste Methode"}

```java
if (rechnung.setzeBetrag(pText)) {
    // Ergebnis zeigen
} else {
    ausgabe.showText(rechnung.getMeldung());
}
```

::::

:::protect{password="java-q-10-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java RechnungsBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

/** Die Oberfläche für eine Rechnung. */
public class RechnungsBuehne extends Stage {

    private Rechnung rechnung;
    private Text ausgabe;

    public RechnungsBuehne(Rechnung pRechnung) {
        rechnung = pRechnung;
        this.setColor(225, 235, 245);

        TextField betrag = new TextField("Betrag, z. B. 47,30") {
            @Override
            public void whenSubmitted(String pText) {
                betragEingegeben(pText);
            }
        };
        betrag.setPosition(0, 120);
        this.add(betrag);

        Slider personen = new Slider("Personen", 1, 12, 1) {
            @Override
            public void whenChanged(double pWert) {
                personenGeaendert((int) pWert);
            }
        };
        personen.setStep(1);
        personen.setPosition(0, 60);
        this.add(personen);

        Choice trinkgeld = new Choice("Trinkgeld", "0 %", "5 %", "10 %") {
            @Override
            public void whenChanged(String pOption) {
                trinkgeldGewaehlt(this.getIndex() * 5);
            }
        };
        trinkgeld.setPosition(0, 0);
        this.add(trinkgeld);

        ausgabe = new Text("Gib einen Betrag ein.", 0, -90, 440);
        ausgabe.setTextSize(20);
        this.add(ausgabe);
    }

    public void betragEingegeben(String pText) {
        if (rechnung.setzeBetrag(pText)) {
            this.zeigeErgebnis();
        } else {
            ausgabe.showText(rechnung.getMeldung());
        }
    }

    public void personenGeaendert(int pAnzahl) {
        rechnung.setzePersonen(pAnzahl);
        this.zeigeErgebnis();
    }

    /** So sieht eine fertige Methode aus. */
    public void trinkgeldGewaehlt(int pProzent) {
        rechnung.setzeTrinkgeld(pProzent);
        this.zeigeErgebnis();
    }

    private void zeigeErgebnis() {
        ausgabe.showText("Jede Person zahlt " + rechnung.alsText(rechnung.getAnteil()));
    }

    public String getAusgabe() {
        return ausgabe.getText();
    }
}
```

:::

## Standardaufgabe: Von den Tests zur App

:::snippet{#aufgabe}
a) Implementiere die Klasse `Rechnung`, bis alle vorgegebenen Tests grün sind.

b) Schreibe in `EigeneTests` mindestens **drei** weitere Tests für Fälle, an die noch niemand gedacht hat. Mindestens einer prüft eine **Meldung**.

c) Entwirf eine **eigene** Oberfläche dazu. Sie darf ganz anders aussehen als in der Basisaufgabe. Die Datei `Rechnung.java` bleibt dabei unverändert.
:::

:::codebude{id="java-rechnung-teilen-logik" height="740px" dock="Java: Rechnung teilen, Standard" files="create,rename,delete"}

```java Main.java
import org.openpatch.scratch.*;

void main() {
    Window fenster = new Window(480, 360);
    fenster.setStage(new MeineBuehne(new Rechnung()));
}
```

```java Rechnung.java
/** Teilt eine Rechnung auf. Alle Beträge sind ganze Zahlen in Cent. */
public class Rechnung {

    private int betrag;
    private int personen;
    private int trinkgeld;
    private String meldung;

    public Rechnung() {
        betrag = 0;
        personen = 1;
        trinkgeld = 0;
        meldung = "";
    }

    /**
     * Wandelt eine Eingabe wie "47,30" in Cent um.
     *
     * @return der Betrag in Cent oder -1, wenn die Eingabe ungültig ist
     */
    public int leseBetrag(String pText) {
        return -1; // ersetze diese Zeile
    }

    /** Übernimmt den Betrag. Liefert false und setzt eine Meldung, wenn die Eingabe ungültig ist. */
    public boolean setzeBetrag(String pText) {
        return false; // ersetze diese Zeile
    }

    /** Erlaubt sind 1 bis 12 Personen. Sonst ändert sich nichts, und das Ergebnis ist false. */
    public boolean setzePersonen(int pAnzahl) {
        return false; // ersetze diese Zeile
    }

    /** Setzt das Trinkgeld in Prozent, mindestens 0. */
    public void setzeTrinkgeld(int pProzent) {
        // Deine Lösung
    }

    public int getBetrag() {
        return betrag;
    }

    /** Liefert Betrag plus Trinkgeld, kaufmännisch auf Cent gerundet. */
    public int getGesamt() {
        return 0; // ersetze diese Zeile
    }

    /** Liefert den Anteil einer Person, aufgerundet auf den nächsten Cent. */
    public int getAnteil() {
        return 0; // ersetze diese Zeile
    }

    /** Liefert die Meldung zur letzten Eingabe, leer bei einer gültigen Eingabe. */
    public String getMeldung() {
        return meldung;
    }

    /** Macht aus 1041 den Text "10,41 Euro". */
    public String alsText(int pCent) {
        return ""; // ersetze diese Zeile
    }
}
```

```java MeineBuehne.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.ui.*;

public class MeineBuehne extends Stage {

    private Rechnung rechnung;

    public MeineBuehne(Rechnung pRechnung) {
        rechnung = pRechnung;
        this.setColor(225, 235, 245);
        // Dein Entwurf
    }
}
```

```java RechnungTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class RechnungTest {

    @Test
    void gueltigeBetraege() {
        Rechnung r = new Rechnung();
        assertEquals(4730, r.leseBetrag("47,30"));
        assertEquals(700, r.leseBetrag("7"));
        assertEquals(1250, r.leseBetrag("12,5"), "12,5 sind 12 Euro und 50 Cent.");
        assertEquals(1205, r.leseBetrag("12,05"));
        assertEquals(999999, r.leseBetrag("9999,99"));
        assertEquals(700, r.leseBetrag(" 7 "), "Leerzeichen am Rand stören nicht.");
    }

    @Test
    void ungueltigeBetraege() {
        Rechnung r = new Rechnung();
        assertEquals(-1, r.leseBetrag(""), "leere Eingabe");
        assertEquals(-1, r.leseBetrag("viel"), "keine Zahl");
        assertEquals(-1, r.leseBetrag("-5"), "negativ");
        assertEquals(-1, r.leseBetrag("12,345"), "drei Nachkommastellen");
        assertEquals(-1, r.leseBetrag("3.50"), "Punkt statt Komma");
        assertEquals(-1, r.leseBetrag("10000"), "zu groß");
        assertEquals(-1, r.leseBetrag(",50"), "nichts vor dem Komma");
    }

    @Test
    void meldungUndAlterBetrag() {
        Rechnung r = new Rechnung();
        assertTrue(r.setzeBetrag("20"));
        assertEquals("", r.getMeldung());
        assertFalse(r.setzeBetrag("viel"));
        assertFalse(r.getMeldung().isEmpty(), "Eine Meldung soll helfen.");
        assertEquals(2000, r.getGesamt(), "Der alte Betrag bleibt stehen.");
    }

    @Test
    void personen() {
        Rechnung r = new Rechnung();
        r.setzeBetrag("24");
        assertTrue(r.setzePersonen(12));
        assertEquals(200, r.getAnteil());
        assertFalse(r.setzePersonen(13));
        assertFalse(r.setzePersonen(0), "Durch 0 kann man nicht teilen.");
        assertEquals(200, r.getAnteil(), "Nach einer Ablehnung gelten die alten Werte.");
    }

    @Test
    void aufrunden() {
        Rechnung r = new Rechnung();
        r.setzeBetrag("10");
        r.setzePersonen(3);
        assertEquals(334, r.getAnteil(), "10 Euro durch 3 sind aufgerundet 3,34 Euro.");
    }

    @Test
    void trinkgeld() {
        Rechnung r = new Rechnung();
        r.setzeBetrag("47,30");
        r.setzeTrinkgeld(10);
        assertEquals(5203, r.getGesamt());
        r.setzePersonen(5);
        assertEquals(1041, r.getAnteil());
    }

    @Test
    void alsText() {
        Rechnung r = new Rechnung();
        assertEquals("10,41 Euro", r.alsText(1041));
        assertEquals("10,05 Euro", r.alsText(1005));
        assertEquals("0,07 Euro", r.alsText(7));
    }
}
```

```java EigeneTests.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class EigeneTests {

    @Test
    void meinErsterTest() {
        Rechnung rechnung = new Rechnung();
        assertEquals(0, rechnung.getAnteil(), "Ohne Betrag zahlt niemand etwas.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Eine Eingabe prüfen"}

Die Klasse `String` hat eine Methode `matches`, die einen Text mit einem Muster vergleicht. Das Muster für unsere Beträge lautet:

```java
pText.matches("[0-9]{1,4}(,[0-9]{1,2})?")
```

Gelesen: 1 bis 4 Ziffern, danach **vielleicht** (`?`) ein Komma mit 1 oder 2 Ziffern.

::::

::::collapsible{title="Tipp 2: Am Komma zerlegen"}

`indexOf(",")` liefert die Stelle des Kommas oder −1. Mit `substring` bekommst du die Teile davor und dahinter. Hat der hintere Teil nur **ein** Zeichen, musst du seinen Wert mit 10 multiplizieren.

::::

::::collapsible{title="Tipp 3: Runden ohne Kommazahlen"}

- **Aufrunden:** `(gesamt + personen - 1) / personen`. Rechne es mit 10 : 3 und mit 9 : 3 nach.
- **Kaufmännisch runden bei Prozenten:** `(betrag * trinkgeld + 50) / 100`

::::

::::collapsible{title="Tipp 4: Zwei Stellen für die Cent"}

Aus 1005 soll „10,05 Euro“ werden, nicht „10,5 Euro“. Ist `pCent % 100` kleiner als 10, setzt du eine `"0"` davor.

::::

:::protect{password="java-q-10-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Rechnung.java
/** Teilt eine Rechnung auf. Alle Beträge sind ganze Zahlen in Cent. */
public class Rechnung {

    private int betrag;
    private int personen;
    private int trinkgeld;
    private String meldung;

    public Rechnung() {
        betrag = 0;
        personen = 1;
        trinkgeld = 0;
        meldung = "";
    }

    /**
     * Wandelt eine Eingabe wie "47,30" in Cent um.
     *
     * @return der Betrag in Cent oder -1, wenn die Eingabe ungültig ist
     */
    public int leseBetrag(String pText) {
        String text = pText.trim();
        if (!text.matches("[0-9]{1,4}(,[0-9]{1,2})?")) {
            return -1;
        }
        int komma = text.indexOf(",");
        if (komma == -1) {
            return Integer.parseInt(text) * 100;
        }
        int euro = Integer.parseInt(text.substring(0, komma));
        String hinten = text.substring(komma + 1);
        int cent = Integer.parseInt(hinten);
        if (hinten.length() == 1) {
            cent = cent * 10;
        }
        return euro * 100 + cent;
    }

    /** Übernimmt den Betrag. Liefert false und setzt eine Meldung, wenn die Eingabe ungültig ist. */
    public boolean setzeBetrag(String pText) {
        int cent = this.leseBetrag(pText);
        if (cent == -1) {
            meldung = "Schreibe den Betrag so: 47,30";
            return false;
        }
        betrag = cent;
        meldung = "";
        return true;
    }

    /** Erlaubt sind 1 bis 12 Personen. Sonst ändert sich nichts, und das Ergebnis ist false. */
    public boolean setzePersonen(int pAnzahl) {
        if (pAnzahl < 1 || pAnzahl > 12) {
            return false;
        }
        personen = pAnzahl;
        return true;
    }

    /** Setzt das Trinkgeld in Prozent, mindestens 0. */
    public void setzeTrinkgeld(int pProzent) {
        trinkgeld = Math.max(0, pProzent);
    }

    public int getBetrag() {
        return betrag;
    }

    /** Liefert Betrag plus Trinkgeld, kaufmännisch auf Cent gerundet. */
    public int getGesamt() {
        return betrag + (betrag * trinkgeld + 50) / 100;
    }

    /** Liefert den Anteil einer Person, aufgerundet auf den nächsten Cent. */
    public int getAnteil() {
        return (this.getGesamt() + personen - 1) / personen;
    }

    /** Liefert die Meldung zur letzten Eingabe, leer bei einer gültigen Eingabe. */
    public String getMeldung() {
        return meldung;
    }

    /** Macht aus 1041 den Text "10,41 Euro". */
    public String alsText(int pCent) {
        int cent = pCent % 100;
        String fuehrendeNull = cent < 10 ? "0" : "";
        return pCent / 100 + "," + fuehrendeNull + cent + " Euro";
    }
}
```

Drei mögliche eigene Tests:

```java EigeneTests.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class EigeneTests {

    @Test
    void meldungVerschwindetWieder() {
        Rechnung rechnung = new Rechnung();
        rechnung.setzeBetrag("viel");
        assertFalse(rechnung.getMeldung().isEmpty());
        rechnung.setzeBetrag("8");
        assertEquals("", rechnung.getMeldung(), "Nach einer gültigen Eingabe ist die Meldung weg.");
    }

    @Test
    void geldReichtImmer() {
        Rechnung rechnung = new Rechnung();
        rechnung.setzeBetrag("47,30");
        for (int personen = 1; personen <= 12; personen++) {
            rechnung.setzePersonen(personen);
            int summe = rechnung.getAnteil() * personen;
            assertTrue(summe >= rechnung.getGesamt(), "Das Geld reicht nicht bei " + personen);
            assertTrue(summe - rechnung.getGesamt() < personen, "Es wird zu viel gezahlt bei " + personen);
        }
    }

    @Test
    void negativesTrinkgeld() {
        Rechnung rechnung = new Rechnung();
        rechnung.setzeBetrag("10");
        rechnung.setzeTrinkgeld(-50);
        assertEquals(1000, rechnung.getGesamt());
    }
}
```

Für die Oberfläche kannst du dich an der Lösung der Basisaufgabe orientieren.

:::

## Knobelaufgabe

:::snippet{#challenge}
**Eine Bibliothek deiner Wahl.** Nimm deine fertige Klasse `Rechnung` und erweitere die App mit einer Bibliothek, die du dir **selbst** erschließt. Zum Beispiel:

- **Swing:** Baue die Oberfläche auf deinem Rechner nach. Das Projekt aus [Lektion 4](./04-oberflaeche-und-daten-trennen) ist deine Vorlage.
- **`org.openpatch.scratch.drawing`:** Zeichne, wie sich die Rechnung auf Betrag und Trinkgeld verteilt.
- **`org.openpatch.scratch.save`:** Merke dir die letzte Einstellung bis zum nächsten Start.

Halte fest: Welche der fünf Fragen aus [Lektion 1](./01-dokumentation-lesen) war am schwersten zu beantworten? Wo war die Dokumentation unklar, und wie hast du dir geholfen?
:::

::textinput{id="java-rechnung-teilen-bibliothek" placeholder="Bibliothek: ... · So habe ich sie gefunden: ... · Schwierig war: ... · Lizenz: ..." height="150px"}

:::protect{password="java-q-10-5-3" description="Beispiellösung. Erfrage das Passwort bei deiner Lehrkraft."}

Ein Beispiel mit dem Paket `drawing`: ein Balken, dessen gelber Teil das Trinkgeld zeigt. Die Klasse kommt zur Lösung der Basisaufgabe dazu. In den Konstruktor der Bühne kommt die Zeile `this.add(new Anteilsbalken(rechnung));`.

```java Anteilsbalken.java
import org.openpatch.scratch.*;
import org.openpatch.scratch.drawing.*;

/** Zeigt, welcher Teil der Gesamtsumme Trinkgeld ist. */
public class Anteilsbalken extends DrawingSprite {

    private Rechnung rechnung;

    public Anteilsbalken(Rechnung pRechnung) {
        rechnung = pRechnung;
        this.setPosition(0, -140);
    }

    @Override
    public void draw(Drawing pZeichnung) {
        double breite = 300;
        pZeichnung.rectangle(0, 0, breite, 20, new Color(32, 36, 52));
        if (rechnung.getGesamt() > 0) {
            int trinkgeld = rechnung.getGesamt() - rechnung.getBetrag();
            double teil = breite * trinkgeld / rechnung.getGesamt();
            pZeichnung.rectangle(breite / 2 - teil / 2, 0, teil, 20, new Color(255, 196, 64));
        }
    }
}
```

`draw` wird bei jedem Bild von der Bibliothek aufgerufen. Koordinaten zählen von der Mitte der Figur aus, und auch ein Rechteck wird über seine **Mitte** angegeben. Beides steht in der [Dokumentation](https://scratch4j.openpatch.org/reference/drawing/Drawing).

:::

---

## Selbsttest

::::multievent

**1. Warum speichert die App Beträge als ganze Zahl in Cent?**

{r1{Weil Java keine Kommazahlen kennt.}}

{r1{!Weil bei Kommazahlen kleine Rundungsfehler entstehen können.}}

{r1{Weil ganze Zahlen auf der Bühne besser aussehen.}}

{h{Was ergibt 0,1 plus 0,2 in Java?}}
{H{Richtig!}}

**2. Wie viele Cent sind die Eingabe 12,5?**

{z{1250}}

{h{Eine Nachkommastelle steht für Zehntel, also für Zehn-Cent-Stücke.}}
{H{Richtig! Die 5 bedeutet 50 Cent.}}

**3. 10 Euro werden auf 3 Personen verteilt und auf den nächsten Cent aufgerundet. Wie viele Cent zahlt jede Person?**

{z{334}}

{h{1000 geteilt durch 3 ist 333 Rest 1.}}
{H{Richtig! Zusammen sind das 1002 Cent, das Geld reicht.}}

**4. Jemand tippt Unsinn in das Textfeld. Was ist ein gutes Verhalten?** (Mehrfachauswahl)

{c1{!Eine Meldung zeigt ein Beispiel für eine richtige Eingabe.}}

{c1{!Der letzte gültige Wert bleibt erhalten.}}

{c1{Das Programm beendet sich.}}

{c1{Das Programm rechnet stillschweigend mit 0 weiter.}}

{h{Was würde dir selbst am meisten helfen?}}
{H{Richtig!}}

**5. Welcher Test prüft eine Fehlermeldung?**

{r2{Der Anteil bei 20 Euro und 2 Personen ist 10 Euro.}}

{r2{!Nach der Eingabe von abc ist die Meldung nicht leer.}}

{r2{Der Regler steht am Anfang auf 1.}}

{h{Auch Texte für den Fehlerfall gehören zur Funktion des Programms.}}
{H{Richtig!}}

**6. Welche Klasse musst du ändern, wenn du die Bühne durch ein Fenster aus Swing ersetzt?**

{r3{Rechnung}}

{r3{RechnungTest}}

{r3{!keine der beiden, nur die Klasse der Oberfläche wird ersetzt}}

{h{Erinnere dich an den Einlass.}}
{H{Richtig!}}

::::
