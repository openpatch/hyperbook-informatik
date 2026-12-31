---
title: Automaten entwerfen
index: 2
lang: de
permaid: automaten-entwerfen
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Automaten entwerfen

Du sollst einen Automaten bauen, der alle Wörter mit einer bestimmten Eigenschaft akzeptiert. Einfach loszeichnen führt oft zu einem Gewirr aus Pfeilen. Mit der richtigen Frage geht es geordnet: **Was muss ich mir merken?**

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M) -->

## Ein Rezept

:::snippet{#merken}
**In fünf Schritten zum Automaten**

1. **Beispiele:** Notiere mindestens drei Wörter, die dazugehören, und drei, die nicht dazugehören. Denk an ε.
2. **Zustände:** Was muss ich vom bisher Gelesenen wissen, um am Ende entscheiden zu können? Jede Möglichkeit wird ein Zustand.
3. **Übergänge:** Gehe jeden Zustand mit jedem Zeichen durch.
4. **Endzustände:** Bei welchen Zuständen lautet die Antwort „ja“, wenn das Wort jetzt endet?
5. **Prüfen:** Teste deine Beispiele und begründe die Bedeutung jedes Zustands.
:::

:::snippet{#beispiel}
**Gesucht:** ein DEA für alle Wörter über {a, b}, die `aa` enthalten.

1. Dazu gehören `aa`, `baab`, `aaa`. Nicht dazu gehören ε, `aba`, `bbb`.
2. Merken muss man sich: Wie viele `a` standen **direkt am Ende** hintereinander, und war `aa` schon da? Das ergibt drei Zustände: „zuletzt kein a“, „zuletzt genau ein a“, „aa kam schon vor“.
3. Ein `b` wirft den Zustand „ein a“ zurück auf „kein a“. Ist `aa` einmal gefunden, bleibt es dabei.
4. Endzustand ist nur „aa kam schon vor“.

<automat-labor id="automaten-entwerfen-beispiel" fest titel="Wörter, die aa enthalten" alphabet="ab" zustaende=">z0 z1 z2*" uebergaenge="z0 b z0; z0 a z1; z1 b z0; z1 a z2; z2 ab z2" nur="diagramm tabelle lauf"></automat-labor>
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Endet auf ab**

Der Automat soll alle Wörter über {a, b} akzeptieren, die auf `ab` **enden**. Die Zustände stehen schon fest:

- z₀: Es gibt noch keinen Anfang von `ab` am Ende.
- z₁: Das letzte Zeichen war `a`.
- z₂: Die letzten beiden Zeichen waren `ab`.

Ergänze die fehlenden Übergänge und den Endzustand.
:::

<automat-labor id="automaten-entwerfen-basis" titel="Endet auf ab" alphabet="ab" zustaende=">z0 z1 z2" uebergaenge="z0 a z1; z0 b z0; z1 b z2" tests="ε:nein; ab:ja; aab:ja; abab:ja; aba:nein; abb:nein; bbab:ja; abaab:ja; ba:nein"></automat-labor>

::::collapsible{title="Tipp 1: Lies die Bedeutung"}

Du bist in z₂ und liest ein `a`. Was war dann das letzte Zeichen? Welcher Zustand hat genau diese Bedeutung?
::::

::::collapsible{title="Tipp 2: Alle Lücken"}

Es fehlen drei Übergänge: z₁ mit `a`, z₂ mit `a` und z₂ mit `b`. Keiner davon führt in einen neuen Zustand.
::::

:::protect{password="auto-2-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-entwerfen-basis-loesung" fest titel="Endet auf ab (Lösung)" alphabet="ab" zustaende=">z0 z1 z2*" uebergaenge="z0 a z1; z0 b z0; z1 b z2; z1 a z1; z2 a z1; z2 b z0" nur="diagramm tabelle"></automat-labor>

Der Unterschied zu „enthält `ab`“: Hier ist z₂ kein Ziel, in dem man bleibt. Jedes weitere Zeichen verändert das Ende des Wortes.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Preise prüfen**

Ein Kassenprogramm soll Preise wie `12,50` erkennen. Damit das Alphabet klein bleibt, steht `z` für eine beliebige Ziffer und `k` für das Komma. Erlaubt sind: mindestens eine Ziffer, dann ein Komma, dann **genau zwei** Ziffern.

a) Arbeite die fünf Schritte des Rezepts ab.

b) Dein Automat ist ein vollständiger DEA. Was bedeutet der Fangzustand?

c) Der Automat akzeptiert auch `007,50`. Welche Regel würdest du ergänzen, und warum reicht das Zeichen `z` dafür nicht mehr aus?
:::

<automat-labor id="automaten-entwerfen-preise" titel="Preise prüfen" alphabet="zk" zustaende=">z0" tests="ε:nein; zz:nein; zkzz:ja; zzkzz:ja; kzz:nein; zkz:nein; zkzzz:nein; zkkzz:nein; zkzzk:nein; zzzzkzz:ja"></automat-labor>

::::collapsible{title="Tipp 1: Welche Teile hat ein Preis?"}

Lies `12,50` langsam von links nach rechts. Nach jedem Zeichen ändert sich, was noch kommen darf. Nur bei weiteren Ziffern **vor** dem Komma ändert sich nichts.
::::

::::collapsible{title="Tipp 2: Die Zustände"}

Anfang · Ziffern vor dem Komma · gerade das Komma gelesen · eine Ziffer nach dem Komma · zwei Ziffern nach dem Komma · Fehler.
::::

:::protect{password="auto-2-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-entwerfen-preise-loesung" fest titel="Preise prüfen (Lösung)" alphabet="zk" zustaende=">z0@0,0 z1@130,0 z2@260,0 z3@390,0 z4*@520,0 zF@260,170" uebergaenge="z0 z z1; z0 k zF; z1 z z1; z1 k z2; z2 z z3; z2 k zF; z3 z z4; z3 k zF; z4 zk zF; zF zk zF" nur="diagramm tabelle"></automat-labor>

b) Der Fangzustand zF bedeutet: „Dieses Wort kann kein gültiger Preis mehr werden.“

c) Eine führende Null ist nur erlaubt, wenn direkt danach das Komma kommt. Dafür muss der Automat die `0` von den anderen Ziffern unterscheiden. Das Alphabet braucht also ein eigenes Zeichen für die Null.
:::

:::snippet{#challenge}
**Knobelaufgabe: Immer abwechselnd**

Entwickle einen DEA für alle Wörter über {a, b}, in denen **weder** `aa` **noch** `bb` vorkommt. Er soll höchstens vier Zustände haben.

Begründe danach: Warum genügen drei Zustände nicht?
:::

<automat-labor id="automaten-entwerfen-abwechselnd" titel="Immer abwechselnd" alphabet="ab" zustaende=">z0" max-zustaende="4" tests="ε:ja; a:ja; b:ja; ab:ja; ba:ja; aa:nein; bb:nein; abab:ja; baba:ja; abba:nein; babb:nein; aba:ja"></automat-labor>

::::collapsible{title="Tipp"}

Mehr als ein Endzustand ist erlaubt. Was darf nach einem `a` kommen, was nach einem `b`, was ganz am Anfang?
::::

:::protect{password="auto-2-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-entwerfen-abwechselnd-loesung" fest titel="Immer abwechselnd (Lösung)" alphabet="ab" max-zustaende="4" zustaende=">z0*@0,0 z1*@170,-70 z2*@170,70 z3@340,0" uebergaenge="z0 a z1; z0 b z2; z1 b z2; z2 a z1; z1 a z3; z2 b z3; z3 ab z3" nur="diagramm tabelle"></automat-labor>

Vier verschiedene Situationen verlangen verschiedene Fortsetzungen:

- nach ε sind `a` und `b` erlaubt,
- nach `a` nur `b`,
- nach `b` nur `a`,
- nach `aa` ist nichts mehr zu retten.

Je zwei dieser Wörter reagieren auf eine Fortsetzung verschieden. Sie dürfen deshalb nicht im selben Zustand enden. Also braucht jeder DEA für diese Sprache mindestens vier Zustände.
:::

---

## Selbsttest

::::multievent

**1. Welche Frage führt dich am schnellsten zu den Zuständen?**

{r1{Wie lang ist das längste Wort?}}

{r1{!Was muss ich mir vom bisher Gelesenen merken?}}

{r1{Wie viele Zeichen hat das Alphabet?}}

{h{Zustände sind das Gedächtnis des Automaten.}}
{H{Richtig!}}

**2. Ein DEA soll Wörter akzeptieren, die auf b enden. Wie viele Zustände genügen?**

Antwort: {z{2}}

{h{Es kommt nur auf das letzte Zeichen an.}}
{H{Richtig!}}

**3. Der Automat für „enthält aa“ ist in z1 (zuletzt genau ein a) und liest ein b. Wohin geht er?**

{r3{!zurück nach z0}}

{r3{er bleibt in z1}}

{r3{in einen Fangzustand}}

{h{Was ist jetzt das letzte Zeichen?}}
{H{Richtig!}}

**4. Wozu dient Schritt 1, das Notieren von Beispielwörtern?** (Mehrfachauswahl)

{c4{!Man versteht die Aufgabe genauer.}}

{c4{!Man hat später Testwörter.}}

{c4{Man beweist damit, dass der Automat richtig ist.}}

{h{Beispiele beweisen nichts, helfen aber vorher und nachher.}}
{H{Richtig!}}

**5. Welche Wörter gehören zur Sprache „enthält weder aa noch bb“?** (Mehrfachauswahl)

{c5{!ε}}

{c5{!baba}}

{c5{abba}}

{c5{aab}}

{h{Suche nach zwei gleichen Zeichen nebeneinander.}}
{H{Richtig!}}

**6. Welcher Unterschied besteht zwischen „enthält ab“ und „endet auf ab“?**

{r6{!Bei „enthält ab“ kann der Automat nach dem Fund im Endzustand bleiben.}}

{r6{Es gibt keinen Unterschied.}}

{r6{„Endet auf ab“ lässt sich nicht mit einem DEA prüfen.}}

{h{Vergleiche beide Sprachen beim Wort aba.}}
{H{Richtig!}}

::::
