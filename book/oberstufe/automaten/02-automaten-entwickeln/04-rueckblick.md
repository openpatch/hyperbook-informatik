---
title: Rückblick
index: 4
lang: de
permaid: automaten-entwickeln-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Rückblick

Sprache ermitteln, Automat entwickeln, Ergebnis bewerten: In einer Klausur kommt das oft in einer einzigen Aufgabe zusammen.

## Das kann ich jetzt

- [ ] Ich kann die Sprache eines DEA ermitteln und beschreiben. ([2.1](./01-sprachen-ermitteln))
- [ ] Ich kann jedem Zustand eine Bedeutung geben. ([2.1](./01-sprachen-ermitteln))
- [ ] Ich kann zu einer Sprache planvoll einen DEA entwickeln. ([2.2](./02-automaten-entwerfen))
- [ ] Ich kann einen falschen Automaten mit einem Gegenbeispiel widerlegen. ([2.3](./03-automaten-bewerten))
- [ ] Ich kann überflüssige Zustände erkennen und das begründen. ([2.3](./03-automaten-bewerten))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Sensorprüfung**

Ein Rauchmelder schickt jede Minute ein Zeichen: `r` für Rauch, `n` für normal. Der folgende Automat entscheidet, ob am Ende Alarm herrscht.

a) Ermittle, bei welchen Folgen Alarm herrscht.

b) Warum lässt der Hersteller nicht schon beim ersten `r` Alarm auslösen? Beurteile den Entwurf in zwei Sätzen.
:::

<automat-labor id="automaten-entwickeln-rueckblick-rauch" fest titel="Rauchmelder" alphabet="rn" zustaende=">z0 z1 alarm*" uebergaenge="z0 n z0; z0 r z1; z1 n z0; z1 r alarm; alarm rn alarm"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Den Aufbau kennst du aus dem Beispiel „enthält `aa`“.
::::

:::protect{password="auto-2-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Alarm herrscht, sobald irgendwann **zwei `r` direkt nacheinander** kamen. Danach bleibt der Alarm bestehen.

b) Ein einzelnes `r` kann eine Störung sein, etwa Wasserdampf. Wartet man auf zwei Meldungen nacheinander, wird ein Fehlalarm unwahrscheinlicher, und das kostet höchstens eine Minute. Andere gut begründete Urteile sind ebenso richtig.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Dreierpack**

a) Entwickle einen DEA für alle Wörter über {a, b}, in denen die Anzahl der `a` durch 3 teilbar ist. Die `b` spielen keine Rolle.

b) Jemand schlägt vor, einen Zustand zu sparen, indem man sich nur „gerade“ und „ungerade“ merkt. Widerlege den Vorschlag mit einem Wort.
:::

<automat-labor id="automaten-entwickeln-rueckblick-drei" titel="Dreierpack" alphabet="ab" zustaende=">z0" max-zustaende="3" tests="ε:ja; a:nein; aa:nein; aaa:ja; b:ja; abab:nein; ababa:ja; aaaa:nein; bbabaab:ja; aaaaaa:ja"></automat-labor>

::::collapsible{title="Tipp"}

Die Zustände zählen im Kreis: Rest 0, Rest 1, Rest 2.
::::

:::protect{password="auto-2-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-entwickeln-rueckblick-drei-loesung" fest titel="Dreierpack (Lösung)" alphabet="ab" max-zustaende="3" zustaende=">z0*@0,0 z1@160,0 z2@80,130" uebergaenge="z0 a z1; z1 a z2; z2 a z0; z0 b z0; z1 b z1; z2 b z2" nur="diagramm tabelle"></automat-labor>

b) Zum Beispiel `aa`: Die Anzahl ist gerade, aber nicht durch 3 teilbar. Und `aaa` hat eine ungerade Anzahl, gehört aber dazu.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Das vorletzte Zeichen**

Entwickle einen DEA für alle Wörter über {a, b}, deren **vorletztes** Zeichen ein `a` ist. Er soll höchstens vier Zustände haben.

Schätze danach: Wie viele Zustände bräuchtest du für das **drittletzte** Zeichen?
:::

<automat-labor id="automaten-entwickeln-rueckblick-vorletztes" titel="Das vorletzte Zeichen ist a" alphabet="ab" zustaende=">z0" max-zustaende="4" tests="ε:nein; a:nein; aa:ja; ab:ja; ba:nein; bb:nein; aab:ja; aba:nein; bab:ja; abb:nein; baa:ja"></automat-labor>

::::collapsible{title="Tipp"}

Der Automat weiß nie, wann das Wort endet. Er muss sich deshalb immer die letzten **beiden** Zeichen merken.
::::

:::protect{password="auto-2-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Jeder Zustand heißt nach den letzten beiden Zeichen. Der Startzustand verhält sich wie `bb`: Es ist noch kein `a` in Sicht.

<automat-labor id="automaten-entwickeln-rueckblick-vorletztes-loesung" fest titel="Die letzten beiden Zeichen" alphabet="ab" max-zustaende="4" zustaende=">bb@0,0 ba@180,0 ab*@0,160 aa*@180,160" uebergaenge="bb b bb; bb a ba; ba a aa; ba b ab; aa a aa; aa b ab; ab a ba; ab b bb" nur="diagramm tabelle"></automat-labor>

Für das drittletzte Zeichen sind es 2³ = **8** Zustände, für das zehntletzte schon 1024. Im [nächsten Kapitel](../03-nichtdeterministische-automaten) lernst du einen Automatentyp kennen, der mit viel weniger auskommt.
:::

---

## Selbsttest

::::multievent

**1. L(A) ist die Menge …**

{r1{aller Zustände von A}}

{r1{!aller Wörter, die A akzeptiert}}

{r1{aller Wörter, die A liest}}

{h{Lesen kann ein DEA jedes Wort über seinem Alphabet.}}
{H{Richtig!}}

**2. Wie viele Zustände hat ein minimaler DEA für „die Länge des Wortes ist durch 5 teilbar“?**

Antwort: {z{5}}

{h{Zähle im Kreis.}}
{H{Richtig!}}

**3. Ein Automat lehnt ein Wort ab, das zur gesuchten Sprache gehört. Was ist richtig?**

{r3{Er akzeptiert zu viel.}}

{r3{!Er akzeptiert zu wenig.}}

{r3{Er ist kein DEA.}}

{h{Ein gesuchtes Wort fehlt.}}
{H{Richtig!}}

**4. Welche Sprache ist regulär?**

{r4{!jede Sprache, zu der es einen endlichen Automaten gibt}}

{r4{nur Sprachen mit endlich vielen Wörtern}}

{r4{jede Sprache mit einem festen Alphabet}}

{h{Auch „enthält aa“ hat unendlich viele Wörter.}}
{H{Richtig!}}

**5. Warum darf man zwei gleichwertige Zustände zusammenlegen?**

{r5{!Für kein Wort ändert sich die Antwort des Automaten.}}

{r5{Weil sie denselben Namen haben.}}

{r5{Weil einer davon ein Fangzustand ist.}}

{h{Denk an die Definition mit den Fortsetzungen.}}
{H{Richtig!}}

::::
