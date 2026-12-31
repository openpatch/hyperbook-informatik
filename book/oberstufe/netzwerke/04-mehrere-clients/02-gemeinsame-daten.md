---
title: Streit um gemeinsame Daten
index: 2
permaid: netzwerke-gemeinsame-daten
scripts:
  - /wc/oop-nebenlaeufig.js
---

# Streit um gemeinsame Daten

Am Spieltisch ist noch **ein** Platz frei. Ben und Cem melden sich im selben Moment an. Beide bekommen `WILLKOMMEN`. Jetzt sitzen drei Personen in einem Spiel für zwei. Das Protokoll verbietet das. Trotzdem ist es passiert.

## Ein Platz, zwei Threads

Jeder Client hat seinen eigenen Thread, aber alle Threads benutzen **denselben** Spielstand. Um einen Platz zu vergeben, liest ein Thread die Zahl der freien Plätze, zieht eins ab und schreibt sie zurück.

:::snippet{#aufgabe}
Lass zuerst einen Thread ganz durchlaufen und dann den anderen. Finde danach eine Reihenfolge, bei der **beide** noch einen freien Platz sehen.
:::

<oop-nebenlaeufig id="netzwerke-gemeinsame-daten-platz" variable="frei" start="1" ziel="0" name-a="Thread für Ben" name-b="Thread für Cem" faden-a="lies; -1; schreib" faden-b="lies; -1; schreib" schalter-text="Kritischen Abschnitt schützen" aufgabe="Ein Platz ist frei. Finde eine Reihenfolge, bei der beide Threads 1 lesen und am Ende 0 dasteht, obwohl zwei Plätze vergeben wurden."></oop-nebenlaeufig>

::::collapsible{title="Auflösung"}

Beide lesen, bevor einer schreibt: Ben liest 1, Cem liest 1, beide rechnen 0 aus, beide schreiben 0. Beide haben einen freien Platz gesehen und halten sich für angemeldet.

Das ist eine :t[Wettlaufsituation]{#wettlaufsituation}. Das Ergebnis hängt davon ab, welcher Thread wann an der Reihe ist.

::::

## Dasselbe in Java

Vier Personen wollen an einen Tisch mit zwei Plätzen.

:::snippet{#aufgabe}
a) Sage voraus, wie oft `WILLKOMMEN` ausgegeben wird.

b) Führe das Programm mehrmals aus. Wie viele Plätze sind am Ende „frei“?
:::

:::codebude{id="netzwerke-gemeinsame-daten-tisch" height="640px" dock="Java: Vier Personen, zwei Plätze"}

```java Main.java
void main() {
    Spieltisch tisch = new Spieltisch(2);
    String[] namen = {"Ada", "Ben", "Cem", "Dina"};
    Thread[] threads = new Thread[namen.length];

    for (int i = 0; i < namen.length; i++) {
        threads[i] = new Thread(new Anmeldung(namen[i], tisch));
        threads[i].start();
    }
    for (Thread t : threads) {
        while (t.isAlive()) {
            Pause.fuer(5);
        }
    }

    IO.println("Freie Plätze: " + tisch.getFrei());
}
```

```java Spieltisch.java
/** Ein Tisch mit einer festen Zahl freier Plätze. */
public class Spieltisch {

    private int frei;

    public Spieltisch(int pFrei) {
        frei = pFrei;
    }

    /** Vergibt einen Platz, wenn noch einer frei ist. */
    public boolean nimmPlatz() {
        if (frei > 0) {
            Pause.fuer(5); // Hier könnte ein anderer Thread dazwischenkommen.
            frei = frei - 1;
            return true;
        }
        return false;
    }

    public int getFrei() {
        return frei;
    }
}
```

```java Anmeldung.java
/** Ein Client, der sich an den Tisch setzen möchte. */
public class Anmeldung implements Runnable {

    private String name;
    private Spieltisch tisch;

    public Anmeldung(String pName, Spieltisch pTisch) {
        name = pName;
        tisch = pTisch;
    }

    public void run() {
        if (tisch.nimmPlatz()) {
            IO.println(name + ": WILLKOMMEN");
        } else {
            IO.println(name + ": FEHLER 5 SPIEL_VOLL");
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

::::collapsible{title="Auflösung"}

Alle vier bekommen `WILLKOMMEN`, und es bleiben **-2** Plätze übrig. Alle Threads prüfen `frei > 0`, bevor der erste abzieht.

Die Pause macht den Fehler sichtbar. Auf einem echten Server ist die Lücke winzig. Der Fehler tritt dann selten auf, und das macht ihn schwer zu finden.

::::

:::snippet{#merken}
**Prüfen und Handeln gehören zusammen.** Zwischen „Ist noch ein Platz frei?“ und „Platz vergeben“ darf kein anderer Thread an dieselben Daten.

Dafür gibt es zwei Wege:

- ein **Semaphor** als Schloss mit `acquire()` und `release()`, wie im Kapitel [Nebenläufigkeit](/oberstufe/oop/02-erweiterungen/08-nebenlaeufigkeit),
- das Wort **`synchronized`** im Kopf der Methode. Dann ist immer nur ein Thread in einer der so markierten Methoden **dieses Objekts**. Java schließt selbst auf und zu.
:::

```java
public synchronized boolean nimmPlatz() {
    // Hier ist immer nur ein Thread.
}
```

:::alert{info}
**Im Browser** hält `synchronized` andere Threads nicht auf, wenn der Thread in der Methode eine Pause macht. Benutze hier den Semaphor. Auf deinem Rechner, also auch im Projekt aus Kapitel 6, funktioniert `synchronized` wie beschrieben.
:::

## Aufgaben

### Basisaufgabe: Reparieren

:::snippet{#aufgabe}
Schütze die Methode `nimmPlatz()` mit einem Semaphor. Die Klasse `Semaphore` liegt dem Übungsbereich unsichtbar bei. Prüfe: Zwei Personen bekommen einen Platz, zwei bekommen `FEHLER 5`, und es bleiben 0 Plätze frei.
:::

::::collapsible{title="Tipp 1: Das Schloss"}

Der Tisch braucht ein Attribut `private Semaphore schloss;`. Im Konstruktor erzeugst du es mit `schloss = new Semaphore(1);`.

::::

::::collapsible{title="Tipp 2: Vorsicht mit return"}

Nach `return` läuft in der Methode nichts mehr. Steht `release()` dahinter, bleibt das Schloss für immer zu. Merke dir das Ergebnis in einer Variablen und gib es erst nach `release()` zurück.

::::

::::collapsible{title="Tipp 3: Gerüst"}

```java
schloss.acquire();
boolean bekommen = false;
// prüfen, abziehen und bekommen setzen
schloss.release();
return bekommen;
```

::::

::::protect{password="netz-4-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Spieltisch.java
/** Ein Tisch mit einer festen Zahl freier Plätze. */
public class Spieltisch {

    private int frei;
    private Semaphore schloss;

    public Spieltisch(int pFrei) {
        frei = pFrei;
        schloss = new Semaphore(1);
    }

    /** Vergibt einen Platz, wenn noch einer frei ist. */
    public boolean nimmPlatz() {
        schloss.acquire();
        boolean bekommen = false;
        if (frei > 0) {
            Pause.fuer(5);
            frei = frei - 1;
            bekommen = true;
        }
        schloss.release();
        return bekommen;
    }

    public int getFrei() {
        return frei;
    }
}
```

Auf dem eigenen Rechner genügt `public synchronized boolean nimmPlatz()` ohne Semaphor.

**Wer** die beiden Plätze bekommt, ist weiterhin nicht festgelegt. Sicher ist nur, dass es höchstens zwei sind.

::::

### Standardaufgabe: Was muss geschützt werden?

:::snippet{#aufgabe}
Der Server führt diese Arbeiten in verschiedenen Threads aus. Entscheide und begründe, welche sich in die Quere kommen können.

a) Ada und Ben wählen im selben Moment. Der Server prüft „Haben beide gewählt?“ und verschickt das Ergebnis.

b) An zwei verschiedenen Tischen wird gleichzeitig gewählt. Jeder Tisch hat seine eigenen Daten.

c) Der Server zählt in einer Variablen, wie viele Spiele heute gespielt wurden.

d) Ein Thread zerlegt Adas Nachricht in Wörter, ein anderer Bens Nachricht.
:::

::textinput{id="netzwerke-gemeinsame-daten-schutz" placeholder="a) ... b) ... c) ... d) ..." height="140px"}

::::collapsible{title="Tipp 1: Die entscheidende Frage"}

Benutzen beide Threads **dieselbe** Variable, und **verändert** sie mindestens einer?

::::

::::collapsible{title="Tipp 2: Zu a)"}

Spiele zwei Fälle durch: Beide tragen ihre Wahl ein, und erst dann prüfen beide. Was sieht jeder?

::::

::::protect{password="netz-4-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Schützen.** Tragen beide ihre Wahl ein und prüfen erst danach, sehen **beide** „fertig“, und das Ergebnis wird zweimal verschickt.

b) **Kein Schutz zwischen den Tischen nötig.** Es sind verschiedene Daten. Ein Schloss je Tisch reicht. Ein einziges Schloss für alle Tische wäre richtig, aber unnötig langsam.

c) **Schützen.** Das Erhöhen besteht aus Lesen, Rechnen und Schreiben. Sonst gehen Spiele verloren.

d) **Kein Schutz nötig.** Jeder Thread arbeitet nur mit seinen eigenen lokalen Variablen.

::::

### Knobelaufgabe: Tauschen

:::snippet{#challenge}
Zwei Tische haben je ein eigenes Schloss. Ada möchte von Tisch 1 zu Tisch 2 wechseln, Ben gleichzeitig von Tisch 2 zu Tisch 1. Jeder Thread schließt zuerst den alten Tisch ab und dann den neuen.

a) Beschreibe den Ablauf, bei dem nichts mehr geht. Wie heißt diese Situation?

b) Finde eine einfache Regel für die Reihenfolge der Schlösser, die das immer verhindert. Begründe.
:::

::::protect{password="netz-4-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Adas Thread hält Schloss 1 und wartet auf 2. Bens Thread hält Schloss 2 und wartet auf 1. Beide warten für immer. Das ist eine :t[Verklemmung]{#verklemmung}.

b) Jeder Thread schließt immer zuerst den Tisch mit der **kleineren Nummer** ab, egal in welche Richtung gewechselt wird. Dann kann niemand ein Schloss mit großer Nummer halten und auf eines mit kleiner Nummer warten. Ein Kreis aus Wartenden ist damit unmöglich.

::::

---

## Selbsttest

::::multievent{id="netzwerke-gemeinsame-daten-quiz"}

**1. Warum bekommen im Beispiel zu viele Personen einen Platz?**

{r1{weil das Protokoll keinen Fehler 5 kennt}}

{r1{!weil mehrere Threads prüfen, bevor der erste abzieht}}

{r1{weil die Nachrichten verloren gehen}}

{h{Achte auf die Stelle zwischen Prüfen und Abziehen.}}
{H{Richtig.}}

**2. Was bewirkt synchronized vor einer Methode?**

{r2{Die Methode läuft schneller.}}

{r2{Alle Threads führen sie genau gleichzeitig aus.}}

{r2{!Es ist immer nur ein Thread in den so markierten Methoden des Objekts.}}

{h{Die anderen müssen warten.}}
{H{Richtig.}}

**3. Der Fehler tritt beim Testen zehnmal nicht auf. Was folgt daraus?**

{r3{!Fast nichts, er kann trotzdem da sein.}}

{r3{Der Fehler ist behoben.}}

{r3{Es gibt keine gemeinsamen Daten.}}

{h{Die Reihenfolge der Threads ist nicht festgelegt.}}
{H{Richtig. Hier hilft Nachdenken mehr als Ausprobieren.}}

**4. Wann brauchen zwei Threads einen Schutz?** (Mehrfachauswahl)

{c1{!Beide verändern dieselbe Variable.}}

{c1{!Einer liest eine Variable, die der andere gerade verändert.}}

{c1{Beide benutzen nur eigene lokale Variablen.}}

{c1{Beide lesen einen Wert, der sich nie ändert.}}

{h{Gefährlich ist gemeinsam und veränderlich.}}
{H{Richtig.}}

**5. Warum schützt man nicht einfach den ganzen Server mit einem einzigen Schloss?**

{r4{Das ist in Java verboten.}}

{r4{!Dann warten auch Clients aufeinander, die nichts gemeinsam haben.}}

{r4{Dann gibt es mehr Wettlaufsituationen.}}

{h{Denke an viele Spieltische.}}
{H{Richtig. Für einen kleinen Server mit einem Tisch reicht ein Schloss aber völlig.}}

::::
