---
title: Automaten bewerten
index: 3
lang: de
permaid: automaten-bewerten
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Automaten bewerten

Zwei Automaten sollen dasselbe leisten. Einer hat vier Zustände, der andere zwei. Ein dritter sieht überzeugend aus und ist trotzdem falsch. Wie entscheidest du begründet?

<!-- KLP QPh, Formale Sprachen und Automaten: bewerten endliche Automaten (A) -->

## Vier Fragen an einen Automaten

:::snippet{#merken}
| Kriterium | Frage |
| --- | --- |
| **Korrektheit** | Akzeptiert er **alle** gesuchten Wörter und **keine** anderen? |
| **Gültigkeit** | Ist er wirklich ein DEA: überall genau ein Übergang? |
| **Größe** | Gibt es überflüssige Zustände? |
| **Verständlichkeit** | Hat jeder Zustand eine klare Bedeutung, ist das Diagramm lesbar? |

Korrektheit kommt zuerst. Ein kleiner, schöner, aber falscher Automat nützt nichts.
:::

:::snippet{#merken}
Ein Automat kann auf **zwei Arten** falsch sein: Er akzeptiert zu viel, oder er akzeptiert zu wenig. Teste deshalb immer mit Wörtern, die dazugehören, **und** mit Wörtern, die nicht dazugehören. Ein einziges **Gegenbeispiel** widerlegt ihn. Kein noch so langer Test beweist, dass er richtig ist.
:::

## Überflüssige Zustände

:::snippet{#aufgabe}
Dieser Automat akzeptiert alle Wörter, die auf `a` enden. Er braucht dafür vier Zustände. **Vermute zuerst:** Wie viele würden genügen?
:::

<automat-labor id="automaten-bewerten-gross" fest titel="Endet auf a, mit vier Zuständen" alphabet="ab" zustaende=">z0@0,0 z1*@170,0 z2@0,150 z3*@170,150" uebergaenge="z0 a z1; z0 b z2; z1 a z1; z1 b z2; z2 a z3; z2 b z0; z3 a z1; z3 b z2" nur="diagramm tabelle"></automat-labor>

:::snippet{#definition}
Zwei Zustände sind **gleichwertig**, wenn für **jedes** Wort gilt: Von beiden Zuständen aus gelesen führt es entweder in beiden Fällen zu einem Endzustand oder in keinem.

Gleichwertige Zustände kann man zusammenlegen. Ein DEA mit möglichst wenigen Zuständen für seine Sprache heißt **minimal**.
:::

::::collapsible{title="Auflösung"}

Zwei Zustände genügen. z₀ und z₂ bedeuten beide „das Wort endet nicht auf `a`“, z₁ und z₃ bedeuten beide „das letzte Zeichen war `a`“.

<automat-labor id="automaten-bewerten-klein" fest titel="Endet auf a, minimal" alphabet="ab" zustaende=">z0 z1*" uebergaenge="z0 a z1; z0 b z0; z1 a z1; z1 b z0" nur="diagramm"></automat-labor>
::::

:::snippet{#merken}
- Haben zwei Zustände in der Tabelle **dieselbe Zeile** und sind beide oder keiner Endzustand, sind sie sicher gleichwertig. Gleichwertig können sie aber auch bei verschiedenen Zeilen sein, wie z₀ und z₂ oben.
- **Nicht** gleichwertig sind zwei Zustände, sobald du **eine** Fortsetzung findest, die nur von einem der beiden aus zu einem Endzustand führt.
- Zustände, die vom Startzustand aus nicht erreichbar sind, kannst du immer weglassen.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Ein Automat aus dem Chatbot**

Eine generative KI bekam den Auftrag: „Gib einen DEA für alle Wörter über {a, b} an, die `aa` enthalten.“ Die folgende Antwort ist für diese Aufgabe nachgestellt. Sie klingt sicher: „Dieser Automat erkennt genau die gesuchte Sprache.“

a) Prüfe den Automaten mit eigenen Testwörtern. Finde ein Wort, bei dem er falsch antwortet.

b) Akzeptiert er zu viel oder zu wenig?

c) Welcher Übergang ist falsch, und wie lautet er richtig?
:::

<automat-labor id="automaten-bewerten-ki" fest titel="Antwort des Chatbots (nachgestellt)" alphabet="ab" zustaende=">z0 z1 z2*" uebergaenge="z0 b z0; z0 a z1; z1 b z1; z1 a z2; z2 ab z2"></automat-labor>

::::collapsible{title="Tipp 1: Welche Wörter sind verdächtig?"}

Wörter ohne `a` und Wörter mit nur einem `a` sind langweilig. Interessant sind Wörter mit zwei `a`, die **nicht** direkt nebeneinanderstehen.
::::

::::collapsible{title="Tipp 2: Bedeutung prüfen"}

z₁ soll bedeuten: „Das letzte Zeichen war `a`.“ Stimmt das noch, nachdem in z₁ ein `b` gelesen wurde?
::::

:::protect{password="auto-2-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das kürzeste Gegenbeispiel ist `aba`. Es enthält `aa` nicht, wird aber akzeptiert.

b) Zu viel. Er akzeptiert alle Wörter mit **mindestens zwei** `a`, egal wo sie stehen. Darin sind die gesuchten Wörter enthalten.

c) δ(z₁, b) muss **z₀** sein, nicht z₁.
:::

:::alert{info}
Du kannst das selbst ausprobieren: Lass dir von [AIS.chat](https://ais.chat) einen Automaten als Tabelle zu einer Sprache deiner Wahl geben und prüfe ihn im [freien Labor](../09-rueckblick-und-referenz/03-referenz). Gib dabei keine persönlichen Daten ein. Halte fest, mit welchen Wörtern du die Antwort bestätigt oder widerlegt hast.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Aufräumen**

Der Automat ist korrekt, aber zu groß.

a) Ermittle seine Sprache.

b) Finde gleichwertige Zustände und begründe, warum sie gleichwertig sind.

c) Zeichne einen Automaten mit höchstens **vier** Zuständen für dieselbe Sprache.
:::

<automat-labor id="automaten-bewerten-aufraeumen" fest titel="Zu viele Zustände" alphabet="ab" zustaende=">z0@0,0 z1@150,-110 z2@150,110 z3*@430,-110 z4*@430,110 z5@270,0" uebergaenge="z0 a z1; z0 b z2; z1 b z3; z1 a z5; z2 b z4; z2 a z5; z3 ab z3; z4 a z3; z4 b z4; z5 ab z5" nur="diagramm lauf"></automat-labor>

<automat-labor id="automaten-bewerten-aufgeraeumt" titel="Dein aufgeräumter Automat" alphabet="ab" zustaende=">z0" max-zustaende="4" tests="ε:nein; a:nein; b:nein; ab:ja; bb:ja; aa:nein; ba:nein; aba:ja; bbb:ja; aab:nein; bab:nein"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Von z₀ aus führen `a` und `b` zwar zu verschiedenen Zuständen, aber was passiert danach? Welches Zeichen entscheidet?
::::

:::protect{password="auto-2-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das **zweite** Zeichen ist ein `b`.

b) z₃ und z₄ sind gleichwertig: Von beiden aus endet jedes Wort in einem Endzustand. Damit sind auch z₁ und z₂ gleichwertig: `a` führt bei beiden zu z₅, `b` zu einem der gleichwertigen Zustände z₃ und z₄.

c)

<automat-labor id="automaten-bewerten-aufgeraeumt-loesung" fest titel="Aufgeräumt" alphabet="ab" max-zustaende="4" zustaende=">z0@0,0 z1@150,0 z2*@300,-60 z3@300,80" uebergaenge="z0 ab z1; z1 b z2; z1 a z3; z2 ab z2; z3 ab z3" nur="diagramm tabelle"></automat-labor>
:::

:::snippet{#challenge}
**Knobelaufgabe: Kleiner geht es nicht**

a) Beweise: Jeder DEA für „enthält `ab`“ hat mindestens drei Zustände. Betrachte dazu die Wörter ε, `a` und `ab`. Zeige für je zwei von ihnen, dass sie nicht im selben Zustand enden dürfen.

b) Wie viele Zustände braucht ein DEA für alle Wörter, deren Länge durch 4 teilbar ist? Beweise auch hier, dass weniger nicht genügen.

c) Formuliere das Verfahren allgemein: Wie beweist man, dass ein DEA mindestens k Zustände braucht?
:::

::::collapsible{title="Tipp"}

Angenommen, `a` und ε enden im selben Zustand. Hänge an beide dasselbe Zeichen an. Der Automat muss dann bei beiden Wörtern gleich antworten.
::::

:::protect{password="auto-2-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Wortpaar | Fortsetzung | Ergebnis |
| --- | --- | --- |
| ε und `a` | `b` | `b` gehört nicht dazu, `ab` schon |
| ε und `ab` | ε | ε gehört nicht dazu, `ab` schon |
| `a` und `ab` | ε | `a` gehört nicht dazu, `ab` schon |

Enden zwei Wörter im selben Zustand, antwortet der DEA auf jede gemeinsame Fortsetzung gleich. Das wäre hier jedes Mal falsch. Also brauchen die drei Wörter drei verschiedene Zustände.

b) Vier. Die Wörter ε, a, aa und aaa sind paarweise unterscheidbar: Hängt man an aⁱ genau so viele Zeichen an, dass die Länge 4 oder 0 erreicht wird, gehört das Ergebnis dazu, bei den drei anderen Wörtern mit derselben Fortsetzung aber nicht.

c) Man gibt k Wörter an und zu jedem Paar eine Fortsetzung, bei der genau eines der beiden verlängerten Wörter zur Sprache gehört.
:::

---

## Selbsttest

::::multievent

**1. Wie widerlegst du, dass ein Automat eine Sprache akzeptiert?**

{r1{!mit einem Gegenbeispiel}}

{r1{indem du die Zustände zählst}}

{r1{nur durch einen vollständigen Test aller Wörter}}

{h{Ein Wort genügt.}}
{H{Richtig!}}

**2. Ein Automat besteht 50 Testwörter. Was folgt daraus?**

{r2{Er ist korrekt.}}

{r2{!Für diese 50 Wörter antwortet er richtig.}}

{r2{Er ist minimal.}}

{h{Es gibt unendlich viele Wörter.}}
{H{Richtig!}}

**3. Wann sind zwei Zustände gleichwertig?**

{r3{wenn sie nebeneinander liegen}}

{r3{wenn beide keine Endzustände sind}}

{r3{!wenn jede Fortsetzung von beiden aus zum gleichen Ergebnis führt}}

{h{Zwei Nichtendzustände können sich sehr verschieden verhalten.}}
{H{Richtig!}}

**4. Ein Zustand ist vom Startzustand aus nicht erreichbar. Was gilt?**

{r4{!Man kann ihn weglassen, ohne die Sprache zu ändern.}}

{r4{Der Automat ist kein DEA mehr.}}

{r4{Er muss ein Fangzustand sein.}}

{h{Welches Wort könnte je dorthin führen?}}
{H{Richtig!}}

**5. Ein Automat für „beginnt mit a“ akzeptiert auch das leere Wort. Welcher Fehler liegt vor?**

{r5{!Er akzeptiert zu viel.}}

{r5{Er akzeptiert zu wenig.}}

{h{Gehört das leere Wort zur gesuchten Sprache?}}
{H{Richtig!}}

**6. Welches Kriterium prüfst du zuerst?**

{r6{Größe}}

{r6{!Korrektheit}}

{r6{Verständlichkeit}}

{h{Was nützt ein kleiner falscher Automat?}}
{H{Richtig!}}

::::
