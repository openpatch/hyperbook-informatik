---
title: Zustand, Aktion, Belohnung
index: 1
permaid: ai-zustand-aktion
scripts:
  - /wc/ki-q-lernen.js
---

# Zustand, Aktion, Belohnung

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

Ein Roboter soll zum Ziel fahren. Du darfst ihm den Weg nicht verraten. Du darfst nur nach jedem Schritt eine Zahl zurufen. Welche Zahlen würdest du wählen?

## Die Welt der Figur

Steuere die Figur 🤖 zuerst selbst. Achte darauf, welche Belohnung du für jeden Schritt bekommst. Finde einen Weg mit einer möglichst großen Summe.

<ki-q-lernen id="ai-zustand-aktion-steuern" ansicht="steuern" titel="Du steuerst die Figur"></ki-q-lernen>

:::snippet{#definition}
Beim :t[bestärkenden Lernen]{#bestaerkendes-lernen} handelt ein **Agent** (hier: die Figur) in einer **Umgebung** (hier: die Gitterwelt).

| Begriff | Bedeutung | in der Gitterwelt |
| --- | --- | --- |
| **Zustand** z | die Lage, in der der Agent entscheidet | Nummer des Felds |
| **Aktion** a | was er tun kann | hoch, rechts, runter, links |
| **Belohnung** r | Zahl, die er nach der Aktion bekommt | −1, 10 oder −10 |
| **Episode** | ein Durchlauf vom Start bis zum Ende | bis zum Ziel oder zur Falle |

Auch eine negative Zahl heißt Belohnung. Sie wirkt wie eine Strafe.
:::

```mermaid
flowchart LR
    A["Agent: wählt eine Aktion"] -->|"Aktion a"| U["Umgebung: verändert sich"]
    U -->|"neuer Zustand z′ und Belohnung r"| A
```

In dieser Welt gelten drei Regeln. Sie bleiben im ganzen Kapitel gleich:

1. Die Belohnung hängt nur vom Feld ab, auf dem die Figur **nach** der Aktion steht.
2. Am Rand und an Hindernissen bleibt die Figur stehen. Der Schritt zählt trotzdem.
3. Ziel und Falle beenden die Episode.

## Basisaufgabe: Wege bewerten

:::snippet{#aufgabe}
Der Start ist Feld 8, das Ziel Feld 3, die Falle Feld 7. Jedes andere Feld gibt −1.

Berechne die Summe der Belohnungen **im Kopf**. Prüfe danach mit der Figur oben.

a) 8 → 4 → 0 → 1 → 2 → 3

b) 8 → 9 → 10 → 6 → 7

c) links, hoch, hoch, rechts, rechts, rechts

d) Es gibt einen zweiten Weg mit derselben Summe wie in a). Welchen?
:::

::textinput{id="ai-zustand-aktion-wege" placeholder="a) ... b) ... c) ... d) ..." height="120px"}

::::collapsible{title="Tipp 1: Was zählt?"}

Zähle die **Schritte**, nicht die Felder. Das Startfeld gibt am Anfang keine Belohnung.

::::

::::collapsible{title="Tipp 2: zu a)"}

Es sind fünf Schritte. Vier davon führen auf freie Felder, der letzte ins Ziel.

::::

::::collapsible{title="Tipp 3: zu c)"}

Links vom Start ist der Rand. Die Figur bleibt auf Feld 8 stehen, bekommt aber −1.

::::

:::protect{password="ai-8-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 4 · (−1) + 10 = **6**

b) 3 · (−1) + (−10) = **−13**

c) Der erste Schritt geht gegen den Rand: 5 · (−1) + 10 = **5**

d) 8 → 9 → 10 → 6 → 2 → 3, ebenfalls **6**. Dieser Weg führt direkt an der Falle vorbei.

:::

## Standardaufgabe: Belohnungen festlegen

:::snippet{#aufgabe}
In der Klasse `Welt` fehlen zwei Methoden.

a) Vervollständige `belohnung` und `istEnde`, bis alle Tests grün sind.

b) Sage die Ausgabe des Programms voraus. Starte es dann.

c) Verändere in `Main.java` den Plan: Prüfe damit alle Wege aus der Basisaufgabe.

d) Ändere die Belohnung für freie Felder auf 0. Welcher Unterschied zwischen kurzen und langen Wegen geht dabei verloren? Stelle danach wieder −1 ein.
:::

:::codebude{id="ai-zustand-aktion-welt" height="680px" dock="Java: Die Gitterwelt"}

```java file="Main.java"
void main() {
    Welt welt = new Welt("...Z/.#.F/S...");
    String[] namen = {"hoch", "rechts", "runter", "links"};
    int[] plan = {0, 0, 1, 1, 1};    // Verändere den Plan!

    int zustand = welt.start();
    double summe = 0;
    for (int i = 0; i < plan.length && !welt.istEnde(zustand); i++) {
        int neu = welt.folgezustand(zustand, plan[i]);
        double r = welt.belohnung(neu);
        summe = summe + r;
        IO.println("Feld " + zustand + ", " + namen[plan[i]] + " -> Feld " + neu + ", Belohnung " + r);
        zustand = neu;
    }
    IO.println("Summe: " + summe);
}
```

```java file="Welt.java"
/** Eine Gitterwelt. Die Felder sind zeilenweise ab 0 nummeriert. */
public class Welt {

    private String[] zeilen;
    private int spalten;
    private String felder;

    /** Der Plan nennt die Zeilen von oben nach unten, getrennt durch "/". */
    public Welt(String pPlan) {
        zeilen = pPlan.split("/");
        spalten = zeilen[0].length();
        felder = pPlan.replace("/", "");
    }

    public int anzahlFelder() {
        return felder.length();
    }

    /** Die Nummer des Startfelds. */
    public int start() {
        return felder.indexOf('S');
    }

    /** Auf welchem Feld steht die Figur nach der Aktion?
     *  0 = hoch, 1 = rechts, 2 = runter, 3 = links */
    public int folgezustand(int pZustand, int pAktion) {
        int zeile = pZustand / spalten;
        int spalte = pZustand % spalten;
        if (pAktion == 0) { zeile--; }
        if (pAktion == 1) { spalte++; }
        if (pAktion == 2) { zeile++; }
        if (pAktion == 3) { spalte--; }
        if (zeile < 0 || zeile >= zeilen.length || spalte < 0 || spalte >= spalten) {
            return pZustand;    // Rand: Die Figur bleibt stehen.
        }
        int neu = zeile * spalten + spalte;
        if (felder.charAt(neu) == '#') {
            return pZustand;    // Hindernis: Die Figur bleibt stehen.
        }
        return neu;
    }

    /** Die Belohnung für das Feld, auf dem die Figur nach der Aktion steht. */
    public double belohnung(int pNeuerZustand) {
        // TODO: Ziel 'Z' gibt 10, Falle 'F' gibt -10, jedes andere Feld -1
        return 0;
    }

    /** Ist die Episode auf diesem Feld zu Ende? */
    public boolean istEnde(int pZustand) {
        // TODO: Ziel und Falle beenden die Episode
        return false;
    }
}
```

```java file="WeltTest.java"
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class WeltTest {

    // Felder:  0 1 2 Z      Z ist Feld 3
    //          4 # 6 F      F ist Feld 7
    //          S 9 10 11    S ist Feld 8
    private Welt welt = new Welt("...Z/.#.F/S...");

    @Test
    void testBelohnung() {
        assertEquals(10, welt.belohnung(3), "Ziel");
        assertEquals(-10, welt.belohnung(7), "Falle");
        assertEquals(-1, welt.belohnung(4), "freies Feld");
        assertEquals(-1, welt.belohnung(8), "Startfeld");
    }

    @Test
    void testEnde() {
        assertTrue(welt.istEnde(3), "Ziel");
        assertTrue(welt.istEnde(7), "Falle");
        assertFalse(welt.istEnde(8), "Startfeld");
        assertFalse(welt.istEnde(6), "freies Feld");
    }
}
```

:::

::::collapsible{title="Tipp 1: Das Zeichen holen"}

`felder.charAt(pZustand)` liefert das Zeichen eines Felds, zum Beispiel `'Z'`. Vergleiche mit `==`.

::::

::::collapsible{title="Tipp 2: Gerüst für belohnung"}

```java
char feld = felder.charAt(pNeuerZustand);
if (feld == 'Z') {
    return 10;
}
// Falle?
return -1;
```

::::

:::protect{password="ai-8-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In `Welt.java`:

```java
    public double belohnung(int pNeuerZustand) {
        char feld = felder.charAt(pNeuerZustand);
        if (feld == 'Z') { return 10; }
        if (feld == 'F') { return -10; }
        return -1;
    }

    public boolean istEnde(int pZustand) {
        char feld = felder.charAt(pZustand);
        return feld == 'Z' || feld == 'F';
    }
```

b) Der Plan ist hoch, hoch, rechts, rechts, rechts:

```
Feld 8, hoch -> Feld 4, Belohnung -1.0
Feld 4, hoch -> Feld 0, Belohnung -1.0
Feld 0, rechts -> Feld 1, Belohnung -1.0
Feld 1, rechts -> Feld 2, Belohnung -1.0
Feld 2, rechts -> Feld 3, Belohnung 10.0
Summe: 6.0
```

c) Pläne: b) `{1, 1, 0, 1}` ergibt −13, c) `{3, 0, 0, 1, 1, 1}` ergibt 5, d) `{1, 1, 0, 0, 1}` ergibt 6.

d) Mit 0 hat jeder Weg zum Ziel die Summe 10. Umwege kosten nichts mehr. Die Figur hat dann aus der Summe keinen Grund, sich zu beeilen.

:::

## Drei Arten zu lernen

:::snippet{#aufgabe}
**Vergleiche die Lernarten**

Eine App soll dir beim Lernen helfen. Drei Teams bauen je eine Fassung:

- **Team A** hat 2000 alte Übungen. Bei jeder steht dabei, ob sie „leicht“ oder „schwer“ war. Die App ordnet neue Übungen ein.
- **Team B** hat nur Bearbeitungszeiten und Fehlerzahlen. Die App bildet Gruppen ähnlicher Übungen.
- **Team C** hat keine Daten. Die App schlägt eine Übung vor und bekommt danach einen Punkt, wenn du weiterlernst, und einen Minuspunkt, wenn du abbrichst.

a) Ordne jeder Fassung eine Lernart zu. Nenne jeweils die Daten und die Rückmeldung.

b) Nenne für Team C Zustand, Aktion und Belohnung.

c) Team C stellt fest: Die App schlägt fast nur noch sehr leichte Übungen vor. Erkläre.
:::

::textinput{id="ai-zustand-aktion-lernarten" placeholder="Team A: ... Team B: ... Team C: ..." height="160px"}

::::collapsible{title="Tipp: Die entscheidende Frage"}

Bekommt das System die **richtige Antwort**, **gar keine** Rückmeldung oder eine **Bewertung** seines Handelns?

::::

:::protect{password="ai-8-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Team | Lernart | Daten | Rückmeldung |
| --- | --- | --- | --- |
| A | überwacht | Übungen mit Label | Vergleich mit dem richtigen Label |
| B | unüberwacht | Übungen ohne Label | keine |
| C | bestärkend | entstehen erst durch das Handeln | Belohnung nach jeder Aktion |

b) Zustand: zum Beispiel, wie die letzten Übungen gelaufen sind. Aktion: eine Übung vorschlagen. Belohnung: 1 beim Weiterlernen, −1 beim Abbrechen.

c) Belohnt wird das **Weitermachen**, nicht der **Lernerfolg**. Mit leichten Übungen bricht kaum jemand ab. Das System tut genau das, wofür es belohnt wird, und nicht das, was gemeint war.

:::

:::snippet{#merken}
Beim **überwachten** Lernen erfährt das System die richtige Antwort. Beim **bestärkenden** Lernen erfährt es nur, **wie gut** seine Aktion war. Ob eine andere besser gewesen wäre, muss es selbst ausprobieren.
:::

## Knobelaufgabe: Lieber in die Falle

:::snippet{#challenge}
Die Belohnung für ein freies Feld heißt jetzt s, sonst bleibt alles gleich. Gesucht ist immer der Weg mit der größten Summe.

a) Bei welchen Werten von s lohnt es sich, so schnell wie möglich in die **Falle** zu laufen?

b) Was passiert bei s = 1?

c) Formuliere eine Regel: Worauf musst du achten, wenn du Belohnungen festlegst?
:::

:::protect{password="ai-8-1-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der kürzeste Weg zum Ziel hat 5 Schritte und die Summe 4s + 10. Der kürzeste Weg in die Falle hat 4 Schritte und die Summe 3s − 10. Die Falle ist besser, wenn

3s − 10 > 4s + 10, also **s < −20**.

Bei s = −20 sind beide gleich gut.

b) Jeder Schritt auf ein freies Feld bringt etwas ein. Die Summe wächst immer weiter, wenn die Figur **nie** ankommt. Sie läuft am besten endlos herum.

c) Zum Beispiel: Belohne das Ergebnis, das du wirklich willst, und prüfe, ob sich Umwege, Aufgeben oder Nichtstun ebenfalls lohnen.

:::

---

## Selbsttest

::::multievent{id="ai-zustand-aktion-test"}

**1. Was ist in der Gitterwelt ein Zustand?**

{r1{!das Feld, auf dem die Figur steht}}

{r1{der Schritt nach rechts}}

{r1{die Zahl 10 am Ziel}}

{r1{ein Durchlauf vom Start bis zum Ziel}}

{h{Der Zustand beschreibt die Lage, in der entschieden wird.}}

{H{Richtig! Hier reicht dafür die Nummer des Felds.}}

**2. Die Figur steht am Rand und geht gegen den Rand. Freie Felder geben −1. Was passiert?**

{r2{!Sie bleibt stehen und bekommt −1.}}

{r2{Sie bleibt stehen und bekommt 0.}}

{r2{Die Episode ist zu Ende.}}

{h{Entscheidend ist das Feld, auf dem sie nach der Aktion steht.}}

{H{Richtig! Auch ein vergeblicher Schritt zählt.}}

**3. Ein Weg führt in 7 Schritten zum Ziel. Freie Felder geben −1, das Ziel 10. Die Summe ist {t{4}}.**

{h{Sechs Schritte führen auf freie Felder, der siebte ins Ziel.}}

{H{Richtig! 6 · (−1) + 10 = 4.}}

**4. Was unterscheidet bestärkendes von überwachtem Lernen?** (Mehrfachauswahl)

{c4{!Der Agent erfährt nicht, welche Aktion die richtige gewesen wäre.}}

{c4{!Die Daten entstehen erst durch das Handeln.}}

{c4{Es gibt überhaupt keine Rückmeldung.}}

{c4{Jede Aktion trägt ein Label mit der richtigen Antwort.}}

{h{Eine Belohnung ist eine Bewertung, keine Musterlösung.}}

{H{Richtig! Der Agent bekommt eine Bewertung und muss Alternativen selbst testen.}}

**5. Ein Staubsaugroboter bekommt einen Punkt, sobald sein Sensor Schmutz meldet. Welcher Trick lohnt sich für ihn?**

{r5{!Schmutz verteilen und wieder aufsaugen}}

{r5{möglichst schnell zur Ladestation fahren}}

{r5{jeden Raum genau einmal reinigen}}

{h{Was erhöht die Zahl der Schmutzmeldungen?}}

{H{Richtig! Belohnt wird das Finden von Schmutz, nicht die saubere Wohnung.}}

::::
