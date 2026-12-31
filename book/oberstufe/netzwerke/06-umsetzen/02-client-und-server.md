---
title: Die Klassen Client und Server
index: 2
permaid: netzwerke-klassen
---

# Die Klassen Client und Server

Die Regeln laufen. Jetzt fehlt die Leitung dazwischen. Verbindungen annehmen, Threads starten, Zeichen übertragen: Das hat zum Glück schon jemand programmiert. Du musst nur wissen, wie man es benutzt.

## Was die Klassen können

Für das Zentralabitur in NRW gibt es die abstrakten Klassen `Client` und `Server`. Beide verschicken Texte **zeilenweise** und empfangen sie nebenläufig in eigenen Threads.

| Klasse `Client` | Bedeutung |
| --- | --- |
| `Client(String pServerIP, int pServerPort)` | baut die Verbindung auf |
| `boolean isConnected()` | Ist der Client verbunden? |
| `void send(String pMessage)` | schickt eine Nachricht an den Server |
| `void close()` | trennt die Verbindung |
| *abstrakt* `void processMessage(String pMessage)` | wird aufgerufen, wenn eine Nachricht ankommt |

| Klasse `Server` | Bedeutung |
| --- | --- |
| `Server(int pPort)` | bietet auf diesem Port einen Dienst an |
| `boolean isOpen()` | Läuft der Dienst? |
| `boolean isConnectedTo(String pClientIP, int pClientPort)` | Ist dieser Client verbunden? |
| `void send(String pClientIP, int pClientPort, String pMessage)` | schickt eine Nachricht an einen Client |
| `void sendToAll(String pMessage)` | schickt eine Nachricht an alle Clients |
| `void closeConnection(String pClientIP, int pClientPort)` | trennt einen Client |
| `void close()` | beendet den Dienst |
| *abstrakt* `void processNewConnection(String pClientIP, int pClientPort)` | wird bei einer neuen Verbindung aufgerufen |
| *abstrakt* `void processMessage(String pClientIP, int pClientPort, String pMessage)` | wird aufgerufen, wenn eine Nachricht ankommt |
| *abstrakt* `void processClosingConnection(String pClientIP, int pClientPort)` | wird aufgerufen, wenn eine Verbindung endet |

:::snippet{#merken}
Die `process`-Methoden rufst du **nie selbst** auf. Du schreibst eine Unterklasse und legst darin fest, was geschehen soll. Die Oberklasse ruft sie auf, sobald etwas passiert.

Die Aufrufe kommen aus **verschiedenen Threads** und sind nicht synchronisiert. Um den Schutz gemeinsamer Daten musst du dich selbst kümmern.
:::

## Das fertige Projekt

Im Browser gibt es keine echten Netzwerkverbindungen. Lade deshalb das Projekt herunter. Du brauchst dafür ein **JDK 25** oder neuer.

::archive[Projekt: Schere, Stein, Papier über das Netz]{name="netzwerke-schere-stein-papier"}

:::alert{info}
Die Klassen `Client` und `Server` in diesem Projekt sind eine **eigene Umsetzung für dieses Hyperbook**. Sie haben dieselben Methoden wie die offiziellen Klassen des Zentralabiturs, der Quelltext ist aber ein anderer. Du kannst sie durch die offiziellen Klassen ersetzen.
:::

:::snippet{#aufgabe}
**Das Spiel starten**

1. Entpacke das Projekt und öffne in diesem Ordner drei Terminals.
2. Starte im ersten den Server: `java ServerStarten.java`
3. Starte in den beiden anderen je einen Client: `java ClientStarten.java`. Drücke bei der Frage nach der IP-Adresse auf Enter.
4. Spiele eine Runde. Tippe die Nachrichten so ein, wie das Protokoll sie vorschreibt.
5. Vergleiche die Ausgabe des Servers mit einem Sequenzdiagramm. Was bedeuten die Zeichen `>` und `<`?
:::

::::collapsible{title="Es klappt nicht?"}

| Meldung | Ursache |
| --- | --- |
| `Port 5555 ist belegt` | Der Server läuft schon in einem anderen Fenster. |
| `Keine Verbindung` | Der Server läuft nicht, oder die Adresse stimmt nicht. |
| Fehler schon beim Start | Prüfe mit `java -version`, ob es mindestens Version 25 ist. |
| Zwei Rechner finden sich nicht | Viele Schulnetze und Firewalls verbieten direkte Verbindungen. Nutzt dann beide Clients auf einem Rechner. |

::::

::::collapsible{title="Auflösung zu 5"}

`>` steht vor einer Nachricht **vom** Client, `<` vor einer Nachricht **an** ihn. Links stehen IP-Adresse und Port. Beide Clients haben die Adresse `127.0.0.1`, aber verschiedene Ports.

::::

## So hängt alles zusammen

Die Klasse `SspServer` verbindet Netzwerk und Regeln:

```java SspServer.java
/** Verbindet das Netzwerk (Klasse Server) mit den Regeln (Klasse Spielleitung). */
public class SspServer extends Server {

    private Spielleitung leitung = new Spielleitung();

    public SspServer(int pPort) {
        super(pPort);
    }

    @Override
    public synchronized void processNewConnection(String pClientIP, int pClientPort) {
        IO.println(pClientIP + ":" + pClientPort + " ist verbunden.");
    }

    // synchronized: Jeder Client hat seinen eigenen Thread. Nur einer darf
    // gleichzeitig mit der Spielleitung arbeiten.
    @Override
    public synchronized void processMessage(String pClientIP, int pClientPort, String pMessage) {
        IO.println(pClientIP + ":" + pClientPort + " > " + pMessage);
        verschicke(leitung.verarbeite(pClientIP + ":" + pClientPort, pMessage));
    }

    @Override
    public synchronized void processClosingConnection(String pClientIP, int pClientPort) {
        IO.println(pClientIP + ":" + pClientPort + " ist weg.");
        verschicke(leitung.trenne(pClientIP + ":" + pClientPort));
    }

    private void verschicke(Queue<Antwort> pAntworten) {
        while (!pAntworten.isEmpty()) {
            Antwort antwort = pAntworten.front();
            pAntworten.dequeue();

            // Die Adresse hat die Form ip:port. Der Port steht nach dem letzten Doppelpunkt.
            int stelle = antwort.getAdresse().lastIndexOf(":");
            String ip = antwort.getAdresse().substring(0, stelle);
            int port = Integer.parseInt(antwort.getAdresse().substring(stelle + 1));

            IO.println(antwort.getAdresse() + " < " + antwort.getText());
            send(ip, port, antwort.getText());
            if (antwort.getText().equals("TSCHUESS")) {
                closeConnection(ip, port);
            }
        }
    }
}
```

:::snippet{#aufgabe}
a) Von welcher Klasse erbt `SspServer`? Welche Methoden **muss** sie deshalb implementieren?

b) Woran erkennt der Server, dass er eine Verbindung beenden soll?

c) Warum steht vor allen drei Methoden `synchronized`?
:::

::::collapsible{title="Auflösung"}

a) Von der abstrakten Klasse `Server`. Sie muss `processNewConnection`, `processMessage` und `processClosingConnection` implementieren.

b) An der Antwort `TSCHUESS`. Nach dem Verschicken ruft er `closeConnection` auf.

c) Jeder Client hat seinen eigenen Thread, aber alle benutzen dieselbe `Spielleitung`. Ohne Schutz könnten zwei gleichzeitige Nachrichten den Spielstand durcheinanderbringen, zum Beispiel zwei Anmeldungen auf den letzten Platz.

::::

## Aufgaben

### Basisaufgabe: Den Server beobachten

:::snippet{#aufgabe}
Spiele mit zwei Clients und probiere aus:

a) Sende `WAHL STEIN` vor der Anmeldung. Was zeigt der Server, was der Client?

b) Starte einen dritten Client und melde ihn an.

c) Schließe während des Spiels ein Client-Fenster einfach. Was erfährt die andere Person? Welche Methode wurde auf dem Server aufgerufen?
:::

::::collapsible{title="Tipp 1: Welche Fassung läuft?"}

Das Projekt setzt **Fassung 1** um. Schau in ihrer Regeltabelle nach, ob es für deinen Fall eine Regel gibt.

::::

::::collapsible{title="Tipp 2: Zu c)"}

Suche in `SspServer` die Methode, die „ist weg“ ausgibt, und dann in `Spielleitung` die Methode `trenne`.

::::

::::protect{password="netz-6-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server gibt die Nachricht aus, schickt aber keine Antwort. Der Client zeigt nichts an.

b) Dasselbe: Der dritte Client bekommt keine Antwort.

c) Nichts. Auf dem Server wird `processClosingConnection` aufgerufen, und die ruft `leitung.trenne` auf. In Fassung 1 liefert `trenne` keine Antworten. Die andere Person wartet für immer, und der Platz bleibt belegt.

::::

### Standardaufgabe: Ein eigener kleiner Server

:::snippet{#aufgabe}
Schreibe im heruntergeladenen Projekt eine Klasse `EchoServer`, die von `Server` erbt. Sie schickt jede Nachricht in Großbuchstaben an den Absender zurück. Kommt `ZAEHLE`, antwortet sie mit der Zahl aller bisher empfangenen Nachrichten **aller** Clients.

Starte sie auf Port 5555 und teste sie mit zwei Fenstern von `ClientStarten`.
:::

::::collapsible{title="Tipp 1: Gerüst"}

```java
public class EchoServer extends Server {

    private int anzahl = 0;

    public EchoServer(int pPort) {
        super(pPort);
    }

    // drei Methoden
}
```

::::

::::collapsible{title="Tipp 2: Starten"}

Lege wie bei `ServerStarten.java` eine Datei `EchoStarten.java` mit `void main()` an.

::::

::::collapsible{title="Tipp 3: Gemeinsame Daten"}

Alle Clients verändern `anzahl`. Welches Wort fehlt vor `processMessage`?

::::

::::protect{password="netz-6-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java EchoServer.java
/** Schickt jede Nachricht in Großbuchstaben zurück und zählt mit. */
public class EchoServer extends Server {

    private int anzahl = 0;

    public EchoServer(int pPort) {
        super(pPort);
    }

    @Override
    public void processNewConnection(String pClientIP, int pClientPort) {
        IO.println("Neu: " + pClientIP + ":" + pClientPort);
    }

    @Override
    public synchronized void processMessage(String pClientIP, int pClientPort, String pMessage) {
        anzahl = anzahl + 1;
        if (pMessage.equals("ZAEHLE")) {
            send(pClientIP, pClientPort, "ANZAHL " + anzahl);
        } else {
            send(pClientIP, pClientPort, pMessage.toUpperCase());
        }
    }

    @Override
    public void processClosingConnection(String pClientIP, int pClientPort) {
        IO.println("Weg: " + pClientIP + ":" + pClientPort);
    }
}
```

```java EchoStarten.java
void main() {
    EchoServer server = new EchoServer(5555);
    IO.println("Läuft: " + server.isOpen());
}
```

Der Client aus dem Projekt kann hier unverändert bleiben, weil er nur Texte schickt und anzeigt. Beende vorher den anderen Server, sonst ist der Port belegt.

::::

### Knobelaufgabe: Ein bequemer Client

:::snippet{#challenge}
Niemand möchte Protokollnachrichten eintippen. Schreibe einen Client, der sich die Nachrichten selbst zusammensetzt.

a) Man gibt nur noch den Namen und dann `s`, `t` oder `p` für Schere, Stein und Papier ein. Die Antworten erscheinen als ganze Sätze.

b) Der Client soll `WAHL` nur senden, wenn er am Zug ist. Woher weiß er das?

c) Warum muss der **Server** trotzdem weiter alles prüfen?
:::

::::protect{password="netz-6-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `processMessage` zerlegt die Nachricht mit `split(" ")` und unterscheidet nach dem ersten Wort. Aus `ERGEBNIS GEWONNEN PAPIER` wird zum Beispiel „Du hast gewonnen. Dein Gegner hatte Papier.“

b) Der Client führt seinen eigenen Zustand mit, zum Beispiel ein Attribut `amZug`. `START` und `ERGEBNIS` setzen es auf `true`, `ANGENOMMEN` und `GEGNERWEG` auf `false`. Das Attribut wird vom Empfangsthread geändert und vom Hauptprogramm gelesen. Es muss also geschützt werden, zum Beispiel mit zwei `synchronized`-Methoden zum Lesen und Setzen.

c) Der Server weiß nicht, welches Programm am anderen Ende läuft. Jemand kann einen eigenen Client schreiben, der sich an nichts hält.

::::

---

## Selbsttest

::::multievent{id="netzwerke-klassen-quiz"}

**1. Wer ruft processMessage auf?**

{r1{das Hauptprogramm}}

{r1{die andere Person}}

{r1{!die Oberklasse, sobald eine Nachricht angekommen ist}}

{h{Du schreibst die Methode nur.}}
{H{Richtig.}}

**2. Warum kannst du kein Objekt der Klasse Server selbst erzeugen?**

{r2{!Sie ist abstrakt und lässt drei Methoden offen.}}

{r2{Sie braucht keinen Port.}}

{r2{Es darf nur Clients geben.}}

{h{Was müsste der Server bei einer Nachricht tun? Das steht noch nicht fest.}}
{H{Richtig.}}

**3. Welche Angaben bestimmen beim Senden den Empfänger?**

{r3{nur die IP-Adresse}}

{r3{!IP-Adresse und Port des Clients}}

{r3{der Name aus ANMELDEN}}

{h{Zwei Clients können auf demselben Rechner laufen.}}
{H{Richtig.}}

**4. Ein Client-Fenster wird geschlossen. Was geschieht auf dem Server?**

{r4{nichts}}

{r4{Der Server beendet sich.}}

{r4{!processClosingConnection wird aufgerufen.}}

{h{Für den Abbruch gibt es eine eigene Methode.}}
{H{Richtig.}}

**5. Warum steht synchronized vor processMessage in SspServer?**

{r5{damit die Nachrichten schneller ankommen}}

{r5{!damit nicht zwei Threads gleichzeitig mit der Spielleitung arbeiten}}

{r5{weil die Oberklasse es vorschreibt}}

{h{Jeder Client hat einen eigenen Thread.}}
{H{Richtig.}}

::::
