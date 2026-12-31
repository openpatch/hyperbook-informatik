---
title: Neue Nachrichten und Regeln
index: 2
permaid: netzwerke-neue-regeln
scripts:
  - /wc/protokoll-pruefer.js
---

# Neue Nachrichten und Regeln

Eine einzelne Runde ist Glückssache. „Wer zuerst drei Punkte hat, gewinnt!“ Das ist schnell gesagt. Aber wer zählt mit? Und woher weiß der Client, dass das Spiel vorbei ist?

## In fünf Schritten erweitern

:::snippet{#merken}
1. **Regel in Worten** aufschreiben, mit allen Sonderfällen.
2. **Wer muss was wissen?** Daraus folgen neue Nachrichten oder neue Angaben.
3. **Zustände** prüfen: Reagiert der Server jetzt irgendwo anders als bisher? Dann braucht er einen neuen Zustand.
4. **Fehlerfälle** ergänzen.
5. **Testabläufe** durchspielen, auch die alten.
:::

:::snippet{#beispiel}
**Bis drei Punkte spielen**

1. Wer eine Runde gewinnt, bekommt einen Punkt. Bei Unentschieden bekommt niemand einen. Wer drei Punkte hat, gewinnt das Spiel.
2. Beide müssen den Spielstand kennen. Neue Nachricht des Servers: `STAND eigene andere`. Außerdem `SIEG` oder `NIEDERLAGE`.
3. Nach dem Spiel ist `WAHL` nicht mehr erlaubt. Das ist ein neuer Zustand: `SPIELENDE`.
4. In `SPIELENDE` führt `WAHL` zu `FEHLER 2`. Diesen Fall erledigt unsere Regel mit dem Stern.
5. Test: drei Siege, dann `ENDE`.
:::

Das neue Ereignis heißt `[Spiel entschieden]`. Es ersetzt `[beide gewählt]`, wenn jemand den dritten Punkt macht:

| Zustand | Ereignis | Antwort | Folgezustand |
| --- | --- | --- | --- |
| `GEWAEHLT` | `[beide gewählt]` | `ERGEBNIS urteil geste` und `STAND eigene andere` | `AMZUG` |
| `GEWAEHLT` | `[Spiel entschieden]` | `ERGEBNIS urteil geste` und `SIEG` oder `NIEDERLAGE` | `SPIELENDE` |

:::snippet{#aufgabe}
Der Client könnte die Punkte selbst zählen, denn er bekommt jedes `ERGEBNIS`. Warum ist es trotzdem besser, wenn der Server zählt und den Stand verschickt?
:::

::::collapsible{title="Auflösung"}

- Der Server ist die **eine** Stelle, der beide vertrauen. Ein verändertes Client-Programm könnte falsch zählen.
- Nach einem Abbruch oder einem Fehler im Client gäbe es zwei verschiedene Stände. Mit `STAND` sind beide wieder auf derselben Grundlage.

::::

## Alte und neue Programme

Ein Client nach Fassung 1 kennt `STAND` nicht. Was passiert, wenn er sich mit einem neuen Server verbindet?

:::snippet{#merken}
Protokolle leben lange, und nie werden alle Programme gleichzeitig erneuert. Zwei Regeln helfen:

- Der Client nennt beim Anmelden seine **Fassung**, zum Beispiel `ANMELDEN Ada 2`. Der Server kann sich darauf einstellen oder ablehnen.
- Ein Client **überliest** Nachrichten, die er nicht kennt, statt abzustürzen.
:::

## Aufgaben

Trage deine Erweiterung in die Tabelle ein. Sie enthält Fassung 2. Mehrere Antworten verbindest du mit `+`.

<protokoll-pruefer id="netzwerke-neue-regeln-tabelle" titel="Deine Fassung 3" regeln="NEU | ANMELDEN name | WILLKOMMEN name | WARTEND ;; WARTEND | [Gegner da] | START gegner | AMZUG ;; AMZUG | WAHL geste | ANGENOMMEN | GEWAEHLT ;; GEWAEHLT | [beide gewählt] | ERGEBNIS urteil geste | AMZUG ;; AMZUG | [Gegner weg] | GEGNERWEG | WARTEND ;; GEWAEHLT | [Gegner weg] | GEGNERWEG | WARTEND ;; * | ENDE | TSCHUESS | BEENDET ;; * | ANMELDEN name | FEHLER 2 NICHT_ERLAUBT | GLEICH ;; * | WAHL geste | FEHLER 2 NICHT_ERLAUBT | GLEICH ;; * | * | FEHLER 1 UNBEKANNT | GLEICH" tests="Alter Ablauf: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [beide gewählt] > ENDE ;; Spiel mit Entscheidung: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [beide gewählt] > WAHL PAPIER > [Spiel entschieden] > ENDE"></protokoll-pruefer>

### Basisaufgabe: Bis drei Punkte

:::snippet{#aufgabe}
a) Baue das Beispiel „Bis drei Punkte spielen“ in die Tabelle ein. Ändere eine Regel und füge eine hinzu.

b) Prüfe: Laufen beide Testabläufe durch?

c) In `SPIELENDE` kann auch `[Gegner weg]` eintreten. Was soll dann geschehen?
:::

::::collapsible{title="Tipp 1: Welche Regel ändert sich?"}

Bei `[beide gewählt]` kommt eine zweite Antwort dazu: `ERGEBNIS urteil geste + STAND eigene andere`.

::::

::::collapsible{title="Tipp 2: Die neue Regel"}

Sie beginnt mit `GEWAEHLT | [Spiel entschieden] | …`. Statt `SIEG` oder `NIEDERLAGE` kannst du einen Platzhalter schreiben: `SPIELERGEBNIS sieg`.

::::

::::protect{password="netz-3-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b)

```
GEWAEHLT | [beide gewählt] | ERGEBNIS urteil geste + STAND eigene andere | AMZUG
GEWAEHLT | [Spiel entschieden] | ERGEBNIS urteil geste + SPIELERGEBNIS sieg | SPIELENDE
```

c) Zum Beispiel `SPIELENDE | [Gegner weg] | GEGNERWEG | WARTEND`. Die Person kann dann direkt gegen jemand anderen spielen. Es wäre auch möglich, in `SPIELENDE` zu bleiben. Wichtig ist nur, dass das Protokoll es **festlegt**.

::::

### Standardaufgabe: Revanche

:::snippet{#aufgabe}
Nach dem Spiel sollen beide eine Revanche vereinbaren können. Ein neues Spiel beginnt erst, wenn **beide** zugestimmt haben.

a) Welche neuen Nachrichten brauchst du? Wer sendet sie?

b) Welche neuen Zustände brauchst du? Zeichne den neuen Teil des Zustandsdiagramms.

c) Ergänze die Tabelle und zwei eigene Testabläufe: Beide stimmen zu, und eine Person geht.
:::

::::collapsible{title="Tipp 1: Das kennst du schon"}

„Eine Person hat schon zugestimmt, die andere noch nicht“ ähnelt stark dem Zustand `GEWAEHLT`.

::::

::::collapsible{title="Tipp 2: Namen"}

Eine Nachricht des Clients `REVANCHE`, ein Zustand `REVANCHE_WARTET` und ein Ereignis `[beide wollen Revanche]` reichen aus.

::::

::::protect{password="netz-3-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung, zusätzlich zur Basisaufgabe:

```
SPIELENDE | REVANCHE | ANGENOMMEN | REVANCHE_WARTET
REVANCHE_WARTET | [beide wollen Revanche] | START gegner | AMZUG
SPIELENDE | [Gegner weg] | GEGNERWEG | WARTEND
REVANCHE_WARTET | [Gegner weg] | GEGNERWEG | WARTEND
* | REVANCHE | FEHLER 2 NICHT_ERLAUBT | GLEICH
```

Testabläufe:

```
Revanche: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [Spiel entschieden] > REVANCHE > [beide wollen Revanche] > WAHL PAPIER
Keine Revanche: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [Spiel entschieden] > REVANCHE > [Gegner weg] > ENDE
```

Zusätzlich könnte der Server der anderen Person melden, dass jemand eine Revanche möchte. Sonst weiß sie es nicht. Das wäre ein Ereignis `[Gegner will Revanche]` mit der Antwort `REVANCHE_ANGEBOT`.

::::

### Knobelaufgabe: Fünf Gesten

:::snippet{#challenge}
Eine bekannte Erweiterung hat fünf Gesten: Schere, Stein, Papier, Echse und Spock. Jede Geste schlägt genau zwei andere:

- Schere schlägt Papier und Echse.
- Papier schlägt Stein und Spock.
- Stein schlägt Echse und Schere.
- Echse schlägt Spock und Papier.
- Spock schlägt Schere und Stein.

a) Welche Teile des Protokolls ändern sich, welche bleiben?

b) Schreibe die Methode `schlaegt`. Schaffst du es **ohne** zehn einzelne Vergleiche?

c) Lässt sich ein faires Spiel mit **vier** Gesten bauen, bei dem jede Geste gleich viele andere schlägt und es nur bei gleichen Gesten ein Unentschieden gibt? Begründe.
:::

:::codebude{id="netzwerke-neue-regeln-gesten" height="520px" dock="Java: Fünf Gesten"}

```java Main.java
void main() {
    Regelwerk r = new Regelwerk();
    IO.println("SPOCK schlägt STEIN: " + r.schlaegt("SPOCK", "STEIN"));
}
```

```java Regelwerk.java
/** Entscheidet eine Runde mit fünf Gesten. */
public class Regelwerk {

    /** Liefert true, wenn pEigene die Geste pAndere schlägt. */
    public boolean schlaegt(String pEigene, String pAndere) {
        return false; // ersetze diese Zeile
    }
}
```

```java RegelwerkTest.java readonly
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class RegelwerkTest {

    private Regelwerk r = new Regelwerk();

    @Test @DisplayName("Alle zehn Siege stimmen, und umgekehrt gilt nichts davon")
    void siege() {
        String[][] siege = {
            {"SCHERE", "PAPIER"}, {"PAPIER", "STEIN"}, {"STEIN", "ECHSE"}, {"ECHSE", "SPOCK"}, {"SPOCK", "SCHERE"},
            {"SCHERE", "ECHSE"}, {"ECHSE", "PAPIER"}, {"PAPIER", "SPOCK"}, {"SPOCK", "STEIN"}, {"STEIN", "SCHERE"}
        };
        for (String[] s : siege) {
            assertTrue(r.schlaegt(s[0], s[1]), s[0] + " schlägt " + s[1]);
            assertFalse(r.schlaegt(s[1], s[0]), s[1] + " schlägt " + s[0] + " nicht");
        }
    }

    @Test @DisplayName("Keine Geste schlägt sich selbst")
    void gleich() {
        for (String g : new String[]{"SCHERE", "STEIN", "PAPIER", "ECHSE", "SPOCK"}) {
            assertFalse(r.schlaegt(g, g));
        }
    }
}
```

:::

::::protect{password="netz-3-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es ändern sich nur die Liste der erlaubten Gesten und die Auswertung auf dem Server. Zustände, Ablauf und Nachrichtenformat bleiben gleich. Beide Seiten müssen aber dieselbe Fassung sprechen: Ein alter Client kann `ECHSE` nicht anzeigen.

b) In der Reihenfolge Schere, Papier, Stein, Echse, Spock schlägt jede Geste die beiden, die im Kreis einen und drei Plätze weiter stehen:

```java Regelwerk.java
/** Entscheidet eine Runde mit fünf Gesten. */
public class Regelwerk {

    // Jede Geste schlägt die beiden, die im Feld einen und drei Plätze weiter stehen.
    private String[] gesten = {"SCHERE", "PAPIER", "STEIN", "ECHSE", "SPOCK"};

    /** Liefert true, wenn pEigene die Geste pAndere schlägt. */
    public boolean schlaegt(String pEigene, String pAndere) {
        int abstand = (stelle(pAndere) - stelle(pEigene) + 5) % 5;
        return abstand == 1 || abstand == 3;
    }

    private int stelle(String pGeste) {
        for (int i = 0; i < gesten.length; i++) {
            if (gesten[i].equals(pGeste)) {
                return i;
            }
        }
        return -1;
    }
}
```

c) Nein. Bei vier Gesten gibt es 6 verschiedene Paare und damit 6 Siege. Verteilt auf 4 Gesten wären das 1,5 Siege je Geste. Das geht nur mit einer ungeraden Zahl von Gesten auf.

::::

---

## Selbsttest

::::multievent{id="netzwerke-neue-regeln-quiz"}

**1. Womit beginnt eine gute Erweiterung?**

{r1{mit dem Programmieren des Clients}}

{r1{!mit der Regel in Worten samt Sonderfällen}}

{r1{mit neuen Fehlernummern}}

{h{Was man nicht sagen kann, kann man auch nicht programmieren.}}
{H{Richtig.}}

**2. Wann braucht der Server einen neuen Zustand?**

{r2{bei jeder neuen Nachricht}}

{r2{wenn sich der Name einer Person ändert}}

{r2{!wenn er auf dieselben Nachrichten anders reagieren soll als bisher}}

{h{Im Zustand SPIELENDE ist WAHL nicht mehr erlaubt.}}
{H{Richtig.}}

**3. Warum verschickt der Server den Punktestand, obwohl der Client mitzählen könnte?**

{r3{!damit beide sicher denselben Stand haben}}

{r3{damit mehr Nachrichten verschickt werden}}

{r3{weil Clients nicht rechnen können}}

{h{Was wäre nach einem Fehler in einem der Programme?}}
{H{Richtig.}}

**4. Ein alter Client bekommt die Nachricht STAND 2 1, die er nicht kennt. Was ist am besten?**

{r4{Er stürzt ab, damit der Fehler auffällt.}}

{r4{!Er überliest sie und arbeitet weiter.}}

{r4{Er schickt sie zurück.}}

{h{Das Spiel funktioniert auch ohne Anzeige des Stands.}}
{H{Richtig.}}

**5. Warum spielst du nach einer Erweiterung auch die alten Testabläufe durch?**

{r5{weil sie kürzer sind}}

{r5{weil der Prüfer das verlangt}}

{r5{!weil eine Änderung etwas kaputt machen kann, das vorher lief}}

{h{Neue Regeln können mit alten zusammenstoßen.}}
{H{Richtig.}}

::::
