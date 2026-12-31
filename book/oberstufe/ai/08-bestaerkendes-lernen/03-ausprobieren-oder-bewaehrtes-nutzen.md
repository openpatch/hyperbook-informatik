---
title: Ausprobieren oder Bewährtes nutzen
index: 3
permaid: ai-erkunden-nutzen
scripts:
  - /wc/ki-q-lernen.js
---

# Ausprobieren oder Bewährtes nutzen

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

Du kennst eine gute Pizzeria. Gehst du heute wieder dorthin oder testest du die neue? Wer immer dasselbe wählt, verpasst vielleicht das Beste. Wer immer Neues testet, hat vom Besten nichts.

## Zwei Ziele

In dieser Welt gibt es **zwei** Ziele. Das kleine 🍪 gibt 3 und liegt nah am Start. Das große 🏁 gibt 10, liegt aber weiter weg.

:::snippet{#aufgabe}
**Erst vorhersagen, dann ausprobieren**

a) Berechne für beide Ziele die Summe der Belohnungen auf dem kürzesten Weg.

b) Die Figur wählt immer die Aktion mit dem größten Q-Wert. Welches Ziel wird sie nach 100 Episoden ansteuern? Notiere deine Vermutung.

c) Klicke auf **100 Episoden**. Vergleiche mit deiner Vermutung.
:::

<ki-q-lernen id="ai-erkunden-nutzen-ziele" welt="z.S.../.....Z" erkundungsrate="0" ansicht="schritt,episoden,tabelle,rechnung,verlauf,einstellungen" titel="Das nahe und das ferne Ziel"></ki-q-lernen>

::textinput{id="ai-erkunden-nutzen-vermutung" placeholder="Vermutung: ... Beobachtung: ..." height="110px"}

::::collapsible{title="Auflösung"}

a) Kleines Ziel: −1 + 3 = **2**. Großes Ziel: 3 · (−1) + 10 = **7**.

c) Die Figur geht zum **kleinen** Ziel und bleibt dabei. Sobald sie es einmal gefunden hat, hat „links“ den größten Wert der Zeile. Einen Grund, etwas anderes zu testen, hat sie nicht mehr. Vom großen Ziel erfährt sie nie.

::::

:::snippet{#definition}
**Nutzen** heißt: Der Agent wählt die Aktion mit dem größten Q-Wert. **Erkunden** heißt: Er wählt eine zufällige Aktion, auch wenn sie gerade schlechter aussieht.

Die **Erkundungsrate** ε (epsilon) ist die Wahrscheinlichkeit, mit der er erkundet. Bei ε = 0,2 würfelt er also in 20 % der Schritte.
:::

Beim Erkunden sind **alle** Aktionen gleich wahrscheinlich, auch die beste. Haben beim Nutzen mehrere Aktionen den größten Wert, entscheidet ebenfalls der Zufall.

## Basisaufgabe: Wie oft kommt was?

:::snippet{#aufgabe}
Die Figur hat vier Aktionen. Genau eine davon hat den größten Q-Wert. Es gilt ε = 0,2.

a) Mit welcher Wahrscheinlichkeit wählt sie die beste Aktion?

b) Mit welcher Wahrscheinlichkeit wählt sie eine **bestimmte** andere Aktion?

c) Setze im Werkzeug oben ε auf 0,5, klicke auf **Alles vergessen** und dann auf **100 Episoden**. Welches Ziel kennt die Figur jetzt? Warum liegt die Kurve trotzdem deutlich unter 7?
:::

::::collapsible{title="Tipp 1: Zwei Wege zur besten Aktion"}

Sie kann die beste Aktion beim **Nutzen** wählen oder beim **Erkunden** zufällig treffen.

::::

::::collapsible{title="Tipp 2: Baumdiagramm"}

Nutzen: 0,8. Erkunden: 0,2, davon entfällt auf jede Aktion ein Viertel.

::::

:::protect{password="ai-8-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 0,8 + 0,2 · 0,25 = **0,85**

b) 0,2 · 0,25 = **0,05**

c) Sie kennt jetzt den Weg zum großen Ziel: 2 → 3 → 4 → 5 → 11. Während des Trainings würfelt sie aber weiter die Hälfte ihrer Schritte. Deshalb läuft sie Umwege oder landet beim kleinen Ziel. Die Kurve zeigt das **Training**, die umrahmten Felder zeigen, was sie **gelernt** hat.

:::

## Standardaufgabe: Das Verfahren vervollständigen

:::snippet{#aufgabe}
Jetzt lernt dein Java-Agent die Gitterwelt aus der ersten Lektion.

a) Vervollständige `waehleAktion`, bis alle Tests grün sind.

b) Starte das Programm. Es spielt 100 Episoden mit α = 0,5, γ = 0,9 und ε = 0,2. Lies aus der Tabelle den besten Weg ab.

c) Das Werkzeug unter dem Programm benutzt dieselbe Welt, dieselbe Regel und denselben Startwert. Klicke dort auf **100 Episoden** und vergleiche die Tabellen.
:::

:::codebude{id="ai-erkunden-nutzen-agent" height="720px" dock="Java: Q-Lernen in der Gitterwelt"}

```java file="Main.java"
void main() {
    Welt welt = new Welt("...Z/.#.F/S...");
    Agent agent = new Agent(welt.anzahlFelder(), 4, 0.5, 0.9, 0.2, 1);

    for (int episode = 1; episode <= 100; episode++) {
        spieleEpisode(welt, agent);
    }

    IO.println("Feld | hoch | rechts | runter | links");
    for (int z = 0; z < welt.anzahlFelder(); z++) {
        String zeile = z + "";
        for (int a = 0; a < 4; a++) {
            zeile = zeile + " | " + runde(agent.gibWert(z, a));
        }
        IO.println(zeile);
    }
}

/** Spielt eine Episode, lernt dabei und liefert die Summe der Belohnungen. */
double spieleEpisode(Welt pWelt, Agent pAgent) {
    int zustand = pWelt.start();
    double summe = 0;
    int schritte = 0;
    while (!pWelt.istEnde(zustand) && schritte < 100) {
        int aktion = pAgent.waehleAktion(zustand);
        int neu = pWelt.folgezustand(zustand, aktion);
        double r = pWelt.belohnung(neu);
        pAgent.aktualisiere(zustand, aktion, r, neu, pWelt.istEnde(neu));
        summe = summe + r;
        zustand = neu;
        schritte++;
    }
    return summe;
}

double runde(double pWert) {
    return Math.round(pWert * 100) / 100.0;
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

    /** Erkundet mit der Wahrscheinlichkeit erkundungsrate, sonst nutzt er die Tabelle. */
    public int waehleAktion(int pZustand) {
        boolean erkunden = zufall.nextDouble() < erkundungsrate;
        int aktion = (int) (zufall.nextDouble() * q[pZustand].length);
        // TODO: Wenn nicht erkundet wird, ersetze aktion durch die Aktion
        //       mit dem größten Wert in der Zeile von pZustand.
        return aktion;
    }

    /** Verbessert einen Q-Wert nach einem Schritt. */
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
}
```

```java file="AgentTest.java"
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class AgentTest {

    /** Ein Agent mit den Werten 1 | 4 | 0 | 2 in Zeile 0. */
    private Agent erzeuge(double pErkundungsrate) {
        Agent agent = new Agent(2, 4, 1.0, 0.9, pErkundungsrate, 1);
        agent.aktualisiere(0, 0, 1, 1, true);
        agent.aktualisiere(0, 1, 4, 1, true);
        agent.aktualisiere(0, 3, 2, 1, true);
        return agent;
    }

    /** Wie oft wählt der Agent die Aktion bei 1000 Versuchen? */
    private int zaehle(Agent pAgent, int pZustand, int pAktion) {
        int anzahl = 0;
        for (int i = 0; i < 1000; i++) {
            if (pAgent.waehleAktion(pZustand) == pAktion) {
                anzahl++;
            }
        }
        return anzahl;
    }

    @Test
    void testNurNutzen() {
        assertEquals(1000, zaehle(erzeuge(0.0), 0, 1), "Ohne Erkunden kommt immer Aktion 1.");
    }

    @Test
    void testNurErkunden() {
        int anzahl = zaehle(erzeuge(1.0), 0, 1);
        assertTrue(anzahl > 200 && anzahl < 300, "Nur Erkunden: etwa 250-mal, gezählt: " + anzahl);
    }

    @Test
    void testMischung() {
        int anzahl = zaehle(erzeuge(0.2), 0, 1);
        assertTrue(anzahl > 800 && anzahl < 900, "Erkundungsrate 0,2: etwa 850-mal, gezählt: " + anzahl);
    }

    @Test
    void testGleichstand() {
        int anzahl = zaehle(erzeuge(0.0), 1, 0);
        assertTrue(anzahl > 200 && anzahl < 300, "Bei Gleichstand entscheidet der Zufall.");
    }
}
```

```java file="Welt.java" readonly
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
        char feld = felder.charAt(pNeuerZustand);
        if (feld == 'Z') { return 10; }     // Ziel
        if (feld == 'z') { return 3; }      // kleines Ziel
        if (feld == 'F') { return -10; }    // Falle
        if (feld == 'B') { return 2; }      // Bonus
        return -1;
    }

    /** Ist die Episode auf diesem Feld zu Ende? */
    public boolean istEnde(int pZustand) {
        char feld = felder.charAt(pZustand);
        return feld == 'Z' || feld == 'z' || feld == 'F';
    }
}
```

:::

<ki-q-lernen id="ai-erkunden-nutzen-vergleich" ansicht="schritt,episoden,tabelle,verlauf,einstellungen" titel="Zum Vergleich: dieselbe Welt"></ki-q-lernen>

::::collapsible{title="Tipp 1: Was ist schon da?"}

`aktion` ist bereits ausgewürfelt. Beim Erkunden bist du damit fertig. Nur wenn `erkunden` falsch ist, musst du noch nach einer besseren Aktion suchen.

::::

::::collapsible{title="Tipp 2: Die Suche"}

Das ist eine Maximumsuche. Der Startwert ist die gewürfelte Aktion. Ersetze sie nur, wenn ein Wert **echt größer** ist. So bleibt bei Gleichstand der Zufall im Spiel.

::::

::::collapsible{title="Tipp 3: Gerüst"}

```java
if (!erkunden) {
    for (int a = 0; a < q[pZustand].length; a++) {
        // Ist q[pZustand][a] größer als q[pZustand][aktion]?
    }
}
```

::::

:::protect{password="ai-8-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In `Agent.java`:

```java
    public int waehleAktion(int pZustand) {
        boolean erkunden = zufall.nextDouble() < erkundungsrate;
        int aktion = (int) (zufall.nextDouble() * q[pZustand].length);
        if (!erkunden) {
            for (int a = 0; a < q[pZustand].length; a++) {
                if (q[pZustand][a] > q[pZustand][aktion]) {
                    aktion = a;    // nur wirklich bessere Aktionen ersetzen die gewürfelte
                }
            }
        }
        return aktion;
    }
```

b) Ausgabe:

```
Feld | hoch | rechts | runter | links
0 | 4.5 | 6.2 | 3.11 | 4.54
1 | 5.78 | 8.0 | 5.41 | 4.53
2 | 7.75 | 10.0 | 5.62 | 6.15
3 | 0.0 | 0.0 | 0.0 | 0.0
4 | 4.58 | 2.84 | 1.78 | 2.98
5 | 0.0 | 0.0 | 0.0 | 0.0
6 | 7.93 | -5.0 | -0.72 | -0.97
7 | 0.0 | 0.0 | 0.0 | 0.0
8 | 3.12 | -1.79 | 1.78 | 1.8
9 | -2.13 | -1.91 | -2.07 | 0.9
10 | 1.5 | -1.39 | -1.43 | -1.72
11 | -8.75 | -0.97 | -1.21 | -0.84
```

In jeder Zeile zählt der größte Wert: Feld 8 hoch, Feld 4 hoch, Feld 0 rechts, Feld 1 rechts, Feld 2 rechts. Der Weg ist 8 → 4 → 0 → 1 → 2 → 3. Die Zeilen 3, 5 und 7 bleiben 0: Auf Ziel und Falle wird nichts mehr entschieden, und das Hindernis ist nicht betretbar.

c) Die Tabellen stimmen überein. Beide benutzen denselben Zufallsgenerator mit dem Startwert 1.

:::

## Welche Erkundungsrate ist gut?

Ein einzelner Lauf kann Glück oder Pech sein. Dieses Programm trainiert deshalb für jede Erkundungsrate **100** Agenten in der Welt mit den zwei Zielen, jeden 200 Episoden lang.

:::snippet{#aufgabe}
a) Skizziere vorher: Wie hängt die Zahl der Agenten, die das große Ziel kennen, von der Erkundungsrate ab?

b) Starte das Programm. Das kann einige Sekunden dauern.

c) Bei welcher Rate wissen die meisten Agenten Bescheid? Bei welcher ist das Mittel im Training am größten? Erkläre den Unterschied.
:::

:::codebude{id="ai-erkunden-nutzen-versuch" height="560px" dock="Java: 100 Agenten je Erkundungsrate"}

```java file="Main.java"
void main() {
    Welt welt = new Welt("z.S.../.....Z");
    double[] raten = {0.0, 0.1, 0.2, 0.3, 0.5, 0.8};

    for (int i = 0; i < raten.length; i++) {
        int grossesZiel = 0;
        double summe = 0;
        for (int startwert = 1; startwert <= 100; startwert++) {
            Agent agent = new Agent(welt.anzahlFelder(), 4, 0.5, 0.9, raten[i], startwert);
            for (int episode = 1; episode <= 200; episode++) {
                double belohnungen = spieleEpisode(welt, agent);
                if (episode > 100) {
                    summe = summe + belohnungen;
                }
            }
            if (kommtAn(welt, agent, 11)) {
                grossesZiel++;
            }
        }
        IO.println("Erkundungsrate " + raten[i] + ": " + grossesZiel
            + " von 100 kennen den Weg zum großen Ziel, Mittel im Training "
            + Math.round(summe / 10000 * 100) / 100.0);
    }
}

/** Führt der beste Weg laut Tabelle zum Zielfeld? */
boolean kommtAn(Welt pWelt, Agent pAgent, int pZielfeld) {
    pAgent.setzeErkundungsrate(0);
    int zustand = pWelt.start();
    int schritte = 0;
    while (!pWelt.istEnde(zustand) && schritte < 100) {
        zustand = pWelt.folgezustand(zustand, pAgent.waehleAktion(zustand));
        schritte++;
    }
    return zustand == pZielfeld;
}

/** Spielt eine Episode, lernt dabei und liefert die Summe der Belohnungen. */
double spieleEpisode(Welt pWelt, Agent pAgent) {
    int zustand = pWelt.start();
    double summe = 0;
    int schritte = 0;
    while (!pWelt.istEnde(zustand) && schritte < 100) {
        int aktion = pAgent.waehleAktion(zustand);
        int neu = pWelt.folgezustand(zustand, aktion);
        double r = pWelt.belohnung(neu);
        pAgent.aktualisiere(zustand, aktion, r, neu, pWelt.istEnde(neu));
        summe = summe + r;
        zustand = neu;
        schritte++;
    }
    return summe;
}
```

```java file="Agent.java" hidden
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

    /** Erkundet mit der Wahrscheinlichkeit erkundungsrate, sonst nutzt er die Tabelle. */
    public int waehleAktion(int pZustand) {
        boolean erkunden = zufall.nextDouble() < erkundungsrate;
        int aktion = (int) (zufall.nextDouble() * q[pZustand].length);
        if (!erkunden) {
            for (int a = 0; a < q[pZustand].length; a++) {
                if (q[pZustand][a] > q[pZustand][aktion]) {
                    aktion = a;    // nur wirklich bessere Aktionen ersetzen die gewürfelte
                }
            }
        }
        return aktion;
    }

    /** Verbessert einen Q-Wert nach einem Schritt. */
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
}
```

```java file="Welt.java" hidden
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
        char feld = felder.charAt(pNeuerZustand);
        if (feld == 'Z') { return 10; }     // Ziel
        if (feld == 'z') { return 3; }      // kleines Ziel
        if (feld == 'F') { return -10; }    // Falle
        if (feld == 'B') { return 2; }      // Bonus
        return -1;
    }

    /** Ist die Episode auf diesem Feld zu Ende? */
    public boolean istEnde(int pZustand) {
        char feld = felder.charAt(pZustand);
        return feld == 'Z' || feld == 'z' || feld == 'F';
    }
}
```

:::

:::protect{password="ai-8-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Erkundungsrate | kennen das große Ziel | Mittel im Training |
| --- | --- | --- |
| 0,0 | 0 von 100 | 2,0 |
| 0,1 | 16 von 100 | 2,19 |
| 0,2 | 33 von 100 | 2,45 |
| 0,3 | 57 von 100 | 2,83 |
| 0,5 | 98 von 100 | 3,05 |
| 0,8 | 100 von 100 | −3,48 |

c) Bei 0,8 kennen alle 100 Agenten den Weg, aber im Training bekommen sie viel weniger Belohnung, weil sie ständig würfeln. Das beste Mittel im Training erreicht hier die Rate 0,5. Selbst dort liegt es weit unter 7, der Summe auf dem besten Weg. Wissen sammeln kostet also Belohnung.

:::

:::snippet{#merken}
**Zu wenig erkunden:** Der Agent bleibt beim ersten brauchbaren Ergebnis hängen. **Zu viel erkunden:** Er weiß viel, nutzt es aber kaum. Ein guter Mittelweg hängt von der Welt ab.
:::

## Knobelaufgabe: Erst neugierig, dann erfahren

:::snippet{#challenge}
Verbinde beide Vorteile: Der Agent soll am Anfang viel erkunden und am Ende sein Wissen nutzen.

a) Setze in jeder Episode mit `setzeErkundungsrate` einen passenden Wert. Wie nah kommst du im Mittel der letzten 100 Episoden an 7 heran?

b) Prüfe deine Idee mit anderen Startwerten. Klappt sie immer?

c) Stell dir vor, das große Ziel wandert nach 150 Episoden auf ein anderes Feld. Welche Schwäche hat deine Lösung dann?
:::

:::codebude{id="ai-erkunden-nutzen-sinkend" height="600px" dock="Java: Sinkende Erkundungsrate"}

```java file="Main.java"
void main() {
    Welt welt = new Welt("z.S.../.....Z");
    Agent agent = new Agent(welt.anzahlFelder(), 4, 0.5, 0.9, 1.0, 1);

    double summe = 0;
    for (int episode = 0; episode < 200; episode++) {
        // TODO: Setze hier die Erkundungsrate passend zur Episode.
        double belohnungen = spieleEpisode(welt, agent);
        if (episode >= 100) {
            summe = summe + belohnungen;
        }
    }
    IO.println("Mittel der letzten 100 Episoden: " + summe / 100);
}

/** Spielt eine Episode, lernt dabei und liefert die Summe der Belohnungen. */
double spieleEpisode(Welt pWelt, Agent pAgent) {
    int zustand = pWelt.start();
    double summe = 0;
    int schritte = 0;
    while (!pWelt.istEnde(zustand) && schritte < 100) {
        int aktion = pAgent.waehleAktion(zustand);
        int neu = pWelt.folgezustand(zustand, aktion);
        double r = pWelt.belohnung(neu);
        pAgent.aktualisiere(zustand, aktion, r, neu, pWelt.istEnde(neu));
        summe = summe + r;
        zustand = neu;
        schritte++;
    }
    return summe;
}
```

```java file="Agent.java" readonly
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

    /** Erkundet mit der Wahrscheinlichkeit erkundungsrate, sonst nutzt er die Tabelle. */
    public int waehleAktion(int pZustand) {
        boolean erkunden = zufall.nextDouble() < erkundungsrate;
        int aktion = (int) (zufall.nextDouble() * q[pZustand].length);
        if (!erkunden) {
            for (int a = 0; a < q[pZustand].length; a++) {
                if (q[pZustand][a] > q[pZustand][aktion]) {
                    aktion = a;    // nur wirklich bessere Aktionen ersetzen die gewürfelte
                }
            }
        }
        return aktion;
    }

    /** Verbessert einen Q-Wert nach einem Schritt. */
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
}
```

```java file="Welt.java" readonly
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
        char feld = felder.charAt(pNeuerZustand);
        if (feld == 'Z') { return 10; }     // Ziel
        if (feld == 'z') { return 3; }      // kleines Ziel
        if (feld == 'F') { return -10; }    // Falle
        if (feld == 'B') { return 2; }      // Bonus
        return -1;
    }

    /** Ist die Episode auf diesem Feld zu Ende? */
    public boolean istEnde(int pZustand) {
        char feld = felder.charAt(pZustand);
        return feld == 'Z' || feld == 'z' || feld == 'F';
    }
}
```

:::

:::protect{password="ai-8-3-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Eine Möglichkeit: Die Rate sinkt in den ersten 100 Episoden gleichmäßig von 1 auf 0.

```java
agent.setzeErkundungsrate(Math.max(0, 1 - episode / 100.0));
```

Mit dem Startwert 1 ist das Mittel der letzten 100 Episoden **7**.

b) Bei dieser Lösung kommen alle 100 Startwerte von 1 bis 100 auf 7. Eine Garantie ist das nicht: In einer größeren Welt oder mit weniger Episoden kann der Agent das große Ziel trotzdem verpassen.

c) Bei ε = 0 probiert der Agent nichts mehr gezielt aus. Eine neue Lage bemerkt er dann nur zufällig oder sehr langsam. Darum behält man oft eine kleine Erkundungsrate bei, zum Beispiel 0,05.

:::

---

## Selbsttest

::::multievent{id="ai-erkunden-nutzen-test"}

**1. Was bedeutet Erkunden?**

{r1{!eine zufällige Aktion wählen, auch wenn sie gerade schlechter aussieht}}

{r1{die Aktion mit dem größten Q-Wert wählen}}

{r1{die Q-Tabelle löschen}}

{r1{die Lernrate erhöhen}}

{h{Es geht um neue Erfahrungen.}}

{H{Richtig! Nur so findet der Agent Besseres als das, was er schon kennt.}}

**2. ε = 0,1 und vier Aktionen, eine davon ist die beste. Mit welcher Wahrscheinlichkeit wird die beste gewählt? Gib eine Dezimalzahl mit Komma an: {t{0,925}}**

{h{Rechne 0,9 + 0,1 · 0,25.}}

{H{Richtig! Auch beim Erkunden kann die beste Aktion gewürfelt werden.}}

**3. Was kann bei ε = 0 passieren?**

{r3{!Der Agent bleibt bei einem brauchbaren, aber nicht besten Weg.}}

{r3{Der Agent würfelt jeden Schritt.}}

{r3{Die Q-Werte bleiben alle 0.}}

{h{Denke an das kleine Ziel.}}

{H{Richtig! Ohne Erkunden erfährt er oft nichts von Besserem.}}

**4. Die Trainingskurve liegt unter der Summe des besten Wegs. Welche Erklärung passt?**

{r4{!Im Training macht der Agent weiter zufällige Schritte.}}

{r4{Die Q-Tabelle ist sicher falsch.}}

{r4{Die Abzinsung ändert die ausgezahlten Belohnungen.}}

{h{Was ist der Unterschied zwischen dem gelernten Weg und dem Verhalten im Training?}}

{H{Richtig! Gelernt haben kann er den besten Weg trotzdem.}}

**5. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c5{!Eine sinkende Erkundungsrate verbindet Neugier und Erfahrung.}}

{c5{!Mehrere Startwerte zeigen, ob ein Ergebnis nur Zufall war.}}

{c5{Je größer die Erkundungsrate, desto größer die Belohnung im Training.}}

{c5{Ein einziger Lauf reicht für ein sicheres Urteil.}}

{h{Vergleiche mit der Tabelle aus dem Versuch.}}

{H{Richtig! Ein einzelner Lauf kann Glück oder Pech sein.}}

::::
