---
title: Rückblick
index: 4
permaid: netzwerke-umsetzen-rueckblick
---

# Rückblick

Das Protokoll ist der Plan, die Protokolllogik setzt ihn um, und die Klassen `Client` und `Server` kümmern sich um den Transport. Wer diese drei Ebenen trennt, kann jede für sich verstehen, testen und austauschen.

## Das kann ich jetzt

- [ ] Ich kann eine Regeltabelle in eine Klasse übersetzen. ([6.1](./01-protokolllogik))
- [ ] Ich kann die Dokumentation von `Client` und `Server` lesen und Unterklassen schreiben. ([6.2](./02-client-und-server))
- [ ] Ich kann einen Server und mehrere Clients starten und testen. ([6.2](./02-client-und-server))
- [ ] Ich kann aus Testabläufen Tests machen und Fehlerfälle umsetzen. ([6.3](./03-fehlerfaelle-umsetzen))

## Gemischte Aufgaben

Ein Server für die [Abstimmung aus Lektion 5.1](../05-eigenes-protokoll/01-entwickeln). Die Logik ist unvollständig.

| Zustand | Nachricht | Antwort | Folgezustand |
| --- | --- | --- | --- |
| `NEU` | `TEILNEHMEN` | `FRAGE Zoo Museum` | `DABEI` |
| `DABEI` | `STIMME nummer` | `GEZAEHLT` | `ABGESTIMMT` |
| `*` | `TEILNEHMEN` oder `STIMME nummer` | `FEHLER 2 NICHT_ERLAUBT` | `GLEICH` |
| `*` | `*` | `FEHLER 1 UNBEKANNT` | `GLEICH` |

Für **jeden** Client gibt es ein Objekt der Klasse `Teilnahme`. Alle benutzen dieselbe `Urne`.

:::codebude{id="netzwerke-umsetzen-rueckblick-abstimmung" height="660px" dock="Java: Abstimmung"}

```java Main.java
void main() {
    Urne urne = new Urne(2);
    Teilnahme handy1 = new Teilnahme(urne);
    Teilnahme handy2 = new Teilnahme(urne);

    IO.println(handy1.verarbeite("TEILNEHMEN"));
    IO.println(handy1.verarbeite("STIMME 1"));
    IO.println(handy2.verarbeite("TEILNEHMEN"));
    IO.println(handy2.verarbeite("STIMME 1"));
    IO.println("Stimmen für Antwort 1: " + urne.getStimmen(1));
}
```

```java Teilnahme.java
/** Das Gespräch mit einem einzelnen Client. */
public class Teilnahme {

    private String zustand;
    private Urne urne;

    public Teilnahme(Urne pUrne) {
        zustand = "NEU";
        urne = pUrne;
    }

    /** Verarbeitet eine Nachricht und liefert die Antwort. */
    public String verarbeite(String pNachricht) {
        String[] teile = pNachricht.split(" ");
        return "?"; // Ergänze die Regeln.
    }
}
```

```java Urne.java
/** Zählt die Stimmen aller Clients. Die Antworten sind ab 1 nummeriert. */
public class Urne {

    private int[] stimmen;

    public Urne(int pAnzahl) {
        stimmen = new int[pAnzahl];
    }

    public void zaehle(int pNummer) {
        stimmen[pNummer - 1] = stimmen[pNummer - 1] + 1;
    }

    public int getStimmen(int pNummer) {
        return stimmen[pNummer - 1];
    }
}
```

```java AbstimmungTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class AbstimmungTest {

    private Urne urne = new Urne(2);

    @Test @DisplayName("Basis: Teilnehmen und abstimmen")
    void normal() {
        Teilnahme t = new Teilnahme(urne);
        assertEquals("FRAGE Zoo Museum", t.verarbeite("TEILNEHMEN"));
        assertEquals("GEZAEHLT", t.verarbeite("STIMME 2"));
        assertEquals(1, urne.getStimmen(2));
        assertEquals(0, urne.getStimmen(1));
    }

    @Test @DisplayName("Basis: Jede Person hat nur eine Stimme")
    void doppelt() {
        Teilnahme t = new Teilnahme(urne);
        t.verarbeite("TEILNEHMEN");
        t.verarbeite("STIMME 1");
        assertEquals("FEHLER 2 NICHT_ERLAUBT", t.verarbeite("STIMME 1"));
        assertEquals("FEHLER 2 NICHT_ERLAUBT", t.verarbeite("TEILNEHMEN"));
        assertEquals(1, urne.getStimmen(1), "Die zweite Stimme darf nicht zählen.");
    }

    @Test @DisplayName("Basis: Zu früh und unbekannt")
    void fehler() {
        Teilnahme t = new Teilnahme(urne);
        assertEquals("FEHLER 2 NICHT_ERLAUBT", t.verarbeite("STIMME 1"));
        assertEquals("FEHLER 1 UNBEKANNT", t.verarbeite("HALLO"));
        assertEquals("FRAGE Zoo Museum", t.verarbeite("TEILNEHMEN"), "Der Zustand bleibt nach einem Fehler gleich.");
    }

    @Test @DisplayName("Standard: Falsche Nummern werden abgelehnt")
    void ungueltig() {
        Teilnahme t = new Teilnahme(urne);
        t.verarbeite("TEILNEHMEN");
        assertEquals("FEHLER 3 UNGUELTIG", t.verarbeite("STIMME 3"));
        assertEquals("FEHLER 3 UNGUELTIG", t.verarbeite("STIMME Zoo"));
        assertEquals("FEHLER 3 UNGUELTIG", t.verarbeite("STIMME"));
        assertEquals("GEZAEHLT", t.verarbeite("STIMME 1"), "Danach darf man noch abstimmen.");
    }
}
```

:::

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Regeln umsetzen**

Ergänze `verarbeite` in der Klasse `Teilnahme`, bis die Tests mit **Basis** grün sind.
:::

::::collapsible{title="Tipp 1: Der Zustand ist schon da"}

Vergleiche `zustand.equals("NEU")`. Vergiss nicht, nach der Antwort den Folgezustand zu setzen.

::::

::::collapsible{title="Tipp 2: Die Zahl lesen"}

Bei `STIMME 1` steht die Zahl in `teile[1]`. `Integer.parseInt(teile[1])` macht daraus einen `int`.

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Sicher zählen**

a) Ergänze `FEHLER 3 UNGUELTIG` für Nummern, die es nicht gibt, und für Angaben, die keine Zahl sind. Der Test mit **Standard** soll grün werden.

b) 30 Clients stimmen gleichzeitig ab. Welche Klasse muss geschützt werden? Ändere sie.
:::

::::collapsible{title="Tipp zu a)"}

Prüfe, bevor du umwandelst. `teile[1].equals("1") || teile[1].equals("2")` ist hier einfacher als eine Fehlerbehandlung.

::::

::::protect{password="netz-6-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Lösung zu Aufgabe 1 und 2:

```java Teilnahme.java
/** Das Gespräch mit einem einzelnen Client. */
public class Teilnahme {

    private String zustand;
    private Urne urne;

    public Teilnahme(Urne pUrne) {
        zustand = "NEU";
        urne = pUrne;
    }

    /** Verarbeitet eine Nachricht und liefert die Antwort. */
    public String verarbeite(String pNachricht) {
        String[] teile = pNachricht.split(" ");

        if (teile[0].equals("TEILNEHMEN") && teile.length == 1) {
            if (!zustand.equals("NEU")) {
                return "FEHLER 2 NICHT_ERLAUBT";
            }
            zustand = "DABEI";
            return "FRAGE Zoo Museum";
        }

        if (teile[0].equals("STIMME")) {
            if (!zustand.equals("DABEI")) {
                return "FEHLER 2 NICHT_ERLAUBT";
            }
            if (teile.length != 2 || !(teile[1].equals("1") || teile[1].equals("2"))) {
                return "FEHLER 3 UNGUELTIG";
            }
            urne.zaehle(Integer.parseInt(teile[1]));
            zustand = "ABGESTIMMT";
            return "GEZAEHLT";
        }

        return "FEHLER 1 UNBEKANNT";
    }
}
```

```java Urne.java
/** Zählt die Stimmen aller Clients. Die Antworten sind ab 1 nummeriert. */
public class Urne {

    private int[] stimmen;

    public Urne(int pAnzahl) {
        stimmen = new int[pAnzahl];
    }

    public synchronized void zaehle(int pNummer) {
        stimmen[pNummer - 1] = stimmen[pNummer - 1] + 1;
    }

    public synchronized int getStimmen(int pNummer) {
        return stimmen[pNummer - 1];
    }
}
```

Geschützt werden muss die `Urne`, weil alle Threads dasselbe Objekt verändern. Jede `Teilnahme` gehört nur zu einem Client.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Als echter Server**

Schreibe mit den Klassen aus dem heruntergeladenen Projekt einen `AbstimmungServer`.

a) Woher bekommt der Server zu einer Nachricht das richtige Objekt der Klasse `Teilnahme`? Welche Datenstruktur passt?

b) Wann beendest du die Abstimmung, und wie erfahren alle das Ergebnis?
:::

::::protect{password="netz-6-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Man braucht eine Zuordnung von der Adresse `ip:port` zur `Teilnahme`. Mit Mitteln des Unterrichts geht das mit einer `List<Teilnahme>`, die man nach der Adresse durchsucht. Dafür bekommt `Teilnahme` ein Attribut `adresse`. In Java gibt es dafür auch `HashMap<String, Teilnahme>`. Der Zugriff muss geschützt sein, weil `processNewConnection` und `processMessage` aus verschiedenen Threads kommen.

b) Zum Beispiel gibt die Lehrkraft am Server etwas ein. Dann ruft das Programm `sendToAll("ERGEBNIS " + …)` auf und danach `close()`.

::::

---

## Selbsttest

::::multievent{id="netzwerke-umsetzen-rueckblick-quiz"}

**1. Welche Klasse kennt die Regeln des Spiels?**

{r1{Server}}

{r1{SspServer}}

{r1{!Spielleitung}}

{h{Sie weiß nichts vom Netzwerk.}}
{H{Richtig.}}

**2. Was ist SspServer im Verhältnis zu Server?**

{r2{!eine Unterklasse}}

{r2{eine Oberklasse}}

{r2{ein Attribut}}

{h{Achte auf extends.}}
{H{Richtig.}}

**3. Wie viele Objekte der Klasse Teilnahme gibt es bei 30 verbundenen Handys?**

{r3{1}}

{r3{!30}}

{r3{60}}

{h{Jeder Client hat seinen eigenen Zustand.}}
{H{Richtig.}}

**4. Warum reicht für alle zusammen eine Urne?**

{r4{weil die Handys dieselbe IP-Adresse haben}}

{r4{weil jede Stimme gelöscht wird}}

{r4{!weil alle Stimmen gemeinsam gezählt werden}}

{h{Was ist gemeinsam, was gehört zu einem Client?}}
{H{Richtig.}}

**5. Was testest du ohne Netzwerk, was nur mit?**

{r5{!Die Regeln ohne, Verbindungsaufbau und Abbruch mit Netzwerk.}}

{r5{Alles nur mit Netzwerk.}}

{r5{Gar nichts ohne Netzwerk.}}

{h{Warum haben wir die Logik abgetrennt?}}
{H{Richtig.}}

::::
