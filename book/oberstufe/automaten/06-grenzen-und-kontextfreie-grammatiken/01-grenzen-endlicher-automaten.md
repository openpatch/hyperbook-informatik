---
title: Grenzen endlicher Automaten
index: 1
lang: de
permaid: automaten-zaehlen
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Grenzen endlicher Automaten

Ein Programm soll prüfen, ob in einem Text zu jeder öffnenden Klammer eine schließende gehört. Das klingt nach einer leichten Aufgabe für einen Automaten. Ist es aber nicht.

<!-- KLP QPh, Formale Sprachen und Automaten: erläutern die Grenzen endlicher Automaten und regulärer Grammatiken (A); Informatik, Mensch und Gesellschaft: beurteilen Möglichkeiten und Grenzen des Problemlösens mit Informatiksystemen (A) -->

## Ein harmloses Beispiel

Wir vereinfachen: Statt Klammern nehmen wir `a` und `b`. Gesucht sind alle Wörter aus einigen `a` und danach **genau gleich vielen** `b`:

L = { aⁿbⁿ | n ≥ 0 } = { ε, ab, aabb, aaabbb, … }

:::snippet{#aufgabe}
**Basisaufgabe: Im Kleinen klappt es**

Entwickle einen DEA, der nur die Wörter ε, `ab` und `aabb` akzeptiert, also aⁿbⁿ mit n ≤ 2.

Überlege danach: Wie viele Zustände kommen dazu, wenn auch n = 3 erlaubt sein soll?
:::

<automat-labor id="automaten-zaehlen-klein" titel="aⁿbⁿ für n ≤ 2" alphabet="ab" zustaende=">z0*@0,0 z1@140,0 z2@280,0 z3@280,130 z4*@140,260 F@450,130" uebergaenge="z0 a z1; z1 a z2; F ab F" tests="ε:ja; ab:ja; aabb:ja; a:nein; b:nein; aab:nein; abb:nein; aaabbb:nein; ba:nein; abab:nein; aabbb:nein"></automat-labor>

::::collapsible{title="Tipp 1: Hin und zurück"}

Oben zählst du die `a` hoch: z₀, z₁, z₂. Unten zählst du die `b` herunter: Nach `aab` fehlt noch ein `b` (z₃), nach `aabb` oder `ab` fehlt keines mehr (z₄).
::::

::::collapsible{title="Tipp 2: Alles andere"}

Jeder Übergang, den du nicht für ein gutes Wort brauchst, führt nach F.
::::

:::protect{password="auto-6-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-zaehlen-klein-loesung" fest titel="aⁿbⁿ für n ≤ 2 (Lösung)" alphabet="ab" zustaende=">z0*@0,0 z1@140,0 z2@280,0 z3@280,130 z4*@140,260 F@450,130" uebergaenge="z0 a z1; z0 b F; z1 a z2; z1 b z4; z2 a F; z2 b z3; z3 b z4; z3 a F; z4 ab F; F ab F" nur="diagramm tabelle"></automat-labor>

Für n ≤ 3 kommen zwei Zustände dazu: einer, um das dritte `a` zu zählen, und einer, um sich ein weiteres fehlendes `b` zu merken. Für jede feste Obergrenze gibt es also einen Automaten. Er wird nur immer größer.
:::

## Warum es im Großen nicht klappt

:::snippet{#satz}
Die Sprache L = { aⁿbⁿ | n ≥ 0 } ist **nicht regulär**. Es gibt keinen endlichen Automaten, der genau diese Wörter akzeptiert.
:::

:::snippet{#merken}
**Die Begründung in vier Schritten**

1. **Angenommen**, es gäbe einen DEA für L. Er hat eine feste Anzahl von Zuständen, sagen wir k.
2. Lies die k + 1 Wörter ε, a, aa, …, aᵏ. Es sind **mehr Wörter als Zustände**. Also enden zwei verschiedene davon, aⁱ und aʲ mit i ≠ j, im **selben** Zustand.
3. Hänge an beide bⁱ an. Weil der Automat im selben Zustand startet, endet er auch im selben Zustand. Er **antwortet also bei beiden Wörtern gleich**.
4. aⁱbⁱ gehört zu L, aʲbⁱ aber nicht. Eine der beiden Antworten ist falsch. **Widerspruch!** Einen solchen DEA gibt es nicht.
:::

Der Gedanke aus Schritt 2 heißt **Schubfachprinzip**: Verteilst du k + 1 Socken auf k Schubfächer, liegen in mindestens einem Fach zwei Socken.

:::snippet{#merken}
Ein endlicher Automat kann **bis zu einer festen Grenze** zählen, aber nicht **beliebig weit**. Sein einziges Gedächtnis ist sein Zustand, und davon gibt es nur endlich viele.

Dasselbe gilt für NEAs und reguläre Grammatiken, denn sie beschreiben genau dieselben Sprachen.
:::

## Aufgaben

:::snippet{#aufgabe}
**Standardaufgabe: Die Klammerprüfung**

Betrachte alle **richtig geklammerten** Ausdrücke aus `(` und `)`, zum Beispiel `()`, `(())` und `()(())`, nicht aber `(()` oder `)(`.

a) Übertrage die Begründung in vier Schritten auf diese Sprache.

b) In einem Texteditor sind höchstens 20 ineinander geschachtelte Klammern erlaubt. Gibt es dafür einen DEA? Begründe.

c) **Beurteile:** Ein Hersteller wirbt: „Unser Editor prüft Klammern mit einem endlichen Automaten. Weil er 1000 Zustände hat, findet er in der Praxis jeden Fehler.“ Nenne Gründe dafür und dagegen und komme zu einem eigenen Urteil.
:::

::textinput{id="automaten-zaehlen-klammern" placeholder="a) Angenommen, … b) … c) Dafür spricht … Dagegen spricht … Mein Urteil: …" height="120px"}

::::collapsible{title="Tipp zu a)"}

Welche Wörter spielen die Rolle von aⁱ und aʲ? Welche Fortsetzung macht das eine richtig und das andere falsch?
::::

:::protect{password="auto-6-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Angenommen, es gibt einen DEA mit k Zuständen. Von den k + 1 Wörtern aus 0, 1, …, k öffnenden Klammern enden zwei im selben Zustand, eines mit i, eines mit j Klammern, i ≠ j. Hängt man an beide i schließende Klammern an, antwortet der DEA gleich. Das erste Wort ist richtig geklammert, das zweite nicht. Widerspruch.

b) Ja. Der DEA merkt sich, wie viele Klammern gerade offen sind: 21 Zustände für 0 bis 20 und einen Fangzustand für „zu tief“ oder „eine zu viel geschlossen“.

c) *Dafür:* So tief schachtelt kaum jemand. Der Automat ist sehr schnell und liest jedes Zeichen nur einmal. *Dagegen:* „Jeden Fehler“ stimmt nicht. Bei zu tiefer Schachtelung meldet er einen Fehler, wo keiner ist, oder er übersieht einen. Von Programmen erzeugter Text kann sehr tief geschachtelt sein. Außerdem gibt es eine einfache Lösung ohne diese Grenze, nämlich einen Zähler. *Mögliches Urteil:* Für von Hand getippte Texte ist der Automat brauchbar, die Werbeaussage ist aber falsch. Die Grenze müsste im Handbuch stehen.
:::

:::alert{info}
**Hat ein echter Computer nicht auch nur endlich viele Zustände?** Streng genommen ja, denn sein Speicher ist endlich. Schon ein Speicher aus 100 Bit hat aber 2¹⁰⁰ Zustände. Als Modell für Programme ist deshalb ein Automat mit unbegrenztem Zusatzspeicher viel nützlicher.
:::

:::snippet{#challenge}
**Knobelaufgabe: Regulär oder nicht?**

Alle Sprachen sind über {a, b}. Entscheide und begründe: Gib entweder einen Automaten an oder führe die Begründung in vier Schritten.

1. { aⁿbᵐ | n + m ist gerade }
2. Wörter mit **mehr** `a` als `b`
3. { aⁿbⁿ | n ≤ 1000 }
4. Wörter, in denen `ab` **genauso oft** vorkommt wie `ba`
5. Palindrome, also Wörter, die vorwärts und rückwärts gelesen gleich sind
:::

<automat-labor id="automaten-zaehlen-regulaer" titel="Platz für deine Automaten (Testwörter zu 4)" alphabet="ab" zustaende=">z0" tests="ε:ja; a:ja; b:ja; ab:nein; ba:nein; aba:ja; bab:ja; abab:nein; aabba:ja; abba:ja; babba:nein; baab:ja"></automat-labor>

::::collapsible{title="Tipp zu 4"}

Probiere viele kleine Wörter aus. Zwischen zwei `ab` muss immer ein `ba` stehen. Vergleiche das erste und das letzte Zeichen.
::::

:::protect{password="auto-6-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. **Regulär.** Der Automat merkt sich, ob schon ein `b` kam und ob die bisherige Länge gerade ist.
2. **Nicht regulär.** Von a⁰, a¹, …, aᵏ enden zwei im selben Zustand, aⁱ und aʲ mit i > j. Hänge bʲ an: aⁱbʲ hat mehr `a`, aʲbʲ nicht.
3. **Regulär.** Es sind nur endlich viele Wörter. Jede endliche Sprache ist regulär.
4. **Regulär**, obwohl es nach Zählen klingt! `ab` und `ba` wechseln sich in jedem Wort ab. Also kommen sie genau dann gleich oft vor, wenn das Wort leer ist oder das **erste und das letzte Zeichen gleich** sind:

<automat-labor id="automaten-zaehlen-regulaer-loesung" fest titel="Lösung zu 4" alphabet="ab" zustaende=">z0*@0,0 a1*@170,-80 a2@340,-80 b1*@170,80 b2@340,80" uebergaenge="z0 a a1; z0 b b1; a1 a a1; a1 b a2; a2 b a2; a2 a a1; b1 b b1; b1 a b2; b2 a b2; b2 b b1" nur="diagramm"></automat-labor>

5. **Nicht regulär.** Von b, ab, aab, …, aᵏb enden zwei im selben Zustand, aⁱb und aʲb mit i ≠ j. Hänge aⁱ an: aⁱbaⁱ ist ein Palindrom, aʲbaⁱ nicht.
:::

---

## Selbsttest

::::multievent

**1. Warum gibt es keinen DEA für alle Wörter aⁿbⁿ?**

{r1{Weil die Wörter zu lang für die Eingabe sind.}}

{r1{!Weil er sich beliebig viele verschiedene Anzahlen merken müsste.}}

{r1{Weil a und b verschiedene Zeichen sind.}}

{h{Wie viele Zustände hat er höchstens?}}
{H{Richtig!}}

**2. Ist die Sprache aus den Wörtern aⁿbⁿ mit n ≤ 5 regulär?**

{r2{!ja}}

{r2{nein}}

{h{Es sind nur sechs Wörter.}}
{H{Richtig!}}

**3. In der Begründung enden a³ und a⁵ im selben Zustand. Was hängst du an, um den Widerspruch zu erhalten?**

{r3{ab}}

{r3{!bbb}}

{r3{aaaa}}

{h{Danach soll genau eines der Wörter zur Sprache gehören.}}
{H{Richtig!}}

**4. Kann ein NEA die Sprache der aⁿbⁿ akzeptieren?**

{r4{ja, weil er raten darf}}

{r4{!nein, weil es zu jedem NEA einen DEA mit derselben Sprache gibt}}

{h{Erinnere dich an den Satz in Kapitel 3.}}
{H{Richtig!}}

**5. Welche Sprachen sind immer regulär?**

{r5{!Sprachen mit nur endlich vielen Wörtern}}

{r5{Sprachen mit unendlich vielen Wörtern}}

{r5{Sprachen über dem Alphabet aus a und b}}

{h{Man kann jedes einzelne Wort in den Automaten einbauen.}}
{H{Richtig!}}

**6. Ein DEA hat 10 Zustände. Wie viele verschiedene Wörter genügen, damit sicher zwei im selben Zustand enden?**

Antwort: {z{11}}

{h{Das Schubfachprinzip.}}
{H{Richtig!}}

::::
