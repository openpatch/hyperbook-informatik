---
name: Nebenläufigkeit
index: 8
permaid: java-nebenlaeufigkeit
keywords:
  - java
  - qphase
  - lk
scripts:
  - /wc/oop-nebenlaeufig.js
---

# Nebenläufigkeit

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

<!-- KLP QPh LK, Algorithmen: erläutern das Prinzip der Nebenläufigkeit (A) -->

## Warum überhaupt?

Alle Programme dieses Lernpfads liefen **sequenziell**: eine Anweisung nach der anderen. Das entspricht nicht mehr der Wirklichkeit heutiger Rechner.

:::snippet{#merken}
Ein moderner Prozessor hat mehrere **Kerne**. Ein sequenzielles Programm benutzt davon genau einen – der Rest steht still.

Außerdem gibt es Wartezeiten: auf eine Netzwerkantwort, auf die Festplatte, auf eine Eingabe. Während das Programm wartet, könnte es längst etwas anderes tun.
:::

:::snippet{#definition}
**Nebenläufig** heißen Abläufe, die **unabhängig voneinander** stattfinden können – deren Reihenfolge also nicht festgelegt ist.

Ein **Thread** ist ein Ausführungsstrang innerhalb eines Programms. Mehrere Threads teilen sich denselben Speicher, haben aber je einen eigenen Aufrufstapel.

**Parallel** heißen Abläufe, die tatsächlich **gleichzeitig** ausgeführt werden – dafür braucht man mehrere Kerne. Nebenläufigkeit ist die Voraussetzung für Parallelität, aber nicht dasselbe: Auf einem Kern wechselt das Betriebssystem zwischen den Threads hin und her.
:::

## Zwei Threads

:::codebude{id="java-q-08-zwei-threads" height="600px" dock="Java: Zwei Threads"}

```java Main.java
void main() {
    Zaehler a = new Zaehler("A", 5);
    Zaehler b = new Zaehler("B", 5);

    Thread t1 = new Thread(a);
    Thread t2 = new Thread(b);

    t1.start();
    t2.start();

    IO.println("Das Hauptprogramm läuft weiter.");
}
```

```java Zaehler.java
/**
 * Zählt in einem eigenen Thread von 1 bis zu einer Obergrenze.
 */
public class Zaehler implements Runnable {

    private String name;
    private int bis;

    public Zaehler(String pName, int pBis) {
        name = pName;
        bis = pBis;
    }

    /** Wird ausgeführt, wenn der Thread gestartet wird. */
    public void run() {
        for (int i = 1; i <= bis; i++) {
            IO.println(name + ": " + i);
            Pause.fuer((int) (Math.random() * 20));
        }
    }
}
```

```java Pause.java hidden
/** Lässt den aktuellen Thread kurz warten. */
public class Pause {

    public static void fuer(int pMillisekunden) {
        try {
            Thread.sleep(pMillisekunden);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
```

:::

:::snippet{#aufgabe}
a) Führe das Programm **mehrmals** aus. Ist die Ausgabe jedes Mal gleich?

b) Was bedeutet das für das Testen nebenläufiger Programme?
:::

::::collapsible{title="Auflösung"}

a) Die Ausgaben von A und B mischen sich, und die genaue Verschränkung kann sich von Lauf zu Lauf unterscheiden. Wann welcher Thread zum Zug kommt, entscheidet das Betriebssystem.

b) Nebenläufige Programme sind **nicht deterministisch**: Derselbe Eingang kann verschiedene Abläufe erzeugen. Ein Test, der einmal durchläuft, beweist damit deutlich weniger als bei einem sequenziellen Programm.

Fehler in nebenläufigen Programmen zeigen sich oft erst nach Tagen – und lassen sich dann nicht mehr nachstellen. Das macht sie zu den unangenehmsten Fehlern überhaupt.

::::

:::alert{info}
**Pausen im Beispiel.** Im Browser wechselt Java nur dann zu einem anderen Thread, wenn der laufende Thread wartet oder fertig ist. Damit du das Verzahnen siehst, wartet ein `Zaehler` nach jeder Zahl zufällig lange: `Pause.fuer(...)` ruft dafür `Thread.sleep(...)` auf. Auf deinem Rechner kann der Wechsel **jederzeit** passieren, auch ohne Pause.
:::

:::snippet{#merken}
Der Ablauf in Java:

1. Eine Klasse implementiert die Schnittstelle `Runnable` und damit die Methode `run()`.
2. `new Thread(objekt)` erzeugt einen Ausführungsstrang dafür.
3. `start()` startet ihn. Das Hauptprogramm läuft **sofort weiter** – es wartet nicht.

Ein häufiger Anfängerfehler: `run()` direkt aufzurufen statt `start()`. Dann läuft die Methode einfach im aufrufenden Thread, und es passiert gar nichts Nebenläufiges.
:::

## Das Kernproblem: gemeinsame Daten

:::snippet{#aufgabe}
Zwei Threads erhöhen dieselbe Zählvariable je 50 Mal. Am Ende sollten 100 dastehen.

Sage voraus, was herauskommt. Führe das Programm dann **mehrmals** aus.
:::

:::codebude{id="java-q-08-wettlauf" height="640px" dock="Java: Das Kernproblem: gemeinsame Daten"}

```java Main.java
void main() {
    Konto k = new Konto();

    Einzahler a = new Einzahler(k, 50);
    Einzahler b = new Einzahler(k, 50);

    Thread t1 = new Thread(a);
    Thread t2 = new Thread(b);

    t1.start();
    t2.start();

    while (t1.isAlive() || t2.isAlive()) {
        Pause.fuer(10);
    }

    IO.println("Erwartet: 100");
    IO.println("Tatsächlich: " + k.getStand());
}
```

```java Konto.java
public class Konto {

    private int stand;

    public Konto() {
        stand = 0;
    }

    /** Erhöht den Stand um eins: lesen, rechnen, zurückschreiben. */
    public void zahleEin() {
        int neu = stand + 1;
        Pause.vielleicht();
        stand = neu;
    }

    public int getStand() {
        return stand;
    }
}
```

```java Einzahler.java
public class Einzahler implements Runnable {

    private Konto konto;
    private int anzahl;

    public Einzahler(Konto pKonto, int pAnzahl) {
        konto = pKonto;
        anzahl = pAnzahl;
    }

    public void run() {
        for (int i = 0; i < anzahl; i++) {
            konto.zahleEin();
            Pause.vielleicht();
        }
    }
}
```

```java Pause.java hidden
/** Lässt den aktuellen Thread kurz warten. */
public class Pause {

    public static void fuer(int pMillisekunden) {
        try {
            Thread.sleep(pMillisekunden);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    /** Wartet mal kurz, mal gar nicht. */
    public static void vielleicht() {
        if (Math.random() < 0.5) {
            fuer(1);
        }
    }
}
```

:::

::::collapsible{title="Auflösung"}

Es kommt deutlich weniger als 100 heraus – und bei jedem Lauf etwas anderes.

Der Grund steckt in der Methode `zahleEin`. Sie erledigt nacheinander **drei** Schritte:

1. den aktuellen Wert von `stand` lesen,
2. eins dazuzählen,
3. das Ergebnis zurückschreiben.

Im Beispiel stehen die Schritte auf mehreren Zeilen, und dazwischen liegt mal eine kleine Pause und mal keine (`Pause.vielleicht()`), damit der Fehler im Browser sichtbar wird. Die kurze Fassung `stand = stand + 1;` rettet dich aber nicht: Sie sieht aus wie ein Schritt, besteht jedoch aus denselben drei. Auf deinem Rechner geht auch damit ab und zu eine Einzahlung verloren – nur seltener, und das macht den Fehler tückischer.

Passiert nun Folgendes:

| Zeit | Thread 1 | Thread 2 | stand |
| --- | --- | --- | --- |
| 1 | liest 100 | | 100 |
| 2 | | liest 100 | 100 |
| 3 | rechnet 101 | | 100 |
| 4 | | rechnet 101 | 100 |
| 5 | schreibt 101 | | 101 |
| 6 | | schreibt 101 | **101** |

Zwei Einzahlungen, aber nur eine ist angekommen. Eine ist **verloren gegangen**.

::::

### Die Verschränkung selbst erzeugen

In der Tabelle oben ist die Verschränkung vorgegeben. Hier bestimmst du sie: Klicke abwechselnd, welcher Faden seinen nächsten Schritt ausführen darf.

<oop-nebenlaeufig id="konto-wettlauf" variable="stand" start="0" ziel="1" name-a="Faden 1" name-b="Faden 2" faden-a="lies; +1; schreib" faden-b="lies; +1; schreib" schalter-text="Kritischen Abschnitt mit einem Schloss sichern" aufgabe="Beide Fäden führen einmal stand = stand + 1 aus. Finde eine Reihenfolge, bei der am Ende stand = 1 steht statt 2."></oop-nebenlaeufig>

:::snippet{#aufgabe}
a) Lass zuerst Faden 1 komplett durchlaufen, dann Faden 2. Welches Ergebnis kommt heraus?

b) Finde nun eine Reihenfolge, bei der eine Einzahlung verloren geht. Notiere sie so wie die Tabelle oben.

c) Wie viele verschiedene Verschränkungen von zwei mal drei Schritten gibt es überhaupt? Wie viele davon liefern das falsche Ergebnis?

d) Schalte die Absicherung ein und versuche es erneut. Erkläre, warum der zweite Faden jetzt „blockiert“ ist – und warum das Ergebnis dadurch garantiert stimmt.
:::

:::snippet{#definition}
Eine solche Situation heißt **Wettlaufsituation** (englisch *race condition*): Das Ergebnis hängt davon ab, welcher Thread zufällig zuerst fertig wird.

Der Abschnitt, in dem auf gemeinsame Daten zugegriffen wird, heißt **kritischer Abschnitt**. In ihm darf immer nur ein Thread gleichzeitig sein – diese Eigenschaft nennt man **wechselseitigen Ausschluss**.
:::

## Die Lösung

:::codebude{id="java-q-08-schloss" height="620px" dock="Java: Die Lösung"}

```java Main.java
void main() {
    Konto k = new Konto();

    Thread t1 = new Thread(new Einzahler(k, 50));
    Thread t2 = new Thread(new Einzahler(k, 50));

    t1.start();
    t2.start();

    while (t1.isAlive() || t2.isAlive()) {
        Pause.fuer(10);
    }

    IO.println("Erwartet: 100");
    IO.println("Tatsächlich: " + k.getStand());
}
```

```java Konto.java
public class Konto {

    private int stand;
    private Semaphore schloss;

    public Konto() {
        stand = 0;
        schloss = new Semaphore(1);
    }

    /**
     * Erhöht den Stand um eins.
     * Der kritische Abschnitt ist gegen gleichzeitigen Zugriff gesichert.
     */
    public void zahleEin() {
        schloss.acquire();
        int neu = stand + 1;
        Pause.vielleicht();
        stand = neu;
        schloss.release();
    }

    public int getStand() {
        return stand;
    }
}
```

```java Einzahler.java
public class Einzahler implements Runnable {

    private Konto konto;
    private int anzahl;

    public Einzahler(Konto pKonto, int pAnzahl) {
        konto = pKonto;
        anzahl = pAnzahl;
    }

    public void run() {
        for (int i = 0; i < anzahl; i++) {
            konto.zahleEin();
            Pause.vielleicht();
        }
    }
}
```

```java Pause.java hidden
/** Lässt den aktuellen Thread kurz warten. */
public class Pause {

    public static void fuer(int pMillisekunden) {
        try {
            Thread.sleep(pMillisekunden);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    /** Wartet mal kurz, mal gar nicht. */
    public static void vielleicht() {
        if (Math.random() < 0.5) {
            fuer(1);
        }
    }
}
```

```java Semaphore.java hidden
/**
 * Vereinfachter Nachbau von java.util.concurrent.Semaphore.
 */
public class Semaphore {

    private int frei;

    public Semaphore(int pFrei) {
        frei = pFrei;
    }

    /** Wartet, bis ein Platz frei ist, und belegt ihn. */
    public void acquire() {
        while (!nimm()) {
            Pause.fuer(1);
        }
    }

    /** Gibt den Platz wieder frei. */
    public synchronized void release() {
        frei = frei + 1;
    }

    private synchronized boolean nimm() {
        if (frei == 0) {
            return false;
        }
        frei = frei - 1;
        return true;
    }
}
```

:::

:::snippet{#merken}
Ein **Semaphor** ist ein Zähler mit zwei Operationen:

- `acquire()` – „ich betrete den Abschnitt“. Ist er belegt, wartet der Thread.
- `release()` – „ich bin fertig“. Ein wartender Thread darf hinein.

`new Semaphore(1)` erlaubt genau **einen** Thread gleichzeitig. Solche Semaphore heißen auch **Schloss** oder *mutex*.

In Java gibt es die Klasse fertig: `import java.util.concurrent.Semaphore;`. Im Browser fehlt sie, deshalb liegt dem Beispiel ein einfacher Nachbau mit denselben Methoden bei. Beim Original musst du bei `acquire()` zusätzlich eine `InterruptedException` behandeln.

Wichtig ist die Regel: **Was zwischen `acquire` und `release` steht, sollte so kurz wie möglich sein.** Je länger der kritische Abschnitt, desto mehr Zeit verbringen die anderen Threads mit Warten – und desto weniger bringt die Nebenläufigkeit.
:::

## Der Preis

:::snippet{#aufgabe}
a) Miss, wie lange die gesicherte und die ungesicherte Fassung brauchen. Was fällt auf?

b) Angenommen, du sicherst nicht nur die eine Zeile, sondern die **ganze Schleife** in `run` ab. Was wäre das Ergebnis, und was der Nachteil?

c) Nenne einen Fall, in dem zwei Threads sich **gegenseitig** blockieren.
:::

::::collapsible{title="Auflösung"}

a) Die gesicherte Fassung ist deutlich **langsamer**. Jedes `acquire` und `release` kostet Zeit, und die Threads warten regelmäßig aufeinander.

Das ist der Grundkonflikt der Nebenläufigkeit: **Korrektheit kostet Geschwindigkeit.** Wer alles absichert, ist am Ende langsamer als ein sequenzielles Programm.

b) Das Ergebnis wäre korrekt – aber die Threads liefen faktisch nacheinander. Der zweite wartete, bis der erste seine 50 Durchläufe fertig hat. Man hätte den ganzen Aufwand betrieben, ohne etwas zu gewinnen.

c) Ein **Verklemmung** (englisch *deadlock*): Thread 1 hält Schloss A und wartet auf B, Thread 2 hält B und wartet auf A. Beide warten für immer.

Ein Alltagsbild: Zwei Autos an einer schmalen Stelle, jedes wartet darauf, dass das andere zurücksetzt.

::::

## Nebenläufigkeit, die du längst benutzt hast

:::snippet{#merken}
Jedes Scratch-for-Java-Programm dieses Lernpfads war nebenläufig – nur hat die Bibliothek dir die Arbeit abgenommen.

Die Methode `run()` **jedes** Sprites wird etwa 60-mal pro Sekunde aufgerufen. Aus Sicht der Programmierung laufen alle Figuren gleichzeitig: Der Spieler bewegt sich, die Gegner bewegen sich, die Münzen drehen sich.

Die Bibliothek sorgt dafür, dass diese Aufrufe sich nicht in die Quere kommen. Deshalb konntest du `run()` schreiben, ohne je über Semaphore nachzudenken.

Das ist ein verbreitetes Muster: Nebenläufigkeit wird in eine Bibliothek oder einen Rahmen verpackt, und die Anwendung bleibt einfach.
:::

## Aufgabe: Beurteilen

:::snippet{#aufgabe}
Entscheide für jede Situation, ob Nebenläufigkeit sinnvoll ist. Begründe.

a) Ein Programm sortiert ein Feld mit 20 Werten.

b) Eine Anwendung lädt beim Start Daten aus dem Netz und soll dabei bedienbar bleiben.

c) Ein Programm berechnet für 10 000 Bilder unabhängig voneinander die Helligkeit.

d) Ein Programm berechnet die Fibonacci-Folge, bei der jeder Wert von den beiden vorherigen abhängt.

e) Mehrere Kassen buchen auf dasselbe Lagerbestandskonto.
:::

::textinput{placeholder="a) ... b) ... c) ... d) ... e) ..."}

::::collapsible{title="Auflösung"}

a) **Nein.** Bei 20 Werten kostet die Verwaltung der Threads mehr als die Sortierung.

b) **Ja.** Das Laden gehört in einen eigenen Thread, damit die Oberfläche nicht einfriert. Das ist der häufigste Einsatzzweck überhaupt.

c) **Ja, ideal.** Die 10 000 Berechnungen sind vollständig unabhängig – es gibt keine gemeinsamen Daten und damit kein Sicherungsproblem. Auf acht Kernen wird es fast achtmal so schnell.

d) **Nein.** Jeder Wert braucht die beiden vorherigen. Die Abhängigkeit erzwingt die Reihenfolge – hier ist nichts nebenläufig.

e) **Ja, aber mit Absicherung.** Genau der Fall aus dem Beispiel oben. Ohne wechselseitigen Ausschluss gehen Buchungen verloren.

**Die Faustregel:** Nebenläufigkeit lohnt sich, wenn die Teilaufgaben **unabhängig** sind. Sobald sie sich gemeinsame Daten teilen, kommt der Aufwand für die Absicherung dazu – und mit ihm eine ganze Klasse schwer zu findender Fehler.

::::

## Zusatzaufgabe

:::snippet{#brain}
Das **Erzeuger-Verbraucher-Problem**: Ein Thread erzeugt Daten und legt sie in einen Puffer, ein anderer nimmt sie heraus und verarbeitet sie.

a) Welche zwei Situationen müssen abgesichert werden? Denk an einen vollen und an einen leeren Puffer.

b) Setze es mit deiner Schlange aus dem Kapitel über lineare Datenstrukturen um.

c) Was passiert ohne Absicherung? Baue es absichtlich falsch und beobachte.

d) Beurteile: Ab welcher Puffergröße bringt die Nebenläufigkeit einen messbaren Gewinn?
:::

---

## Selbsttest

::::multievent

**1. Was unterscheidet nebenläufig von parallel?**

{r1{nichts, es ist dasselbe}}

{r1{!nebenläufig heißt in unbestimmter Reihenfolge, parallel heißt tatsächlich gleichzeitig}}

{r1{parallel bezieht sich nur auf Netzwerke}}

{h{Auf einem einzigen Kern kann man nebenläufig, aber nicht parallel arbeiten.}}
{H{Richtig!}}

**2. Warum ist die Erhöhung einer Variablen um eins nicht sicher?**

{r2{weil sie zu lange dauert}}

{r2{!weil sie aus drei Schritten besteht, zwischen denen ein anderer Thread eingreifen kann}}

{r2{weil Java Zahlen nicht sperren kann}}

{h{Lesen, rechnen, schreiben.}}
{H{Richtig! Zwischen Lesen und Schreiben kann ein anderer Thread denselben alten Wert lesen.}}

**3. Wie heißt die Situation, in der das Ergebnis von der zufälligen Reihenfolge abhängt?**

{r3{Verklemmung}}

{r3{!Wettlaufsituation}}

{r3{kritischer Abschnitt}}

{h{Die Threads wetteifern darum, wer zuerst fertig wird.}}
{H{Richtig!}}

**4. Welche Aussagen über Semaphore stimmen?** (Mehrfachauswahl)

{c1{!Sie sichern einen kritischen Abschnitt ab.}}

{c1{!Ein Semaphor mit dem Wert 1 lässt genau einen Thread hinein.}}

{c1{!Der abgesicherte Abschnitt sollte möglichst kurz sein.}}

{c1{Sie machen das Programm schneller.}}

{h{Absicherung kostet immer Zeit.}}
{H{Richtig! Korrektheit kostet Geschwindigkeit.}}

**5. Wann lohnt sich Nebenläufigkeit besonders?**

{r4{wenn die Teilaufgaben aufeinander aufbauen}}

{r4{!wenn die Teilaufgaben unabhängig voneinander sind}}

{r4{wenn die Datenmenge klein ist}}

{h{Denk an die 10000 unabhängigen Bilder.}}
{H{Richtig! Ohne gemeinsame Daten gibt es auch kein Sicherungsproblem.}}

::::
