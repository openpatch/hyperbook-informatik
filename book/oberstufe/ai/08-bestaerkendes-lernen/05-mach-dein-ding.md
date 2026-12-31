---
title: Mach dein Ding
index: 5
permaid: ai-bestaerkend-projekt
scripts:
  - /wc/ki-q-lernen.js
---

# Mach dein Ding

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

Entwirf eine eigene Welt mit eigenen Belohnungen. Dann sieh zu, welche **unerwarteten Tricks** der Agent lernt.

:::alert{info}
**Dieses Projekt ist freiwillig und wird nicht benotet.** Kein anderes Kapitel setzt es voraus. Du darfst abbrechen, umplanen oder nur eine Vorlage verändern.
:::

## Wie groß soll es werden?

| Größe | Zeit | Das machst du |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | im Werkzeug eine Welt zeichnen, Belohnungen ändern, einen Trick finden |
| **Mittel** | 2 bis 3 Stunden | ein Startgerüst in Java mit eigenen Zuständen, Aktionen und Belohnungen füllen |
| **Groß** | offen, auch zu zweit | ein eigenes Spiel oder einen eigenen Alltagshelfer bauen und mehrere Einstellungen vergleichen |

## Drei Ideen und eine freie

### Idee 1: Meine Spielwelt

Ein Labyrinth, dein Schulweg als Abenteuer oder ein Level aus deinem Lieblingsspiel: Wähle eine Feldart und klicke auf ein Feld, um es zu verändern. Die Belohnungen änderst du unten.

<ki-q-lernen id="ai-bestaerkend-projekt-welt" welt="S...F./.##.../...B#./F#...Z" bearbeitbar titel="Meine Spielwelt"></ki-q-lernen>

Für größere Welten nimm das Java-Gerüst:

:::codebude{id="ai-bestaerkend-projekt-spielwelt" height="660px" dock="Java: Meine Spielwelt"}

```java file="Main.java"
void main() {
    // S Start, Z Ziel (10), z kleines Ziel (3), F Falle (-10), B Bonus (2), # Hindernis
    Welt welt = new Welt("S..F/.#../...Z");
    Agent agent = new Agent(welt.anzahlFelder(), 4, 0.5, 0.9, 0.2, 1);

    for (int episode = 1; episode <= 300; episode++) {
        spieleEpisode(welt, agent);
    }

    // Jetzt zeigt die Figur, was sie gelernt hat.
    agent.setzeErkundungsrate(0);
    int zustand = welt.start();
    int schritte = 0;
    String weg = "" + zustand;
    while (!welt.istEnde(zustand) && schritte < 20) {
        zustand = welt.folgezustand(zustand, agent.waehleAktion(zustand));
        weg = weg + " -> " + zustand;
        schritte++;
    }
    IO.println("Weg: " + weg);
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

// Ideen zum Ausbauen:
// - eine eigene Welt zeichnen
// - in Welt.java neue Feldarten mit eigenen Belohnungen erfinden
// - nach 1, 10 und 100 Episoden den Weg ausgeben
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

:::

### Idee 2: Üben oder ausruhen?

Hier ist die Welt kein Gitter, sondern dein Akku. Ob Gitarre, Fußball oder Vokabeln: Wann lohnt sich eine Pause? Die Zahlen im Gerüst sind erfunden. Es ist ein Spiel und keine Beratung.

:::codebude{id="ai-bestaerkend-projekt-ueben" height="660px" dock="Java: Üben oder ausruhen"}

```java file="Main.java"
void main() {
    String[] zustaende = {"müde", "okay", "fit"};
    String[] aktionen = {"üben", "ausruhen"};
    Agent agent = new Agent(3, 2, 0.2, 0.9, 0.2, 1);
    int zustand = 1;

    // Kein Ziel: Das Training läuft einfach weiter.
    for (int schritt = 1; schritt <= 5000; schritt++) {
        int aktion = agent.waehleAktion(zustand);
        int neu = folgezustand(zustand, aktion);
        agent.aktualisiere(zustand, aktion, belohnung(zustand, aktion), neu, false);
        zustand = neu;
    }

    for (int z = 0; z < 3; z++) {
        int beste = 0;
        if (agent.gibWert(z, 1) > agent.gibWert(z, 0)) {
            beste = 1;
        }
        IO.println("Wenn du " + zustaende[z] + " bist: " + aktionen[beste]);
    }
}

/** Üben macht müder, Ausruhen macht fitter. */
int folgezustand(int pZustand, int pAktion) {
    if (pAktion == 0) {
        return Math.max(0, pZustand - 1);
    }
    return Math.min(2, pZustand + 1);
}

/** Wer fit ist, hat vom Üben am meisten. Ausruhen bringt sofort nichts. */
double belohnung(int pZustand, int pAktion) {
    double[] nutzenUeben = {-2, 2, 5};
    if (pAktion == 0) {
        return nutzenUeben[pZustand];
    }
    return 0;
}

// Ideen zum Ausbauen:
// - weitere Zustände (Laune, Uhrzeit) oder Aktionen (Musik hören, Sport)
// - Belohnungen ändern: Wann empfiehlt das Programm nur noch Ausruhen?
// - Abzinsung 0 ausprobieren: Was rät ein Agent, der nur an das Jetzt denkt?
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

:::

### Idee 3: Ein Spielgegner

Der Agent lernt NIM mit einer Q-Tabelle. Der Zustand ist die Zahl der Hölzer. Baue daraus einen Gegner für dich oder nimm ein anderes kleines Spiel.

:::codebude{id="ai-bestaerkend-projekt-gegner" height="660px" dock="Java: NIM mit Q-Tabelle"}

```java file="Main.java"
void main() {
    // NIM: 1, 2 oder 3 Hölzer nehmen. Wer das letzte nimmt, gewinnt.
    int hoelzer = 10;
    Agent agent = new Agent(hoelzer + 1, 3, 0.2, 0.9, 0.3, 1);

    for (int partie = 1; partie <= 20000; partie++) {
        spielePartie(agent, 1 + (int) (Math.random() * hoelzer));
    }

    for (int n = 1; n <= hoelzer; n++) {
        String zeile = n + (n == 1 ? " Holz:" : " Hölzer:");
        for (int a = 0; a < Math.min(3, n); a++) {
            zeile = zeile + "  " + (a + 1) + " nehmen " + Math.round(agent.gibWert(n, a) * 100) / 100.0;
        }
        IO.println(zeile);
    }
}

/** Zustand: Zahl der Hölzer, wenn der Agent dran ist. Aktion a: a + 1 Hölzer nehmen. */
void spielePartie(Agent pAgent, int pHoelzer) {
    int zustand = pHoelzer;
    while (zustand > 0) {
        int aktion = pAgent.waehleAktion(zustand);
        int rest = zustand - (aktion + 1);
        if (rest < 0) {                                              // nicht erlaubt
            pAgent.aktualisiere(zustand, aktion, -10, zustand, true);
            return;
        }
        if (rest == 0) {                                             // gewonnen
            pAgent.aktualisiere(zustand, aktion, 1, 0, true);
            return;
        }
        int neu = rest - gegnerZug(rest);
        if (neu == 0) {                                              // Gegner gewinnt
            pAgent.aktualisiere(zustand, aktion, -1, 0, true);
        } else {
            pAgent.aktualisiere(zustand, aktion, 0, neu, false);
        }
        zustand = neu;
    }
}

/** Ein guter Gegner: Er lässt, wenn möglich, ein Vielfaches von 4 übrig. */
int gegnerZug(int pHoelzer) {
    if (pHoelzer % 4 != 0) {
        return pHoelzer % 4;
    }
    return 1 + (int) (Math.random() * 3);
}

// Ideen zum Ausbauen:
// - selbst gegen den Agenten spielen (IO.readln)
// - Regel ändern: Wer das letzte Holz nimmt, verliert
// - einen schwachen Gegner nehmen: Was lernt der Agent dann?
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

:::

### Freie Idee

Ein Aufzug, ein Haustier, das Kunststücke lernt, eine Ampel, ein Angelspiel … Alles passt, was Zustände, Aktionen und Belohnungen hat.

:::codebude{id="ai-bestaerkend-projekt-frei" height="560px" dock="Java: Meine Idee" files="create,rename,delete"}

```java file="Main.java"
void main() {
    IO.println("In meiner Welt gibt es diese Zustände: ...");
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

:::

## Planen

Beantworte die Fragen **vor** dem Bauen. Stichworte reichen.

**Für wen ist deine Welt, und worum geht es darin?**

::textinput{id="ai-bestaerkend-projekt-fuer-wen" placeholder="Es ist für ... In der Welt ..." height="100px"}

**Welche Zustände und Aktionen gibt es?**

::textinput{id="ai-bestaerkend-projekt-zustaende" placeholder="Zustände: ... Aktionen: ..." height="110px"}

**Welche Belohnungen vergibst du, und was willst du damit erreichen?**

::textinput{id="ai-bestaerkend-projekt-belohnungen" placeholder="... gibt ..., weil ..." height="110px"}

**Welchen Trick könnte der Agent finden, den du nicht willst?**

::textinput{id="ai-bestaerkend-projekt-trick" placeholder="Er könnte ..." height="100px"}

**Was lässt du bewusst weg?**

::textinput{id="ai-bestaerkend-projekt-weglassen" placeholder="Erst einmal nicht dabei: ..." height="90px"}

## Forschen

Ändere immer nur **eine** Sache auf einmal. Halte fest, was du beobachtest.

::textinput{id="ai-bestaerkend-projekt-protokoll" placeholder="Geändert: ... · Erwartet: ... · Beobachtet: ... · Erklärung: ..." height="190px"}

## Checkliste

- [ ] Ich kann Zustände, Aktionen und Belohnungen nennen.
- [ ] Ich habe vorhergesagt, was der Agent lernt, bevor ich ihn trainiert habe.
- [ ] Ich habe mindestens drei Startwerte ausprobiert.
- [ ] Ich kann ein überraschendes Verhalten mit der Q-Tabelle erklären.
- [ ] Es kommen keine Daten echter Personen vor.
- [ ] Quellen und KI-Hilfe sind angegeben.
- [ ] Eine andere Person hat meine Welt ausprobiert.

## Rückmeldung holen

Zeige deine Welt einer anderen Person. Sie soll **zuerst raten**, was der Agent lernt.

| Frage an die Testperson | Darauf achte ich |
| --- | --- |
| Was wird der Agent wohl tun? | Sind die Regeln verständlich? |
| Was hat dich überrascht? | Das zeige ich in der Ausstellung. |
| Welche Belohnung würdest du ändern? | Das ist mein nächster Versuch. |
| Was war unklar? | Dort fehlt eine Erklärung. |

::textinput{id="ai-bestaerkend-projekt-rueckmeldung" placeholder="Rückmeldung (ohne Namen): ..." height="150px"}

## Ausstellen: Die Galerie der Tricks

Baut im Kurs eine kleine Ausstellung auf. Auf jedem Bildschirm läuft eine Welt, daneben liegt eine Karte:

1. „Belohnt habe ich …“
2. „Gewünscht habe ich mir …“
3. „Der Agent macht stattdessen …“ (diese Zeile bleibt verdeckt)

Wer vorbeikommt, tippt zuerst und deckt dann die dritte Zeile auf. Am Ende wählt ihr den **kreativsten Trick**.

:::snippet{#challenge}
Noch Lust? Tauscht eure Welten. Wer schafft es, durch Ändern **einer einzigen** Belohnung ein völlig anderes Verhalten auszulösen?
:::

:::alert{info}
Deine Arbeit bleibt in deinem Browser. Veröffentlicht wird nichts automatisch. Mit dem Pfeil-Symbol unten im Programmierbereich kannst du dein Programm herunterladen.
:::
