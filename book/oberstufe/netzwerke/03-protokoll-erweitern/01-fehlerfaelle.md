---
title: Fehlerfälle
index: 1
permaid: netzwerke-fehlerfaelle
scripts:
  - /wc/netz-simulator.js
  - /wc/protokoll-pruefer.js
---

# Fehlerfälle

Ada klickt auf Stein. Nichts passiert. Sie klickt noch einmal. Wieder nichts. Der Server hat beide Nachrichten bekommen und schweigt. Ein Protokoll, das nur den Erfolg beschreibt, lässt alle Beteiligten im Dunkeln.

## Was kann schiefgehen?

:::snippet{#aufgabe}
Sammle zuerst **ohne** Simulator: Was kann beim Spielen über das Netz alles schiefgehen? Finde mindestens fünf Fälle.
:::

::textinput{id="netzwerke-fehlerfaelle-sammlung" placeholder="1. Jemand wählt, bevor ... 2. ..." height="140px"}

::::collapsible{title="Vergleich: vier Arten von Fehlern"}

| Art | Beispiel |
| --- | --- |
| **unbekannt** | Der Client sendet `WHAL STEIN` oder `HILFE`. |
| **zur falschen Zeit** | `WAHL STEIN` vor der Anmeldung oder zweimal hintereinander |
| **falsche Angaben** | `WAHL BRUNNEN`, ein Name, den es schon gibt, eine dritte Person |
| **Verbindung** | Ein Programm stürzt ab, das WLAN fällt aus, jemand klappt den Laptop zu. |

::::

## Fassung 2: Der Server antwortet immer

:::snippet{#merken}
Regeln für gute Fehlermeldungen in einem Protokoll:

1. **Auf jede Nachricht folgt eine Antwort.** Dann bedeutet Schweigen nur noch: unterwegs oder abgerissen.
2. Eine **Nummer** sagt dem Programm, welcher Fehler es ist. Ein **Text** hilft Menschen beim Suchen.
3. Nach einem Fehler **bleibt der Zustand gleich**. Man darf es noch einmal versuchen.
:::

Fassung 2 ergänzt diese Nachrichten des Servers:

| Nachricht | Bedeutung |
| --- | --- |
| `FEHLER 1 UNBEKANNT` | Diesen Befehl gibt es nicht. |
| `FEHLER 2 NICHT_ERLAUBT` | Der Befehl ist bekannt, passt aber nicht zum Zustand. |
| `FEHLER 3 UNGUELTIG` | Der Befehl passt, aber die Angaben sind falsch. |
| `FEHLER 4 NAME_VERGEBEN` | Der Name wird schon benutzt. |
| `FEHLER 5 SPIEL_VOLL` | Es spielen schon zwei Personen. |

Außerdem ist `ENDE` jetzt in jedem Zustand erlaubt.

:::snippet{#aufgabe}
Sage zu jeder Nachricht zuerst voraus, wie Fassung 2 antwortet. Probiere sie danach aus.

a) Ada ist nur verbunden und sendet `WAHL STEIN`.

b) Ada ist angemeldet und sendet `HILFE`.

c) Ada und Ben spielen. Cem sendet `ANMELDEN Cem`.

d) Ada ist am Zug und sendet `WAHL BRUNNEN`.
:::

<netz-simulator id="netzwerke-fehlerfaelle-fassung2" protokoll="spiel-fehler" clients="Ada, Ben, Cem" an="unerlaubt" titel="Schere, Stein, Papier, Fassung 2"></netz-simulator>

::::collapsible{title="Auflösung"}

a) `FEHLER 2 NICHT_ERLAUBT`  b) `FEHLER 1 UNBEKANNT`  c) `FEHLER 5 SPIEL_VOLL`  d) `FEHLER 3 UNGUELTIG`

::::

## Wenn die Verbindung abreißt

Wer abstürzt, kann kein `ENDE` mehr senden. Der Server merkt aber irgendwann, dass die Verbindung weg ist. Das ist für ihn ein **Ereignis**. Fassung 2 behandelt es so, als hätte der Client `ENDE` gesendet, nur dass niemand mehr da ist, der ein `TSCHUESS` bekommen könnte.

:::snippet{#aufgabe}
Schalte im Simulator oben „Verlust“ ein. Ada und Ben spielen. Lass Adas Verbindung abreißen.

a) Welche Nachricht schickt der Server an Ben?

b) Kann Cem jetzt mitspielen?
:::

::::collapsible{title="Auflösung"}

a) `GEGNERWEG`. Bei eingeschaltetem Verlust musst du die Nachricht selbst zustellen.

b) Ja. Ben ist wieder `WARTEND`. Meldet sich Cem an, beginnt ein neues Spiel.

::::

## Aufgaben

Die drei Aufgaben arbeiten mit derselben Tabelle. Sie enthält die Regeln von Fassung 1.

:::snippet{#merken}
Mit dem Stern `*` sparst du Regeln. Die Zeile

`* | ENDE | TSCHUESS | BEENDET`

gilt in jedem Zustand, der keine eigene Regel für `ENDE` hat. Eine genaue Regel geht immer vor. Steht der Stern bei der Nachricht, ist jede Nachricht gemeint, für die es sonst keine Regel gibt.
:::

<protokoll-pruefer id="netzwerke-fehlerfaelle-tabelle" titel="Deine Fassung 2" nachrichten="ANMELDEN name; WAHL geste; ENDE; HILFE; [Gegner da]; [beide gewählt]; [Gegner weg]" regeln="NEU | ANMELDEN name | WILLKOMMEN name | WARTEND ;; WARTEND | [Gegner da] | START gegner | AMZUG ;; AMZUG | WAHL geste | ANGENOMMEN | GEWAEHLT ;; GEWAEHLT | [beide gewählt] | ERGEBNIS urteil geste | AMZUG ;; AMZUG | [Gegner weg] | GEGNERWEG | WARTEND ;; GEWAEHLT | [Gegner weg] | GEGNERWEG | WARTEND ;; WARTEND | ENDE | TSCHUESS | BEENDET ;; AMZUG | ENDE | TSCHUESS | BEENDET ;; GEWAEHLT | ENDE | TSCHUESS | BEENDET" tests="Eine Runde: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [beide gewählt] > ENDE ;; Zu früh gewählt: WAHL STEIN > ANMELDEN Ada ;; Umentschieden: ANMELDEN Ada > [Gegner da] > WAHL STEIN > WAHL PAPIER > [beide gewählt] ;; Unbekannt: HILFE > ANMELDEN Ada ;; Sofort wieder weg: ENDE"></protokoll-pruefer>

### Basisaufgabe: Zwei Lücken schließen

:::snippet{#aufgabe}
a) Ergänze eine Regel für `NEU` und `ENDE`.

b) Ergänze eine Regel für `NEU` und `WAHL geste`. Sie soll `FEHLER 2 NICHT_ERLAUBT` antworten. Der Zustand soll gleich bleiben.

c) Prüfe das Protokoll. Welche Testabläufe laufen jetzt durch?
:::

::::collapsible{title="Tipp 1: Der Folgezustand"}

Schreibe `GLEICH`, wenn der Zustand bleibt.

::::

::::collapsible{title="Tipp 2: Gerüst"}

`NEU | ENDE | … | BEENDET` und `NEU | WAHL geste | … | GLEICH`

::::

::::protect{password="netz-3-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```
NEU | ENDE | TSCHUESS | BEENDET
NEU | WAHL geste | FEHLER 2 NICHT_ERLAUBT | GLEICH
```

Jetzt laufen „Eine Runde“, „Zu früh gewählt“ und „Sofort wieder weg“ durch. „Umentschieden“ und „Unbekannt“ scheitern noch.

::::

### Standardaufgabe: Keine Lücke mehr

:::snippet{#aufgabe}
Ergänze die Tabelle, bis der Prüfer keine Lücke mehr meldet und alle Testabläufe durchlaufen. Nutze dabei den Stern. Unterscheide `FEHLER 1` und `FEHLER 2` richtig.

Mit wie vielen Regeln kommst du insgesamt aus?
:::

::::collapsible{title="Tipp 1: Bekannt, aber unpassend"}

Für `ANMELDEN name` und `WAHL geste` brauchst du je eine Regel, die in allen übrigen Zuständen gilt.

::::

::::collapsible{title="Tipp 2: Alles andere"}

Eine einzige Regel mit zwei Sternen fängt alle unbekannten Nachrichten ab.

::::

::::collapsible{title="Tipp 3: Aufräumen"}

Die drei Regeln für `ENDE` tun dasselbe. Ersetze sie durch eine.

::::

::::protect{password="netz-3-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Es geht mit **10** Regeln:

```
NEU | ANMELDEN name | WILLKOMMEN name | WARTEND
WARTEND | [Gegner da] | START gegner | AMZUG
AMZUG | WAHL geste | ANGENOMMEN | GEWAEHLT
GEWAEHLT | [beide gewählt] | ERGEBNIS urteil geste | AMZUG
AMZUG | [Gegner weg] | GEGNERWEG | WARTEND
GEWAEHLT | [Gegner weg] | GEGNERWEG | WARTEND
* | ENDE | TSCHUESS | BEENDET
* | ANMELDEN name | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | WAHL geste | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | * | FEHLER 1 UNBEKANNT | GLEICH
```

Den Text kannst du unter „Regeln als Text“ einfügen. `FEHLER 3` bis `FEHLER 5` hängen von den Angaben und vom Spielstand ab. Sie stehen als Bedingung neben der Tabelle, zum Beispiel: „Ist `geste` keine erlaubte Geste, gilt statt Regel 3: `FEHLER 3 UNGUELTIG`, Zustand gleich.“

::::

### Knobelaufgabe: Schweigen

:::snippet{#challenge}
Ada ist im Zustand `GEWAEHLT`. Ben sitzt vor seinem Rechner und wählt einfach nicht. Seine Verbindung steht.

a) Warum hilft `[Gegner weg]` hier nicht?

b) Ergänze ein Ereignis und die passenden Regeln für **beide** Personen. Füge auch einen eigenen Testablauf hinzu.

c) Wie lang sollte die Wartezeit sein? Nenne einen Nachteil, wenn sie zu kurz ist, und einen, wenn sie zu lang ist.
:::

::::protect{password="netz-3-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ben ist noch verbunden. Aus Sicht des Netzwerks ist alles in Ordnung.

b) Zum Beispiel mit dem Ereignis `[Zeit abgelaufen]`. Es tritt ein, wenn eine Person gewählt hat und die andere 30 Sekunden lang nicht:

```
AMZUG | [Zeit abgelaufen] | ZEIT_ABGELAUFEN | BEENDET
GEWAEHLT | [Zeit abgelaufen] | GEGNERWEG | WARTEND
```

Ben ist `AMZUG` und wird abgemeldet. Ada ist `GEWAEHLT` und wartet auf eine neue Person. Testablauf: `Ben trödelt: ANMELDEN Ben > [Gegner da] > [Zeit abgelaufen]`

c) Zu kurz: Wer langsam überlegt oder eine schlechte Verbindung hat, fliegt zu Unrecht raus. Zu lang: Die andere Person langweilt sich und geht. Besser ist es, vorher zu warnen.

::::

---

## Selbsttest

::::multievent{id="netzwerke-fehlerfaelle-quiz"}

**1. Warum soll der Server auf jede Nachricht antworten?**

{r1{damit die Verbindung schneller wird}}

{r1{!damit der Client Schweigen richtig deuten kann}}

{r1{weil TCP das verlangt}}

{h{Was konnte Ada in Fassung 1 aus dem Schweigen schließen?}}
{H{Richtig.}}

**2. Ben sendet nach seiner Wahl noch einmal WAHL PAPIER. Was antwortet Fassung 2?**

{r2{FEHLER 1 UNBEKANNT}}

{r2{!FEHLER 2 NICHT_ERLAUBT}}

{r2{FEHLER 3 UNGUELTIG}}

{h{Der Befehl ist bekannt, und die Angabe stimmt.}}
{H{Richtig. Nur der Zeitpunkt passt nicht.}}

**3. Warum hat eine Fehlermeldung eine Nummer?**

{r3{!damit das Client-Programm den Fehler sicher unterscheiden kann}}

{r3{damit man Fehler zählen kann}}

{r3{damit die Meldung kürzer wird}}

{h{Den Text könnte jemand später umformulieren.}}
{H{Richtig.}}

**4. Eine Regel lautet: Stern, ENDE, TSCHUESS, BEENDET. Wann gilt sie?**

{r4{nur im Startzustand}}

{r4{immer, auch wenn es eine genauere Regel gibt}}

{r4{!in jedem Zustand ohne eigene Regel für ENDE}}

{h{Genaue Regeln gehen vor.}}
{H{Richtig.}}

**5. Ada klappt den Laptop zu. Was sendet ihr Client?**

{r5{ENDE}}

{r5{FEHLER}}

{r5{!nichts}}

{h{Das Programm kommt nicht mehr dazu.}}
{H{Richtig. Deshalb braucht der Server ein Ereignis für den Abbruch.}}

::::
