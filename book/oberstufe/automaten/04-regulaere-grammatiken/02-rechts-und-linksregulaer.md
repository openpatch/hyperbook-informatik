---
title: Rechts- und linksregulär
index: 2
lang: de
permaid: automaten-rechts-links
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Rechts- und linksregulär

In der Grammatik S → aS | bA, A → bA | ε wachsen die Wörter immer am selben Ende. Das ist kein Zufall. Grammatiken mit dieser einfachen Form haben einen eigenen Namen und, wie sich in Kapitel 5 zeigt, eine besondere Eigenschaft.

<!-- KLP QPh, Formale Sprachen und Automaten: links- und rechtsreguläre Grammatiken, Epsilon-Produktionen; entwickeln Grammatiken regulärer Sprachen (M) -->

## Zwei erlaubte Formen

:::snippet{#definition}
Eine Grammatik heißt **rechtsregulär**, wenn jede Produktion eine dieser Formen hat:

- A → aB
- A → a
- A → ε

Sie heißt **linksregulär**, wenn jede Produktion eine dieser Formen hat:

- A → Ba
- A → a
- A → ε

Dabei steht a für irgendein Terminal, und A und B stehen für irgendwelche Nichtterminale. A und B dürfen gleich sein. Eine :t[reguläre Grammatik]{#regulaere-grammatik} ist rechtsregulär **oder** linksregulär.
:::

:::snippet{#merken}
- In einer regulären Grammatik gibt es während der Ableitung **höchstens ein** Nichtterminal. Es steht bei rechtsregulären Grammatiken immer **ganz rechts**, bei linksregulären **ganz links**.
- Rechtsreguläre Grammatiken bauen ein Wort von **vorn nach hinten**, linksreguläre von **hinten nach vorn**.
- **Mischen ist nicht erlaubt.** Kommen A → aB und A → Ba in derselben Grammatik vor, ist sie nicht regulär.
:::

:::alert{info}
Manche Bücher erlauben ε nur beim Startsymbol. In diesem Lernpfad sind ε-Produktionen bei **jedem** Nichtterminal erlaubt. Die Menge der beschreibbaren Sprachen ist in beiden Fällen dieselbe.
:::

:::snippet{#aufgabe}
**Erst vorhersagen:** Beide Grammatiken erzeugen dieselbe Sprache. In welcher Reihenfolge entstehen die Zeichen von `aab`? Leite das Wort in beiden ab und vergleiche die Bäume.
:::

<grammatik-ableitung id="automaten-rechts-links-rechts" form-zeigen titel="Rechtsregulär" regeln="S → aS | b" ziel="aab"></grammatik-ableitung>

<grammatik-ableitung id="automaten-rechts-links-links" form-zeigen titel="Linksregulär" regeln="S → Ab; A → Aa | ε" ziel="aab"></grammatik-ableitung>

::::collapsible{title="Auflösung"}

Rechtsregulär: S ⇒ aS ⇒ aaS ⇒ aab. Das `b` kommt **zuletzt**. Der Baum wächst nach rechts unten.

Linksregulär: S ⇒ Ab ⇒ Aab ⇒ Aaab ⇒ aab. Das `b` kommt **zuerst**. Der Baum wächst nach links unten.
::::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Einordnen**

Entscheide für jede Grammatik: rechtsregulär, linksregulär, beides oder keins davon? Nenne bei „keins“ eine Produktion, die stört.

1. S → 0S | 1S | 0
2. S → A1, A → A0 | ε
3. S → aSb | ε
4. S → a | b | ε
5. S → aA, A → Sb | b
6. S → aaS | b
:::

::textinput{id="automaten-rechts-links-einordnen" placeholder="1. … 2. … 3. … 4. … 5. … 6. …" height="120px"}

::::collapsible{title="Tipp"}

Prüfe jede rechte Seite einzeln: Wie viele Terminale stehen dort? Wo steht das Nichtterminal? Bei 5 sind die einzelnen Regeln in Ordnung. Sind sie es auch zusammen?
::::

:::protect{password="auto-4-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. **rechtsregulär**
2. **linksregulär**
3. **keins:** In S → aSb steht das Nichtterminal in der Mitte.
4. **beides:** Es gibt nur Produktionen der Formen A → a und A → ε.
5. **keins:** S → aA ist nur rechtsregulär erlaubt, A → Sb nur linksregulär. Zusammen passt keine der beiden Formen.
6. **keins** nach unserer Definition: S → aaS hat zwei Terminale. Man kann die Regel aber leicht zerlegen: S → aA, A → aS. Dann ist die Grammatik rechtsregulär.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Von rechts nach links**

Die Grammatik S → aS | bS | aA, A → b ist rechtsregulär.

a) Ermittle ihre Sprache.

b) Entwickle eine **linksreguläre** Grammatik für dieselbe Sprache. Beginne mit dem **letzten** Zeichen.

c) Prüfe deine Grammatik.
:::

<grammatik-ableitung id="automaten-rechts-links-umbau" aendern form-zeigen titel="Linksregulär für dieselbe Sprache" regeln="S → aS | bS | aA; A → b" verlangt="linksregulaer" tests="ε:nein; ab:ja; b:nein; aab:ja; bab:ja; aba:nein; abab:ja; abb:nein; ba:nein"></grammatik-ableitung>

:::alert{info}
Die Testwörter stimmen schon am Anfang, denn die Ausgangsgrammatik ist ja richtig. Geprüft wird hier zusätzlich die **Form**: Sie soll linksregulär werden, ohne dass ein Testwort falsch wird.
:::

::::collapsible{title="Tipp 1: Das Ende steht fest"}

Jedes Wort endet auf `ab`. Die erste Regel erzeugt das `b`: S → A**b**. Was muss A als Nächstes erzeugen?
::::

::::collapsible{title="Tipp 2: Der beliebige Anfang"}

Vor `ab` steht irgendein Wort. Dafür brauchst du ein drittes Nichtterminal C mit einer ε-Produktion.
::::

:::protect{password="auto-4-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Alle Wörter über {a, b}, die auf `ab` enden.

b)

<grammatik-ableitung id="automaten-rechts-links-umbau-loesung" form-zeigen titel="Linksreguläre Lösung" regeln="S → Ab; A → Ca; C → Ca | Cb | ε" verlangt="linksregulaer" ziel="bab"></grammatik-ableitung>
:::

:::snippet{#challenge}
**Knobelaufgabe: Warum Mischen verboten ist**

Die folgende Grammatik mischt eine rechtsreguläre und eine linksreguläre Regel.

a) Leite drei verschiedene Wörter ab.

b) Ermittle die Sprache.

c) Versuche, einen endlichen Automaten für diese Sprache zu entwerfen. Was müsste er sich merken?
:::

<grammatik-ableitung id="automaten-rechts-links-gemischt" form-zeigen titel="Gemischt" regeln="S → aB | ε; B → Sb" woerter="6"></grammatik-ableitung>

::::collapsible{title="Tipp zu b)"}

Setze zwei Schritte zusammen: S ⇒ aB ⇒ aSb. Was passiert in jeder solchen Runde links und rechts?
::::

:::protect{password="auto-4-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel ε, `ab` und `aabb`.

b) L(G) = { aⁿbⁿ | n ≥ 0 }: Auf beliebig viele `a` folgen **genau gleich viele** `b`.

c) Der Automat müsste sich merken, **wie viele** `a` er gelesen hat. Diese Zahl kann beliebig groß werden, die Anzahl seiner Zustände aber nicht. In [Kapitel 6](../06-grenzen-und-kontextfreie-grammatiken) wird daraus ein Beweis: Diese Sprache ist nicht regulär.
:::

---

## Selbsttest

::::multievent

**1. Welche Produktion ist in einer rechtsregulären Grammatik erlaubt?**

{r1{!A → bC}}

{r1{A → Cb}}

{r1{A → bCb}}

{h{Das Nichtterminal steht ganz rechts.}}
{H{Richtig!}}

**2. Welche Produktionen sind sowohl rechts- als auch linksregulär erlaubt?** (Mehrfachauswahl)

{c2{!A → a}}

{c2{!A → ε}}

{c2{A → aA}}

{c2{A → Aa}}

{h{Ohne Nichtterminal rechts ist es egal.}}
{H{Richtig!}}

**3. Eine Grammatik enthält S → aA und A → Ab. Was gilt?**

{r3{Sie ist rechtsregulär.}}

{r3{Sie ist linksregulär.}}

{r3{!Sie ist nicht regulär.}}

{h{Mischen ist nicht erlaubt.}}
{H{Richtig!}}

**4. Wie viele Nichtterminale stehen höchstens gleichzeitig in einer Satzform einer regulären Grammatik?**

Antwort: {z{1}}

{h{Jede rechte Seite enthält höchstens eines.}}
{H{Richtig!}}

**5. In welcher Reihenfolge entsteht ein Wort bei einer linksregulären Grammatik?**

{r5{von vorn nach hinten}}

{r5{!von hinten nach vorn}}

{r5{von der Mitte nach außen}}

{h{Das Nichtterminal steht links, neue Zeichen kommen direkt rechts daneben.}}
{H{Richtig!}}

**6. Wie zerlegst du S → abS in erlaubte rechtsreguläre Produktionen?**

{r6{!S → aB und B → bS}}

{r6{S → a und S → bS}}

{r6{S → aS und S → bS}}

{h{Zwischen a und b darf nichts anderes möglich sein.}}
{H{Richtig!}}

::::
