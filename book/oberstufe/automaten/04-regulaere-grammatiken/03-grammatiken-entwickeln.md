---
title: Grammatiken entwickeln und bewerten
index: 3
lang: de
permaid: automaten-grammatik-entwickeln
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Grammatiken entwickeln und bewerten

Du sollst Regeln schreiben, die genau die gewünschten Wörter erzeugen, keines mehr und keines weniger. Woran merkst du, dass eine Regel fehlt oder eine zu viel ist?

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln Grammatiken regulärer Sprachen (M), bewerten Grammatiken (A) -->

## Nichtterminale haben eine Bedeutung

:::snippet{#merken}
**So entwickelst du eine rechtsreguläre Grammatik:**

1. Notiere Wörter, die dazugehören, und Wörter, die nicht dazugehören.
2. Gib jedem Nichtterminal eine Bedeutung: „Aus A entsteht **alles, was jetzt noch folgen darf**.“
3. Schreibe für jedes Nichtterminal auf, welche Zeichen als Nächstes erlaubt sind und wie es danach weitergeht.
4. Wo darf das Wort **aufhören**? Dort brauchst du A → ε oder eine Produktion A → a.
5. Prüfe: Lassen sich alle guten Wörter ableiten? Ist jedes schlechte Wort ausgeschlossen?
:::

:::snippet{#beispiel}
**Gesucht:** alle Wörter über {a, b} mit mindestens einem `b`.

- S bedeutet: „Es fehlt noch ein `b`.“ Also S → aS | bA. Aufhören ist nicht erlaubt.
- A bedeutet: „Ab jetzt ist alles erlaubt.“ Also A → aA | bA | ε.

<grammatik-ableitung id="automaten-grammatik-entwickeln-beispiel" form-zeigen titel="Mindestens ein b" regeln="S → aS | bA; A → aA | bA | ε" ziel="aba" woerter="3"></grammatik-ableitung>
:::

## Eine Grammatik bewerten

:::snippet{#merken}
| Kriterium | Frage |
| --- | --- |
| **Korrektheit** | Erzeugt sie **alle** gesuchten Wörter und **nur** diese? |
| **Form** | Hat sie die verlangte Form, zum Beispiel rechtsregulär? |
| **Nutzlose Regeln** | Ist jedes Nichtterminal von S aus erreichbar? Führt es irgendwann zu einem fertigen Wort? |
| **Eindeutigkeit** | Hat jedes Wort nur einen Ableitungsbaum? |
| **Verständlichkeit** | Kann man jedem Nichtterminal eine Bedeutung geben? |
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Benutzernamen**

Ein Benutzername beginnt mit einem Buchstaben (`b`). Danach folgen beliebig viele Buchstaben oder Ziffern (`z`). Die Grammatik ist noch unvollständig.

a) Welche Bedeutung hat A?

b) Ergänze die Produktionen für A.
:::

<grammatik-ableitung id="automaten-grammatik-entwickeln-namen" aendern form-zeigen titel="Benutzernamen" regeln="S → bA; A → zA" verlangt="rechtsregulaer" tests="ε:nein; b:ja; z:nein; bz:ja; bbz:ja; bzzb:ja; zb:nein; bbbb:ja"></grammatik-ableitung>

::::collapsible{title="Tipp 1: Wo ist Schluss?"}

Mit A → zA allein endet keine Ableitung. Welche Produktion lässt A verschwinden?
::::

::::collapsible{title="Tipp 2: Was darf noch kommen?"}

Nach dem ersten Buchstaben ist auch ein weiterer Buchstabe erlaubt.
::::

:::protect{password="auto-4-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) A bedeutet: „Der erste Buchstabe steht schon da, jetzt darf alles Weitere folgen.“

<grammatik-ableitung id="automaten-grammatik-entwickeln-namen-loesung" titel="Benutzernamen (Lösung)" regeln="S → bA; A → bA | zA | ε" verlangt="rechtsregulaer" ziel="bzb"></grammatik-ableitung>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Smileys**

Smileys aus den Zeichen `:`, `-`, `)` und `(` sollen erkannt werden. Erlaubt sind: ein Doppelpunkt, dann beliebig viele Striche als Nase (auch keiner), dann **ein** Mund `)` oder `(`, der beliebig oft wiederholt werden darf. Beispiele: `:)`, `:-(`, `:--)))`. Die Münder in einem Smiley sind alle gleich.

a) Entwickle eine rechtsreguläre Grammatik.

b) Bewerte sie mit der Tabelle: Gibt es nutzlose Regeln? Hat jedes Wort nur eine Ableitung?
:::

<grammatik-ableitung id="automaten-grammatik-entwickeln-smiley" aendern form-zeigen titel="Smileys" regeln="S → :" verlangt="rechtsregulaer" woerter="4" tests="ε:nein; ::nein; :):ja; :-(:ja; :--))):ja; :(((:ja; -):nein; :-:nein; :)(:nein; ::):nein; :)-:nein"></grammatik-ableitung>

::::collapsible{title="Tipp 1: Drei Abschnitte"}

S erzeugt den Doppelpunkt. Danach kommen ein Nichtterminal für die Nase und je eines für den fröhlichen und den traurigen Mund.
::::

::::collapsible{title="Tipp 2: Der Wechsel zum Mund"}

Aus der Nase N entsteht entweder ein weiterer Strich oder der **erste** Mund: N → -N | )F | (T. Wie geht es bei F und T weiter?
::::

:::protect{password="auto-4-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<grammatik-ableitung id="automaten-grammatik-entwickeln-smiley-loesung" titel="Smileys (Lösung)" regeln="S → :N; N → -N | )F | (T; F → )F | ε; T → (T | ε" verlangt="rechtsregulaer" ziel=":-))" woerter="4"></grammatik-ableitung>

b) Alle vier Nichtterminale sind von S aus erreichbar und führen zu fertigen Wörtern, nichts ist nutzlos. In jedem Schritt bestimmt das nächste Zeichen eindeutig die Produktion. Also hat jedes Wort genau eine Ableitung.
:::

:::snippet{#challenge}
**Knobelaufgabe: Ein Gutachten**

Zwei Vorschläge für die Sprache „Wörter über {a, b} mit **gerader** Länge“:

- **G₁:** S → aA | bA | ε, A → aS | bS
- **G₂:** S → aS | bS | aA | ε, A → aS | bS, C → aC

a) Prüfe beide auf Korrektheit. Widerlege die falsche mit einem Wort und seiner Ableitung.

b) Suche nutzlose Produktionen. Begründe, warum sie nichts beitragen.

c) Schreibe ein kurzes Gutachten mit einer Empfehlung.

d) Entwickle eine **linksreguläre** Grammatik für dieselbe Sprache. Was fällt dir auf?
:::

<grammatik-ableitung id="automaten-grammatik-entwickeln-gutachten-1" form-zeigen titel="Vorschlag G₁" regeln="S → aA | bA | ε; A → aS | bS" woerter="4"></grammatik-ableitung>

<grammatik-ableitung id="automaten-grammatik-entwickeln-gutachten-2" form-zeigen titel="Vorschlag G₂" regeln="S → aS | bS | aA | ε; A → aS | bS; C → aC" woerter="3"></grammatik-ableitung>

:::protect{password="auto-4-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) G₁ ist korrekt: S bedeutet „bisher gerade viele Zeichen“, A „bisher ungerade viele“. Jeder Schritt mit einem Zeichen wechselt zwischen beiden, und nur S darf verschwinden.

G₂ ist falsch. Sie erzeugt zum Beispiel `a`: S ⇒ aS ⇒ a. Tatsächlich erzeugt sie **alle** Wörter über {a, b}, also zu viel.

b) In G₂ ist C von S aus nicht erreichbar. Außerdem führt C → aC nie zu einem fertigen Wort. Die Produktion ist doppelt nutzlos.

c) Empfehlung für G₁: korrekt, rechtsregulär, ohne nutzlose Regeln, eindeutig, und jedes Nichtterminal hat eine klare Bedeutung.

d) S → Aa | Ab | ε, A → Sa | Sb. Es sind dieselben Regeln mit vertauschter Reihenfolge. Das klappt hier, weil „gerade Länge“ vorwärts und rückwärts gelesen dieselbe Eigenschaft ist.

<grammatik-ableitung id="automaten-grammatik-entwickeln-gutachten-links" form-zeigen titel="Linksregulär" regeln="S → Aa | Ab | ε; A → Sa | Sb" ziel="abba"></grammatik-ableitung>
:::

---

## Selbsttest

::::multievent

**1. Was bedeutet ein Nichtterminal in einer rechtsregulären Grammatik am besten?**

{r1{!was jetzt noch folgen darf}}

{r1{was schon erzeugt wurde}}

{r1{wie lang das Wort ist}}

{h{Das Nichtterminal steht am rechten Ende und wird noch ersetzt.}}
{H{Richtig!}}

**2. Eine Grammatik erzeugt alle gesuchten Wörter und zusätzlich zwei falsche. Ist sie korrekt?**

{r2{ja}}

{r2{!nein}}

{h{Es dürfen genau die gesuchten Wörter sein.}}
{H{Richtig!}}

**3. Wann ist ein Nichtterminal nutzlos?** (Mehrfachauswahl)

{c3{!wenn es von S aus nicht erreichbar ist}}

{c3{!wenn aus ihm nie ein fertiges Wort entsteht}}

{c3{wenn es nur eine Produktion hat}}

{c3{wenn es eine ε-Produktion hat}}

{h{Ein nutzloses Nichtterminal kann man streichen, ohne dass sich die Sprache ändert.}}
{H{Richtig!}}

**4. Welche Produktionen erzeugen genau die Wörter aus beliebig vielen a, auch keinem?**

{r4{!S → aS und S → ε}}

{r4{S → aS und S → a}}

{r4{S → aS}}

{h{Achte auf das leere Wort.}}
{H{Richtig!}}

**5. Zu S → aS und S → bA fehlen noch die Produktionen für A. Gesucht sind Wörter mit genau einem b, das ganz am Ende steht. Welche Produktion passt?**

{r5{A → bA}}

{r5{!A → ε}}

{r5{A → aA}}

{h{Nach dem b darf nichts mehr kommen.}}
{H{Richtig!}}

::::
