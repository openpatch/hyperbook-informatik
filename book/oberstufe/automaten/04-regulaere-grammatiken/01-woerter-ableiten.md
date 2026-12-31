---
title: Wörter ableiten
index: 1
lang: de
permaid: automaten-ableiten
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Wörter ableiten

„Der Hund sieht die Katze“ ist ein richtiger Satz. „Hund die sieht der“ ist keiner. Offenbar kennst du Regeln, nach denen Sätze gebaut werden. Lassen sich solche Regeln so genau aufschreiben, dass auch ein Computer damit arbeiten kann?

<!-- KLP QPh, Formale Sprachen und Automaten: ermitteln die formale Sprache, die durch eine Grammatik erzeugt wird (A) -->

## Sätze nach Regeln bauen

:::snippet{#aufgabe}
Beginne bei `<Satz>` und wende Regeln an, bis keine spitzen Klammern mehr übrig sind.

a) Erzeuge `der Hund sieht der Hase`.

b) **Erst vorhersagen:** Wie viele verschiedene Sätze kann diese Grammatik bilden?
:::

<grammatik-ableitung id="automaten-ableiten-satz" titel="Kleine Sätze" regeln="<Satz> → <Gruppe>_<Verb>_<Gruppe>; <Gruppe> → <Artikel>_<Nomen>; <Artikel> → der; <Nomen> → Hund | Hase | Frosch; <Verb> → sieht | jagt" ziel="der Hund sieht der Hase"></grammatik-ableitung>

::::collapsible{title="Auflösung"}

Es gibt 3 Nomen am Anfang, 2 Verben und 3 Nomen am Ende, also 3 · 2 · 3 = **18** Sätze.

„der Hund sieht der Hase“ ist kein gutes Deutsch. Es müsste „den Hasen“ heißen. Die Grammatik kennt aber nur ihre eigenen Regeln. Ob ein Wort zur Sprache gehört, entscheiden allein diese Regeln und nicht unser Sprachgefühl.
::::

## Die genaue Beschreibung

:::snippet{#definition}
Eine :t[Grammatik]{#grammatik} ist ein 4-Tupel **G = (N, T, P, S)** mit

- **N**: endliche Menge der **Nichtterminale**. Sie müssen noch ersetzt werden. Wir schreiben sie als Großbuchstaben.
- **T**: endliche Menge der **Terminale**. Aus ihnen bestehen die fertigen Wörter. N und T haben kein gemeinsames Element.
- **P**: endliche Menge der **Produktionen**, also der Ersetzungsregeln
- **S** ∈ N: das **Startsymbol**

In diesem Lernpfad steht links in jeder Produktion **genau ein Nichtterminal**.
:::

:::snippet{#definition}
Ein **Ableitungsschritt** ersetzt ein Nichtterminal durch die rechte Seite einer passenden Produktion. Man schreibt dafür **⇒**. Eine :t[Ableitung]{#ableitung} ist eine Folge solcher Schritte, die bei S beginnt.

Die **Sprache L(G)** ist die Menge aller Wörter **nur aus Terminalen**, die man aus S ableiten kann.
:::

:::snippet{#beispiel}
G = ({S, A}, {a, b}, P, S) mit P = { S → aS, S → bA, A → bA, A → ε }

Haben mehrere Produktionen dieselbe linke Seite, fasst man sie mit `|` zusammen: S → aS | bA und A → bA | ε. Der Strich bedeutet „oder“.

Eine Ableitung von `aabb`: S ⇒ aS ⇒ aaS ⇒ aabA ⇒ aabbA ⇒ aabb

Im letzten Schritt wurde A → ε benutzt. Das A verschwindet dabei. Eine solche Produktion heißt **ε-Produktion**.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Ableiten**

Nimm die Grammatik aus dem Beispiel.

a) Leite `aabb` ab und vergleiche mit der Ableitung oben.

b) Leite `b` und `abbb` ab. Notiere beide Ableitungen.

c) Versuche, `ba` abzuleiten. Woran scheitert es?
:::

<grammatik-ableitung id="automaten-ableiten-basis" titel="Ableiten" regeln="S → aS | bA; A → bA | ε" ziel="aabb"></grammatik-ableitung>

::::collapsible{title="Tipp zu a)"}

Lies das Zielwort von links nach rechts. Beginnt der Rest mit `a`, hilft nur S → aS.
::::

::::collapsible{title="Tipp zu c)"}

Welche Produktionen erzeugen ein `a`? Welches Nichtterminal brauchen sie dafür? Bekommst du es nach dem ersten `b` zurück?
::::

:::protect{password="auto-4-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) S ⇒ bA ⇒ b und S ⇒ aS ⇒ abA ⇒ abbA ⇒ abbbA ⇒ abbb

c) Ein `a` entsteht nur aus S. Sobald ein `b` erzeugt ist, gibt es nur noch A, und A liefert nur `b` oder ε. Also kann nach einem `b` nie ein `a` stehen.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Welche Sprache?**

a) Gib alle Wörter der Länge höchstens 4 an, die sich aus S ableiten lassen. Prüfe danach mit dem Knopf.

b) Beschreibe L(G) in Worten **und** als Menge.

c) Begründe, dass es kein Wort ungerader Länge gibt.
:::

<grammatik-ableitung id="automaten-ableiten-standard" titel="Welche Sprache?" regeln="S → aB; B → bS | b" woerter="4"></grammatik-ableitung>

::textinput{id="automaten-ableiten-standard-text" placeholder="a) … b) In Worten: … Als Menge: … c) …" height="120px"}

::::collapsible{title="Tipp zu b)"}

Setze die beiden Schritte S ⇒ aB ⇒ abS zusammen. Was ist nach einer solchen Runde vorn dazugekommen?
::::

:::protect{password="auto-4-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `ab` und `abab`

b) L(G) besteht aus allen Wörtern, in denen `ab` ein- oder mehrmals hintereinander steht: L(G) = { (ab)ⁿ | n ≥ 1 }.

c) Jedes `a` entsteht mit S → aB. Das B muss danach ersetzt werden, und beide Produktionen von B liefern genau ein `b`. Also gibt es zu jedem `a` genau ein `b`, und die Länge ist gerade.
:::

:::snippet{#challenge}
**Knobelaufgabe: Wie viele Schritte?**

a) Wie viele Ableitungsschritte braucht ein Wort der Länge n in der Grammatik S → aS | bS | ε? Und in S → aS | bS | a | b? Begründe.

b) Erfinde eine Grammatik, in der ein bestimmtes Wort **zwei verschiedene** Ableitungsbäume hat. Eine Regel wie S → SS kann helfen.

c) Erfinde eine Grammatik mit mindestens drei Produktionen, deren Sprache **leer** ist. Woran erkennst du das an den Regeln?
:::

<grammatik-ableitung id="automaten-ableiten-knobel" aendern titel="Deine Grammatik" regeln="S → aS | bS | ε" woerter="3"></grammatik-ableitung>

:::protect{password="auto-4-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In S → aS | bS | ε erzeugt jeder Schritt ein Zeichen, der letzte entfernt das S: **n + 1** Schritte. In S → aS | bS | a | b erzeugt auch der letzte Schritt ein Zeichen: **n** Schritte, für n ≥ 1.

b) Zum Beispiel S → SS | a mit dem Wort `aaa`: Im ersten Schritt entsteht SS. Danach kann entweder das linke oder das rechte S zu SS werden. Die Bäume sehen verschieden aus.

c) Zum Beispiel S → aS, S → bA, A → aS. Keine Produktion führt je zu einem Wort ohne Nichtterminal. Man erkennt es daran, dass **jede** rechte Seite ein Nichtterminal enthält.
:::

---

## Selbsttest

::::multievent

**1. Was sind Terminale?**

{r1{!Zeichen, aus denen die fertigen Wörter bestehen}}

{r1{Zeichen, die noch ersetzt werden müssen}}

{r1{die Regeln der Grammatik}}

{h{Terminal heißt: Hier ist Schluss.}}
{H{Richtig!}}

**2. Welche Wörter gehören zu L(G)?**

{r2{alle Zeichenfolgen, die in einer Ableitung vorkommen}}

{r2{!alle ableitbaren Wörter, die nur aus Terminalen bestehen}}

{r2{alle rechten Seiten der Produktionen}}

{h{aaS kommt in einer Ableitung vor. Ist es ein fertiges Wort?}}
{H{Richtig!}}

**3. Gegeben sind S → aS und S → b. Welches Wort lässt sich ableiten?**

{r3{!aab}}

{r3{aa}}

{r3{ba}}

{h{Jede Ableitung endet mit S → b.}}
{H{Richtig!}}

**4. Was bewirkt eine ε-Produktion wie A → ε?**

{r4{Sie schreibt den Buchstaben ε in das Wort.}}

{r4{!Das A verschwindet.}}

{r4{Sie macht die Ableitung ungültig.}}

{h{ε ist das leere Wort.}}
{H{Richtig!}}

**5. Gegeben sind S → aA, A → bA und A → ε. Wie viele Schritte braucht die Ableitung von abb?**

Antwort: {z{4}}

{h{Zähle auch den letzten Schritt mit ε.}}
{H{Richtig!}}

**6. Was steht in diesem Lernpfad links vom Pfeil?**

{r6{!genau ein Nichtterminal}}

{r6{genau ein Terminal}}

{r6{ein beliebiges Wort}}

{h{Sieh dir die Definition der Grammatik an.}}
{H{Richtig!}}

::::
