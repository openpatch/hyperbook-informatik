---
title: Netze modellieren
index: 1
permaid: java-graph-modellieren
keywords:
  - java
  - qphase
  - lk
  - graph
scripts:
  - /wc/graph-labor.js
---

# Netze modellieren

:::alert{info}
**Nur Leistungskurs.** Diese Lektion gehört zu den zusätzlichen Anforderungen des Leistungskurses.
:::

Ein Busfahrplan zeigt weder Häuser noch Kurven. Trotzdem kommst du mit ihm ans Ziel. Er lässt weg, was für die Frage „Wie komme ich hin?“ keine Rolle spielt. Was bleibt übrig?

## Das Busnetz von Graphenau

Die Stadt ist erfunden, die Linien auch. Jede Zahl ist eine Fahrzeit in Minuten.

<graph-labor id="java-graph-modellieren-busnetz" gewichtet funktionen="" aufgabe="Du kannst die Haltestellen verschieben. Was ändert sich dabei, was nicht?" knoten="A 0 50; B 25 5; C 32 48; D 25 100; E 62 5; F 65 80; G 100 40" kanten="A-B 6; A-C 2; A-D 9; B-E 4; C-D 3; C-F 8; D-F 2; E-F 5; E-G 9; F-G 4"></graph-labor>

**A** Altstadt · **B** Bahnhof · **C** Campus · **D** Dom · **E** Eishalle · **F** Freibad · **G** Gymnasium

:::snippet{#definition}
Ein :t[Graph]{#graph} besteht aus **Knoten** (*vertices*) und **Kanten** (*edges*). Eine Kante verbindet zwei Knoten.

- Zwei Knoten heißen **benachbart** oder *adjazent*, wenn eine Kante sie verbindet.
- Bei einem **gewichteten** Graphen trägt jede Kante eine Zahl, ihr **Gewicht**.
- Bei einem **gerichteten** Graphen hat jede Kante eine Richtung. Man zeichnet sie als Pfeil.
- In einem **ungerichteten** Graphen ist der **Grad** eines Knotens die Zahl seiner Kanten.
:::

Verschiebst du einen Knoten, bleibt der Graph **derselbe**. Es zählt nur, wer mit wem verbunden ist und welches Gewicht die Kante hat, nicht die Lage auf dem Papier.

:::snippet{#definition}
Ein **Weg** führt über Kanten von Knoten zu Knoten, zum Beispiel A – C – F – G. Seine **Länge** ist je nach Frage die Zahl der Kanten oder die Summe der Gewichte.

Ein **Kreis** ist ein Weg, der zum Startknoten zurückkehrt und dabei keine Kante und keinen anderen Knoten zweimal benutzt, zum Beispiel A – C – D – A.

Ein ungerichteter Graph heißt **zusammenhängend**, wenn es zwischen je zwei Knoten einen Weg gibt.
:::

:::snippet{#aufgabe}
**Zum Einstieg: Das Netz lesen**

a) Gib den Grad jedes Knotens an.

b) Addiere alle Grade und vergleiche mit der Zahl der Kanten. Begründe, was dir auffällt.

c) Finde zwei verschiedene Wege von A nach G. Gib jeweils die Zahl der Kanten und die Fahrzeit an.

d) Welche Informationen über echte Buslinien fehlen in diesem Modell? Für welche Frage wäre das ein Problem?
:::

::::collapsible{title="Auflösung" id="java-graph-modellieren-lesen"}

a) A: 3, B: 2, C: 3, D: 3, E: 3, F: 4, G: 2.

b) Die Summe ist 20, und es gibt 10 Kanten. Die Summe der Grade ist immer **doppelt so groß** wie die Zahl der Kanten, denn jede Kante hat zwei Enden und wird deshalb zweimal gezählt.

c) Zum Beispiel A – C – F – G mit 3 Kanten und 2 + 8 + 4 = 14 Minuten oder A – C – D – F – G mit 4 Kanten und 2 + 3 + 2 + 4 = 11 Minuten. **Weniger Haltestellen heißt nicht weniger Zeit.**

d) Es fehlen zum Beispiel Abfahrtszeiten, Wartezeiten beim Umsteigen und Preise. Für „Wann muss ich los?“ reicht das Modell nicht.

::::

## Ist ein Baum auch ein Graph?

:::snippet{#merken}
Ja. Ein Baum ist ein ungerichteter Graph, der **zusammenhängend** ist und **keinen Kreis** enthält. Wählt man einen Knoten als Wurzel, entsteht die Darstellung, die du aus dem Kapitel über [Bäume](../baumstrukturen) kennst.

Ein beliebiger Graph hat keine Wurzel und keine Reihenfolge der Nachbarn. Er darf Kreise enthalten und in mehrere Teile zerfallen. Genau das macht seine Algorithmen schwieriger: Wer nicht aufpasst, läuft im Kreis.
:::

## Gerichtet? Gewichtet?

Beim Modellieren triffst du drei Entscheidungen: Was ist ein Knoten? Wann gibt es eine Kante? Braucht die Kante eine Richtung oder ein Gewicht?

:::snippet{#aufgabe}
Entscheide für jedes Netz: Was sind Knoten, was sind Kanten? Gerichtet oder ungerichtet? Gewichtet oder ungewichtet?

a) In einem sozialen Netzwerk **folgen** Personen einander.

b) Zwei Personen sind **befreundet**.

c) Ein Straßennetz mit Einbahnstraßen und Längenangaben

d) Räume und Türen in einem Computerspiel

e) Webseiten und ihre Links
:::

::textinput{id="java-graph-modellieren-entscheiden" placeholder="a) Knoten: ... Kanten: ... gerichtet/ungerichtet, gewichtet/ungewichtet" height="150px"}

::::collapsible{title="Auflösung" id="java-graph-modellieren-entscheiden-aufloesung"}

| | Knoten | Kanten | Richtung | Gewicht |
| --- | --- | --- | --- | --- |
| a) | Personen | „folgt“ | gerichtet, denn Folgen ist nicht immer gegenseitig | keines |
| b) | Personen | „ist befreundet mit“ | ungerichtet | keines |
| c) | Kreuzungen | Straßenstücke | gerichtet; eine normale Straße bekommt zwei Pfeile | Länge |
| d) | Räume | Türen | ungerichtet, außer es gibt Falltüren | keines oder die Weglänge |
| e) | Seiten | Links | gerichtet | keines |

Je nach Frage kann auch eine andere Wahl sinnvoll sein. Entscheidend ist deine Begründung.

::::

## Basisaufgabe: Wer kennt wen?

:::snippet{#aufgabe}
In einem Zeltlager gibt es fünf erfundene Personen:

- Ada kennt Ben und Cem.
- Ben kennt außerdem Cem und Dia.
- Eli kennt noch niemanden.

„Kennen“ ist gegenseitig. Zeichne die fehlenden Kanten ein und klicke auf **Prüfen**. Sage **vorher**, wie viele Kanten es werden.
:::

<graph-labor id="java-graph-modellieren-zeltlager" funktionen="bearbeiten" aufgabe="Wähle oben „Kante“ und tippe dann zwei Personen an." knoten="Ada 10 50; Ben 45 10; Cem 45 90; Dia 90 10; Eli 90 90" soll="Ada-Ben; Ada-Cem; Ben-Cem; Ben-Dia; Eli"></graph-labor>

::::collapsible{title="Tipp 1: Womit anfangen?" id="java-graph-modellieren-basis-tipp-1"}
Gehe Satz für Satz vor. Jeder Name hinter „kennt“ ergibt eine Kante.
::::

::::collapsible{title="Tipp 2: Doppelt gezählt?" id="java-graph-modellieren-basis-tipp-2"}
Dass Ben auch Ada kennt, steht schon im ersten Satz. Eine ungerichtete Kante gilt in beide Richtungen.
::::

::::collapsible{title="Tipp 3: Und Eli?" id="java-graph-modellieren-basis-tipp-3"}
Ein Knoten darf ohne Kante sein. Sein Grad ist dann 0. Insgesamt sind es vier Kanten.
::::

## Standardaufgabe: Erst der Teig, dann der Belag

:::snippet{#aufgabe}
Beim Pizzabacken gibt es fünf Arbeitsschritte: **Teig** kneten, **Soße** kochen, **Belegen**, **Ofen** vorheizen und **Backen**.

- Belegen kann man erst, wenn Teig und Soße fertig sind.
- Backen kann man erst, wenn die Pizza belegt und der Ofen heiß ist.

a) Modelliere die Abhängigkeiten als **gerichteten** Graphen. Ein Pfeil von X nach Y bedeutet: X muss direkt vor Y fertig sein. Benutze die fett gedruckten Namen.

b) Gib zwei verschiedene Reihenfolgen an, in denen eine Person alle fünf Schritte erledigen kann.

c) Was würde ein Kreis in diesem Graphen bedeuten?
:::

<graph-labor id="java-graph-modellieren-pizza" gerichtet funktionen="bearbeiten" aufgabe="Setze Knoten und benenne sie um. Bei einer Kante zeigt der Pfeil vom ersten zum zweiten Knoten." soll="Teig-Belegen; Soße-Belegen; Belegen-Backen; Ofen-Backen"></graph-labor>

::::collapsible{title="Tipp: Direkt oder über Umwege?" id="java-graph-modellieren-standard-tipp"}
Zeichne nur **direkte** Abhängigkeiten. Dass der Teig vor dem Backen fertig sein muss, folgt schon aus Teig → Belegen → Backen.
::::

:::protect{password="java-q-5-g-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es gibt vier Pfeile: Teig → Belegen, Soße → Belegen, Belegen → Backen, Ofen → Backen.

b) Zum Beispiel Teig, Soße, Belegen, Ofen, Backen oder Ofen, Soße, Teig, Belegen, Backen. Jede Reihenfolge ist erlaubt, in der kein Pfeil rückwärts zeigt.

c) Jeder Schritt im Kreis müsste auf sich selbst warten. Die Aufgabe wäre nicht lösbar. Das erinnert an eine Verklemmung: Alle warten aufeinander.

:::

## Knobelaufgabe: Sieben Brücken

:::snippet{#challenge}
Durch Königsberg floss im 18. Jahrhundert der Pregel. Vier Stadtteile waren durch **sieben** Brücken verbunden: Von der Insel Kneiphof führten je zwei Brücken ans Nordufer und ans Südufer und eine auf die Lomse im Osten. Von der Lomse führte je eine Brücke ans Nordufer und ans Südufer.

Gibt es einen Spaziergang, der jede Brücke **genau einmal** benutzt?

a) Modelliere das Problem auf Papier. Was sind Knoten, was sind Kanten? Welche Besonderheit hat dieser Graph?

b) Bestimme den Grad jedes Knotens. Überlege, wie oft du einen Stadtteil betrittst und verlässt, wenn er weder Start noch Ziel ist.

c) Begründe deine Antwort. Formuliere eine Regel, die für jeden zusammenhängenden Graphen gilt.

d) Prüfe deine Regel am „Haus vom Nikolaus“. Wo musst du anfangen?
:::

::::collapsible{title="Denkanstoß" id="java-graph-modellieren-knobel-tipp"}
Jeder Besuch eines Zwischenknotens verbraucht zwei Kanten: eine zum Hineingehen und eine zum Hinausgehen. Was heißt das für seinen Grad?
::::

:::protect{password="java-q-5-g-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Knoten sind die vier Stadtteile, Kanten die Brücken. Besonderheit: Zwischen zwei Knoten gibt es teilweise **zwei** Kanten. Man nennt das einen Multigraphen. Das Graph-Labor und die Klasse `Graph` erlauben höchstens eine Kante je Knotenpaar.

b) Kneiphof hat den Grad 5, die drei anderen Stadtteile haben den Grad 3. Ein Zwischenknoten braucht einen **geraden** Grad.

c) Den Spaziergang gibt es nicht: Alle vier Knoten haben einen ungeraden Grad, aber höchstens zwei Knoten dürfen Start und Ziel sein. Die Regel: In einem zusammenhängenden Graphen gibt es genau dann einen Weg, der jede Kante genau einmal benutzt, wenn **kein oder genau zwei** Knoten einen ungeraden Grad haben. Bei zweien sind sie Start und Ziel. Leonhard Euler hat das Problem 1736 behandelt. Oft wird das als Beginn der Graphentheorie bezeichnet.

d) Die beiden unteren Ecken haben den Grad 3, die beiden oberen den Grad 4, die Dachspitze den Grad 2. Man muss also an einer **unteren** Ecke beginnen und endet an der anderen.

:::

---

## Selbsttest

::::multievent{id="java-graph-modellieren-selbsttest"}

**1. Du verschiebst einen Knoten in der Zeichnung. Was gilt?**

{r1{!Der Graph bleibt derselbe.}}

{r1{Die Gewichte ändern sich.}}

{r1{Es entsteht ein neuer Graph.}}

{h{Es zählt nur, wer mit wem verbunden ist.}}
{H{Richtig! Die Lage gehört zur Zeichnung, nicht zum Graphen.}}

**2. Ein ungerichteter Graph hat 12 Kanten. Wie groß ist die Summe aller Grade?**

{z{24}}

{h{Jede Kante hat zwei Enden.}}
{H{Richtig! Jede Kante zählt an beiden Enden mit.}}

**3. Welche Beziehungen modelliert man sinnvoll mit gerichteten Kanten?** (Mehrfachauswahl)

{c1{!Seite X verlinkt auf Seite Y.}}

{c1{X und Y sind Geschwister.}}

{c1{!X muss vor Y erledigt sein.}}

{c1{X und Y sitzen nebeneinander.}}

{h{Gilt die Beziehung auch umgekehrt, wenn man X und Y tauscht?}}
{H{Richtig! Geschwister und Sitznachbarn sind gegenseitig, die anderen beiden nicht.}}

**4. Was unterscheidet einen Baum von einem beliebigen ungerichteten Graphen?**

{r2{Ein Baum hat immer Gewichte.}}

{r2{Ein Baum hat höchstens zwei Kanten je Knoten.}}

{r2{!Ein Baum ist zusammenhängend und enthält keinen Kreis.}}

{h{Denk daran, was in einem Graphen erlaubt ist, in einem Baum aber nicht.}}
{H{Richtig!}}

**5. Wie viele Kanten hat ein Knoten mit dem Grad 0?**

{r3{eine zu sich selbst}}

{r3{!keine}}

{r3{Das ist nicht erlaubt.}}

{h{Erinnere dich an Eli aus dem Zeltlager.}}
{H{Richtig! Einzelne Knoten ohne Kanten sind erlaubt.}}

**6. Der Weg A – C – F – G hat die Gewichte 2, 8 und 4. Wie groß ist seine Länge nach Gewicht?**

{z{14}}

{h{Addiere die Gewichte der Kanten.}}
{H{Richtig!}}

::::
