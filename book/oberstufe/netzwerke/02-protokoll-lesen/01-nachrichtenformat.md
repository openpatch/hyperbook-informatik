---
title: Das Nachrichtenformat
index: 1
permaid: netzwerke-nachrichtenformat
---

# Das Nachrichtenformat

Ada schreibt „Ich nehme Stein!“. Ben schreibt „stein“. Cem schreibt „2“. Menschen verstehen alle drei. Ein Programm braucht **eine** festgelegte Schreibweise.

## Das Format von Fassung 1

:::snippet{#definition}
Ein :t[Protokoll]{#protokoll} ist eine Vereinbarung darüber, wie Programme miteinander kommunizieren. Es legt drei Dinge fest:

1. das **Nachrichtenformat**: Wie sehen Nachrichten aus, und was bedeuten sie?
2. den **Ablauf**: Wer darf wann was senden?
3. das **Verhalten im Fehlerfall**: Was geschieht, wenn etwas nicht passt?
:::

Hier ist Teil 1 für unser Spiel. Jede Nachricht ist eine Zeile Text. Das erste Wort ist der **Befehl**, danach folgen **Angaben**, getrennt durch genau ein Leerzeichen. Großgeschriebene Wörter stehen wörtlich da. Kleingeschriebene sind Platzhalter.

| Richtung | Nachricht | Bedeutung |
| --- | --- | --- |
| Client → Server | `ANMELDEN name` | Ich möchte unter diesem Namen mitspielen. |
| Client → Server | `WAHL geste` | Ich wähle `SCHERE`, `STEIN` oder `PAPIER`. |
| Client → Server | `ENDE` | Ich höre auf. |
| Server → Client | `WILLKOMMEN name` | Du bist angemeldet. |
| Server → Client | `START gegner` | Das Spiel beginnt. Du spielst gegen `gegner`. |
| Server → Client | `ANGENOMMEN` | Deine Wahl ist gespeichert. |
| Server → Client | `ERGEBNIS urteil geste` | `urteil` ist `GEWONNEN`, `VERLOREN` oder `UNENTSCHIEDEN`, `geste` ist die Wahl der anderen Person. Danach beginnt eine neue Runde. |
| Server → Client | `GEGNERWEG` | Die andere Person hat aufgehört. Du wartest wieder. |
| Server → Client | `TSCHUESS` | Du bist abgemeldet. Der Server beendet die Verbindung. |

## Syntax und Semantik

:::snippet{#definition}
Die **Syntax** legt fest, wie eine gültige Nachricht **aufgebaut** ist.

Die **Semantik** legt fest, was sie **bedeutet**.
:::

`WAHL BRUNNEN` hat den richtigen Befehl, aber `BRUNNEN` ist keine der drei erlaubten Gesten. Das verstößt gegen die Syntax, denn die Beschreibung zählt alle erlaubten Wörter auf. `WAHL STEIN` ist syntaktisch richtig. Ob man die Nachricht gerade senden **darf**, ist eine andere Frage. Sie gehört zum Ablauf.

:::snippet{#aufgabe}
Entscheide ohne Computer: Welche Nachrichten eines Clients sind syntaktisch gültig? Begründe bei den ungültigen.

a) `ANMELDEN Ada`  b) `ANMELDEN Ada Lovelace`  c) `wahl STEIN`  d) `WAHL PAPIER`  e) `ENDE BITTE`  f) `ANMELDEN WAHL`
:::

::::collapsible{title="Auflösung"}

Gültig sind **a**, **d** und **f**.

- b) hat zwei Angaben. Ein Name darf kein Leerzeichen enthalten.
- c) schreibt den Befehl klein. Großgeschriebene Wörter stehen wörtlich da.
- e) hat eine Angabe zu viel.
- f) sieht seltsam aus, ist aber erlaubt: Hier meldet sich jemand mit dem Namen „WAHL“ an. Weil der Befehl immer vorn steht, bleibt die Nachricht eindeutig.

::::

## Aufgaben

Die Klasse `Nachricht` zerlegt eine Zeile. Der Konstruktor ist fertig: `split(" ")` zerteilt einen Text an jedem Leerzeichen und liefert ein Feld.

:::codebude{id="netzwerke-nachrichtenformat-java" height="680px" dock="Java: Nachrichten zerlegen"}

```java Main.java
void main() {
    Nachricht n = new Nachricht("WAHL STEIN");
    IO.println("Befehl: " + n.getBefehl());
    IO.println("Zahl der Angaben: " + n.anzahlAngaben());
    IO.println("Gültig: " + n.istGueltig());
}
```

```java Nachricht.java
/** Zerlegt eine Zeile des Protokolls in Befehl und Angaben. */
public class Nachricht {

    private String[] teile;

    public Nachricht(String pZeile) {
        teile = pZeile.split(" ");
    }

    /** Liefert das erste Wort, zum Beispiel WAHL. */
    public String getBefehl() {
        return ""; // Basisaufgabe
    }

    /** Liefert, wie viele Angaben auf den Befehl folgen. */
    public int anzahlAngaben() {
        return 0; // Basisaufgabe
    }

    /** Prüft, ob die Zeile syntaktisch zu ANMELDEN, WAHL oder ENDE passt. */
    public boolean istGueltig() {
        return false; // Standardaufgabe
    }
}
```

```java NachrichtTest.java readonly
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class NachrichtTest {

    @Test @DisplayName("Basis: Der Befehl ist das erste Wort")
    void befehl() {
        assertEquals("WAHL", new Nachricht("WAHL STEIN").getBefehl());
        assertEquals("ENDE", new Nachricht("ENDE").getBefehl());
    }

    @Test @DisplayName("Basis: Die Angaben werden gezählt")
    void angaben() {
        assertEquals(1, new Nachricht("WAHL STEIN").anzahlAngaben());
        assertEquals(0, new Nachricht("ENDE").anzahlAngaben());
        assertEquals(2, new Nachricht("ANMELDEN Ada Lovelace").anzahlAngaben());
    }

    @Test @DisplayName("Standard: Gültige Nachrichten werden erkannt")
    void gueltig() {
        assertTrue(new Nachricht("ANMELDEN Ada").istGueltig());
        assertTrue(new Nachricht("WAHL PAPIER").istGueltig());
        assertTrue(new Nachricht("ENDE").istGueltig());
    }

    @Test @DisplayName("Standard: Ungültige Nachrichten werden abgelehnt")
    void ungueltig() {
        assertFalse(new Nachricht("ANMELDEN").istGueltig());
        assertFalse(new Nachricht("ANMELDEN Ada Lovelace").istGueltig());
        assertFalse(new Nachricht("WAHL BRUNNEN").istGueltig());
        assertFalse(new Nachricht("WAHL").istGueltig());
        assertFalse(new Nachricht("ENDE JETZT").istGueltig());
        assertFalse(new Nachricht("wahl STEIN").istGueltig());
        assertFalse(new Nachricht("").istGueltig());
    }
}
```

:::

### Basisaufgabe: Befehl und Angaben

:::snippet{#aufgabe}
Ergänze `getBefehl()` und `anzahlAngaben()`. Drücke dann auf *Tests starten*. Die beiden Basistests sollen grün werden.
:::

::::collapsible{title="Tipp 1: Was steht im Feld?"}

Aus `"WAHL STEIN"` wird das Feld mit `"WAHL"` an der Stelle 0 und `"STEIN"` an der Stelle 1.

::::

::::collapsible{title="Tipp 2: Zählen"}

`teile.length` zählt auch den Befehl mit.

::::

### Standardaufgabe: Gültige Nachrichten erkennen

:::snippet{#aufgabe}
Ergänze `istGueltig()`. Die Methode prüft nur die Nachrichten, die ein **Client** senden darf.
:::

::::collapsible{title="Tipp 1: Drei Fälle"}

Unterscheide nach dem Befehl. Bei `ANMELDEN` und `WAHL` muss genau eine Angabe folgen, bei `ENDE` keine.

::::

::::collapsible{title="Tipp 2: Vorsicht mit dem Feld"}

Prüfe **zuerst** die Zahl der Angaben und greife erst dann auf `teile[1]` zu. Verbindest du beides mit `&&`, wird der zweite Teil nur ausgewertet, wenn der erste wahr ist.

::::

::::protect{password="netz-2-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Nachricht.java
/** Zerlegt eine Zeile des Protokolls in Befehl und Angaben. */
public class Nachricht {

    private String[] teile;

    public Nachricht(String pZeile) {
        teile = pZeile.split(" ");
    }

    /** Liefert das erste Wort, zum Beispiel WAHL. */
    public String getBefehl() {
        return teile[0];
    }

    /** Liefert, wie viele Angaben auf den Befehl folgen. */
    public int anzahlAngaben() {
        return teile.length - 1;
    }

    /** Prüft, ob die Zeile syntaktisch zu ANMELDEN, WAHL oder ENDE passt. */
    public boolean istGueltig() {
        if (getBefehl().equals("ANMELDEN")) {
            return anzahlAngaben() == 1;
        }
        if (getBefehl().equals("WAHL")) {
            return anzahlAngaben() == 1 && (teile[1].equals("SCHERE")
                    || teile[1].equals("STEIN") || teile[1].equals("PAPIER"));
        }
        return getBefehl().equals("ENDE") && anzahlAngaben() == 0;
    }
}
```

::::

### Knobelaufgabe: Namen mit Leerzeichen

:::snippet{#challenge}
Ada möchte sich als „Ada Lovelace“ anmelden.

a) Finde zwei verschiedene Änderungen am Format, die das erlauben.

b) Welche Schwierigkeit entsteht jeweils, wenn später eine Nachricht **zwei** Namen enthält?

c) Ein Name enthält nach deiner Änderung genau das Zeichen, das du als Trennzeichen benutzt. Was nun?
:::

::::protect{password="netz-2-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel:

- Der Name darf als **letzte** Angabe Leerzeichen enthalten. Alles nach dem Befehl gehört dann zum Namen.
- Ein anderes **Trennzeichen**, etwa `ANMELDEN:Ada Lovelace`.

b) Bei der ersten Änderung kann nur eine Angabe Leerzeichen enthalten, nämlich die letzte. Bei zwei Namen ist unklar, wo der erste aufhört. Beim anderen Trennzeichen klappt es: `START:Ada Lovelace:Grace Hopper`.

c) Entweder verbietet das Protokoll das Zeichen in Namen, oder es legt eine Ersatzschreibweise fest, zum Beispiel `\:` für einen Doppelpunkt im Namen. Dann braucht auch der umgekehrte Schrägstrich selbst eine Ersatzschreibweise. Eine dritte Möglichkeit: Man schickt die Länge mit.

::::

---

## Selbsttest

::::multievent{id="netzwerke-nachrichtenformat-quiz"}

**1. Was legt die Syntax eines Protokolls fest?**

{r1{was eine Nachricht bedeutet}}

{r1{!wie eine Nachricht aufgebaut ist}}

{r1{wie schnell eine Nachricht ankommt}}

{h{Bei einer Sprache wäre es die Grammatik.}}
{H{Richtig. Die Bedeutung ist die Semantik.}}

**2. Welche Nachricht ist syntaktisch gültig?**

{r2{ANMELDEN}}

{r2{WAHL STEIN PAPIER}}

{r2{!WAHL SCHERE}}

{h{Zähle die Angaben.}}
{H{Richtig.}}

**3. Warum steht der Befehl immer an erster Stelle?**

{r3{!Das Programm weiß dann sofort, wie es den Rest lesen muss.}}

{r3{Die Nachricht kommt dann schneller an.}}

{r3{Java verlangt das.}}

{h{Welche Entscheidung trifft das Programm zuerst?}}
{H{Richtig.}}

**4. Woran erkennt der Server das Ende einer Nachricht?**

{r4{an einem Punkt}}

{r4{an der Pause danach}}

{r4{!am Zeilenende}}

{h{Jede Nachricht ist eine Zeile Text.}}
{H{Richtig.}}

**5. Was gehört zu einem vollständigen Protokoll?** (Mehrfachauswahl)

{c1{!das Nachrichtenformat}}

{c1{!der Ablauf}}

{c1{!das Verhalten im Fehlerfall}}

{c1{die Farbe der Knöpfe}}

{h{Drei der vier Angaben gehören dazu.}}
{H{Richtig. Merke dir diese drei Teile für dein eigenes Protokoll.}}

::::
