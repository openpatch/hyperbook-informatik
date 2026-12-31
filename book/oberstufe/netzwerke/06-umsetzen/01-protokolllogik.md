---
title: Die Protokolllogik als Klasse
index: 1
permaid: netzwerke-protokolllogik
---

# Die Protokolllogik als Klasse

Um eine einzige Regel zu testen, müsstest du einen Server und zwei Clients starten, Namen eintippen und zweimal wählen. Bei jeder Änderung wieder. Das geht besser.

## Regeln und Netzwerk trennen

:::snippet{#merken}
Wir trennen zwei Aufgaben:

- Die **Protokolllogik** entscheidet: Welche Antworten folgen auf diese Nachricht? Sie weiß nichts vom Netzwerk.
- Der **Server** transportiert: Er nimmt Nachrichten an, fragt die Logik und verschickt ihre Antworten.

So kannst du die Regeln mit gewöhnlichen Tests prüfen, ganz ohne Verbindung.
:::

```mermaid
classDiagram
    class Spielleitung {
        -Spieler erster
        -Spieler zweiter
        +verarbeite(pAdresse, pNachricht) Queue~Antwort~
        +trenne(pAdresse) Queue~Antwort~
        +urteil(pEigene, pAndere) String
    }
    class Spieler {
        -String adresse
        -String name
        -String zustand
        -String wahl
    }
    class Antwort {
        -String adresse
        -String text
    }
    Spielleitung --> "0..2" Spieler
    Spielleitung ..> Antwort
```

Die Methode `verarbeite` bekommt eine Nachricht und die **Adresse** des Absenders. Sie liefert eine Schlange von Antworten. Jede Antwort nennt die Adresse, an die sie geht. Der Zustand jedes Clients steht im Objekt der Klasse `Spieler`. Wer noch `NEU` ist, hat kein solches Objekt.

:::snippet{#aufgabe}
Lies in der Klasse `Spielleitung` die Methoden `verarbeite` und `meldeAn`.

a) Welche Regel der Tabelle aus [Lektion 2.2](../02-protokoll-lesen/02-ablauf-und-zustaende) steckt in welcher Methode?

b) Wo im Quelltext steht das Ereignis `[Gegner da]`?

c) Was geschieht bei `WAHL STEIN` im Zustand `WARTEND`?
:::

:::codebude{id="netzwerke-protokolllogik-spiel" height="760px" dock="Java: Protokolllogik"}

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
 * Die Regeln des Protokolls „Schere, Stein, Papier“, Fassung 1. Zwei Stellen fehlen noch.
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
        // Aufgabe B: Ergänze hier.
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
        return "?"; // Aufgabe A: ersetze diese Zeile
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

```java SpielleitungTest.java hidden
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

    @Test @DisplayName("A: gleiche Gesten sind unentschieden")
    void gleich() {
        assertEquals("UNENTSCHIEDEN", leitung.urteil("STEIN", "STEIN"));
        assertEquals("UNENTSCHIEDEN", leitung.urteil("PAPIER", "PAPIER"));
    }

    @Test @DisplayName("A: alle drei Siege und alle drei Niederlagen")
    void siege() {
        assertEquals("GEWONNEN", leitung.urteil("SCHERE", "PAPIER"));
        assertEquals("GEWONNEN", leitung.urteil("STEIN", "SCHERE"));
        assertEquals("GEWONNEN", leitung.urteil("PAPIER", "STEIN"));
        assertEquals("VERLOREN", leitung.urteil("PAPIER", "SCHERE"));
        assertEquals("VERLOREN", leitung.urteil("SCHERE", "STEIN"));
        assertEquals("VERLOREN", leitung.urteil("STEIN", "PAPIER"));
    }

    @Test @DisplayName("B: Die erste Wahl wird nur angenommen")
    void ersteWahl() {
        frage("a", "ANMELDEN Ada");
        frage("b", "ANMELDEN Ben");
        assertEquals("a:ANGENOMMEN", frage("a", "WAHL STEIN"));
        assertEquals("", frage("a", "WAHL PAPIER"), "Eine zweite Wahl ignoriert Fassung 1.");
    }

    @Test @DisplayName("B: Nach der zweiten Wahl bekommen beide das Ergebnis")
    void zweiteWahl() {
        frage("a", "ANMELDEN Ada");
        frage("b", "ANMELDEN Ben");
        frage("a", "WAHL STEIN");
        assertEquals("b:ANGENOMMEN, b:ERGEBNIS VERLOREN STEIN, a:ERGEBNIS GEWONNEN SCHERE", frage("b", "WAHL SCHERE"));
    }

    @Test @DisplayName("B: Danach beginnt eine neue Runde")
    void neueRunde() {
        frage("a", "ANMELDEN Ada");
        frage("b", "ANMELDEN Ben");
        frage("a", "WAHL STEIN");
        frage("b", "WAHL SCHERE");
        assertEquals("b:ANGENOMMEN", frage("b", "WAHL PAPIER"));
        assertEquals("a:ANGENOMMEN, a:ERGEBNIS UNENTSCHIEDEN PAPIER, b:ERGEBNIS UNENTSCHIEDEN PAPIER", frage("a", "WAHL PAPIER"));
    }
}
```

:::

::::collapsible{title="Auflösung"}

a) `meldeAn` enthält die Regeln 1 und 2, `waehle` die Regeln 3 und 4, `entferne` die Regeln 5 und 6. Die Regeln 7 bis 9 stehen in `verarbeite` im Zweig für `ENDE`.

b) In `meldeAn`: `if (istVoll())`. Nach der Anmeldung sind beide Plätze besetzt.

c) Keine der drei Bedingungen ist erfüllt. Die Schlange bleibt leer, der Server schweigt.

::::

## Aufgaben

### Basisaufgabe: Das Urteil

:::snippet{#aufgabe}
Schreibe die Methode `urteil`. Sie bekommt die eigene Geste und die der anderen Person und liefert `GEWONNEN`, `VERLOREN` oder `UNENTSCHIEDEN`.

Drücke danach auf *Tests starten*. Die beiden Tests mit **A** sollen grün sein.
:::

::::collapsible{title="Tipp 1: Der einfachste Fall"}

Prüfe zuerst mit `equals`, ob beide Gesten gleich sind.

::::

::::collapsible{title="Tipp 2: Drei Siege"}

Es gibt nur drei Fälle, in denen man gewinnt. Verbinde sie mit `||`. Alles Übrige ist verloren.

::::

::::protect{password="netz-6-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
public String urteil(String pEigene, String pAndere) {
    if (pEigene.equals(pAndere)) {
        return "UNENTSCHIEDEN";
    }
    boolean gewonnen = pEigene.equals("SCHERE") && pAndere.equals("PAPIER")
            || pEigene.equals("STEIN") && pAndere.equals("SCHERE")
            || pEigene.equals("PAPIER") && pAndere.equals("STEIN");
    return gewonnen ? "GEWONNEN" : "VERLOREN";
}
```

::::

### Standardaufgabe: Wählen

:::snippet{#aufgabe}
Ergänze die Methode `waehle`. Sie setzt die Regeln 3 und 4 um:

1. Wahl und Zustand `GEWAEHLT` speichern
2. `ANGENOMMEN` antworten
3. Hat die andere Person auch gewählt, bekommen **beide** ihr `ERGEBNIS`, zuerst `pSpieler`. Danach sind beide wieder `AMZUG`.

Alle Tests sollen grün werden. Sieh dir auch die Ausgabe des Hauptprogramms an.
:::

::::collapsible{title="Tipp 1: Vorhandenes nutzen"}

`gegnerVon(pSpieler)` liefert die andere Person. `antworte(spieler, text)` hängt eine Antwort an die Schlange an. Ein Muster steht in `meldeAn`.

::::

::::collapsible{title="Tipp 2: Wessen Geste?"}

`ERGEBNIS` nennt die Geste der **anderen** Person. In den beiden Aufrufen sind die Rollen also vertauscht.

::::

::::collapsible{title="Tipp 3: Gerüst"}

```java
pSpieler.setWahl(pGeste);
// Zustand setzen und antworten
Spieler gegner = gegnerVon(pSpieler);
if (gegner.getZustand().equals("GEWAEHLT")) {
    // zwei Ergebnisse verschicken
    // beide Zustände zurücksetzen
}
```

::::

::::protect{password="netz-6-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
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
```

::::

### Knobelaufgabe: Viele Tische

:::snippet{#challenge}
Der Server soll beliebig viele Paare gleichzeitig spielen lassen.

a) Welche Klasse führst du ein? Welche Aufgaben behält die `Spielleitung`?

b) Woher weiß die `Spielleitung` bei einer Nachricht, zu welchem Tisch sie gehört?

c) Muss sich das Protokoll dafür ändern?

d) Setze deinen Entwurf um, wenn du magst.
:::

::::protect{password="netz-6-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Eine Klasse `Tisch` übernimmt fast alles, was jetzt in `Spielleitung` steht: zwei Plätze, Wahl und Auswertung. Die `Spielleitung` verwaltet eine Liste von Tischen, sucht einen Tisch mit freiem Platz und legt bei Bedarf einen neuen an.

b) Sie sucht den Tisch, an dem ein Spieler mit dieser **Adresse** sitzt.

c) Nein, nicht zwingend. Aus Sicht eines Clients ist alles wie vorher, nur `SPIEL_VOLL` kommt nicht mehr vor. Möchte man sich seinen Tisch aussuchen, braucht man neue Nachrichten, etwa `TISCHE` und `ANMELDEN name tisch`.

::::

---

## Selbsttest

::::multievent{id="netzwerke-protokolllogik-quiz"}

**1. Warum steht die Protokolllogik in einer eigenen Klasse?**

{r1{!Man kann sie ohne Netzwerk testen.}}

{r1{Java erlaubt nur eine Aufgabe je Klasse.}}

{r1{Dadurch werden Nachrichten verschlüsselt.}}

{h{Was müsstest du sonst bei jedem Test starten?}}
{H{Richtig.}}

**2. Was liefert die Methode verarbeite?**

{r2{den neuen Zustand des Clients}}

{r2{!alle Antworten samt Empfänger in der richtigen Reihenfolge}}

{r2{true, wenn die Nachricht gültig war}}

{h{Sieh dir den Rückgabetyp an.}}
{H{Richtig.}}

**3. Warum enthält eine Antwort eine Adresse?**

{r3{damit der Client weiß, wo der Server steht}}

{r3{weil IP-Adressen geheim sind}}

{r3{!weil eine Nachricht auch Antworten an den anderen Client auslösen kann}}

{h{Denke an START und ERGEBNIS.}}
{H{Richtig.}}

**4. Warum passt eine Schlange zu den Antworten?**

{r4{Sie sortiert die Antworten nach Länge.}}

{r4{!Die zuerst angehängte Antwort wird zuerst verschickt.}}

{r4{Sie kann nur eine Antwort aufnehmen.}}

{h{First in, first out.}}
{H{Richtig.}}

**5. Wo steht der Zustand NEU im Programm?**

{r5{!Nirgends ausdrücklich: Für diesen Client gibt es noch kein Objekt der Klasse Spieler.}}

{r5{im Attribut wahl}}

{r5{in der Klasse Antwort}}

{h{Was liefert die Suche nach der Adresse vor der Anmeldung?}}
{H{Richtig.}}

::::
