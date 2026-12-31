---
title: Grammatik und Kellerautomat
index: 4
lang: de
permaid: automaten-keller-grammatik
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Grammatik und Kellerautomat

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Reguläre Grammatiken und endliche Automaten gehören zusammen. Gilt das auch eine Stufe höher? Dann müsste ein Kellerautomat eine Ableitung nachspielen können.

<!-- KLP QPh LK, Formale Sprachen und Automaten: erläutern den Zusammenhang zwischen Grammatiken und Kellerautomaten (A) -->

## Der Keller spielt die Ableitung nach

:::snippet{#satz}
Eine Sprache ist genau dann kontextfrei, wenn es einen (nichtdeterministischen) Kellerautomaten für sie gibt.
:::

Eine Richtung kannst du selbst konstruieren. Die Idee: Im Keller steht, **was noch erzeugt werden muss**.

:::snippet{#merken}
**Von der kontextfreien Grammatik zum Kellerautomaten**

| Schritt | Übergänge |
| --- | --- |
| **Start:** Startsymbol ablegen | z₀ mit `ε, # / S#` nach z₁ |
| **Ersetzen:** für jede Produktion A → α | z₁ mit `ε, A / α` nach z₁ |
| **Vergleichen:** für jedes Terminal a | z₁ mit `a, a / ε` nach z₁ |
| **Ende:** nichts mehr zu erzeugen | z₁ mit `ε, # / #` nach z₂, z₂ ist Endzustand |

Kelleralphabet: alle Nichtterminale, alle Terminale und `#`. Hat ein Nichtterminal mehrere Produktionen, **rät** der Automat.
:::

Für S → aSb | ε entsteht:

<automat-labor id="automaten-keller-grammatik-beispiel" typ="ka" fest titel="Kellerautomat zu S → aSb | ε" alphabet="ab" kelleralphabet="#Sab" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 ε,#/S# z1; z1 ε,S/aSb z1; z1 ε,S/ε z1; z1 a,a/ε z1; z1 b,b/ε z1; z1 ε,#/# z2" wort="aabb"></automat-labor>

:::snippet{#aufgabe}
**Basisaufgabe: Nebeneinanderlegen**

Der erfolgreiche Weg für `ab` ist angefangen. Ergänze die Tabelle.

| schon gelesen | Keller (oben links) | Schritt | Ableitung |
| --- | --- | --- | --- |
| – | S# | Start | S |
| – | aSb# | Ersetzen | aSb |
| a | Sb# | Vergleichen | aSb |
| … | … | … | … |

Setze danach in jeder Zeile das Gelesene und den Keller ohne `#` zusammen. Was fällt dir auf?
:::

::::collapsible{title="Tipp"}

Als Nächstes liegt S oben. Welche der beiden Produktionen führt zum Ziel?
::::

:::protect{password="auto-8-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| schon gelesen | Keller (oben links) | Schritt | Ableitung |
| --- | --- | --- | --- |
| – | S# | Start | S |
| – | aSb# | Ersetzen | aSb |
| a | Sb# | Vergleichen | aSb |
| a | b# | Ersetzen mit S → ε | ab |
| ab | # | Vergleichen | ab |

Gelesenes und Kellerinhalt ergeben zusammen immer die aktuelle Satzform der Ableitung. „Ersetzen“ ist ein Ableitungsschritt, „Vergleichen“ verschiebt nur ein fertiges Zeichen vom Keller zum Gelesenen.
:::

**Warum das stimmt:** Der Automat ersetzt immer das Nichtterminal, das am weitesten links steht. Jede solche **Linksableitung** eines Wortes liefert einen erfolgreichen Weg und umgekehrt. Weil jedes ableitbare Wort auch eine Linksableitung hat, akzeptiert der Automat genau L(G).

Die umgekehrte Richtung, vom Kellerautomaten zur Grammatik, geht ebenfalls immer. Das allgemeine Verfahren ist aber aufwendig und gehört nicht zu diesem Lernpfad.

## Weitere Aufgaben

:::snippet{#aufgabe}
**Standardaufgabe: Selbst übersetzen**

Gegeben ist die Grammatik S → aSa | bSb | c.

a) Ermittle ihre Sprache.

b) Übersetze sie mit dem Verfahren in einen Kellerautomaten.

c) Vergleiche mit einem Automaten, den du **ohne** das Verfahren entwickeln würdest. Bewerte beide.
:::

<automat-labor id="automaten-keller-grammatik-mitte" typ="ka" titel="S → aSa | bSb | c" alphabet="abc" kelleralphabet="#Sabc" zustaende=">z0@0,0 z1@200,0 z2*@400,0" uebergaenge="z0 ε,#/S# z1; z1 ε,#/# z2" tests="ε:nein; c:ja; aca:ja; bcb:ja; abcba:ja; abcab:nein; ab:nein; acb:nein; aacaa:ja; cc:nein; acaa:nein"></automat-labor>

::::collapsible{title="Tipp zu b)"}

Drei Produktionen ergeben drei Übergänge zum Ersetzen, drei Terminale drei Übergänge zum Vergleichen.
::::

:::protect{password="auto-8-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) { wcwᴿ | w ∈ {a, b}\* }. Dabei ist wᴿ das rückwärts gelesene Wort w. Es sind Palindrome mit genau einem `c`, das in der Mitte steht.

b)

<automat-labor id="automaten-keller-grammatik-mitte-loesung" typ="ka" fest titel="Lösung nach dem Verfahren" alphabet="abc" kelleralphabet="#Sabc" zustaende=">z0@0,0 z1@200,0 z2*@400,0" uebergaenge="z0 ε,#/S# z1; z1 ε,S/aSa z1; z1 ε,S/bSb z1; z1 ε,S/c z1; z1 a,a/ε z1; z1 b,b/ε z1; z1 c,c/ε z1; z1 ε,#/# z2" nur="diagramm tabelle lauf"></automat-labor>

c) Von Hand würde man die Zeichen bis zum `c` stapeln und danach vergleichen. Dieser Automat muss **nie raten**, denn das `c` verrät die Mitte. Er ist leichter zu verstehen und lässt sich direkt programmieren. Der Automat nach dem Verfahren rät bei jedem S. Dafür entsteht er ohne neue Idee, und seine Korrektheit folgt aus dem Verfahren.
:::

:::snippet{#challenge}
**Knobelaufgabe: Endlos im Keller**

Die Grammatik S → Sa | b erzeugt die Wörter `b`, `ba`, `baa`, …

a) Übersetze sie mit dem Verfahren und lass den Automaten das Wort `ab` prüfen. Was beobachtest du im Labor?

b) Erkläre das Verhalten. Ist das ein Fehler des Verfahrens?

c) Schreibe die Grammatik so um, dass das Problem verschwindet.
:::

<automat-labor id="automaten-keller-grammatik-endlos" typ="ka" titel="S → Sa | b" alphabet="ab" kelleralphabet="#Sab" zustaende=">z0@0,0 z1@200,0 z2*@400,0" uebergaenge="z0 ε,#/S# z1; z1 ε,#/# z2" tests="b:ja; ba:ja; baaa:ja"></automat-labor>

:::protect{password="auto-8-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nach dem Übersetzen werden `b`, `ba` und `baaa` akzeptiert. Beim eigenen Testwort `ab` meldet das Labor aber, dass es zu viele Möglichkeiten gibt.

<automat-labor id="automaten-keller-grammatik-endlos-loesung" typ="ka" fest titel="S → Sa | b nach dem Verfahren" alphabet="ab" kelleralphabet="#Sab" zustaende=">z0@0,0 z1@200,0 z2*@400,0" uebergaenge="z0 ε,#/S# z1; z1 ε,S/Sa z1; z1 ε,S/b z1; z1 a,a/ε z1; z1 b,b/ε z1; z1 ε,#/# z2"></automat-labor>

b) Mit `ε, S / Sa` kann der Automat immer weiter ersetzen, ohne ein Zeichen zu lesen. Der Keller wächst ohne Ende: Sa, Saa, Saaa, … Das Verfahren ist trotzdem richtig, denn es kommt nur darauf an, ob es **einen** erfolgreichen Weg gibt. Für `ab` gibt es keinen. Ein Programm, das stur alle Wege verfolgt, wird damit aber nie fertig. Deshalb bricht das Labor ab.

c) S → bA, A → aA | ε. Jetzt steht nach jedem Ersetzen durch eine nicht leere rechte Seite ein Terminal oben, und der Automat muss ein Zeichen lesen.

<grammatik-ableitung id="automaten-keller-grammatik-umgebaut" titel="Ohne Linksrekursion" regeln="S → bA; A → aA | ε" ziel="baa"></grammatik-ableitung>
:::

---

## Selbsttest

::::multievent

**1. Was steht beim Verfahren im Keller?**

{r1{was schon gelesen wurde}}

{r1{!was noch erzeugt und mit der Eingabe verglichen werden muss}}

{r1{die Produktionen der Grammatik}}

{h{Am Anfang wird das Startsymbol abgelegt.}}
{H{Richtig!}}

**2. Welcher Übergang gehört zur Produktion S → bS?**

{r2{!ε, S / bS}}

{r2{b, S / S}}

{r2{b, b / S}}

{h{Beim Ersetzen wird nichts gelesen.}}
{H{Richtig!}}

**3. Eine Grammatik hat 4 Produktionen und 3 Terminale. Wie viele Übergänge liefert das Verfahren insgesamt?**

Antwort: {z{9}}

{h{Ersetzen, Vergleichen, dazu Start und Ende.}}
{H{Richtig!}}

**4. Welche Sprachen kann man mit Kellerautomaten erkennen?**

{r4{nur die regulären}}

{r4{!genau die kontextfreien}}

{r4{alle formalen Sprachen}}

{h{Das sagt der Satz am Anfang.}}
{H{Richtig!}}

**5. Woran liegt es, dass der Automat nach dem Verfahren oft raten muss?**

{r5{!Ein Nichtterminal kann mehrere Produktionen haben.}}

{r5{Der Keller ist zu klein.}}

{r5{Es gibt nur drei Zustände.}}

{h{Welche Übergänge gibt es, wenn S oben liegt?}}
{H{Richtig!}}

::::
