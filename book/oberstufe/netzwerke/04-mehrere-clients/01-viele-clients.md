---
title: Ein Server, viele Clients
index: 1
permaid: netzwerke-viele-clients
---

# Ein Server, viele Clients

Ada ist verbunden und überlegt noch, welchen Namen sie nimmt. Ben möchte sich auch verbinden. Muss er warten, bis Ada fertig ist?

## Nacheinander bedienen

Der Server wartet auf eine Nachricht von Ada. Solange er wartet, steht sein Programm an dieser Stelle still. Man sagt: Das Lesen **blockiert**.

Das Programm spielt einen Server mit drei Clients nach. Anstelle des Wartens auf eine Nachricht steht `Pause.fuer(...)`.

:::snippet{#aufgabe}
Ada braucht 600 Millisekunden für ihre Nachricht, Ben 100 und Cem 300.

a) Sage voraus: In welcher Reihenfolge sind die Clients fertig? Wie lange dauert es insgesamt ungefähr?

b) Führe das Programm aus und vergleiche.
:::

:::codebude{id="netzwerke-viele-clients-bedienung" height="620px" dock="Java: Drei Clients bedienen"}

```java Main.java
void main() {
    long start = System.currentTimeMillis();

    Bedienung a = new Bedienung("Ada", 600);
    Bedienung b = new Bedienung("Ben", 100);
    Bedienung c = new Bedienung("Cem", 300);

    a.run();
    b.run();
    c.run();

    long dauer = System.currentTimeMillis() - start;
    IO.println("Alle bedient nach etwa " + dauer / 100 * 100 + " Millisekunden.");
}
```

```java Bedienung.java
/** Bedient einen einzelnen Client. */
public class Bedienung implements Runnable {

    private String name;
    private int denkzeit;

    public Bedienung(String pName, int pDenkzeit) {
        name = pName;
        denkzeit = pDenkzeit;
    }

    /** Wartet auf die Nachricht des Clients und beantwortet sie. */
    public void run() {
        IO.println(name + ": verbunden, der Server wartet auf eine Nachricht.");
        Pause.fuer(denkzeit);
        IO.println(name + ": Antwort ist verschickt.");
    }
}
```

```java Pause.java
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

::::collapsible{title="Auflösung"}

Ada, Ben, Cem, nach etwa 1000 Millisekunden. Ben ist schnell, muss aber warten, bis Ada fertig ist.

::::

## Ein Thread für jeden Client

:::snippet{#merken}
Ein Server mit vielen Clients arbeitet mit mehreren Threads:

- Ein Thread wartet nur auf **neue Verbindungen**.
- Für **jede** Verbindung gibt es einen eigenen Thread. Er wartet auf Nachrichten dieses einen Clients.

Blockiert ein Thread, laufen die anderen weiter. Weil die Threads fast nur warten, klappt das auch auf einem einzigen Prozessorkern.
:::

```mermaid
flowchart LR
    A[Client Ada] --- TA[Thread für Ada]
    B[Client Ben] --- TB[Thread für Ben]
    N[neuer Client] -.-> TV[Thread für neue Verbindungen]
    subgraph Server
        TV
        TA --> D[(gemeinsame Daten)]
        TB --> D
    end
```

## Aufgaben

### Basisaufgabe: Umbauen

:::snippet{#aufgabe}
Ändere das Programm oben so, dass jeder Client seinen eigenen Thread bekommt.

a) Ersetze die drei Aufrufe von `run()`.

b) Vergleiche die Reihenfolge der Antworten mit vorher.

c) Warum stimmt die ausgegebene Gesamtzeit jetzt nicht mehr?
:::

::::collapsible{title="Tipp 1: Einen Thread starten"}

`new Thread(a).start();` startet `a.run()` in einem eigenen Thread.

::::

::::collapsible{title="Tipp 2: Zu c)"}

Das Hauptprogramm wartet nicht auf die Threads. Wann wird also die Zeit gemessen?

::::

::::protect{password="netz-4-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```java
new Thread(a).start();
new Thread(b).start();
new Thread(c).start();
```

b) Jetzt antwortet der Server zuerst Ben, dann Cem, dann Ada. Niemand wartet mehr auf einen anderen Client.

c) `start()` kehrt sofort zurück. Das Hauptprogramm misst die Zeit, bevor die Clients bedient sind.

::::

### Standardaufgabe: Auf alle warten

:::snippet{#aufgabe}
a) Ergänze das Programm so, dass es die Gesamtzeit erst ausgibt, wenn alle drei fertig sind. Speichere dafür die Threads in Variablen.

b) Sage die Gesamtzeit voraus und prüfe sie.

c) Verallgemeinere: Wie lange dauert es bei n Clients nacheinander, wie lange mit Threads? Nimm an, dass fast nur gewartet wird.
:::

::::collapsible{title="Tipp 1: Läuft er noch?"}

`t.isAlive()` liefert `true`, solange der Thread `t` läuft.

::::

::::collapsible{title="Tipp 2: Gerüst"}

```java
while (t1.isAlive() || t2.isAlive() || t3.isAlive()) {
    Pause.fuer(10);
}
```

::::

::::protect{password="netz-4-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```java Main.java
void main() {
    long start = System.currentTimeMillis();

    Thread t1 = new Thread(new Bedienung("Ada", 600));
    Thread t2 = new Thread(new Bedienung("Ben", 100));
    Thread t3 = new Thread(new Bedienung("Cem", 300));
    t1.start();
    t2.start();
    t3.start();

    while (t1.isAlive() || t2.isAlive() || t3.isAlive()) {
        Pause.fuer(10);
    }

    long dauer = System.currentTimeMillis() - start;
    IO.println("Alle bedient nach etwa " + dauer / 100 * 100 + " Millisekunden.");
}
```

b) Etwa 600 Millisekunden, so lange wie der langsamste Client.

c) Nacheinander ist es die **Summe** aller Wartezeiten, mit Threads ungefähr das **Maximum**. Bei echter Rechenarbeit statt Warten hängt der Gewinn von der Zahl der Prozessorkerne ab.

::::

### Knobelaufgabe: Zu viele Threads

:::snippet{#challenge}
Eine beliebte App hat 50 000 verbundene Clients. Jeder Thread braucht eigenen Speicher für seinen Kellerstapel.

a) Rechne mit 1 Megabyte je Thread. Wie viel Speicher wäre das? Beurteile.

b) Entwirf eine Alternative, bei der **ein** Thread sehr viele Clients bedient. Welche Frage müsste er dem Betriebssystem stellen können?

c) Was darf in deiner Lösung auf keinen Fall passieren, während der Thread eine Nachricht bearbeitet?
:::

::::protect{password="netz-4-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 50 000 Megabyte, also etwa 50 Gigabyte nur für Kellerstapel. Das ist viel, auch wenn das Betriebssystem den Speicher erst belegt, wenn er wirklich benutzt wird.

b) Der Thread fragt: „Bei welcher Verbindung ist **gerade etwas angekommen**?“ Er bearbeitet nur diese und fragt dann erneut. So arbeiten viele große Server. Ein anderer Weg sind sehr leichte Threads, die nicht das Betriebssystem, sondern Java selbst verwaltet. Java kennt sie als *virtuelle Threads*.

c) Er darf nicht blockieren und nicht lange rechnen. Sonst warten alle anderen, und man ist wieder beim Nacheinander.

::::

---

## Selbsttest

::::multievent{id="netzwerke-viele-clients-quiz"}

**1. Was bedeutet: Das Lesen blockiert?**

{r1{Die Verbindung wird gesperrt.}}

{r1{!Der Thread wartet an dieser Stelle, bis eine Nachricht da ist.}}

{r1{Der Client wird vom Spiel ausgeschlossen.}}

{h{Es betrifft das Programm, nicht die Person.}}
{H{Richtig.}}

**2. Drei Clients brauchen 2, 5 und 3 Sekunden für ihre Nachricht. Jeder hat einen eigenen Thread. Wann sind etwa alle bedient?**

{r2{!nach 5 Sekunden}}

{r2{nach 10 Sekunden}}

{r2{nach 3 Sekunden}}

{h{Alle warten gleichzeitig.}}
{H{Richtig. Der langsamste bestimmt die Zeit.}}

**3. Warum hilft das auch auf einem einzigen Prozessorkern?**

{r3{weil ein Kern mehrere Befehle in derselben Sekunde ausführt}}

{r3{weil Threads den Kern schneller machen}}

{r3{!weil die Threads fast nur warten}}

{h{Wer wartet, braucht den Kern nicht.}}
{H{Richtig.}}

**4. Wer ist auf unserem Server für neue Verbindungen zuständig?**

{r4{der Thread des ersten Clients}}

{r4{!ein eigener Thread}}

{r4{der Client selbst}}

{h{Sonst müssten neue Clients warten, bis jemand fertig ist.}}
{H{Richtig.}}

**5. Was passiert, wenn du run statt start aufrufst?**

{r5{!Alles läuft nacheinander im selben Thread.}}

{r5{Es entsteht ein Thread mit höherer Priorität.}}

{r5{Das Programm startet nicht.}}

{h{Es ist ein gewöhnlicher Methodenaufruf.}}
{H{Richtig.}}

::::
