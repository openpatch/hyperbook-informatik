---
title: Ablauf und Zustände
index: 2
permaid: netzwerke-zustaende
scripts:
  - /wc/netz-simulator.js
  - /wc/protokoll-pruefer.js
---

# Ablauf und Zustände

`WAHL STEIN` ist eine gültige Nachricht. Trotzdem ergibt sie vor der Anmeldung keinen Sinn. Der Server muss sich also zu jedem Client **merken**, wie weit das Gespräch ist.

## Zustände

:::snippet{#definition}
Der **Zustand** eines Clients fasst zusammen, was der Server sich über den bisherigen Ablauf merkt. Er bestimmt, wie der Server auf die nächste Nachricht reagiert.
:::

Unser Protokoll kennt fünf Zustände. Jeder Client hat seinen **eigenen**.

```mermaid
stateDiagram-v2
    [*] --> NEU: Verbindung
    NEU --> WARTEND: ANMELDEN name
    WARTEND --> AMZUG: [Gegner da]
    AMZUG --> GEWAEHLT: WAHL geste
    GEWAEHLT --> AMZUG: [beide gewählt]
    AMZUG --> WARTEND: [Gegner weg]
    GEWAEHLT --> WARTEND: [Gegner weg]
    WARTEND --> BEENDET: ENDE
    AMZUG --> BEENDET: ENDE
    GEWAEHLT --> BEENDET: ENDE
    BEENDET --> [*]
```

:::snippet{#merken}
Ein Zustand kann sich aus zwei Gründen ändern:

- Dieser Client schickt eine **Nachricht**, zum Beispiel `WAHL STEIN`.
- Auf dem Server tritt ein **Ereignis** ein, das jemand anders ausgelöst hat. Ereignisse schreiben wir in eckige Klammern, zum Beispiel `[Gegner da]`.
:::

:::snippet{#aufgabe}
Beantworte mit dem Diagramm:

a) In welchem Zustand ist Ada, wenn sie gewählt hat und Ben noch nicht?

b) Ben hört in diesem Moment auf. In welchen Zustand wechselt Ada? Was wird aus ihrer Wahl?

c) Welche Zustände können Ada und Ben **gleichzeitig** haben, während sie gegeneinander spielen?
:::

::::collapsible{title="Auflösung"}

a) `GEWAEHLT`

b) Sie wechselt nach `WARTEND`. Ihre Wahl wird verworfen, denn mit einer neuen Person beginnt ein neues Spiel.

c) Beide `AMZUG`, oder eine Person `GEWAEHLT` und die andere `AMZUG`. Haben beide gewählt, folgt sofort `[beide gewählt]`, und beide sind wieder `AMZUG`.

::::

## Die Regeltabelle

Ein Diagramm gibt Überblick. Eine Tabelle ist genauer, weil sie auch die **Antworten** nennt. Das ist Fassung 1 unseres Protokolls:

| Nr. | Zustand | Nachricht oder Ereignis | Antwort | Folgezustand |
| --- | --- | --- | --- | --- |
| 1 | `NEU` | `ANMELDEN name` | `WILLKOMMEN name` | `WARTEND` |
| 2 | `WARTEND` | `[Gegner da]` | `START gegner` | `AMZUG` |
| 3 | `AMZUG` | `WAHL geste` | `ANGENOMMEN` | `GEWAEHLT` |
| 4 | `GEWAEHLT` | `[beide gewählt]` | `ERGEBNIS urteil geste` | `AMZUG` |
| 5 | `AMZUG` | `[Gegner weg]` | `GEGNERWEG` | `WARTEND` |
| 6 | `GEWAEHLT` | `[Gegner weg]` | `GEGNERWEG` | `WARTEND` |
| 7 | `WARTEND` | `ENDE` | `TSCHUESS` | `BEENDET` |
| 8 | `AMZUG` | `ENDE` | `TSCHUESS` | `BEENDET` |
| 9 | `GEWAEHLT` | `ENDE` | `TSCHUESS` | `BEENDET` |

:::snippet{#beispiel}
Ben ist im Zustand `NEU`, Ada wartet schon. Ben sendet `ANMELDEN Ben`.

- Regel 1: Ben bekommt `WILLKOMMEN Ben` und ist `WARTEND`.
- Weil Ada da ist, tritt sofort `[Gegner da]` ein. Regel 2 gilt für **beide**: Ben bekommt `START Ada`, Ada bekommt `START Ben`. Beide sind `AMZUG`.
:::

## Aufgaben

### Basisaufgabe: Die Tabelle anwenden

:::snippet{#aufgabe}
Ada ist allein mit dem Server verbunden. Fülle die Lücken aus. Prüfe danach im Simulator.

| Schritt | Zustand vorher | Was passiert? | Antwort an Ada | Zustand nachher |
| --- | --- | --- | --- | --- |
| 1 | `NEU` | Ada sendet `ANMELDEN Ada` | ? | ? |
| 2 | ? | Ben meldet sich an | ? | ? |
| 3 | ? | Ada sendet `WAHL PAPIER` | ? | ? |
| 4 | ? | Ben sendet `ENDE` | ? | ? |
| 5 | ? | Ada sendet `ENDE` | ? | ? |
:::

::textinput{id="netzwerke-zustaende-tabelle" placeholder="1: ... 2: ... 3: ... 4: ... 5: ..." height="150px"}

<netz-simulator id="netzwerke-zustaende-spiel" stoerungen="unerlaubt" titel="Schere, Stein, Papier, Fassung 1"></netz-simulator>

::::collapsible{title="Tipp 1: Zeile für Zeile"}

Der Zustand nachher ist immer der Zustand vorher in der nächsten Zeile.

::::

::::collapsible{title="Tipp 2: Schritt 4"}

Ben hört auf. Für Ada ist das ein Ereignis. Suche die Regel mit `GEWAEHLT` und `[Gegner weg]`.

::::

::::protect{password="netz-2-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Schritt | Zustand vorher | Antwort an Ada | Zustand nachher | Regel |
| --- | --- | --- | --- | --- |
| 1 | `NEU` | `WILLKOMMEN Ada` | `WARTEND` | 1 |
| 2 | `WARTEND` | `START Ben` | `AMZUG` | 2 |
| 3 | `AMZUG` | `ANGENOMMEN` | `GEWAEHLT` | 3 |
| 4 | `GEWAEHLT` | `GEGNERWEG` | `WARTEND` | 6 |
| 5 | `WARTEND` | `TSCHUESS` | `BEENDET` | 7 |

::::

### Standardaufgabe: Was fehlt?

Fassung 1 beschreibt nur, was passiert, wenn alle sich an die Regeln halten.

:::snippet{#aufgabe}
a) Suche in der Tabelle drei Kombinationen aus Zustand und Nachricht, zu denen **keine** Regel gehört.

b) Schalte im Simulator „Unerlaubtes“ ein und probiere deine drei Fälle aus. Wie reagiert der Server?

c) Drücke im Protokoll-Prüfer auf *Protokoll prüfen* und vergleiche. Wie viele Lücken findet er?
:::

<protokoll-pruefer id="netzwerke-zustaende-fassung1" titel="Fassung 1 im Protokoll-Prüfer" nachrichten="ANMELDEN name; WAHL geste; ENDE; [Gegner da]; [beide gewählt]; [Gegner weg]" regeln="NEU | ANMELDEN name | WILLKOMMEN name | WARTEND ;; WARTEND | [Gegner da] | START gegner | AMZUG ;; AMZUG | WAHL geste | ANGENOMMEN | GEWAEHLT ;; GEWAEHLT | [beide gewählt] | ERGEBNIS urteil geste | AMZUG ;; AMZUG | [Gegner weg] | GEGNERWEG | WARTEND ;; GEWAEHLT | [Gegner weg] | GEGNERWEG | WARTEND ;; WARTEND | ENDE | TSCHUESS | BEENDET ;; AMZUG | ENDE | TSCHUESS | BEENDET ;; GEWAEHLT | ENDE | TSCHUESS | BEENDET" tests="Eine Runde, dann Schluss: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [beide gewählt] > ENDE ;; Gegner geht: ANMELDEN Ada > [Gegner da] > WAHL STEIN > [Gegner weg] > [Gegner da] > WAHL PAPIER ;; Zu früh gewählt: WAHL STEIN ;; Umentschieden: ANMELDEN Ada > [Gegner da] > WAHL STEIN > WAHL PAPIER"></protokoll-pruefer>

::::collapsible{title="Tipp 1: Systematisch suchen"}

Nimm einen Zustand nach dem anderen und gehe die drei Nachrichten `ANMELDEN`, `WAHL` und `ENDE` durch.

::::

::::collapsible{title="Tipp 2: Zähle"}

Vier Zustände, in denen der Server noch zuhört, mal drei Nachrichten ergibt 12 Kombinationen. Wie viele davon stehen in der Tabelle?

::::

::::protect{password="netz-2-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und c) Es gibt **7** Lücken:

- `NEU`: `WAHL` und `ENDE`
- `WARTEND`: `ANMELDEN` und `WAHL`
- `AMZUG`: `ANMELDEN`
- `GEWAEHLT`: `ANMELDEN` und `WAHL`

b) Der Server ignoriert die Nachricht. Der Client erfährt davon nichts. Er kann nicht unterscheiden, ob seine Nachricht verboten war, verloren ging oder noch unterwegs ist.

::::

### Knobelaufgabe: Weniger Zustände?

:::snippet{#challenge}
Jemand schlägt vor: „Wir streichen `GEWAEHLT`. Wer gewählt hat, bleibt einfach `AMZUG`.“

a) Welche Information geht verloren?

b) Nenne einen Ablauf, bei dem jemand dadurch schummeln kann.

c) Ließe sich der Zustand auf andere Weise einsparen? Wo steckt die Information dann?
:::

::::protect{password="netz-2-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server unterscheidet nicht mehr, ob von diesem Client schon eine Wahl vorliegt.

b) Dass man seine Wahl ändern darf, wäre noch kein Betrug, solange niemand die Wahl der anderen Person kennt. Sitzen beide aber im selben Raum und verrät Ben sich, könnte Ada noch schnell umwählen. Außerdem ist unklar, wann ausgewertet wird: Zwei Nachrichten von Ada könnten als zwei Wahlen zählen.

c) Der Server könnte zu jedem Client die Wahl speichern und prüfen, ob sie leer ist. Die Information ist dann in einer Variablen versteckt. Der Zustand ist also nicht weg, er hat nur keinen Namen mehr.

::::

---

## Selbsttest

::::multievent{id="netzwerke-zustaende-quiz"}

**1. Wozu merkt sich der Server Zustände?**

{r1{!um zu entscheiden, wie er auf die nächste Nachricht reagiert}}

{r1{um Nachrichten schneller zu verschicken}}

{r1{um den Namen der Person zu verschlüsseln}}

{h{Dieselbe Nachricht kann einmal passen und einmal nicht.}}
{H{Richtig.}}

**2. Ada ist WARTEND. Was bringt sie nach AMZUG?**

{r2{Sie sendet WAHL STEIN.}}

{r2{!Eine zweite Person meldet sich an.}}

{r2{Sie sendet ANMELDEN Ada noch einmal.}}

{h{Das Ereignis löst jemand anders aus.}}
{H{Richtig. In der Tabelle heißt es „Gegner da“.}}

**3. Wer bekommt nach dem Ereignis „beide gewählt“ eine Nachricht?**

{r3{nur die Person, die zuletzt gewählt hat}}

{r3{nur die Person, die gewonnen hat}}

{r3{!beide}}

{h{Beide sind im Zustand GEWAEHLT, und für beide gilt dieselbe Regel.}}
{H{Richtig.}}

**4. Was tut der Server in Fassung 1, wenn es keine Regel gibt?**

{r4{!Er ignoriert die Nachricht.}}

{r4{Er trennt die Verbindung.}}

{r4{Er schickt eine Fehlermeldung.}}

{h{Du hast es im Simulator ausprobiert.}}
{H{Richtig. Genau das ändern wir im nächsten Kapitel.}}

**5. Welchen Vorteil hat die Tabelle gegenüber dem Zustandsdiagramm?**

{r5{Sie zeigt die Laufzeit der Nachrichten.}}

{r5{!Sie nennt auch die Antworten, und man findet Lücken leichter.}}

{r5{Sie braucht keine Zustände.}}

{h{Vergleiche, was auf den Pfeilen steht.}}
{H{Richtig.}}

::::
