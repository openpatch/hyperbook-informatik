---
title: Rückblick
index: 3
lang: de
permaid: automaten-zusammenhang-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Rückblick

Automat und Grammatik sind zwei Sprachen für denselben Gedanken. Hier übst du das Übersetzen an Aufgaben, die mehrere Kapitel verbinden.

## Das kann ich jetzt

- [ ] Ich kann einen DEA oder NEA in eine rechtsreguläre Grammatik übersetzen. ([5.1](./01-vom-automaten-zur-grammatik))
- [ ] Ich kann eine rechtsreguläre Grammatik in einen NEA übersetzen. ([5.2](./02-von-der-grammatik-zum-automaten))
- [ ] Ich kann am Beispiel erklären, wie Weg und Ableitung zusammenhängen. ([5.1](./01-vom-automaten-zur-grammatik))
- [ ] Ich kann begründen, warum beide dieselben Sprachen beschreiben. ([5.2](./02-von-der-grammatik-zum-automaten))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Wer gehört zu wem?**

Drei Grammatiken und ein Automat: Welche Grammatik erzeugt genau die Sprache des Automaten? Begründe auch, warum die beiden anderen nicht passen.

- **G₁:** S → aS | bA, A → bA | ε
- **G₂:** S → aS | bA, A → aA | ε
- **G₃:** S → aA | bA, A → aA | ε
:::

<automat-labor id="automaten-zusammenhang-rueckblick-zuordnen" typ="nea" fest titel="Der Automat" alphabet="ab" zustaende=">S A*" uebergaenge="S a S; S b A; A a A" nur="diagramm"></automat-labor>

:::protect{password="auto-5-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**G₂** passt: Jeder Pfeil entspricht genau einer Produktion, und A → ε gehört zum Endzustand A.

G₁ erzeugt zum Beispiel `bb`, das der Automat nicht akzeptiert. G₃ erzeugt `a`, das der Automat ebenfalls nicht akzeptiert.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Die Parkschranke**

Eine Parkschranke protokolliert: `r` (Auto fährt rein), `h` (Schranke hoch), `z` (Schranke zu). Ein gültiges Protokoll besteht aus beliebig vielen Durchgängen `hrz`. Während die Schranke oben ist, dürfen auch mehrere Autos hineinfahren, mindestens eines muss es sein.

a) Entwickle eine rechtsreguläre Grammatik.

b) Übersetze sie in einen NEA.

c) Erkläre an `hrrz` den Zusammenhang zwischen Ableitung und Weg.
:::

<grammatik-ableitung id="automaten-zusammenhang-rueckblick-schranke-g" aendern form-zeigen titel="a) Deine Grammatik" regeln="S → hA" verlangt="rechtsregulaer" tests="ε:ja; hrz:ja; hrrz:ja; hz:nein; hrzhrz:ja; hr:nein; rhz:nein; hrzh:nein"></grammatik-ableitung>

<automat-labor id="automaten-zusammenhang-rueckblick-schranke-a" typ="nea" titel="b) Dein NEA" alphabet="hrz" zustaende=">S" tests="ε:ja; hrz:ja; hrrz:ja; hz:nein; hrzhrz:ja; hr:nein; rhz:nein; hrzh:nein"></automat-labor>

::::collapsible{title="Tipp"}

S: „Schranke ist zu.“ A: „Schranke ist oben, noch kein Auto.“ B: „Schranke ist oben, mindestens ein Auto war da.“
::::

:::protect{password="auto-5-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<grammatik-ableitung id="automaten-zusammenhang-rueckblick-schranke-g-loesung" titel="a) Grammatik" regeln="S → hA | ε; A → rB; B → rB | zS" verlangt="rechtsregulaer" ziel="hrrz"></grammatik-ableitung>

<automat-labor id="automaten-zusammenhang-rueckblick-schranke-a-loesung" typ="nea" fest titel="b) NEA" alphabet="hrz" zustaende=">S*@0,0 A@170,0 B@85,130" uebergaenge="S h A; A r B; B r B; B z S" nur="diagramm tabelle"></automat-labor>

c) Ableitung: S ⇒ hA ⇒ hrB ⇒ hrrB ⇒ hrrzS ⇒ hrrz. Weg: S –h→ A –r→ B –r→ B –z→ S. Nach jedem Schritt steht das Nichtterminal für den aktuellen Zustand. S → ε entspricht dem Endzustand S.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Alles außer**

Gegeben ist die rechtsreguläre Grammatik S → aS | bA | ε, A → bA | ε.

Gesucht ist eine rechtsreguläre Grammatik für alle **anderen** Wörter über {a, b}, also für die Wörter, die diese Grammatik **nicht** erzeugt.

Beschreibe zuerst deinen Weg: Warum hilft hier der Umweg über einen DEA, nicht aber über einen NEA?
:::

<grammatik-ableitung id="automaten-zusammenhang-rueckblick-anders" aendern form-zeigen titel="Alle anderen Wörter" regeln="S → aS | bA | ε; A → bA | ε" verlangt="rechtsregulaer" tests="ε:nein; a:nein; b:nein; ab:nein; ba:ja; aba:ja; abb:nein; abab:ja; bba:ja; baa:ja"></grammatik-ableitung>

::::collapsible{title="Tipp"}

In einem DEA landet jedes Wort in genau einem Zustand. Was passiert mit der Sprache, wenn du dort End- und Nichtendzustände vertauschst?
::::

:::protect{password="auto-5-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Die Grammatik erzeugt { aⁿbᵐ | n, m ≥ 0 }. Der DEA dazu hat die Zustände S (nur `a`), A (nach den `a` nur `b`) und F (nach einem `b` kam ein `a`). S und A sind Endzustände. Vertauscht man End- und Nichtendzustände, ist nur noch F Endzustand:

<grammatik-ableitung id="automaten-zusammenhang-rueckblick-anders-loesung" titel="Alle anderen Wörter (Lösung)" regeln="S → aS | bA; A → bA | aF; F → aF | bF | ε" verlangt="rechtsregulaer" ziel="aba"></grammatik-ableitung>

Bei einem NEA klappt das Vertauschen nicht: Ein Wort kann dort gleichzeitig zu einem End- und zu einem Nichtendzustand führen. Es wäre dann vorher **und** nachher akzeptiert.
:::

---

## Selbsttest

::::multievent

**1. Was entspricht einem Ableitungsschritt mit A → aB im Automaten?**

{r1{!ein Übergang}}

{r1{ein Zustand}}

{r1{ein Endzustand}}

{h{Es wird ein Zeichen verarbeitet.}}
{H{Richtig!}}

**2. Ein Automat akzeptiert ε. Welche Produktion hat die Grammatik nach dem Verfahren sicher?**

{r2{!S → ε}}

{r2{S → S}}

{r2{A → ε für jedes Nichtterminal A}}

{h{ε wird akzeptiert, wenn der Startzustand Endzustand ist.}}
{H{Richtig!}}

**3. Wie heißt das zusätzliche Element, das bei Produktionen der Form A → a nötig wird?**

{r3{ein Fangzustand}}

{r3{!ein zusätzlicher Endzustand}}

{r3{ein zweites Startsymbol}}

{h{Dort endet das Wort erfolgreich.}}
{H{Richtig!}}

**4. Eine Sprache lässt sich mit einer linksregulären Grammatik beschreiben. Was folgt?** (Mehrfachauswahl)

{c4{!Es gibt auch einen DEA für sie.}}

{c4{!Es gibt auch eine rechtsreguläre Grammatik für sie.}}

{c4{Sie hat nur endlich viele Wörter.}}

{h{Alle regulären Beschreibungen sind gleich mächtig.}}
{H{Richtig!}}

**5. Ein Weg liest 5 Zeichen und endet in einem Endzustand. Wie viele Schritte hat die Ableitung nach dem Verfahren?**

Antwort: {z{6}}

{h{Ein Schritt je Zeichen und einer zum Schluss.}}
{H{Richtig!}}

::::
