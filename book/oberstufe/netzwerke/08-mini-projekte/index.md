---
name: Mach dein Ding
index: 8
permaid: netzwerke-mini-projekte
scripts:
  - /wc/netz-simulator.js
  - /wc/protokoll-pruefer.js
---

# Mach dein Ding

:::alert{info}
**Nur Leistungskurs.** Der ganze Lernpfad gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du ihn überspringen.
:::

Jetzt bist du dran. Bau etwas, das **du** mit anderen benutzen möchtest: ein Spiel für die Pause, einen Chat mit verrückten Funktionen oder ein Quiz für die nächste Feier.

:::snippet{#merken}
**Diese Seite ist freiwillig. Es gibt keine Note.** Kein anderes Kapitel setzt dein Projekt voraus. Du darfst klein anfangen, allein oder zu zweit arbeiten und jederzeit aufhören.
:::

## Wie groß soll es werden?

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst verändern und im Browser ausprobieren |
| **Mittel** | 2 bis 3 Stunden | ein eigenes Protokoll entwerfen, prüfen und im Browser oder als Java-Logik umsetzen |
| **Groß** | offen, auch zu zweit | mit dem [Java-Projekt aus Kapitel 6](../06-umsetzen/02-client-und-server) über echte Verbindungen spielen |

## Idee 1: Dein Mehrspielerspiel

Das Startgerüst ist ein kleines Duell: Beide zählen abwechselnd weiter, immer um 1, 2 oder 3. Wer 21 erreicht oder überschreitet, **verliert**.

:::codebude{id="netzwerke-mini-projekte-spiel" height="700px" dock="Java: Dein Spiel"}

```java Main.java
import nrw.Queue;

Zaehlspiel spiel = new Zaehlspiel();

void main() {
    sende("a", "ANMELDEN Ada");
    sende("b", "ANMELDEN Ben");
    sende("a", "PLUS 3");
    sende("a", "PLUS 1");
    sende("b", "PLUS 2");
}

/** Spielt das Netzwerk: Zeigt die Nachricht und alle Antworten. */
void sende(String pAdresse, String pNachricht) {
    IO.println(pAdresse + " > " + pNachricht);
    Queue<Antwort> antworten = spiel.verarbeite(pAdresse, pNachricht);
    while (!antworten.isEmpty()) {
        IO.println("    " + antworten.front().getAdresse() + " < " + antworten.front().getText());
        antworten.dequeue();
    }
}
```

```java Zaehlspiel.java
import nrw.Queue;

/** Zwei Personen zählen abwechselnd weiter. Wer das Ziel erreicht, verliert. */
public class Zaehlspiel {

    private int ziel = 21;
    private int groessterSchritt = 3;

    private String[] adressen = new String[2];
    private String[] namen = new String[2];
    private int angemeldet = 0;
    private int amZug = 0;
    private int stand = 0;
    private Queue<Antwort> antworten;

    public Queue<Antwort> verarbeite(String pAdresse, String pNachricht) {
        antworten = new Queue<>();
        String[] teile = pNachricht.trim().split(" ");
        int nummer = suche(pAdresse);

        if (teile[0].equals("ANMELDEN") && teile.length == 2 && nummer == -1 && angemeldet < 2) {
            adressen[angemeldet] = pAdresse;
            namen[angemeldet] = teile[1];
            angemeldet = angemeldet + 1;
            antworte(pAdresse, "WILLKOMMEN " + teile[1]);
            if (angemeldet == 2) {
                beginne();
            }
        } else if (teile[0].equals("PLUS") && teile.length == 2 && angemeldet == 2 && nummer == amZug) {
            ziehe(teile[1]);
        } else {
            antworte(pAdresse, "FEHLER 2 NICHT_ERLAUBT");
        }
        return antworten;
    }

    private void ziehe(String pSchritt) {
        int schritt = pSchritt.matches("[0-9]") ? Integer.parseInt(pSchritt) : 0;
        if (schritt < 1 || schritt > groessterSchritt) {
            antworte(adressen[amZug], "FEHLER 3 UNGUELTIG");
            return;
        }
        stand = stand + schritt;
        if (stand >= ziel) {
            anBeide("ENDSTAND " + stand);
            antworte(adressen[amZug], "VERLOREN");
            antworte(adressen[1 - amZug], "GEWONNEN");
            beginne();
        } else {
            amZug = 1 - amZug;
            anBeide("STAND " + stand + " " + namen[amZug]);
        }
    }

    // Die Nachricht STAND nennt die Zahl und die Person, die am Zug ist.
    private void beginne() {
        stand = 0;
        anBeide("STAND 0 " + namen[amZug]);
    }

    private void anBeide(String pText) {
        antworte(adressen[0], pText);
        antworte(adressen[1], pText);
    }

    private void antworte(String pAdresse, String pText) {
        antworten.enqueue(new Antwort(pAdresse, pText));
    }

    private int suche(String pAdresse) {
        for (int i = 0; i < angemeldet; i++) {
            if (adressen[i].equals(pAdresse)) {
                return i;
            }
        }
        return -1;
    }
}
```

```java Antwort.java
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

:::

- **Klein:** Ändere Zielzahl und erlaubte Schritte. Gibt es eine Strategie, mit der man immer gewinnt?
- **Mittel:** Erfinde neue Züge, zum Beispiel einen Joker, der die andere Person aussetzen lässt. Ergänze die Regeltabelle und Tests.
- **Groß:** Ersetze im heruntergeladenen Projekt die `Spielleitung` durch dein Spiel und spiele es zu zweit.

Andere Spielideen: Wörterkette, Schiffe versenken auf einem kleinen Feld, ein gemeinsames Rätsel, bei dem jede Person nur die Hälfte der Hinweise bekommt.

## Idee 2: Ein Chat mit eigenen Funktionen

Das Startgerüst läuft als Regeltabelle im Simulator. `ich` wird durch den Namen des Absenders ersetzt.

<protokoll-pruefer id="netzwerke-mini-projekte-chat" titel="Mein Chat" regeln="NEU | ANMELDEN name | WILLKOMMEN name + andere: INFO name kommt | DABEI ;; DABEI | SAGE text... | alle: NACHRICHT ich text... | GLEICH ;; DABEI | KONFETTI | alle: KONFETTI_VON ich | GLEICH ;; DABEI | ENDE | andere: INFO ich geht + TSCHUESS | BEENDET ;; * | ENDE | TSCHUESS | BEENDET ;; * | * | FEHLER 1 UNBEKANNT | GLEICH" tests="Ein Gespräch: ANMELDEN Ada > SAGE Hallo zusammen > KONFETTI > ENDE"></protokoll-pruefer>

<netz-simulator id="netzwerke-mini-projekte-chat-spiel" protokoll="eigen" quelle="netzwerke-mini-projekte-chat" clients="Ada, Ben, Cem" stoerungen="verspaetet verloren" titel="Mein Chat im Simulator" aufgabe="Hast du oben Regeln geändert? Drücke auf „Regeln neu laden“."></netz-simulator>

- **Klein:** Ergänze zwei eigene Befehle, zum Beispiel `ANSTUPSEN` oder `STIMMUNG wort`.
- **Mittel:** Erfinde einen neuen Zustand, zum Beispiel `STUMM` oder `ABWESEND`. Was darf man darin noch?
- **Groß:** Setze den Chat mit `Server` und `Client` um. `sendToAll` hilft dir dabei.

## Idee 3: Quiz oder Abstimmung für deinen Kurs

Das Startgerüst stellt Fragen und zählt Punkte. Trage zuerst eigene Fragen ein.

:::codebude{id="netzwerke-mini-projekte-quiz" height="700px" dock="Java: Dein Quiz"}

```java Main.java
void main() {
    Quiz quiz = new Quiz();
    sende(quiz, "START");
    sende(quiz, "ANTWORT 2");
    sende(quiz, "ANTWORT 1");
    sende(quiz, "ANTWORT 1");
}

void sende(Quiz pQuiz, String pNachricht) {
    IO.println("> " + pNachricht);
    IO.println("    < " + pQuiz.verarbeite(pNachricht));
}
```

```java Quiz.java
/** Das Quiz für eine Person. */
public class Quiz {

    // Je Zeile: Frage, drei Antworten, Nummer der richtigen Antwort
    private String[][] fragen = {
        {"Wie viele Bits hat ein Byte?", "4", "8", "16", "2"},
        {"Welches Protokoll hält Nachrichten auf einer Verbindung in der Reihenfolge?", "TCP", "HTML", "SQL", "1"}
    };

    private int nummer = -1; // -1: noch nicht gestartet
    private int punkte = 0;

    public String verarbeite(String pNachricht) {
        String[] teile = pNachricht.trim().split(" ");

        if (teile[0].equals("START") && nummer == -1) {
            nummer = 0;
            return frageText();
        }
        if (teile[0].equals("ANTWORT") && teile.length == 2 && nummer >= 0 && nummer < fragen.length) {
            boolean richtig = teile[1].equals(fragen[nummer][4]);
            if (richtig) {
                punkte = punkte + 1;
            }
            nummer = nummer + 1;
            return (richtig ? "RICHTIG" : "FALSCH") + " | " + frageText();
        }
        return "FEHLER 2 NICHT_ERLAUBT";
    }

    private String frageText() {
        if (nummer == fragen.length) {
            return "PUNKTE " + punkte + " von " + fragen.length;
        }
        String[] f = fragen[nummer];
        return "FRAGE " + f[0] + " 1: " + f[1] + ", 2: " + f[2] + ", 3: " + f[3];
    }
}
```

:::

- **Klein:** Schreibe ein Quiz zu deinem Hobby.
- **Mittel:** Ergänze einen Publikumsjoker, Punkte für schnelle Antworten oder eine Bestenliste.
- **Groß:** Mach daraus einen Server für mehrere Personen. Jeder Client bekommt sein eigenes `Quiz`-Objekt, die Bestenliste benutzen alle gemeinsam. Denke an `synchronized`.

## Freie Idee

Etwas ganz anderes? Sehr gut. Prüfe nur kurz: Gibt es **mehrere** Beteiligte, und müssen sie sich **verständigen**? Beispiele: ein Schalter für eine erfundene Lampe, der auf allen Geräten gleich steht, ein gemeinsames Bild aus Zeichen, eine Warteschlange für die Tischtennisplatte.

## Dein Plan

**Für wen ist es? Wer soll sich darüber freuen?**

::textinput{id="netzwerke-mini-projekte-plan-wer" placeholder="Zum Beispiel: für meine Freunde in der Pause" height="90px"}

**Was soll es können? Beschreibe einen Ablauf, bei dem alles klappt.**

::textinput{id="netzwerke-mini-projekte-plan-was" placeholder="Eine Person meldet sich an, dann ..." height="140px"}

**Welche Nachrichten und Zustände brauchst du?**

::textinput{id="netzwerke-mini-projekte-plan-nachrichten" placeholder="ANMELDEN name, ..." height="140px"}

**Was lässt du beim ersten Mal weg?**

::textinput{id="netzwerke-mini-projekte-plan-ohne" placeholder="Zum Beispiel: Bestenliste, mehr als zwei Personen" height="90px"}

## Checkliste

- [ ] Der einfachste Ablauf klappt von Anfang bis Ende.
- [ ] Ich habe das Protokoll aufgeschrieben: Format, Ablauf, Fehlerfälle.
- [ ] Falsche Eingaben bringen nichts durcheinander.
- [ ] Jemand anders hat es ohne meine Erklärung ausprobiert.
- [ ] Es kommen keine Namen, Fotos oder persönlichen Angaben von anderen vor.
- [ ] Ich habe aufgeschrieben, welche Quellen und welche KI-Hilfe ich genutzt habe.
- [ ] Ich habe meine Arbeit gesichert, zum Beispiel als Textkopie der Regeln oder mit der Export-Funktion dieses Buches.

## Rückmeldung von anderen

Bitte jemanden, dein Projekt auszuprobieren und diese vier Sätze zu beenden. Du hörst nur zu und erklärst nichts.

| Satzanfang | Wozu? |
| --- | --- |
| „Am besten gefällt mir …“ | Das behältst du. |
| „Ich wusste nicht weiter, als …“ | Dort fehlt etwas in Protokoll oder Anzeige. |
| „Kaputt ging es, als ich …“ | Das ist dein nächster Testablauf. |
| „Als Nächstes würde ich …“ | Eine Idee, die du annehmen kannst, aber nicht musst. |

::textinput{id="netzwerke-mini-projekte-rueckmeldung" placeholder="Das habe ich gehört ... Das ändere ich ..." height="140px"}

## Eine kleine Ausstellung

Zeigt euch eure Projekte im Kurs, wenn ihr mögt:

1. Jedes Projekt bekommt einen Tisch mit einem Gerät und einem Zettel: Name des Projekts, ein Satz dazu und die drei wichtigsten Nachrichten.
2. Eine Hälfte des Kurses geht herum und probiert aus, die andere betreut ihre Tische. Nach zehn Minuten wird gewechselt.
3. Wer etwas ausprobiert hat, hinterlässt einen Zettel mit einem der vier Satzanfänge.

Halbfertige Projekte sind willkommen. Oft sind sie die interessantesten. Veröffentlicht wird nichts automatisch: Du entscheidest, was du zeigst.
