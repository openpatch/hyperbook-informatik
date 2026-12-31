---
title: Sprachen ermitteln
index: 1
lang: de
permaid: automaten-sprache-ermitteln
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Sprachen ermitteln

Du findest einen Automaten ohne Beschreibung. Was macht er? Einzelne Wörter auszuprobieren genügt nicht, denn es gibt unendlich viele.

<!-- KLP QPh, Formale Sprachen und Automaten: ermitteln die Sprache, die ein endlicher Automat akzeptiert (DI) -->

## Was eine Sprache ist

:::snippet{#definition}
**Σ\*** ist die Menge **aller** Wörter über dem Alphabet Σ, auch ε gehört dazu. Eine :t[formale Sprache]{#formale-sprache} ist eine Teilmenge von Σ\*, also irgendeine Menge von Wörtern.

Die **Sprache eines Automaten**, geschrieben **L(A)**, ist die Menge aller Wörter, die A akzeptiert. Eine Sprache, die ein endlicher Automat akzeptiert, heißt :t[regulär]{#regulaere-sprache}.
:::

Eine Sprache kannst du in Worten oder als Menge angeben:

| in Worten | als Menge |
| --- | --- |
| Wörter über {a, b}, die mit a beginnen | { aw \| w ∈ {a, b}\* } |
| Wörter aus beliebig vielen a und dahinter beliebig vielen b | { aⁿbᵐ \| n, m ≥ 0 } |
| nur die Wörter ab und ba | { ab, ba } |

Hochgestellte Zahlen zählen Wiederholungen: a³ bedeutet `aaa`, und a⁰ ist das leere Wort.

## Vom Zustand zur Beschreibung

:::snippet{#merken}
**So ermittelst du L(A):**

1. **Kurze Wörter** ausprobieren: ε, alle Wörter der Länge 1 und 2.
2. **Jedem Zustand eine Bedeutung geben:** „In diesem Zustand bin ich genau dann, wenn das Gelesene …“
3. Fangzustände suchen: Was darf nie passieren?
4. Aus den Bedeutungen der **Endzustände** die Beschreibung zusammensetzen.
5. **Gegenprobe:** Suche ein Wort, das zu deiner Beschreibung passt, aber nicht akzeptiert wird, und umgekehrt.
:::

:::snippet{#beispiel}
<automat-labor id="automaten-sprache-ermitteln-beispiel" fest titel="Welche Sprache ist das?" alphabet="ab" zustaende=">z0@0,0 z1*@150,0 z2@300,0" uebergaenge="z0 a z0; z0 b z1; z1 b z1; z1 a z2; z2 ab z2" nur="diagramm lauf"></automat-labor>

- z₀: Bisher kamen nur `a` (oder noch gar nichts).
- z₁: Nach den `a` kam mindestens ein `b` und seitdem kein `a`.
- z₂: Nach einem `b` kam ein `a`. Das ist ein Fangzustand.

Also L(A) = { aⁿbᵐ | n ≥ 0, m ≥ 1 }: beliebig viele `a`, danach mindestens ein `b`.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Drei Automaten, drei Sprachen**

Ordne jedem Automaten die passende Beschreibung zu. Begründe mit der Bedeutung der Zustände.

- (A) Das Wort endet auf `b`.
- (B) Das Wort hat genau zwei Zeichen.
- (C) Das Wort enthält kein `b`.
- (D) Das Wort enthält mindestens ein `b`.
:::

<automat-labor id="automaten-sprache-ermitteln-basis-1" fest titel="Automat 1" alphabet="ab" zustaende=">z0 z1*" uebergaenge="z0 a z0; z0 b z1; z1 b z1; z1 a z0" nur="diagramm lauf"></automat-labor>

<automat-labor id="automaten-sprache-ermitteln-basis-2" fest titel="Automat 2" alphabet="ab" zustaende=">z0* z1" uebergaenge="z0 a z0; z0 b z1; z1 ab z1" nur="diagramm lauf"></automat-labor>

<automat-labor id="automaten-sprache-ermitteln-basis-3" fest titel="Automat 3" alphabet="ab" zustaende=">z0@0,0 z1@130,0 z2*@260,0 z3@390,0" uebergaenge="z0 ab z1; z1 ab z2; z2 ab z3; z3 ab z3" nur="diagramm lauf"></automat-labor>

::::collapsible{title="Tipp 1: Mit dem leeren Wort beginnen"}

Welche der Automaten akzeptieren ε? Zu welchen Beschreibungen passt ε?
::::

::::collapsible{title="Tipp 2: Fangzustände"}

In Automat 2 und 3 gibt es einen Zustand, aus dem man nicht mehr herauskommt. Was ist passiert, wenn man dort landet?
::::

:::protect{password="auto-2-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

- Automat 1 gehört zu **(A)**: z₁ bedeutet „das letzte Zeichen war `b`“.
- Automat 2 gehört zu **(C)**: z₁ bedeutet „ein `b` kam vor“ und ist ein Fangzustand.
- Automat 3 gehört zu **(B)**: z₀ bis z₂ zählen die Zeichen, z₃ bedeutet „mehr als zwei“.

(D) passt zu keinem der drei. Man erhält einen Automaten dafür, wenn man bei Automat 2 End- und Nichtendzustand vertauscht.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Selbst beschreiben**

Ermittle die Sprache dieses Automaten.

a) Gib alle akzeptierten Wörter der Länge höchstens 3 an.

b) Schreibe zu jedem Zustand seine Bedeutung auf.

c) Beschreibe L(A) in einem Satz.
:::

<automat-labor id="automaten-sprache-ermitteln-standard" fest titel="Welche Sprache ist das?" alphabet="ab" zustaende=">z0@0,0 z1*@150,0 z2@300,0 z3@75,130" uebergaenge="z0 b z1; z0 a z3; z1 b z1; z1 a z2; z2 b z1; z2 a z2; z3 ab z3"></automat-labor>

::textinput{id="automaten-sprache-ermitteln-standard-text" placeholder="a) … b) z0: … z1: … z2: … z3: … c) L(A) enthält alle Wörter, die …" height="120px"}

::::collapsible{title="Tipp zu b)"}

Vergleiche z₁ und z₂: Welches Zeichen wurde jeweils zuletzt gelesen? Und was war das erste Zeichen, wenn man in z₃ ist?
::::

:::protect{password="auto-2-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `b`, `bb`, `bab`, `bbb`

b) z₀: noch nichts gelesen. z₁: Das Wort beginnt mit `b`, zuletzt kam `b`. z₂: Das Wort beginnt mit `b`, zuletzt kam `a`. z₃: Das Wort beginnt mit `a` (Fangzustand).

c) L(A) enthält alle Wörter über {a, b}, die mit `b` **beginnen und mit** `b` **enden**. Auch das einzelne `b` gehört dazu, denn es ist zugleich erstes und letztes Zeichen.
:::

:::snippet{#challenge}
**Knobelaufgabe: Was rechnet dieser Automat?**

Der Automat liest Zahlen im :t[Binärsystem]{#binaersystem}, beginnend mit der höchsten Stelle.

a) Schreibe die Zahlen 0 bis 9 binär auf und notiere, welche akzeptiert werden.

b) Stelle eine Vermutung auf, welche Zahlen akzeptiert werden.

c) Begründe die Vermutung: Was passiert mit einer Binärzahl, wenn man hinten eine 0 oder eine 1 anhängt?
:::

<automat-labor id="automaten-sprache-ermitteln-binaer" fest titel="Ein rechnender Automat" alphabet="01" zustaende=">z0* z1 z2" uebergaenge="z0 0 z0; z0 1 z1; z1 0 z2; z1 1 z0; z2 0 z1; z2 1 z2"></automat-labor>

::::collapsible{title="Tipp zu c)"}

Eine angehängte 0 verdoppelt die Zahl. Eine angehängte 1 verdoppelt sie und zählt 1 dazu. Was macht das mit dem **Rest** beim Teilen?
::::

:::protect{password="auto-2-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Akzeptiert werden `0`, `11`, `110` und `1001`, also 0, 3, 6 und 9.

b) Akzeptiert werden genau die durch **3 teilbaren** Zahlen (und das leere Wort).

c) z₀, z₁ und z₂ stehen für den Rest 0, 1 und 2 beim Teilen durch 3. Ist r der Rest vor dem Zeichen, so ist der neue Rest der Rest von 2r beziehungsweise 2r + 1:

| Rest r | mit 0: Rest von 2r | mit 1: Rest von 2r + 1 |
| --- | --- | --- |
| 0 | 0 | 1 |
| 1 | 2 | 0 |
| 2 | 1 | 2 |

Das ist genau die Zustandsübergangstabelle. Der Automat kann beliebig große Zahlen prüfen, obwohl er sie sich nicht merken kann.
:::

---

## Selbsttest

::::multievent

**1. Was ist eine formale Sprache?**

{r1{eine Menge von Regeln}}

{r1{!eine Menge von Wörtern über einem Alphabet}}

{r1{eine Programmiersprache}}

{h{Es ist erst einmal nur eine Menge.}}
{H{Richtig. Regeln und Automaten sind Mittel, um diese Menge zu beschreiben.}}

**2. Welche Wörter haben die Form aⁿbᵐ mit n ≥ 1 und m ≥ 0?** (Mehrfachauswahl)

{c2{!a}}

{c2{!aab}}

{c2{b}}

{c2{aba}}

{h{n ist mindestens 1, m darf 0 sein. Die Reihenfolge steht fest.}}
{H{Richtig.}}

**3. Du vermutest: L(A) sind alle Wörter mit gerader Länge. Wie kannst du die Vermutung widerlegen?**

{r3{mit vielen Wörtern, die passen}}

{r3{!mit einem einzigen Wort, bei dem Automat und Vermutung verschieden antworten}}

{r3{gar nicht}}

{h{Ein Gegenbeispiel genügt.}}
{H{Richtig!}}

**4. Bei einem DEA werden alle Endzustände zu Nichtendzuständen und umgekehrt. Was akzeptiert er jetzt?**

{r4{dieselbe Sprache}}

{r4{kein Wort}}

{r4{!genau die Wörter, die er vorher nicht akzeptiert hat}}

{h{Für jedes Wort steht der letzte Zustand fest.}}
{H{Richtig!}}

**5. Wie viele Wörter der Länge 3 gibt es über dem Alphabet {a, b}?**

Antwort: {z{8}}

{h{Für jede Stelle gibt es zwei Möglichkeiten.}}
{H{Richtig!}}

**6. Welche Wörter gehören zur Sprache Σ*?**

{r6{!alle Wörter über Σ, auch ε}}

{r6{alle Wörter über Σ außer ε}}

{r6{nur die Wörter mit einem Zeichen}}

{h{Der Stern erlaubt auch null Wiederholungen.}}
{H{Richtig!}}

::::
