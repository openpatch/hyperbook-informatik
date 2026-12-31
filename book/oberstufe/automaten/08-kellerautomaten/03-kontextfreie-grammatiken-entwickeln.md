---
title: Kontextfreie Grammatiken entwickeln
index: 3
lang: de
permaid: automaten-kontextfrei-entwickeln
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/grammatik-ableitung.js
---

# Kontextfreie Grammatiken entwickeln

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

In Kapitel 6 hast du kontextfreie Grammatiken gelesen. Jetzt schreibst du sie selbst. Dafür genügen wenige Grundmuster, die du kombinierst.

<!-- KLP QPh LK, Formale Sprachen und Automaten: entwickeln Grammatiken kontextfreier Sprachen (M), ermitteln die formale Sprache, die durch eine Grammatik erzeugt wird (A), bewerten Grammatiken (A) -->

## Vier Muster

:::snippet{#merken}
| Muster | Produktionen | erzeugt |
| --- | --- | --- |
| **Wiederholen** | A → aA \| ε | beliebig viele `a` |
| **Hintereinander** | S → AB | ein Wort aus A, danach ein Wort aus B |
| **Verschachteln** | S → aSb \| ε | gleich viele `a` und `b`, von außen nach innen |
| **Entweder oder** | S → A \| B | ein Wort aus A oder ein Wort aus B |

**Gehören zwei Zeichen zusammen, müssen sie im selben Schritt entstehen.** Das ist die wichtigste Regel. Unabhängige Teile bekommen dagegen eigene Nichtterminale.
:::

:::snippet{#beispiel}
**Gesucht:** { aⁿbⁿcᵐ | n, m ≥ 0 }

Die `a` und `b` hängen zusammen (Verschachteln), die `c` sind unabhängig (Wiederholen), und beides steht hintereinander:

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-beispiel" titel="Zwei Muster kombiniert" regeln="S → AC; A → aAb | ε; C → cC | ε" ziel="aabbc"></grammatik-ableitung>
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Doppelt so viele b**

Entwickle eine kontextfreie Grammatik für { aⁿb²ⁿ | n ≥ 0 }. Verändere dafür die Grammatik für aⁿbⁿ.
:::

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-doppelt" aendern titel="Doppelt so viele b" regeln="S → aSb | ε" tests="ε:ja; abb:ja; ab:nein; aabbbb:ja; aabb:nein; abbb:nein; bba:nein; aaabbbbbb:ja; abbabb:nein"></grammatik-ableitung>

::::collapsible{title="Tipp"}

Wie viele `b` müssen in dem Schritt entstehen, in dem ein `a` entsteht?
::::

:::protect{password="auto-8-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-doppelt-loesung" titel="Doppelt so viele b (Lösung)" regeln="S → aSbb | ε" ziel="aabbbb"></grammatik-ableitung>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Innen und außen**

a) Entwickle eine Grammatik für { aⁿbᵐcⁿ | n, m ≥ 0 }.

b) Entwickle eine Grammatik für { aⁿbᵐ | n > m ≥ 0 }.

c) Bewerte: Sind deine Grammatiken eindeutig? Begründe für b).
:::

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-innen" aendern titel="a) aⁿbᵐcⁿ" regeln="S → ε" tests="ε:ja; ac:ja; abc:ja; abbc:ja; b:ja; aabcc:ja; aac:nein; bc:nein; acb:nein; abcc:nein; aacc:ja"></grammatik-ableitung>

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-mehr" aendern titel="b) mehr a als b" regeln="S → aS | a" tests="ε:nein; a:ja; aa:ja; ab:nein; aab:ja; aaab:ja; aabb:nein; abb:nein; aaabb:ja; ba:nein"></grammatik-ableitung>

::::collapsible{title="Tipp zu a)"}

Die äußeren Zeichen gehören zusammen. Wenn alle Paare erzeugt sind, wechselst du zu einem Nichtterminal für die Mitte.
::::

::::collapsible{title="Tipp zu b)"}

Zerlege ein passendes Wort: zuerst die überzähligen `a`, danach ein Wort aus gleich vielen `a` und `b`.
::::

:::protect{password="auto-8-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-innen-loesung" titel="a) aⁿbᵐcⁿ (Lösung)" regeln="S → aSc | B; B → bB | ε" ziel="aabcc"></grammatik-ableitung>

b)

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-mehr-loesung" titel="b) mehr a als b (Lösung)" regeln="S → aS | aA; A → aAb | ε" ziel="aaab"></grammatik-ableitung>

c) Beide sind eindeutig. Bei b) entstehen zuerst **alle** überzähligen `a` mit S, das letzte davon mit S → aA. Danach entstehen nur noch Paare. Für jedes Wort steht damit fest, wie oft welche Produktion benutzt wird und in welcher Reihenfolge.

Eine mehrdeutige Lösung wäre zum Beispiel S → aSb | aS | a: Für `aaab` kann das Paar vor oder nach einem einzelnen `a` entstehen.
:::

:::snippet{#challenge}
**Knobelaufgabe: Gleich viele a und b**

a) Entwickle eine Grammatik für alle Wörter über {a, b} mit **gleich vielen** `a` und `b` in beliebiger Reihenfolge.

b) Begründe, dass deine Grammatik **nur** solche Wörter erzeugt.

c) Begründe, dass sie **alle** solchen Wörter erzeugt. Überlege dafür: Das Wort beginnt mit `a`. An welcher Stelle sind zum ersten Mal wieder gleich viele `a` und `b` gelesen?
:::

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-gleich" aendern titel="Gleich viele a und b" regeln="S → aSb | ε" tests="ε:ja; ab:ja; ba:ja; abba:ja; baab:ja; a:nein; aab:nein; babbaa:ja; aabbab:ja; bbb:nein"></grammatik-ableitung>

:::protect{password="auto-8-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<grammatik-ableitung id="automaten-kontextfrei-entwickeln-gleich-loesung" titel="Gleich viele a und b (Lösung)" regeln="S → aSbS | bSaS | ε" ziel="abba"></grammatik-ableitung>

b) Jede Produktion erzeugt gleich viele `a` und `b`: je eines oder keines.

c) Das leere Wort entsteht mit S → ε. Beginnt ein Wort mit `a`, gibt es eine erste Stelle, an der gleich viele `a` und `b` gelesen sind. Dort steht ein `b`. Das Wort hat also die Form a **u** b **v**. In u sind gleich viele `a` und `b`, in v ebenfalls. Beide sind kürzer als das ganze Wort und lassen sich auf dieselbe Weise erzeugen. Also passt S → aSbS. Für Wörter mit `b` am Anfang gilt dasselbe mit vertauschten Rollen.

Die Grammatik ist mehrdeutig. Für `abab` gibt es zwei verschiedene Ableitungsbäume.
:::

---

## Selbsttest

::::multievent

**1. Zwei Zeichen sollen immer gleich oft vorkommen. Was ist dafür nötig?**

{r1{!Sie entstehen im selben Ableitungsschritt.}}

{r1{Sie stehen nebeneinander.}}

{r1{Sie bekommen je ein eigenes Nichtterminal.}}

{h{Denk an S → aSb.}}
{H{Richtig!}}

**2. Welche Produktion setzt zwei unabhängige Teile hintereinander?**

{r2{S → aSb}}

{r2{!S → AB}}

{r2{S → ε}}

{h{Aus A und B entstehen zwei getrennte Wörter.}}
{H{Richtig!}}

**3. Welche Sprache erzeugt S → aSa oder S → B zusammen mit B → bB oder B → ε?**

{r3{!Wörter der Form aⁿbᵐaⁿ}}

{r3{Wörter der Form aⁿbⁿaⁿ}}

{r3{alle Palindrome}}

{h{Die b hängen nicht von den a ab.}}
{H{Richtig!}}

**4. Welche Wörter erzeugt S → SS oder S → ab?** (Mehrfachauswahl)

{c4{!ab}}

{c4{!ababab}}

{c4{aabb}}

{c4{ε}}

{h{Jedes fertige Wort besteht aus Stücken ab.}}
{H{Richtig!}}

**5. Woran erkennst du, dass eine Grammatik für aⁿbᵐcⁿ falsch ist, wenn sie das Wort aabbc erzeugt?**

{r5{!Sie erzeugt zu viel, denn a und c kommen verschieden oft vor.}}

{r5{Sie erzeugt zu wenig.}}

{r5{Das Wort hat ungerade Länge.}}

{h{Zähle die a und die c.}}
{H{Richtig!}}

::::
