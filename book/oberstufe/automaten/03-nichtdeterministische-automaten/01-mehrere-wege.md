---
title: Mehrere Wege
index: 1
lang: de
permaid: automaten-mehrere-wege
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Mehrere Wege

Du suchst in einem langen Text nach dem Wort „ananas“. Bei jedem `a` könnte es losgehen, oder auch nicht. Ein DEA muss sich dafür geschickt merken, wie viel gerade passt. Einfacher wäre: bei jedem `a` **beide** Möglichkeiten im Blick behalten.

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M), ermitteln die Sprache, die ein endlicher Automat akzeptiert (DI) -->

## Ein Automat mit Wahlmöglichkeiten

:::snippet{#aufgabe}
**Erst vorhersagen:** Dieser Automat hat bei z₀ mit `a` zwei Pfeile, und bei z₂ fehlen Pfeile. Lies das Wort `aab`. In welchen Zuständen könnte der Automat nach jedem Zeichen sein? Prüfe mit „Schritt“.
:::

<automat-labor id="automaten-mehrere-wege-endet-ab" typ="nea" fest titel="Zwei Pfeile mit a" alphabet="ab" zustaende=">z0 z1 z2*" uebergaenge="z0 ab z0; z0 a z1; z1 b z2" wort="aab"></automat-labor>

::::collapsible{title="Auflösung"}

| gelesen | mögliche Zustände |
| --- | --- |
| nichts | {z₀} |
| `a` | {z₀, z₁} |
| `aa` | {z₀, z₁} |
| `aab` | {z₀, z₂} |

Beim zweiten `a` endet der Weg über z₁, denn dort gibt es kein `a`. Dafür beginnt von z₀ aus ein neuer. Am Ende ist mit z₂ ein Endzustand dabei: `aab` wird akzeptiert.
::::

:::snippet{#definition}
Ein :t[nichtdeterministischer endlicher Automat]{#nichtdeterministischer-endlicher-automat} (**NEA**) ist ein 5-Tupel **A = (Z, Σ, δ, z₀, E)**. Z, Σ, z₀ und E sind wie beim DEA erklärt. Anders ist nur

- **δ**: Z × Σ → **P(Z)**

P(Z) ist die Potenzmenge von Z, also die Menge aller Teilmengen. δ ordnet jedem Zustand und jedem Zeichen eine **Menge** von Folgezuständen zu. Sie darf **mehrere** Zustände enthalten oder **leer** sein (∅).

Der NEA **akzeptiert** ein Wort, wenn es **mindestens einen** Weg gibt, der vom Startzustand aus das ganze Wort liest und in einem Endzustand endet.
:::

:::snippet{#merken}
- Mehrdeutiger Übergang: Der Automat verfolgt **alle** Möglichkeiten.
- Fehlender Übergang (∅): Dieser Weg **endet** erfolglos. Einen Fangzustand braucht man nicht.
- Ein einziger erfolgreicher Weg genügt. Alle anderen dürfen scheitern.
- „Nichtdeterministisch“ heißt **nicht zufällig**. Ob ein Wort akzeptiert wird, steht immer fest.
:::

:::alert{info}
Dieser Lernpfad benutzt NEAs mit genau einem Startzustand und **ohne ε-Übergänge**. Jeder Übergang liest also genau ein Zeichen.
:::

Als Tabelle steht in jedem Feld eine Menge:

| δ | a | b |
| --- | --- | --- |
| → z₀ | {z₀, z₁} | {z₀} |
| z₁ | ∅ | {z₂} |
| z₂ (Ende) | ∅ | ∅ |

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Enthält bab**

Der NEA soll alle Wörter über {a, b} akzeptieren, in denen `bab` vorkommt.

a) Ergänze die fehlenden Übergänge.

b) Lies `babab` Schritt für Schritt. Wie viele Wege sind am Ende erfolgreich?
:::

<automat-labor id="automaten-mehrere-wege-bab" typ="nea" titel="Enthält bab" alphabet="ab" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 a z0; z0 b z1" tests="ε:nein; bab:ja; abab:ja; bba:nein; bbab:ja; babaa:ja; babb:ja; baab:nein; babab:ja; ab:nein"></automat-labor>

::::collapsible{title="Tipp 1: Die Kette"}

Zuerst die Kette z₀, z₁, z₂, z₃ mit den Zeichen `b`, `a`, `b`.
::::

::::collapsible{title="Tipp 2: Davor und danach"}

Vor `bab` darf alles Mögliche stehen, auch ein `b`. Danach auch. Was bedeutet das für z₀ und z₃?
::::

:::protect{password="auto-3-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-mehrere-wege-bab-loesung" typ="nea" fest titel="Enthält bab (Lösung)" alphabet="ab" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 ab z0; z0 b z1; z1 a z2; z2 b z3; z3 ab z3" nur="diagramm tabelle"></automat-labor>

Neu sind: z₀ mit `b` nach z₀, z₁ mit `a` nach z₂, z₂ mit `b` nach z₃ und z₃ mit `a` und `b` nach z₃.

b) Zwei: Ein Weg nimmt das erste `bab`, der andere das zweite.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Das vorletzte Zeichen**

a) Entwickle einen **NEA** mit höchstens drei Zuständen für alle Wörter über {a, b}, deren **vorletztes** Zeichen ein `a` ist.

b) Gib für das Wort `aba` alle Wege des Automaten an. Warum wird es nicht akzeptiert?

c) Vergleiche mit dem DEA aus dem [letzten Rückblick](../02-automaten-entwickeln/04-rueckblick). Was macht den NEA einfacher?
:::

<automat-labor id="automaten-mehrere-wege-vorletztes" typ="nea" titel="Das vorletzte Zeichen ist a" alphabet="ab" zustaende=">z0" max-zustaende="3" tests="ε:nein; a:nein; aa:ja; ab:ja; ba:nein; bb:nein; aab:ja; aba:nein; bab:ja; abb:nein; baa:ja"></automat-labor>

::::collapsible{title="Tipp zu a)"}

„Rate“ bei einem `a`, dass es das vorletzte ist. Danach muss noch genau ein Zeichen kommen, und dann muss Schluss sein.
::::

:::protect{password="auto-3-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-mehrere-wege-vorletztes-loesung" typ="nea" fest titel="Das vorletzte Zeichen ist a (Lösung)" alphabet="ab" max-zustaende="3" zustaende=">z0 z1 z2*" uebergaenge="z0 ab z0; z0 a z1; z1 ab z2" nur="diagramm tabelle"></automat-labor>

b) Es gibt drei Wege:

- z₀, z₀, z₀, z₀: endet in keinem Endzustand
- z₀, z₀, z₀, z₁: endet in keinem Endzustand
- z₀, z₁, z₂, dann gibt es mit `a` keinen Übergang: Der Weg liest das Wort nicht zu Ende.

Kein Weg erfüllt beide Bedingungen.

c) Der DEA muss sich die letzten beiden Zeichen **merken**. Der NEA darf **raten**, wann das vorletzte Zeichen kommt. Falsche Vermutungen enden von selbst.
:::

:::snippet{#challenge}
**Knobelaufgabe: Entweder oder**

Entwickle einen NEA mit höchstens **sechs** Zuständen für alle Wörter über {a, b}, die mit `ab` **beginnen** oder mit `ba` **enden** (oder beides).

Achtung: Es gibt nur einen Startzustand. Warum darf er keine Schleife haben, über die später noch der Weg für den Anfang `ab` beginnen kann?
:::

<automat-labor id="automaten-mehrere-wege-oder" typ="nea" titel="Beginnt mit ab oder endet auf ba" alphabet="ab" zustaende=">z0" max-zustaende="6" tests="ε:nein; ab:ja; ba:ja; a:nein; aab:nein; abb:ja; aaba:ja; bab:nein; bba:ja; baa:nein; aabb:nein; abaa:ja"></automat-labor>

::::collapsible{title="Tipp 1: Zwei kleine Automaten"}

Zeichne zuerst zwei getrennte NEAs: einen für „beginnt mit ab“ und einen für „endet auf ba“. Führe sie dann über einen gemeinsamen Startzustand zusammen.
::::

::::collapsible{title="Tipp 2: Der erste Schritt"}

Der neue Startzustand hat alle Pfeile, die **beide** alten Startzustände hatten. Hatte einer davon eine Schleife, führt der Pfeil in den **alten** Zustand, nicht zurück zum neuen Start. Sieh danach, welche Endzustände du zusammenlegen kannst.
::::

:::protect{password="auto-3-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-mehrere-wege-oder-loesung" typ="nea" fest titel="Beginnt mit ab oder endet auf ba (Lösung)" alphabet="ab" max-zustaende="6" zustaende=">z0@0,0 a1@160,-80 a2*@320,-80 e0@160,80 e1@320,80 e2*@480,80" uebergaenge="z0 a a1; a1 b a2; a2 ab a2; z0 ab e0; z0 b e1; e0 ab e0; e0 b e1; e1 a e2" nur="diagramm tabelle lauf"></automat-labor>

Diese Lösung hat sechs Zustände und ist leicht zu verstehen: Der obere Weg prüft den Anfang, der untere das Ende.

Hätte z₀ selbst eine Schleife, könnte der obere Weg auch mitten im Wort beginnen. Der Automat würde dann zum Beispiel `aab` akzeptieren, denn darin **kommt** `ab` **vor**.
:::

---

## Selbsttest

::::multievent

**1. Wann akzeptiert ein NEA ein Wort?**

{r1{wenn alle Wege in einem Endzustand enden}}

{r1{!wenn mindestens ein Weg das ganze Wort liest und in einem Endzustand endet}}

{r1{wenn er zufällig den richtigen Weg wählt}}

{h{Ein erfolgreicher Weg genügt.}}
{H{Richtig!}}

**2. Was bedeutet ein fehlender Übergang im NEA?**

{r2{Der Automat ist ungültig.}}

{r2{Der Automat bleibt stehen, wo er ist.}}

{r2{!Dieser Weg endet ohne Erfolg.}}

{h{In der Tabelle steht dann die leere Menge.}}
{H{Richtig!}}

**3. Was liefert δ beim NEA?**

{r3{einen Zustand}}

{r3{!eine Menge von Zuständen}}

{r3{ein Zeichen}}

{h{Sie darf auch leer sein.}}
{H{Richtig!}}

**4. Ein NEA ist nach einem Wort in den möglichen Zuständen z0 und z2. Nur z2 ist Endzustand. Was gilt?**

{r4{!Das Wort wird akzeptiert.}}

{r4{Das Wort wird nicht akzeptiert.}}

{r4{Das hängt vom Zufall ab.}}

{h{Es muss nicht jeder mögliche Zustand ein Endzustand sein.}}
{H{Richtig!}}

**5. Welche Aussagen über NEAs in diesem Lernpfad stimmen?** (Mehrfachauswahl)

{c5{!Es gibt genau einen Startzustand.}}

{c5{!Mehrere Endzustände sind erlaubt.}}

{c5{Es gibt Übergänge, die kein Zeichen lesen.}}

{c5{Ein NEA braucht immer einen Fangzustand.}}

{h{Sieh dir die Definition und den Hinweis darunter an.}}
{H{Richtig!}}

**6. Alle Mengen in der Tabelle eines NEA enthalten genau einen Zustand. Was gilt dann?**

{r6{!Er verhält sich wie ein DEA.}}

{r6{Er akzeptiert jedes Wort.}}

{r6{Das ist verboten.}}

{h{Steht dann noch etwas zur Wahl?}}
{H{Richtig!}}

::::
