---
title: Automaten im Alltag
index: 1
lang: de
permaid: automaten-alltag
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Automaten im Alltag

Am Eingang eines Schwimmbads steht ein Drehkreuz. Du wirfst eine Münze ein, gehst durch, und hinter dir ist wieder gesperrt. Was muss sich das Drehkreuz dafür merken?

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M) -->

## Ein Drehkreuz

Erstaunlich wenig: Es muss nur wissen, ob es gerade **gesperrt** oder **frei** ist. Wie viele Münzen heute schon eingeworfen wurden, spielt keine Rolle.

:::snippet{#definition}
Ein **Zustand** fasst alles zusammen, was sich eine Maschine über die Vergangenheit merkt. Ein **Übergang** sagt, in welchen Zustand sie wechselt, wenn sie ein bestimmtes **Zeichen** liest. In einem :t[Zustandsübergangsdiagramm]{#zustandsuebergangsdiagramm} sind Zustände Kreise und Übergänge beschriftete Pfeile. Ein Pfeil ohne Anfang zeigt auf den **Startzustand**.
:::

Für das Drehkreuz gibt es zwei Zeichen: `m` für „Münze eingeworfen“ und `d` für „gegen das Kreuz gedrückt“.

:::snippet{#aufgabe}
**Erst vorhersagen:** Das Drehkreuz ist gesperrt. Nacheinander passiert `m m d d`. Ist es am Ende frei? Wie viele Personen sind durchgegangen? Prüfe danach mit „Schritt“.
:::

<automat-labor id="automaten-alltag-drehkreuz" fest titel="Das Drehkreuz" alphabet="md" zustaende=">gesperrt frei" uebergaenge="gesperrt m frei; gesperrt d gesperrt; frei d gesperrt; frei m frei" nur="diagramm lauf" wort="mmdd"></automat-labor>

::::collapsible{title="Auflösung"}

Der Weg lautet gesperrt, frei, frei, gesperrt, gesperrt. Nur beim ersten `d` war das Kreuz frei, also ist **eine** Person durchgegangen. Die zweite Münze ist verloren: Der Automat merkt sich nicht, dass zwei Münzen da waren.

Das Labor meldet „nicht akzeptiert“, weil dieses Diagramm noch keine **Endzustände** hat. Was es damit auf sich hat, steht in der [nächsten Lektion](./02-diagramm-und-tabelle).
::::

:::snippet{#merken}
So findest du die Zustände eines Geräts:

1. Welche **Zeichen** (Ereignisse, Eingaben) gibt es?
2. In welchen Situationen reagiert das Gerät auf dasselbe Zeichen **verschieden**? Jede solche Situation ist ein eigener Zustand.
3. Was passiert in **jedem** Zustand bei **jedem** Zeichen? Oft bleibt das Gerät einfach, wo es ist.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Die Leselampe**

Eine Leselampe hat einen einzigen Knopf (`k`) und einen Bewegungssensor, der `s` („still“) meldet, wenn sich lange niemand bewegt hat. Der Knopf schaltet reihum: aus, hell, gedimmt, wieder aus. Bei `s` geht die Lampe aus, egal wie hell sie war.

Ergänze im Labor die fehlenden Übergänge.
:::

<automat-labor id="automaten-alltag-lampe" titel="Die Leselampe" alphabet="ks" zustaende=">aus* hell* gedimmt*" uebergaenge="aus k hell" nur="diagramm tabelle lauf tests" tests="ε:ja; k:ja; kkk:ja; kks:ja; ss:ja; ksk:ja"></automat-labor>

:::alert{info}
Alle drei Zustände sind hier Endzustände, damit das Labor deine Eingabe prüfen kann: Ein Testwort stimmt, sobald der Automat es ohne Lücke lesen kann. Ob die Lampe wirklich richtig schaltet, prüfst du mit „Schritt“.
:::

::::collapsible{title="Tipp 1: Wie viele Übergänge fehlen?"}

Drei Zustände mal zwei Zeichen ergibt sechs Übergänge. Einer ist schon da.
::::

::::collapsible{title="Tipp 2: Die Tabelle hilft"}

Sieh in die Tabelle unter dem Diagramm. Jedes „fehlt“ ist eine Frage: Was macht die Lampe in diesem Zustand bei diesem Zeichen? Auch eine Lampe, die schon aus ist, kann `s` melden.
::::

:::protect{password="auto-1-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-alltag-lampe-loesung" fest titel="Die Leselampe (Lösung)" alphabet="ks" zustaende=">aus* hell* gedimmt*" uebergaenge="aus k hell; hell k gedimmt; gedimmt k aus; aus s aus; hell s aus; gedimmt s aus" nur="diagramm tabelle"></automat-labor>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Die Wasserflasche**

Ein Getränkespender in der Mensa verkauft Wasser für **3 €**. Er nimmt nur 1-€-Münzen (`1`) und 2-€-Münzen (`2`) an und gibt **kein Wechselgeld**. Sobald mindestens 3 € eingeworfen sind, fällt eine Flasche ins Fach. Weitere Münzen ändern dann nichts mehr.

a) Welche Situationen muss der Spender unterscheiden? Lege für jede einen Zustand an.

b) Zeichne den Automaten. „Flasche fällt“ soll der einzige Endzustand sein.

c) Woran erkennst du im Diagramm, dass jemand Geld verschenkt?
:::

<automat-labor id="automaten-alltag-spender" titel="Der Getränkespender" alphabet="12" zustaende=">z0" tests="ε:nein; 1:nein; 2:nein; 11:nein; 12:ja; 21:ja; 22:ja; 111:ja; 1111:ja"></automat-labor>

::::collapsible{title="Tipp 1: Was muss der Spender wissen?"}

Nur, wie viel Geld schon eingeworfen ist. Ob 2 € aus einer Münze oder aus zwei Münzen stammen, ist ihm egal.
::::

::::collapsible{title="Tipp 2: Die Zustände"}

Es gibt vier: 0 €, 1 €, 2 € und „mindestens 3 €“.
::::

:::protect{password="auto-1-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) und b)

<automat-labor id="automaten-alltag-spender-loesung" fest titel="Der Getränkespender (Lösung)" alphabet="12" zustaende=">0€ 1€ 2€ fertig*" uebergaenge="0€ 1 1€; 0€ 2 2€; 1€ 1 2€; 1€ 2 fertig; 2€ 12 fertig; fertig 12 fertig" nur="diagramm tabelle"></automat-labor>

c) An zwei Stellen: beim Übergang von „2 €“ mit `2` (1 € zu viel) und an der Schleife bei „fertig“ (jede weitere Münze ist verschenkt).
:::

:::snippet{#challenge}
**Knobelaufgabe: Dein eigenes Gerät**

Suche dir ein Gerät oder eine App aus deinem Alltag, zum Beispiel einen Kopfhörer mit einer einzigen Taste, eine Fußgängerampel oder die Wiedergabe in einem Musikspieler.

a) Lege höchstens vier Zeichen und höchstens fünf Zustände fest. Zeichne den Automaten im freien Labor.

b) Finde ein Verhalten des echten Geräts, das dein Automat **nicht** beschreibt. Bräuchtest du dafür mehr Zustände oder etwas ganz anderes?
:::

<automat-labor id="automaten-alltag-eigenes" frei titel="Dein eigenes Gerät" alphabet="kl" zustaende=">z0"></automat-labor>

::textinput{id="automaten-alltag-eigenes-text" placeholder="Mein Gerät: … · Zeichen: … · Zustände: … · Das fehlt meinem Modell: …" height="120px"}

::::collapsible{title="Denkanstoß zu b)"}

Achte auf Verhalten, das von **Zahlen ohne Obergrenze** abhängt (Uhrzeit, Zähler, Verlauf) oder von **Zufall**. Eine feste kleine Zahl kannst du mit weiteren Zuständen nachbilden, eine beliebig große nicht. Dieser Frage geht [Kapitel 6](../06-grenzen-und-kontextfreie-grammatiken) nach.
::::

---

## Selbsttest

::::multievent

**1. Was merkt sich ein endlicher Automat über das, was bisher passiert ist?**

{r1{die ganze Folge der gelesenen Zeichen}}

{r1{!nur seinen aktuellen Zustand}}

{r1{wie viele Zeichen er gelesen hat}}

{h{Denk an die zweite Münze im Drehkreuz.}}
{H{Richtig. Alles, was wichtig ist, muss im Zustand stecken.}}

**2. Woran erkennst du im Diagramm den Startzustand?**

{r2{Er ist doppelt umrandet.}}

{r2{Er heißt immer z0.}}

{r2{!Ein Pfeil ohne Anfang zeigt auf ihn.}}

{h{Der Name ist frei wählbar.}}
{H{Richtig. Der Name allein sagt nichts.}}

**3. Das Drehkreuz ist gesperrt. Es folgen d, m, d. In welchem Zustand ist es danach?**

{r3{!gesperrt}}

{r3{frei}}

{h{Gehe die drei Pfeile einzeln durch.}}
{H{Richtig: gesperrt, gesperrt, frei, gesperrt.}}

**4. Ein Gerät hat 4 Zustände und 3 Zeichen. Wie viele Übergänge brauchst du, wenn jede Kombination genau einen bekommt?**

Antwort: {z{12}}

{h{Jeder Zustand braucht für jedes Zeichen einen Übergang.}}
{H{Richtig!}}

**5. Wann brauchst du zwei verschiedene Zustände?**

{r5{sobald zwei verschiedene Zeichen gelesen wurden}}

{r5{!wenn das Gerät auf dieselbe Fortsetzung verschieden reagieren soll}}

{r5{immer, wenn Zeit vergangen ist}}

{h{Beim Getränkespender führen 1 + 1 und 2 zum selben Zustand.}}
{H{Richtig. Führen zwei Vorgeschichten zum selben weiteren Verhalten, genügt ein Zustand.}}

::::
