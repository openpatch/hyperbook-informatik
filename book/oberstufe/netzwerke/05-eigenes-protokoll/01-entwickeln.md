---
title: Von der Idee zum Protokoll
index: 1
permaid: netzwerke-protokoll-entwickeln
scripts:
  - /wc/netz-simulator.js
  - /wc/protokoll-pruefer.js
---

# Von der Idee zum Protokoll

„Wir machen eine Abstimmung mit dem Handy: Wohin geht der Kursausflug?“ Gute Idee. Aber was genau schickt das Handy an den Server? Darf man zweimal abstimmen? Und wann ist Schluss?

## Der Weg in sechs Schritten

:::snippet{#merken}
1. **Zweck:** Was soll die Anwendung können? Was lässt du bewusst weg?
2. **Rollen und Daten:** Wer ist Client? Welche Daten verwaltet der Server?
3. **Beispielablauf:** ein Sequenzdiagramm, in dem alles klappt
4. **Nachrichten:** alle Nachrichten mit Format und Bedeutung
5. **Zustände und Regeln:** die Regeltabelle für einen Client
6. **Fehlerfälle:** Unbekanntes, Unerlaubtes, Falsches, Abbruch
:::

## Ein Beispiel: die Abstimmung

**1. Zweck.** Alle im Kurs stimmen über eine Frage ab. Jede Person hat eine Stimme. Danach sehen alle das Ergebnis. Bewusst weggelassen: mehrere Fragen und das Ändern der Stimme.

**2. Rollen und Daten.** Jedes Handy ist ein Client. Der Server kennt die Frage, die Antworten und die Zahl der Stimmen je Antwort. Einen Namen braucht er **nicht**: Er merkt sich nur, dass diese Verbindung schon abgestimmt hat.

**3. Beispielablauf.**

```mermaid
sequenceDiagram
    participant A as Handy 1
    participant S as Server
    participant B as Handy 2
    A->>S: TEILNEHMEN
    S->>A: FRAGE Zoo Museum
    B->>S: TEILNEHMEN
    S->>B: FRAGE Zoo Museum
    A->>S: STIMME 1
    S->>A: GEZAEHLT
    B->>S: STIMME 1
    S->>B: GEZAEHLT
    S->>A: ERGEBNIS 2 0
    S->>B: ERGEBNIS 2 0
```

**4. Nachrichten.**

| Richtung | Nachricht | Bedeutung |
| --- | --- | --- |
| Client → Server | `TEILNEHMEN` | Ich möchte abstimmen. |
| Client → Server | `STIMME nummer` | Ich stimme für die Antwort mit dieser Nummer, gezählt ab 1. |
| Client → Server | `ENDE` | Ich gehe. |
| Server → Client | `FRAGE antwort1 antwort2` | Darüber wird abgestimmt. |
| Server → Client | `GEZAEHLT` | Deine Stimme ist gespeichert. |
| Server → Client | `ERGEBNIS zahl1 zahl2` | So viele Stimmen hat jede Antwort. |

**5. und 6. Regeln und Fehlerfälle.** Diese Tabelle ist noch nicht fertig. Du vervollständigst sie gleich.

<protokoll-pruefer id="netzwerke-protokoll-entwickeln-abstimmung" titel="Die Abstimmung" nachrichten="TEILNEHMEN; STIMME nummer; ENDE; [Abstimmung beendet]" regeln="NEU | TEILNEHMEN | FRAGE antwort1 antwort2 | DABEI ;; DABEI | STIMME nummer | GEZAEHLT | ABGESTIMMT ;; ABGESTIMMT | [Abstimmung beendet] | ERGEBNIS zahl1 zahl2 | BEENDET ;; * | ENDE | TSCHUESS | BEENDET" tests="Alles klappt: TEILNEHMEN > STIMME 1 > [Abstimmung beendet] ;; Doppelt abgestimmt: TEILNEHMEN > STIMME 1 > STIMME 2 > [Abstimmung beendet] ;; Zu langsam: TEILNEHMEN > [Abstimmung beendet] ;; Zu früh: STIMME 1 > TEILNEHMEN"></protokoll-pruefer>

## Aufgaben

### Basisaufgabe: Die Abstimmung vervollständigen

:::snippet{#aufgabe}
a) Prüfe die Tabelle. Welche Testabläufe scheitern?

b) Ergänze Regeln, bis alle vier Testabläufe durchlaufen.

c) Prüfe deine Antworten auf Sinn: Darf jemand das Ergebnis sehen, der nicht abgestimmt hat? Das entscheidest du. Begründe.
:::

::::collapsible{title="Tipp 1: Der Stern hilft"}

Zwei Regeln mit `*` erledigen „Doppelt abgestimmt“ und „Zu früh“ auf einmal.

::::

::::collapsible{title="Tipp 2: Zu langsam"}

Es fehlt eine Regel für `DABEI` und `[Abstimmung beendet]`.

::::

::::protect{password="netz-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nur „Alles klappt“ läuft durch.

b) Zum Beispiel:

```
DABEI | [Abstimmung beendet] | ERGEBNIS zahl1 zahl2 | BEENDET
* | TEILNEHMEN | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | STIMME nummer | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | * | FEHLER 1 UNBEKANNT | GLEICH
```

c) Beides ist möglich. **Für** alle: Das Ergebnis betrifft den ganzen Kurs. **Dagegen:** Man möchte einen Anreiz zum Abstimmen setzen. Wichtig ist, dass das Protokoll es festlegt.

Noch zu klären bleibt `FEHLER 3 UNGUELTIG` für `STIMME 7`, wenn es nur zwei Antworten gibt.

::::

### Standardaufgabe: Dein eigenes Protokoll

:::snippet{#aufgabe}
Entwickle ein Protokoll für eine Anwendung deiner Wahl. Hast du keine Idee, nimm eine davon:

- **Zahlenraten zu zweit:** Eine Person denkt sich eine Zahl aus, die andere rät.
- **Wörterkette:** Jedes neue Wort beginnt mit dem letzten Buchstaben des vorigen.
- **Einkaufsliste:** Mehrere Personen sehen und ändern dieselbe Liste.

a) Bearbeite die Schritte 1 bis 4 im Textfeld.

b) Trage die Regeln in die leere Tabelle ein und schreibe mindestens **drei eigene Testabläufe**: einen ohne Störung, einen mit Fehler, einen mit Abbruch.
:::

::textinput{id="netzwerke-protokoll-entwickeln-plan" placeholder="1. Zweck und was ich weglasse: ...&#10;2. Rollen und Daten: ...&#10;3. Beispielablauf: ...&#10;4. Nachrichten: ..." height="320px"}

<protokoll-pruefer id="netzwerke-protokoll-entwickeln-eigenes" titel="Mein Protokoll" aufgabe="Startzustand ist NEU, Endzustand ist BEENDET."></protokoll-pruefer>

::::collapsible{title="Tipp 1: Klein anfangen"}

Beginne mit dem einen Ablauf, der klappt. Schreibe dafür die Regeln und einen Testablauf. Ergänze erst danach die Fehlerfälle.

::::

::::collapsible{title="Tipp 2: Zustände finden"}

Gehe dein Sequenzdiagramm von oben nach unten durch. Frage an jeder Stelle: Welche Nachrichten sind **jetzt** erlaubt? Ändert sich die Antwort, beginnt ein neuer Zustand.

::::

::::collapsible{title="Tipp 3: Gerüst für jedes Protokoll"}

```
NEU | ANMELDEN name | WILLKOMMEN name | DABEI
* | ENDE | TSCHUESS | BEENDET
* | ANMELDEN name | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | * | FEHLER 1 UNBEKANNT | GLEICH
```

::::

::::protect{password="netz-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Es gibt viele richtige Lösungen. Zum Vergleich die **Wörterkette**:

```
NEU | ANMELDEN name | WILLKOMMEN name | WARTEND
WARTEND | [Du bist dran] | DRAN letztes | AMZUG
AMZUG | WORT wort | OK | WARTEND
WARTEND | [Neues Wort] | WORT_VON name wort | GLEICH
* | ENDE | TSCHUESS | BEENDET
* | ANMELDEN name | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | WORT wort | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | * | FEHLER 1 UNBEKANNT | GLEICH
```

Zusatzbedingung: Beginnt `wort` nicht mit dem letzten Buchstaben von `letztes`, gilt `FEHLER 3 UNGUELTIG`, Zustand gleich. Reißt die Verbindung der Person ab, die am Zug ist, bekommt die nächste Person `[Du bist dran]`.

Testabläufe:

```
Alles klappt: ANMELDEN Ada > [Du bist dran] > WORT Apfel > [Neues Wort] > ENDE
Vorgedrängelt: ANMELDEN Ada > WORT Apfel > [Du bist dran] > WORT Apfel
Weg: ANMELDEN Ada > [Neues Wort] > ENDE
```

Prüfe dein Protokoll mit diesen Fragen: Sind Format, Ablauf **und** Fehlerfälle beschrieben? Bekommt jede Nachricht eine Antwort? Kann der Server mit seinen Daten jede Antwort geben?

::::

### Knobelaufgabe: Mehr als zwei

:::snippet{#challenge}
Entwirf ein Protokoll für **mindestens drei** Personen, bei dem reihum gespielt wird.

a) Wie erfahren alle, wer gerade dran ist?

b) Was passiert, wenn genau die Person verschwindet, die am Zug ist?

c) Darf jemand mitten im Spiel dazukommen? Was muss diese Person dann erfahren?
:::

::::protect{password="netz-5-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Mögliche Antworten:

a) Der Server schickt nach jedem Zug an alle `DRAN name`. Jeder Client vergleicht den Namen mit seinem eigenen.

b) Der Server entfernt die Person aus der Reihe, meldet allen `INFO name geht` und gibt den Zug an die nächste weiter. Bleibt nur eine Person übrig, endet das Spiel.

c) Dann braucht sie den **ganzen** Spielstand, zum Beispiel `STAND` mit allen Angaben. Alle anderen Nachrichten beschreiben nur Änderungen und nützen ihr nichts. Einfacher ist es, Neue bis zum nächsten Spiel warten zu lassen.

::::

---

## Selbsttest

::::multievent{id="netzwerke-protokoll-entwickeln-quiz"}

**1. Womit beginnst du ein neues Protokoll?**

{r1{mit den Fehlernummern}}

{r1{mit der Portnummer}}

{r1{!mit dem Zweck und dem, was du weglässt}}

{h{Erst wissen, was es können soll.}}
{H{Richtig.}}

**2. Warum merkt sich der Server bei der Abstimmung keinen Namen?**

{r2{!Für den Zweck genügt es zu wissen, ob die Verbindung schon abgestimmt hat.}}

{r2{Namen passen nicht in eine Nachricht.}}

{r2{Der Server kann keine Texte speichern.}}

{h{Welche Daten braucht die Abstimmung wirklich?}}
{H{Richtig. Was der Server nicht hat, kann er nicht verraten.}}

**3. Woran erkennst du im Sequenzdiagramm, dass ein neuer Zustand beginnt?**

{r3{Der Pfeil wird schräg.}}

{r3{!Ab hier sind andere Nachrichten erlaubt als vorher.}}

{r3{Es sind mehr als drei Nachrichten vergangen.}}

{h{Zustände bestimmen, wie der Server reagiert.}}
{H{Richtig.}}

**4. Was gehört zu einer vollständigen Beschreibung?** (Mehrfachauswahl)

{c1{!Format und Bedeutung jeder Nachricht}}

{c1{!Regeln für jeden Zustand}}

{c1{!Verhalten bei Fehlern und Abbruch}}

{c1{der Quelltext des Clients}}

{h{Jemand anders soll nach deiner Beschreibung ein Programm schreiben können.}}
{H{Richtig.}}

**5. Warum legst du Testabläufe fest, bevor du programmierst?**

{r4{weil man sie danach nicht mehr ändern darf}}

{r4{weil Java sie verlangt}}

{r4{!weil Fehler im Protokoll auf dem Papier leichter zu beheben sind als im Programm}}

{h{Wie aufwendig ist eine geänderte Tabellenzeile?}}
{H{Richtig.}}

::::
