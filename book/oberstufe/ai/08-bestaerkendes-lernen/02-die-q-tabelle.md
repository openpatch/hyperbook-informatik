---
title: Die Q-Tabelle
index: 2
permaid: ai-q-tabelle
scripts:
  - /wc/ki-q-lernen.js
---

# Die Q-Tabelle

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

Am Ziel gibt es 10 Punkte. Aber woher soll die Figur schon am **Start** wissen, dass „rechts“ eine gute Idee ist? Dort bekommt sie doch erst einmal nur −1.

## Eine Tabelle voller Erwartungen

:::snippet{#definition}
Beim :t[Q-Lernen]{#q-lernen} speichert der Agent für jeden Zustand z und jede Aktion a eine Zahl: den **Q-Wert** Q(z, a). Er schätzt, wie viel Belohnung von hier an insgesamt noch kommt, wenn der Agent jetzt a wählt und danach immer die beste bekannte Aktion.

Alle Q-Werte zusammen bilden die **Q-Tabelle**: eine Zeile je Zustand, eine Spalte je Aktion. Am Anfang stehen überall Nullen.
:::

Nach jedem Schritt verbessert der Agent **einen** Wert. Er stand in z, hat a gewählt, die Belohnung r bekommen und steht jetzt in z′:

$$
\text{Zielwert} = r + \gamma \cdot \max Q(z',\cdot)
$$

$$
Q(z,a) \leftarrow Q(z,a) + \alpha\,(\text{Zielwert} - Q(z,a))
$$

Dabei ist max Q(z′, ·) der größte Wert in der Zeile von z′. Rechne in drei Schritten:

1. **Zielwert** = r + γ · (größter Wert in der Zeile von z′). So viel ist der Schritt nach heutigem Wissen wert.
2. **Fehler** = Zielwert − alter Wert.
3. **Neuer Wert** = alter Wert + α · Fehler.

| Einstellung | Bedeutung |
| --- | --- |
| **Lernrate** α (alpha), 0 bis 1 | Wie weit rückt der alte Wert auf den Zielwert zu? |
| **Abzinsung** γ (gamma), 0 bis 1 | Wie viel zählt spätere Belohnung heute? |

:::snippet{#merken}
**Ist die Episode zu Ende, zählt der größte Wert danach als 0.** Nach dem Ziel und nach der Falle kommt keine Belohnung mehr. Dann gilt: Zielwert = r.
:::

## Ein Flur mit vier Feldern

Der Start ist Feld 0, das Ziel Feld 3. Es gibt nur die Aktionen *rechts* und *links*. Wir rechnen mit α = 0,5 und γ = 0,9.

:::snippet{#beispiel}
**Episode 1:** Die Figur geht dreimal nach rechts.

| Schritt | r | größter Wert danach | Zielwert | alter Wert | neuer Wert |
| --- | --- | --- | --- | --- | --- |
| 0 → 1 | −1 | 0 | −1 + 0,9 · 0 = −1 | 0 | 0 + 0,5 · (−1 − 0) = **−0,5** |
| 1 → 2 | −1 | 0 | −1 + 0,9 · 0 = −1 | 0 | 0 + 0,5 · (−1 − 0) = **−0,5** |
| 2 → 3 | 10 | 0 (Ende) | 10 | 0 | 0 + 0,5 · (10 − 0) = **5** |

Nur Feld 2 hat bisher etwas vom Ziel bemerkt.
:::

## Basisaufgabe: Episode 2 berechnen

:::snippet{#aufgabe}
a) Sage voraus: Welches Feld erfährt in Episode 2 als Nächstes vom Ziel?

b) Berechne auf Papier die drei neuen Werte für Episode 2. Die Figur geht wieder dreimal nach rechts.

c) Spiele beide Episoden im Werkzeug nach: Klicke jeweils auf **→ rechts** und gib den neuen Wert ein.
:::

<ki-q-lernen id="ai-q-tabelle-flur" welt="S..Z" aktionen="rechts,links" rechnen ansicht="steuern,tabelle,rechnung" titel="Der Flur: Q-Werte selbst berechnen"></ki-q-lernen>

::::collapsible{title="Tipp 1: Der erste Schritt"}

Der alte Wert ist jetzt −0,5. In der Zeile von Feld 1 stehen −0,5 (rechts) und 0 (links). Der **größte** Wert ist also 0.

::::

::::collapsible{title="Tipp 2: Der zweite Schritt"}

In der Zeile von Feld 2 steht seit Episode 1 die 5. Der Zielwert ist −1 + 0,9 · 5.

::::

::::collapsible{title="Tipp 3: Gerüst"}

- Q(0, rechts) = −0,5 + 0,5 · (−1 + 0,9 · 0 − (−0,5)) = …
- Q(1, rechts) = −0,5 + 0,5 · (−1 + 0,9 · 5 − (−0,5)) = …
- Q(2, rechts) = 5 + 0,5 · (10 − 5) = …

::::

:::protect{password="ai-8-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Feld 1. Es liegt direkt vor Feld 2.

b)

| Wert | Zielwert | Fehler | neuer Wert |
| --- | --- | --- | --- |
| Q(0, rechts) | −1 | −0,5 | **−0,75** |
| Q(1, rechts) | 3,5 | 4 | **1,5** |
| Q(2, rechts) | 10 | 5 | **7,5** |

Zur Kontrolle, Episode 3: −0,2; 3,625; 8,75.

:::

:::snippet{#merken}
**Die Belohnung wandert rückwärts.** Mit jeder Episode auf diesem Weg erfährt ein weiteres Feld vom Ziel. Ab Episode 3 steigt auch der Wert am Start.
:::

## Standardaufgabe: Die Regel in Java

:::snippet{#aufgabe}
a) Vervollständige in `Agent.java` die Methode `aktualisiere`, bis alle Tests grün sind.

b) Vergleiche die Ausgabe von `Main.java` mit deinen Werten aus der Basisaufgabe.

c) Sage voraus, was nach drei Episoden herauskommt, wenn du **nur** diese Einstellung änderst. Prüfe dann:

- Lernrate 1,0
- Lernrate 0,1
- Abzinsung 0,0 (mit Lernrate 0,5)
:::

:::codebude{id="ai-q-tabelle-agent" height="700px" dock="Java: Q-Werte aktualisieren"}

```java file="Main.java"
void main() {
    // Der Flur: 4 Felder, 2 Aktionen (0 = rechts, 1 = links)
    Agent agent = new Agent(4, 2, 0.5, 0.9, 0.0, 1);

    for (int episode = 1; episode <= 3; episode++) {
        // Die Figur geht dreimal nach rechts: 0 -> 1 -> 2 -> 3
        for (int zustand = 0; zustand <= 2; zustand++) {
            int neu = zustand + 1;
            boolean ende = neu == 3;
            double r = -1;
            if (ende) {
                r = 10;
            }
            agent.aktualisiere(zustand, 0, r, neu, ende);
        }
        IO.println("Nach Episode " + episode + ": "
            + runde(agent.gibWert(0, 0)) + " | "
            + runde(agent.gibWert(1, 0)) + " | "
            + runde(agent.gibWert(2, 0)));
    }
}

double runde(double pWert) {
    return Math.round(pWert * 1000) / 1000.0;
}
```

```java file="Agent.java"
import java.util.Random;

/** Lernt mit einer Q-Tabelle: eine Zeile je Zustand, eine Spalte je Aktion. */
public class Agent {

    private double[][] q;
    private double lernrate;          // alpha
    private double abzinsung;         // gamma
    private double erkundungsrate;    // epsilon
    private Random zufall;

    public Agent(int pZustaende, int pAktionen, double pLernrate, double pAbzinsung,
                 double pErkundungsrate, int pStartwert) {
        q = new double[pZustaende][pAktionen];    // alle Werte sind 0
        lernrate = pLernrate;
        abzinsung = pAbzinsung;
        erkundungsrate = pErkundungsrate;
        zufall = new Random(pStartwert);
    }

    public double gibWert(int pZustand, int pAktion) {
        return q[pZustand][pAktion];
    }

    public void setzeErkundungsrate(double pErkundungsrate) {
        erkundungsrate = pErkundungsrate;
    }

    /** Der größte Wert in der Zeile eines Zustands. */
    public double groessterWert(int pZustand) {
        double max = q[pZustand][0];
        for (int a = 1; a < q[pZustand].length; a++) {
            if (q[pZustand][a] > max) {
                max = q[pZustand][a];
            }
        }
        return max;
    }

    /** Verbessert einen Q-Wert nach einem Schritt. */
    public void aktualisiere(int pZustand, int pAktion, double pBelohnung,
                             int pNeuerZustand, boolean pEnde) {
        // TODO: 1. größten Wert im neuen Zustand bestimmen (0, wenn die Episode zu Ende ist)
        // TODO: 2. Zielwert berechnen
        // TODO: 3. alten Wert um den Anteil lernrate auf den Zielwert zubewegen
    }
}
```

```java file="AgentTest.java"
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class AgentTest {

    private static final double GENAU = 0.000001;

    @Test
    void testErsterSchritt() {
        Agent agent = new Agent(4, 2, 0.5, 0.9, 0.0, 1);
        agent.aktualisiere(0, 0, -1, 1, false);
        assertEquals(-0.5, agent.gibWert(0, 0), GENAU, "0 + 0,5 * (-1 + 0,9 * 0 - 0)");
        assertEquals(0, agent.gibWert(0, 1), GENAU, "Die andere Aktion bleibt unverändert.");
    }

    @Test
    void testAlterWertZaehltMit() {
        Agent agent = new Agent(4, 2, 0.5, 0.9, 0.0, 1);
        agent.aktualisiere(2, 0, 10, 3, true);
        agent.aktualisiere(2, 0, 10, 3, true);
        assertEquals(7.5, agent.gibWert(2, 0), GENAU, "zweimal das Ziel erreicht");
    }

    @Test
    void testGroessterWertDanach() {
        Agent agent = new Agent(4, 2, 0.5, 0.9, 0.0, 1);
        agent.aktualisiere(2, 0, 10, 3, true);     // Q(2, rechts) = 5
        agent.aktualisiere(1, 0, -1, 2, false);
        assertEquals(1.75, agent.gibWert(1, 0), GENAU, "0 + 0,5 * (-1 + 0,9 * 5 - 0)");
    }

    @Test
    void testEndeZaehltNull() {
        Agent agent = new Agent(4, 2, 0.5, 0.9, 0.0, 1);
        agent.aktualisiere(2, 0, 10, 3, true);     // Q(2, rechts) = 5
        agent.aktualisiere(1, 0, -10, 2, true);    // Hier ist die Episode zu Ende.
        assertEquals(-5, agent.gibWert(1, 0), GENAU, "Nach dem Ende zählt der größte Wert als 0.");
    }

    @Test
    void testAndereEinstellungen() {
        Agent agent = new Agent(2, 2, 0.1, 0.5, 0.0, 1);
        agent.aktualisiere(0, 1, 4, 1, true);      // 0,4
        agent.aktualisiere(1, 0, 2, 0, false);     // 0,1 * (2 + 0,5 * 0,4)
        assertEquals(0.22, agent.gibWert(1, 0), GENAU, "Lernrate 0,1 und Abzinsung 0,5");
    }
}
```

:::

::textinput{id="ai-q-tabelle-regler" placeholder="Lernrate 1,0: ... · Lernrate 0,1: ... · Abzinsung 0,0: ..." height="130px"}

::::collapsible{title="Tipp 1: Der größte Wert danach"}

`groessterWert(pNeuerZustand)` gibt es schon. Benutze die Methode nur, wenn `pEnde` falsch ist. Sonst ist der Wert 0.

::::

::::collapsible{title="Tipp 2: Gerüst"}

```java
double max = 0;
if (!pEnde) {
    max = groessterWert(pNeuerZustand);
}
double zielwert = 0;    // Belohnung + Abzinsung mal max
// q[pZustand][pAktion] = ...
```

::::

:::protect{password="ai-8-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In `Agent.java`:

```java
    public void aktualisiere(int pZustand, int pAktion, double pBelohnung,
                             int pNeuerZustand, boolean pEnde) {
        double max = 0;    // Nach dem Ende kommt keine Belohnung mehr.
        if (!pEnde) {
            max = groessterWert(pNeuerZustand);
        }
        double zielwert = pBelohnung + abzinsung * max;
        double alt = q[pZustand][pAktion];
        q[pZustand][pAktion] = alt + lernrate * (zielwert - alt);
    }
```

b)

```
Nach Episode 1: -0.5 | -0.5 | 5.0
Nach Episode 2: -0.75 | 1.5 | 7.5
Nach Episode 3: -0.2 | 3.625 | 8.75
```

c) Werte nach Episode 3:

| Einstellung | Feld 0 | Feld 1 | Feld 2 | Beobachtung |
| --- | --- | --- | --- | --- |
| α = 1 | 6,2 | 8 | 10 | Der alte Wert wird ganz ersetzt. In dieser Welt ohne Zufall geht das gut. |
| α = 0,1 | −0,271 | −0,019 | 2,71 | Es geht in dieselbe Richtung, aber sehr langsam. |
| γ = 0 | −0,875 | −0,875 | 8,75 | Nur die sofortige Belohnung zählt. Die Felder 0 und 1 erfahren nie vom Ziel. |

:::

## Knobelaufgabe: Wohin führt das?

:::snippet{#challenge}
Die Figur geht im Flur sehr viele Episoden lang immer nach rechts. Die Werte ändern sich dann kaum noch.

a) Berechne diese Grenzwerte für die Felder 2, 1 und 0 **ohne** Simulation. Tipp: Wenn sich nichts mehr ändert, ist der Fehler 0.

b) Warum kommt die Lernrate in deiner Rechnung nicht vor?

c) Wie groß muss γ mindestens sein, damit der Grenzwert am Start positiv ist? Was bedeutet das für die Figur, wenn sie am Start auch einfach nichts tun dürfte (Wert 0)?
:::

:::protect{password="ai-8-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Fehler 0 heißt: Q-Wert = Zielwert.

- Q(2, rechts) = **10**
- Q(1, rechts) = −1 + 0,9 · 10 = **8**
- Q(0, rechts) = −1 + 0,9 · 8 = **6,2**

b) Die Lernrate bestimmt nur, wie **schnell** der Wert auf den Zielwert zurückt. Ist der Fehler 0, ist auch α · 0 = 0.

c) Allgemein gilt am Start: −1 + γ · (−1 + γ · 10) = 10γ² − γ − 1. Das ist positiv für γ > (1 + √41) / 20 ≈ **0,37**. Bei kleinerem γ zählt die ferne Belohnung so wenig, dass sich der Weg nicht lohnt. Die Figur würde lieber nichts tun.

:::

---

## Selbsttest

::::multievent{id="ai-q-tabelle-test"}

**1. Was schätzt der Wert Q(z, a)?**

{r1{!die gesamte Belohnung, die noch kommt, wenn der Agent in z die Aktion a wählt}}

{r1{nur die Belohnung für den nächsten Schritt}}

{r1{die Zahl der Schritte bis zum Ziel}}

{r1{wie oft a in z schon gewählt wurde}}

{h{Auch weit entfernte Belohnungen stecken in dem Wert.}}

{H{Richtig! Spätere Belohnungen zählen mit, abgeschwächt durch die Abzinsung.}}

**2. Alter Wert 2, Belohnung −1, größter Wert danach 10, α = 0,5 und γ = 0,9. Der neue Wert ist {t{5}}.**

{h{Der Zielwert ist −1 + 0,9 · 10 = 8. Gehe die Hälfte des Unterschieds.}}

{H{Richtig! 2 + 0,5 · (8 − 2) = 5.}}

**3. Alter Wert 0, die Figur läuft in die Falle (−10), α = 0,5 und γ = 0,9. Der neue Wert ist {t{-5}}.**

{h{Die Episode ist zu Ende, also zählt danach nichts mehr. Zielwert: −10.}}

{H{Richtig! 0 + 0,5 · (−10 − 0) = −5.}}

**4. Wie viele Werte der Q-Tabelle ändern sich bei einem Schritt höchstens?**

{r4{!einer}}

{r4{eine ganze Zeile}}

{r4{eine ganze Spalte}}

{r4{alle}}

{h{Es geht um genau einen Zustand und genau eine Aktion.}}

{H{Richtig! Nur der Wert für den alten Zustand und die gewählte Aktion.}}

**5. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c5{!Bei α = 0 lernt der Agent nichts.}}

{c5{!Bei γ = 0 zählt nur die sofortige Belohnung.}}

{c5{Bei α = 1 bleibt der alte Wert erhalten.}}

{c5{Ein großes γ macht den Agenten kurzsichtig.}}

{h{Setze die Zahlen in die Regel ein.}}

{H{Richtig! α steuert die Schrittweite, γ den Blick in die Zukunft.}}

**6. Warum ist der Wert am Start nach der ersten Episode noch nicht gestiegen?**

{r6{!Die Belohnung vom Ziel erreicht zunächst nur das Feld direkt davor.}}

{r6{Die Lernrate ist am Start kleiner.}}

{r6{Am Start gibt es keine Aktionen.}}

{h{Welchen Wert schaut sich die Figur beim ersten Schritt an?}}

{H{Richtig! Die Belohnung wandert mit jeder Episode ein Feld weiter zurück.}}

::::
