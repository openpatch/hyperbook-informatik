---
title: Fehlerfälle umsetzen
index: 3
permaid: netzwerke-fehlerfaelle-umsetzen
---

# Fehlerfälle umsetzen

Das heruntergeladene Spiel hängt, sobald jemand sein Fenster schließt. Auf dem Papier ist das Problem längst gelöst: mit Fassung 2. Jetzt kommt sie ins Programm.

## Erst der Test, dann das Programm

:::snippet{#merken}
Aus jedem Testablauf eines Protokolls wird ein Test im Programm: Schicke die Nachrichten nacheinander an die Logik und vergleiche die Antworten mit der Regeltabelle.

Schreibe den Test **zuerst**. Er muss scheitern, solange die Regel fehlt. Sonst prüft er nichts.
:::

:::snippet{#beispiel}
Der Testablauf „Zu früh gewählt“ wird zu diesem Test. Die Hilfsmethode `frage` schickt eine Nachricht und liefert alle Antworten als einen Text, jeweils mit Adresse und Doppelpunkt davor.

```java
@Test
void zuFrueh() {
    assertEquals("a:FEHLER 2 NICHT_ERLAUBT", frage("a", "WAHL STEIN"));
}
```
:::

Im Übungsbereich liegt die vollständige Fassung 1. Die Tests beschreiben Fassung 2.

:::codebude{id="netzwerke-fehlerfaelle-umsetzen-spiel" height="760px" dock="Java: Fassung 2"}

```java Main.java
import nrw.Queue;

Spielleitung leitung = new Spielleitung();

void main() {
    sende("a", "ANMELDEN Ada");
    sende("b", "ANMELDEN Ben");
    sende("a", "WAHL STEIN");
    sende("b", "WAHL SCHERE");
    sende("b", "ENDE");
}

/** Spielt das Netzwerk: Zeigt die Nachricht und alle Antworten. */
void sende(String pAdresse, String pNachricht) {
    IO.println(pAdresse + " > " + pNachricht);
    Queue<Antwort> antworten = leitung.verarbeite(pAdresse, pNachricht);
    while (!antworten.isEmpty()) {
        IO.println("    " + antworten.front().getAdresse() + " < " + antworten.front().getText());
        antworten.dequeue();
    }
}
```

```java Spielleitung.java
import nrw.Queue;

/**
 * Die Regeln des Protokolls „Schere, Stein, Papier“, Fassung 1.
 * Die Klasse weiß nichts vom Netzwerk: Sie bekommt eine Nachricht und
 * liefert die Antworten, die verschickt werden sollen.
 */
public class Spielleitung {

    private Spieler erster;
    private Spieler zweiter;
    private Queue<Antwort> antworten;

    /** Verarbeitet eine Nachricht und liefert die Antworten in der richtigen Reihenfolge. */
    public Queue<Antwort> verarbeite(String pAdresse, String pNachricht) {
        antworten = new Queue<>();
        String[] teile = pNachricht.trim().split(" ");
        Spieler spieler = suche(pAdresse);

        if (teile[0].equals("ANMELDEN") && teile.length == 2 && spieler == null && !istVoll()) {
            meldeAn(new Spieler(pAdresse, teile[1]));
        } else if (teile[0].equals("WAHL") && teile.length == 2 && istGeste(teile[1])
                && spieler != null && spieler.getZustand().equals("AMZUG")) {
            waehle(spieler, teile[1]);
        } else if (teile[0].equals("ENDE") && teile.length == 1 && spieler != null) {
            antworte(spieler, "TSCHUESS");
            entferne(spieler);
        }
        // Fassung 1 sagt nichts zu allen anderen Nachrichten. Der Server schweigt.
        return antworten;
    }

    /** Wird aufgerufen, wenn eine Verbindung endet. Fassung 1 hat dafür keine Regel. */
    public Queue<Antwort> trenne(String pAdresse) {
        antworten = new Queue<>();
        return antworten;
    }

    private void meldeAn(Spieler pSpieler) {
        if (erster == null) {
            erster = pSpieler;
        } else {
            zweiter = pSpieler;
        }
        antworte(pSpieler, "WILLKOMMEN " + pSpieler.getName());

        if (istVoll()) {
            Spieler gegner = gegnerVon(pSpieler);
            pSpieler.setZustand("AMZUG");
            gegner.setZustand("AMZUG");
            antworte(pSpieler, "START " + gegner.getName());
            antworte(gegner, "START " + pSpieler.getName());
        }
    }

    private void waehle(Spieler pSpieler, String pGeste) {
        pSpieler.setWahl(pGeste);
        pSpieler.setZustand("GEWAEHLT");
        antworte(pSpieler, "ANGENOMMEN");

        Spieler gegner = gegnerVon(pSpieler);
        if (gegner.getZustand().equals("GEWAEHLT")) {
            antworte(pSpieler, "ERGEBNIS " + urteil(pGeste, gegner.getWahl()) + " " + gegner.getWahl());
            antworte(gegner, "ERGEBNIS " + urteil(gegner.getWahl(), pGeste) + " " + pGeste);
            pSpieler.setZustand("AMZUG");
            gegner.setZustand("AMZUG");
        }
    }

    private void entferne(Spieler pSpieler) {
        Spieler gegner = gegnerVon(pSpieler);
        erster = gegner;
        zweiter = null;
        if (gegner != null) {
            gegner.setZustand("WARTEND");
            antworte(gegner, "GEGNERWEG");
        }
    }

    /** Liefert GEWONNEN, VERLOREN oder UNENTSCHIEDEN aus Sicht der ersten Geste. */
    public String urteil(String pEigene, String pAndere) {
        if (pEigene.equals(pAndere)) {
            return "UNENTSCHIEDEN";
        }
        boolean gewonnen = pEigene.equals("SCHERE") && pAndere.equals("PAPIER")
                || pEigene.equals("STEIN") && pAndere.equals("SCHERE")
                || pEigene.equals("PAPIER") && pAndere.equals("STEIN");
        return gewonnen ? "GEWONNEN" : "VERLOREN";
    }

    private boolean istGeste(String pText) {
        return pText.equals("SCHERE") || pText.equals("STEIN") || pText.equals("PAPIER");
    }

    private boolean istVoll() {
        return erster != null && zweiter != null;
    }

    private Spieler suche(String pAdresse) {
        if (erster != null && erster.getAdresse().equals(pAdresse)) {
            return erster;
        }
        if (zweiter != null && zweiter.getAdresse().equals(pAdresse)) {
            return zweiter;
        }
        return null;
    }

    private Spieler gegnerVon(Spieler pSpieler) {
        return pSpieler == erster ? zweiter : erster;
    }

    private void antworte(Spieler pSpieler, String pText) {
        antworten.enqueue(new Antwort(pSpieler.getAdresse(), pText));
    }
}
```

```java Spieler.java readonly
/** Was der Server über einen angemeldeten Client weiß. */
public class Spieler {

    private String adresse;
    private String name;
    private String zustand;
    private String wahl;

    public Spieler(String pAdresse, String pName) {
        adresse = pAdresse;
        name = pName;
        zustand = "WARTEND";
        wahl = "";
    }

    public String getAdresse() {
        return adresse;
    }

    public String getName() {
        return name;
    }

    /** Liefert WARTEND, AMZUG oder GEWAEHLT. */
    public String getZustand() {
        return zustand;
    }

    public void setZustand(String pZustand) {
        zustand = pZustand;
    }

    public String getWahl() {
        return wahl;
    }

    public void setWahl(String pWahl) {
        wahl = pWahl;
    }
}
```

```java Antwort.java readonly
/** Eine Nachricht des Servers und die Adresse des Clients, der sie bekommen soll. */
public class Antwort {

    private String adresse;
    private String text;

    public Antwort(String pAdresse, String pText) {
        adresse = pAdresse;
        text = pText;
    }

    public String getAdresse() {
        return adresse;
    }

    public String getText() {
        return text;
    }
}
```

```java SpielleitungTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;
import nrw.Queue;

class SpielleitungTest {

    private Spielleitung leitung = new Spielleitung();

    /** Schickt eine Nachricht und schreibt alle Antworten in eine Zeile. */
    private String frage(String pAdresse, String pNachricht) {
        return alsText(leitung.verarbeite(pAdresse, pNachricht));
    }

    private String alsText(Queue<Antwort> pAntworten) {
        String text = "";
        while (!pAntworten.isEmpty()) {
            Antwort a = pAntworten.front();
            pAntworten.dequeue();
            text = text + (text.isEmpty() ? "" : ", ") + a.getAdresse() + ":" + a.getText();
        }
        return text;
    }

    @Test @DisplayName("Der normale Ablauf bleibt gleich")
    void normal() {
        assertEquals("a:WILLKOMMEN Ada", frage("a", "ANMELDEN Ada"));
        assertEquals("b:WILLKOMMEN Ben, b:START Ada, a:START Ben", frage("b", "ANMELDEN Ben"));
        assertEquals("a:ANGENOMMEN", frage("a", "WAHL STEIN"));
        assertEquals("b:ANGENOMMEN, b:ERGEBNIS GEWONNEN STEIN, a:ERGEBNIS VERLOREN PAPIER", frage("b", "WAHL PAPIER"));
        assertEquals("b:TSCHUESS, a:GEGNERWEG", frage("b", "ENDE"));
    }

    @Test @DisplayName("Basis: FEHLER 1 bei unbekannten Nachrichten")
    void unbekannt() {
        assertEquals("a:FEHLER 1 UNBEKANNT", frage("a", "QUATSCH"));
        assertEquals("a:WILLKOMMEN Ada", frage("a", "ANMELDEN Ada"), "Nach einem Fehler geht es normal weiter.");
        assertEquals("a:FEHLER 1 UNBEKANNT", frage("a", "wahl STEIN"));
    }

    @Test @DisplayName("Basis: FEHLER 2, wenn die Nachricht gerade nicht erlaubt ist")
    void nichtErlaubt() {
        assertEquals("a:FEHLER 2 NICHT_ERLAUBT", frage("a", "WAHL STEIN"));
        frage("a", "ANMELDEN Ada");
        assertEquals("a:FEHLER 2 NICHT_ERLAUBT", frage("a", "WAHL STEIN"));
        assertEquals("a:FEHLER 2 NICHT_ERLAUBT", frage("a", "ANMELDEN Ada"));
        frage("b", "ANMELDEN Ben");
        frage("a", "WAHL STEIN");
        assertEquals("a:FEHLER 2 NICHT_ERLAUBT", frage("a", "WAHL PAPIER"), "Eine Wahl steht fest.");
    }

    @Test @DisplayName("Standard: FEHLER 3 bei falschen Angaben")
    void ungueltig() {
        assertEquals("a:FEHLER 3 UNGUELTIG", frage("a", "ANMELDEN"));
        frage("a", "ANMELDEN Ada");
        frage("b", "ANMELDEN Ben");
        assertEquals("a:FEHLER 3 UNGUELTIG", frage("a", "WAHL BRUNNEN"));
        assertEquals("a:FEHLER 3 UNGUELTIG", frage("a", "WAHL"));
        assertEquals("a:ANGENOMMEN", frage("a", "WAHL STEIN"), "Danach darf man noch wählen.");
    }

    @Test @DisplayName("Standard: FEHLER 4 und 5 bei vergebenem Namen und vollem Spiel")
    void vergebenUndVoll() {
        frage("a", "ANMELDEN Ada");
        assertEquals("b:FEHLER 4 NAME_VERGEBEN", frage("b", "ANMELDEN Ada"));
        frage("b", "ANMELDEN Ben");
        assertEquals("c:FEHLER 5 SPIEL_VOLL", frage("c", "ANMELDEN Cem"));
    }

    @Test @DisplayName("Standard: Reißt eine Verbindung ab, erfährt es der andere")
    void abbruch() {
        frage("a", "ANMELDEN Ada");
        frage("b", "ANMELDEN Ben");
        frage("a", "WAHL STEIN");
        assertEquals("b:GEGNERWEG", alsText(leitung.trenne("a")));
        assertEquals("", alsText(leitung.trenne("a")), "Ein zweites Ende ändert nichts.");
        assertEquals("c:WILLKOMMEN Cem, c:START Ben, b:START Cem", frage("c", "ANMELDEN Cem"));
    }

    @Test @DisplayName("Standard: ENDE ist auch ohne Anmeldung erlaubt")
    void endeOhneAnmeldung() {
        assertEquals("a:TSCHUESS", frage("a", "ENDE"));
    }
}
```

:::

:::snippet{#aufgabe}
Starte die Tests, **bevor** du etwas änderst. Sage voraus, welcher der sieben Tests schon jetzt grün ist.
:::

::::collapsible{title="Auflösung"}

Nur „Der normale Ablauf bleibt gleich“. Er schützt dich davor, beim Umbauen etwas kaputt zu machen, das schon funktioniert.

::::

## Aufgaben

### Basisaufgabe: Fehler 1 und 2

:::snippet{#aufgabe}
a) Ergänze eine Methode `fehler(String pAdresse, String pText)`, die eine Antwort mit `FEHLER` davor an die Schlange anhängt.

b) Baue `verarbeite` so um, dass unbekannte Befehle `FEHLER 1` auslösen und bekannte Befehle zur falschen Zeit `FEHLER 2`.

Die beiden Basistests sollen grün werden.
:::

::::collapsible{title="Tipp 1: Warum nicht antworte?"}

`antworte` braucht ein Objekt der Klasse `Spieler`. Wer noch nicht angemeldet ist, hat keines. Hänge deshalb direkt `new Antwort(pAdresse, …)` an.

::::

::::collapsible{title="Tipp 2: Zuerst der Befehl"}

Bisher prüft jede Bedingung Befehl, Angaben und Zustand auf einmal. Entscheide jetzt zuerst **nur** nach dem Befehl und erst innerhalb des Zweigs nach Zustand und Angaben.

::::

::::collapsible{title="Tipp 3: Gerüst"}

```java
if (teile[0].equals("ANMELDEN")) {
    if (spieler != null) {
        fehler(pAdresse, "2 NICHT_ERLAUBT");
    } else if (teile.length == 2 && !istVoll()) {
        meldeAn(new Spieler(pAdresse, teile[1]));
    }
} else if (teile[0].equals("WAHL")) {
    // genauso
} else if (teile[0].equals("ENDE") && teile.length == 1) {
    // wie bisher, aber Vorsicht: spieler kann null sein
} else {
    fehler(pAdresse, "1 UNBEKANNT");
}
```

::::

### Standardaufgabe: Fassung 2 vollständig

:::snippet{#aufgabe}
a) Ergänze `FEHLER 3`, `FEHLER 4` und `FEHLER 5`.

b) Ergänze die Methode `trenne`. Reißt eine Verbindung ab, bekommt die andere Person `GEGNERWEG`.

c) Erlaube `ENDE` auch ohne Anmeldung.

d) Kopiere deine `Spielleitung` in das heruntergeladene Projekt. Schließe im Spiel ein Fenster. Was hat sich geändert? Welche anderen Klassen musstest du anpassen?
:::

::::collapsible{title="Tipp 1: Die Reihenfolge der Prüfungen"}

Bei `ANMELDEN`: Zustand, Zahl der Angaben, Name vergeben, Spiel voll. Bei `WAHL`: Zustand, dann Angaben.

::::

::::collapsible{title="Tipp 2: trenne"}

Suche den Spieler zur Adresse. Gibt es einen, erledigt `entferne` den Rest.

::::

::::protect{password="netz-6-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Diese Methoden ändern sich oder kommen dazu:

```java Spielleitung.java
/** Verarbeitet eine Nachricht und liefert die Antworten in der richtigen Reihenfolge. */
public Queue<Antwort> verarbeite(String pAdresse, String pNachricht) {
    antworten = new Queue<>();
    String[] teile = pNachricht.trim().split(" ");
    Spieler spieler = suche(pAdresse);

    if (teile[0].equals("ANMELDEN")) {
        if (spieler != null) {
            fehler(pAdresse, "2 NICHT_ERLAUBT");
        } else if (teile.length != 2) {
            fehler(pAdresse, "3 UNGUELTIG");
        } else if (istVergeben(teile[1])) {
            fehler(pAdresse, "4 NAME_VERGEBEN");
        } else if (istVoll()) {
            fehler(pAdresse, "5 SPIEL_VOLL");
        } else {
            meldeAn(new Spieler(pAdresse, teile[1]));
        }
    } else if (teile[0].equals("WAHL")) {
        if (spieler == null || !spieler.getZustand().equals("AMZUG")) {
            fehler(pAdresse, "2 NICHT_ERLAUBT");
        } else if (teile.length != 2 || !istGeste(teile[1])) {
            fehler(pAdresse, "3 UNGUELTIG");
        } else {
            waehle(spieler, teile[1]);
        }
    } else if (teile[0].equals("ENDE") && teile.length == 1) {
        antworten.enqueue(new Antwort(pAdresse, "TSCHUESS"));
        if (spieler != null) {
            entferne(spieler);
        }
    } else {
        fehler(pAdresse, "1 UNBEKANNT");
    }
    return antworten;
}

/** Wird aufgerufen, wenn eine Verbindung endet. Der andere erfährt davon. */
public Queue<Antwort> trenne(String pAdresse) {
    antworten = new Queue<>();
    Spieler spieler = suche(pAdresse);
    if (spieler != null) {
        entferne(spieler);
    }
    return antworten;
}

private boolean istVergeben(String pName) {
    return erster != null && erster.getName().equals(pName)
            || zweiter != null && zweiter.getName().equals(pName);
}

private void fehler(String pAdresse, String pText) {
    antworten.enqueue(new Antwort(pAdresse, "FEHLER " + pText));
}
```

d) Die andere Person bekommt jetzt `GEGNERWEG`. Keine andere Klasse musste sich ändern. Das ist der Lohn für die Trennung von Regeln und Netzwerk.

::::

### Knobelaufgabe: Deine eigene Regel

:::snippet{#challenge}
Setze eine Erweiterung aus [Lektion 3.2](../03-protokoll-erweitern/02-neue-regeln) um: Spiel bis drei Punkte, Revanche oder fünf Gesten. Oder nimm dein eigenes Protokoll aus Kapitel 5.

a) Schreibe zuerst mindestens zwei neue Tests in `SpielleitungTest`.

b) Setze die Regeln um, bis alle Tests grün sind, auch die alten.

c) Probiere sie im heruntergeladenen Projekt mit zwei Clients aus.
:::

::::protect{password="netz-6-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Als Beispiel das Spiel **bis drei Punkte**. So kann ein Test aussehen:

```java
@Test
void dreiPunkte() {
    frage("a", "ANMELDEN Ada");
    frage("b", "ANMELDEN Ben");
    for (int i = 1; i <= 2; i++) {
        frage("a", "WAHL STEIN");
        assertEquals("b:ANGENOMMEN, b:ERGEBNIS VERLOREN STEIN, b:STAND 0 " + i
                + ", a:ERGEBNIS GEWONNEN SCHERE, a:STAND " + i + " 0", frage("b", "WAHL SCHERE"));
    }
    frage("a", "WAHL STEIN");
    assertEquals("b:ANGENOMMEN, b:ERGEBNIS VERLOREN STEIN, b:NIEDERLAGE, a:ERGEBNIS GEWONNEN SCHERE, a:SIEG",
            frage("b", "WAHL SCHERE"));
}
```

Und so die Umsetzung: `Spieler` bekommt ein Attribut `punkte` mit `getPunkte()` und `setPunkte(int pPunkte)`. In `waehle` ändert sich der letzte Teil:

```java
private void waehle(Spieler pSpieler, String pGeste) {
    pSpieler.setWahl(pGeste);
    pSpieler.setZustand("GEWAEHLT");
    antworte(pSpieler, "ANGENOMMEN");

    Spieler gegner = gegnerVon(pSpieler);
    if (gegner.getZustand().equals("GEWAEHLT")) {
        String urteil = urteil(pGeste, gegner.getWahl());
        if (urteil.equals("GEWONNEN")) {
            pSpieler.setPunkte(pSpieler.getPunkte() + 1);
        } else if (urteil.equals("VERLOREN")) {
            gegner.setPunkte(gegner.getPunkte() + 1);
        }
        schliesseRundeAb(pSpieler, gegner);
        schliesseRundeAb(gegner, pSpieler);
    }
}

/** Schickt einer Person Ergebnis und Stand und setzt ihren Zustand. */
private void schliesseRundeAb(Spieler pSpieler, Spieler pGegner) {
    antworte(pSpieler, "ERGEBNIS " + urteil(pSpieler.getWahl(), pGegner.getWahl()) + " " + pGegner.getWahl());
    if (pSpieler.getPunkte() == 3 || pGegner.getPunkte() == 3) {
        antworte(pSpieler, pSpieler.getPunkte() == 3 ? "SIEG" : "NIEDERLAGE");
        pSpieler.setZustand("SPIELENDE");
    } else {
        antworte(pSpieler, "STAND " + pSpieler.getPunkte() + " " + pGegner.getPunkte());
        pSpieler.setZustand("AMZUG");
    }
}
```

Die Regel „`WAHL` ist in `SPIELENDE` nicht erlaubt“ gilt von selbst, denn `verarbeite` lässt `WAHL` nur im Zustand `AMZUG` zu. In `meldeAn` und `entferne` müssen die Punkte auf 0 gesetzt werden, wenn ein neues Spiel beginnt.

::::

---

## Selbsttest

::::multievent{id="netzwerke-fehlerfaelle-umsetzen-quiz"}

**1. Warum soll ein neuer Test zuerst scheitern?**

{r1{weil Tests nur einmal laufen}}

{r1{!weil man sonst nicht weiß, ob er die neue Regel wirklich prüft}}

{r1{weil Java es verlangt}}

{h{Ein Test, der immer grün ist, sagt nichts aus.}}
{H{Richtig.}}

**2. In welcher Methode wird der Verbindungsabbruch behandelt?**

{r2{in urteil}}

{r2{in meldeAn}}

{r2{!in trenne}}

{h{Sie wird aufgerufen, wenn eine Verbindung endet.}}
{H{Richtig.}}

**3. Warum prüft verarbeite zuerst den Befehl und dann den Zustand?**

{r3{!So lassen sich FEHLER 1 und FEHLER 2 unterscheiden.}}

{r3{Der Zustand ist geheim.}}

{r3{Die Prüfung läuft dadurch in einem anderen Thread.}}

{h{Wann ist ein Befehl unbekannt, wann nur unpassend?}}
{H{Richtig.}}

**4. Welche Klassen ändern sich beim Schritt von Fassung 1 zu Fassung 2?**

{r4{Server und Client}}

{r4{!nur die Spielleitung}}

{r4{alle}}

{h{Wo stehen die Regeln?}}
{H{Richtig.}}

**5. Ein Client ohne Anmeldung sendet Quatsch. Warum darf der Server hier nicht auf das Spieler-Objekt zugreifen?**

{r5{Es ist gerade geschützt.}}

{r5{Es gehört dem anderen Client.}}

{r5{!Es gibt keines, die Suche liefert null.}}

{h{NEU heißt: noch nicht angemeldet.}}
{H{Richtig.}}

::::
