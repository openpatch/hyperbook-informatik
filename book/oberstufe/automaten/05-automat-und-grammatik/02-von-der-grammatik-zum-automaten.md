---
title: Von der Grammatik zum Automaten
index: 2
lang: de
permaid: automaten-aus-grammatik
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Von der Grammatik zum Automaten

Jetzt geht es rückwärts. Meistens drehst du die Tabelle einfach um. Eine Sorte Produktionen macht dabei Schwierigkeiten.

<!-- KLP QPh, Formale Sprachen und Automaten: erläutern den Zusammenhang zwischen Grammatiken und endlichen Automaten (A) -->

## Regeln werden Pfeile

:::snippet{#aufgabe}
**Erst vorhersagen:** In S → aS | aA, A → bA | b gibt es keine ε-Produktion. Wo hört ein Wort auf? Wie könnte der Automat merken, dass er mit dem letzten `b` fertig ist?
:::

::::collapsible{title="Auflösung"}

Die Ableitung endet mit A → b. Danach ist kein Nichtterminal mehr da, also gibt es auch keinen passenden Zustand. Wir brauchen einen **zusätzlichen** Endzustand, in den dieser letzte Schritt führt.
::::

:::snippet{#merken}
**Von der rechtsregulären Grammatik zum NEA**

| Grammatik | NEA |
| --- | --- |
| Nichtterminal A | Zustand A |
| Startsymbol S | Startzustand |
| Produktion A → aB | Übergang von A mit a nach B |
| Produktion A → ε | A ist Endzustand |
| Produktion A → a | Übergang von A mit a in einen **zusätzlichen Endzustand** X |

X hat keine ausgehenden Übergänge. Man braucht ihn nur einmal, auch wenn es mehrere Produktionen der Form A → a gibt.
:::

Für das Beispiel ergibt sich:

<automat-labor id="automaten-aus-grammatik-beispiel" typ="nea" fest titel="NEA zu S → aS | aA, A → bA | b" alphabet="ab" zustaende=">S A X*" uebergaenge="S a S; S a A; A b A; A b X" nur="diagramm tabelle lauf" wort="aabb"></automat-labor>

Von S aus führen zwei Pfeile mit `a` weg. Deshalb entsteht im Allgemeinen ein **NEA**. Zu jedem NEA gibt es aber einen DEA mit derselben Sprache.

:::snippet{#satz}
Zu jeder regulären Sprache gibt es einen DEA, einen NEA, eine rechtsreguläre und eine linksreguläre Grammatik. Alle vier Beschreibungen sind **gleich mächtig**: Was die eine kann, können auch die anderen.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Einen NEA zeichnen**

Übersetze die Grammatik S → aA | bS, A → aA | bB, B → ε in einen Automaten.

Beschreibe danach die Sprache.
:::

<automat-labor id="automaten-aus-grammatik-basis" typ="nea" titel="S → aA | bS, A → aA | bB, B → ε" alphabet="ab" zustaende=">S A B" uebergaenge="S a A" tests="ε:nein; ab:ja; bab:ja; aab:ja; a:nein; abb:nein; bbaab:ja; aba:nein; b:nein"></automat-labor>

::::collapsible{title="Tipp"}

Zähle die Produktionen: Vier davon werden Pfeile, eine wird eine Markierung.
::::

:::protect{password="auto-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-aus-grammatik-basis-loesung" typ="nea" fest titel="Lösung" alphabet="ab" zustaende=">S A B*" uebergaenge="S a A; S b S; A a A; A b B" nur="diagramm tabelle"></automat-labor>

Die Sprache besteht aus beliebig vielen `b`, dann mindestens einem `a`, dann genau einem `b`: { bⁿaᵐb | n ≥ 0, m ≥ 1 }.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Rundreise**

Gegeben ist die Grammatik S → 0S | 1A | 1, A → 0A | 0.

a) Übersetze sie in einen NEA. Achte auf die Produktionen ohne Nichtterminal auf der rechten Seite.

b) Ermittle die Sprache mithilfe des Automaten.

c) Entwickle einen **DEA** für dieselbe Sprache und übersetze ihn zurück in eine Grammatik. Vergleiche mit der ursprünglichen Grammatik und bewerte: Welche ist einfacher?
:::

<automat-labor id="automaten-aus-grammatik-rund-nea" typ="nea" titel="a) Dein NEA" alphabet="01" zustaende=">S A X" tests="ε:nein; 1:ja; 0:nein; 10:ja; 01:ja; 11:nein; 0100:ja; 101:nein; 0010:ja"></automat-labor>

<automat-labor id="automaten-aus-grammatik-rund-dea" typ="dea" titel="c) Dein DEA" alphabet="01" zustaende=">z0" max-zustaende="3" tests="ε:nein; 1:ja; 0:nein; 10:ja; 01:ja; 11:nein; 0100:ja; 101:nein; 0010:ja"></automat-labor>

::::collapsible{title="Tipp zu a)"}

S → 1 und A → 0 führen beide in den zusätzlichen Endzustand X.
::::

::::collapsible{title="Tipp zu c)"}

Was muss der DEA wissen? Nur, wie viele Einsen schon kamen: keine, genau eine oder mehr als eine.
::::

:::protect{password="auto-5-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-aus-grammatik-rund-nea-loesung" typ="nea" fest titel="NEA" alphabet="01" zustaende=">S@0,0 A@150,90 X*@300,0" uebergaenge="S 0 S; S 1 A; S 1 X; A 0 A; A 0 X" nur="diagramm tabelle"></automat-labor>

b) Alle Wörter über {0, 1} mit **genau einer** Eins.

c)

<automat-labor id="automaten-aus-grammatik-rund-dea-loesung" typ="dea" fest titel="DEA" alphabet="01" max-zustaende="3" zustaende=">S B* F" uebergaenge="S 0 S; S 1 B; B 0 B; B 1 F; F 01 F" nur="diagramm"></automat-labor>

Zurückübersetzt und ohne den Fangzustand:

<grammatik-ableitung id="automaten-aus-grammatik-rund-grammatik" titel="Zurück zur Grammatik" regeln="S → 0S | 1B; B → 0B | ε" verlangt="rechtsregulaer" ziel="0100"></grammatik-ableitung>

Sie hat nur vier statt fünf Produktionen, und für jedes Zeichen ist die passende Produktion eindeutig. Die ursprüngliche kommt dafür ohne ε-Produktion aus.
:::

:::snippet{#challenge}
**Knobelaufgabe: Das fehlende Glied**

Paul behauptet: „Zu jeder rechtsregulären Grammatik gibt es eine linksreguläre für dieselbe Sprache.“

a) Begründe die Behauptung, indem du Verfahren aus den Kapiteln 3 bis 5 hintereinanderschaltest. Schreibe die Kette auf.

b) Führe die Kette für S → aS | bA, A → ε vollständig durch.

c) Welche Rolle spielt dabei, dass alle Verfahren **immer** funktionieren und nicht nur bei schönen Beispielen?
:::

::::collapsible{title="Tipp"}

In der letzten Lektion hast du aus einem Automaten eine linksreguläre Grammatik gewonnen.
::::

:::protect{password="auto-5-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) rechtsreguläre Grammatik → NEA (diese Lektion) → linksreguläre Grammatik ([Knobelaufgabe der letzten Lektion](./01-vom-automaten-zur-grammatik)). Einen DEA braucht man zwischendurch nicht.

b) NEA: S mit `a` nach S, S mit `b` nach A, Endzustand A. Daraus: A → Sb (Übergang mit `b`), S → Sa (Schleife), S → ε (Startzustand). Startsymbol ist A.

<grammatik-ableitung id="automaten-aus-grammatik-kette" titel="Linksregulär mit Startsymbol A" regeln="A → Sb; S → Sa | ε" start="A" verlangt="linksregulaer" ziel="aab"></grammatik-ableitung>

c) Ein Beispiel zeigt nur, dass es **manchmal** klappt. Erst weil jeder Schritt für jede beliebige Grammatik beziehungsweise jeden Automaten beschrieben ist, gilt die Aussage für alle.
:::

---

## Selbsttest

::::multievent

**1. Was wird aus der Produktion B → c?**

{r1{B wird Endzustand.}}

{r1{!ein Übergang von B mit c in einen zusätzlichen Endzustand}}

{r1{eine Schleife an B mit c}}

{h{Nach diesem Schritt ist kein Nichtterminal mehr da.}}
{H{Richtig!}}

**2. Die Grammatik enthält S → aA und S → aB. Was entsteht?**

{r2{ein DEA}}

{r2{!ein NEA mit zwei Übergängen von S mit a}}

{r2{kein Automat}}

{h{Zwei Pfeile mit demselben Zeichen.}}
{H{Richtig!}}

**3. Welche Beschreibungen erfassen genau die regulären Sprachen?** (Mehrfachauswahl)

{c3{!DEA}}

{c3{!NEA}}

{c3{!rechtsreguläre Grammatik}}

{c3{jede beliebige Grammatik}}

{h{Erinnere dich an die Knobelaufgabe zum Mischen in Kapitel 4.}}
{H{Richtig!}}

**4. Eine rechtsreguläre Grammatik hat 4 Nichtterminale und zwei Produktionen der Form A → a. Wie viele Zustände hat der NEA nach dem Verfahren?**

Antwort: {z{5}}

{h{Der zusätzliche Endzustand wird nur einmal gebraucht.}}
{H{Richtig!}}

**5. Die Grammatik enthält S → ε. Was bedeutet das für den Automaten?**

{r5{!Der Startzustand ist Endzustand.}}

{r5{Es gibt einen Fangzustand.}}

{r5{Der Automat akzeptiert nur das leere Wort.}}

{h{Vielleicht gibt es noch weitere Produktionen.}}
{H{Richtig!}}

::::
