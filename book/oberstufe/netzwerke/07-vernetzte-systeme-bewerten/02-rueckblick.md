---
title: Rückblick auf den ganzen Lernpfad
index: 2
permaid: netzwerke-rueckblick
scripts:
  - /wc/protokoll-pruefer.js
---

# Rückblick auf den ganzen Lernpfad

Vom ersten Pfeil im Sequenzdiagramm bis zum laufenden Server: Diese Seite verbindet alles. Sie eignet sich zur Vorbereitung auf eine Klausur.

## Das kann ich jetzt

- [ ] Ich kann Rollen und Nachrichten im Client-Server-Modell beschreiben. ([Kapitel 1](../01-client-und-server))
- [ ] Ich kann ein vorgegebenes Protokoll erläutern. ([Kapitel 2](../02-protokoll-lesen))
- [ ] Ich kann ein Protokoll um Funktionen und Fehlerfälle erweitern. ([Kapitel 3](../03-protokoll-erweitern))
- [ ] Ich kann das Prinzip der Nebenläufigkeit an einem Server erläutern. ([Kapitel 4](../04-mehrere-clients))
- [ ] Ich kann ein eigenes Protokoll entwickeln und testen. ([Kapitel 5](../05-eigenes-protokoll))
- [ ] Ich kann ein Protokoll mit vorgegebenen Klassen umsetzen. ([Kapitel 6](../06-umsetzen))
- [ ] Ich kann die Auswirkungen vernetzter Systeme begründet bewerten. ([7.1](./01-auswirkungen))

## Gemischte Aufgabe: Die Leihräder

Eine Stadt verleiht Fahrräder. Jedes Radschloss ist ein Client und spricht mit einem Server der Stadt. Zum Ausleihen hält man eine Karte an das Schloss.

> Nach dem Verbinden meldet sich das Schloss mit `RAD nummer`. Der Server antwortet `BEREIT`. Hält jemand eine Karte an das Schloss, sendet es `KARTE nummer`. Der Server prüft die Karte. Ist sie gültig, antwortet er `OEFFNE`, sonst `ABGELEHNT`. Wird das Rad abgestellt und verschlossen, sendet das Schloss `ZURUECK standort`. Der Server antwortet `PREIS cent`. Danach ist das Rad wieder frei.

:::snippet{#aufgabe}
**Teil 1 (Basis): Darstellen**

a) Zeichne ein Sequenzdiagramm: Anmeldung des Schlosses, eine abgelehnte Karte, eine gültige Karte, Rückgabe.

b) Übertrage das Protokoll in eine Regeltabelle und prüfe sie. Benutze die Zustände `NEU`, `FREI` und `VERLIEHEN`. Schreibe für eine gültige Karte `KARTE nummer` und stelle die Ablehnung als Ereignis `[Karte ungültig]` dar.
:::

<protokoll-pruefer id="netzwerke-rueckblick-rad" titel="Das Radschloss" ende="AUS" nachrichten="RAD nummer; KARTE nummer; ZURUECK standort" tests="Eine Fahrt: RAD 7 > KARTE 12 > ZURUECK Rathaus ;; Erst abgelehnt: RAD 7 > [Karte ungültig] > KARTE 12 ;; Zweite Karte während der Fahrt: RAD 7 > KARTE 12 > KARTE 99 > ZURUECK Rathaus"></protokoll-pruefer>

::::collapsible{title="Tipp 1: Von Satz zu Regel"}

Jeder Satz mit „sendet“ und „antwortet“ ergibt eine Zeile. Frage dich dazu: In welchem Zustand ist das Rad vorher und nachher?

::::

::::collapsible{title="Tipp 2: Fehlerfälle"}

Der Text sagt nichts über Nachrichten zur falschen Zeit. Mit Sternregeln schließt du die Lücken.

::::

::::protect{password="netz-7-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Schloss an Server: `RAD 7`. Zurück: `BEREIT`. Dann `KARTE 99`, zurück `ABGELEHNT`. Dann `KARTE 12`, zurück `OEFFNE`. Nach der Fahrt `ZURUECK Rathaus`, zurück `PREIS 150`.

b)

```
NEU | RAD nummer | BEREIT | FREI
FREI | KARTE nummer | OEFFNE | VERLIEHEN
FREI | [Karte ungültig] | ABGELEHNT | GLEICH
VERLIEHEN | ZURUECK standort | PREIS cent | FREI
* | * | FEHLER 2 NICHT_ERLAUBT | GLEICH
```

::::

:::snippet{#aufgabe}
**Teil 2 (Standard): Erweitern und erläutern**

a) Im Tunnel reißt die Verbindung ab, während das Rad verliehen ist. Der Server setzt das Rad nach dem erneuten Verbinden auf `FREI`. Beschreibe die Folge und verbessere das Protokoll.

b) Neu: Man soll ein Rad mit dem Handy für zehn Minuten **reservieren** können. Ergänze Nachrichten, Zustand und Ereignis.

c) Zwei Personen reservieren gleichzeitig dasselbe Rad. Erläutere daran die Begriffe *Nebenläufigkeit* und *Wettlaufsituation*. Wie muss der Server das verhindern?
:::

::::collapsible{title="Tipp zu a)"}

Der Zustand gehört zum **Rad**, nicht zur Verbindung. Der Server weiß nach `RAD nummer`, um welches Rad es geht.

::::

::::protect{password="netz-7-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server hält das Rad für frei, obwohl jemand damit fährt. Die Fahrt wird nie abgerechnet, und eine andere Person könnte das Rad reservieren. Verbesserung: Der Server speichert den Zustand **je Rad** über das Ende der Verbindung hinaus. Auf `RAD nummer` antwortet er mit dem gespeicherten Zustand, zum Beispiel `BEREIT FREI` oder `BEREIT VERLIEHEN`, und macht dort weiter.

b) Das Handy ist ein weiterer Client. Für das Rad gilt:

```
FREI | RESERVIERE rad | RESERVIERT rad | RESERVIERT
RESERVIERT | KARTE nummer | OEFFNE | VERLIEHEN
RESERVIERT | [10 Minuten vorbei] | - | FREI
RESERVIERT | RESERVIERE rad | FEHLER 4 VERGEBEN | GLEICH
```

Zusatzbedingung: `KARTE nummer` öffnet nur, wenn die Karte zur reservierenden Person gehört. Sonst folgt `ABGELEHNT`.

c) Der Server bedient beide Handys **nebenläufig** in zwei Threads, deren Reihenfolge nicht festgelegt ist. Prüfen beide „Ist das Rad frei?“, bevor einer den Zustand ändert, bekommen beide `RESERVIERT`. Das Ergebnis hängt vom zufälligen Zeitpunkt ab: eine **Wettlaufsituation**. Prüfen und Ändern müssen in einer geschützten Methode stehen, zum Beispiel mit `synchronized`. Ein Schloss je Rad genügt.

::::

:::snippet{#aufgabe}
**Teil 3 (Standard): Umsetzen**

Implementiere die Klasse `Rad` mit der Methode `verarbeite` für die drei Zustände aus Teil 1. Die Karte ist gültig, wenn ihre Nummer größer als 0 ist. Jede Fahrt kostet 150 Cent.
:::

:::codebude{id="netzwerke-rueckblick-java" height="620px" dock="Java: Das Radschloss"}

```java Main.java
void main() {
    Rad rad = new Rad();
    IO.println(rad.verarbeite("RAD 7"));
    IO.println(rad.verarbeite("KARTE 12"));
    IO.println(rad.verarbeite("ZURUECK Rathaus"));
}
```

```java Rad.java
public class Rad {

    private String zustand = "NEU";

    public String verarbeite(String pNachricht) {
        String[] teile = pNachricht.split(" ");
        return "?"; // Ergänze die Regeln.
    }
}
```

```java RadTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.*;

class RadTest {

    private Rad rad = new Rad();

    @Test @DisplayName("Eine ganze Fahrt, danach ist das Rad wieder frei")
    void fahrt() {
        assertEquals("BEREIT", rad.verarbeite("RAD 7"));
        assertEquals("OEFFNE", rad.verarbeite("KARTE 12"));
        assertEquals("PREIS 150", rad.verarbeite("ZURUECK Rathaus"));
        assertEquals("OEFFNE", rad.verarbeite("KARTE 13"));
    }

    @Test @DisplayName("Eine ungültige Karte wird abgelehnt, das Rad bleibt frei")
    void abgelehnt() {
        rad.verarbeite("RAD 7");
        assertEquals("ABGELEHNT", rad.verarbeite("KARTE 0"));
        assertEquals("OEFFNE", rad.verarbeite("KARTE 12"));
    }

    @Test @DisplayName("Nachrichten zur falschen Zeit ändern nichts")
    void falscheZeit() {
        assertEquals("FEHLER 2 NICHT_ERLAUBT", rad.verarbeite("KARTE 12"));
        rad.verarbeite("RAD 7");
        rad.verarbeite("KARTE 12");
        assertEquals("FEHLER 2 NICHT_ERLAUBT", rad.verarbeite("KARTE 99"));
        assertEquals("PREIS 150", rad.verarbeite("ZURUECK Rathaus"));
    }
}
```

:::

::::protect{password="netz-7-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java Rad.java
public class Rad {

    private String zustand = "NEU";

    public String verarbeite(String pNachricht) {
        String[] teile = pNachricht.split(" ");

        if (zustand.equals("NEU") && teile[0].equals("RAD") && teile.length == 2) {
            zustand = "FREI";
            return "BEREIT";
        }
        if (zustand.equals("FREI") && teile[0].equals("KARTE") && teile.length == 2) {
            if (Integer.parseInt(teile[1]) <= 0) {
                return "ABGELEHNT";
            }
            zustand = "VERLIEHEN";
            return "OEFFNE";
        }
        if (zustand.equals("VERLIEHEN") && teile[0].equals("ZURUECK") && teile.length == 2) {
            zustand = "FREI";
            return "PREIS 150";
        }
        return "FEHLER 2 NICHT_ERLAUBT";
    }
}
```

::::

:::snippet{#challenge}
**Teil 4 (Knobeln): Bewerten**

Die Stadt möchte alle Fahrten speichern. Eine KI soll daraus vorhersagen, wo morgens Räder fehlen. Ein Unternehmen bietet an, das kostenlos zu übernehmen, wenn es die Daten behalten darf.

Bewerte das Angebot mit dem Schema aus [Lektion 7.1](./01-auswirkungen) und formuliere eine Empfehlung an die Stadt. Gehe auf mindestens drei Betroffene ein.
:::

::::protect{password="netz-7-2-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Wichtige Gedanken für ein gutes Urteil:

- **Datenfluss:** Schloss → Server der Stadt → Unternehmen. Kartennummer, Standort und Zeit ergeben zusammen ein **Bewegungsprofil**.
- **Betroffene:** Menschen, die Räder leihen, die Stadt, Personen ohne Karte, Beschäftigte, die Räder umverteilen.
- **Nutzen:** Räder stehen dort, wo sie gebraucht werden. Weniger Leerfahrten.
- **Risiken:** Aus Fahrten lassen sich Wohnort, Arbeitsplatz oder Arztbesuche ablesen. Die Stadt macht sich von einem Unternehmen abhängig. Sagt das Modell für Stadtteile mit bisher wenigen Fahrten wenig Bedarf voraus, stehen dort noch weniger Räder. Der Fehler verstärkt sich selbst.
- **Alternative:** Für die Vorhersage reicht die **Zahl** der Ausleihen je Station und Stunde. Kartennummern sind dafür unnötig.
- **Urteil:** zum Beispiel: Das Angebot in dieser Form ablehnen. Vertretbar ist eine Vorhersage mit zusammengefassten Zahlen ohne Kartennummern, die der Stadt gehören, mit fester Löschfrist für die Einzelfahrten und einer Mindestzahl von Rädern je Stadtteil.

Zu den Grundprinzipien siehe [Datenschutz und Datensicherheit](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit).

::::

---

## Selbsttest

::::multievent{id="netzwerke-rueckblick-quiz"}

**1. Welche drei Teile hat ein vollständiges Protokoll?**

{r1{Client, Server, Kabel}}

{r1{!Nachrichtenformat, Ablauf, Verhalten im Fehlerfall}}

{r1{IP-Adresse, Port, Name}}

{h{Du hast sie in Kapitel 2 kennengelernt.}}
{H{Richtig.}}

**2. Ein Client bekommt keine Antwort. Welche Regel hilft, das Schweigen zu deuten?**

{r2{!Der Server antwortet auf jede Nachricht.}}

{r2{Der Client sendet alles zweimal.}}

{r2{Der Server speichert die IP-Adresse.}}

{h{Denke an Fassung 2.}}
{H{Richtig.}}

**3. Was ist Nebenläufigkeit?**

{r3{Zwei Programme laufen immer genau gleich schnell.}}

{r3{Nachrichten überholen sich auf einer Verbindung.}}

{r3{!Abläufe finden unabhängig voneinander statt, ihre Reihenfolge ist nicht festgelegt.}}

{h{Es geht um die Reihenfolge.}}
{H{Richtig.}}

**4. Wo müssen gemeinsame Daten geschützt werden?**

{r4{im Client}}

{r4{!auf dem Server, wo mehrere Threads sie verändern}}

{r4{im Nachrichtenformat}}

{h{Wo liegen die gemeinsamen Daten?}}
{H{Richtig.}}

**5. Was spricht für die Trennung von Protokolllogik und Netzwerk?** (Mehrfachauswahl)

{c1{!Die Regeln lassen sich ohne Verbindung testen.}}

{c1{!Die Netzwerkklassen bleiben bei neuen Regeln unverändert.}}

{c1{Man braucht dann kein Protokoll mehr.}}

{h{Zwei der Aussagen hast du in Kapitel 6 selbst erlebt.}}
{H{Richtig.}}

**6. Eine Client-Anwendung verheimlicht Daten nur in der Anzeige. Ist das sicher?**

{r5{Ja, was man nicht sieht, ist geschützt.}}

{r5{!Nein, die Daten sind schon auf dem fremden Gerät.}}

{r5{Ja, wenn das Programm schwer zu bedienen ist.}}

{h{Jemand könnte ein eigenes Client-Programm schreiben.}}
{H{Richtig.}}

::::

Du hast Lust auf etwas Eigenes? Dann geht es weiter mit [Mach dein Ding](../08-mini-projekte).
