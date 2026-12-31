---
title: Diagramm und Tabelle
index: 2
lang: de
permaid: automaten-diagramm-tabelle
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# Diagramm und Tabelle

Bisher hast du Geräte beschrieben. Jetzt drehst du die Sicht um: Der Automat bekommt ein Wort und beantwortet eine einzige Frage: **Gehört es dazu oder nicht?**

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M), Zustandsübergangsdiagramme und Zustandsübergangstabellen -->

## Ja oder nein

Ein Teil der Zustände wird als :t[Endzustand]{#endzustand} markiert, im Diagramm mit einem doppelten Kreis. Ist das ganze Wort gelesen und der Automat in einem Endzustand, heißt die Antwort „ja“.

:::snippet{#aufgabe}
**Erst vorhersagen:** Welche der Wörter `aa`, `aba`, `abba` und `bab` akzeptiert dieser Automat? Notiere deine Vermutung und prüfe sie dann.
:::

<automat-labor id="automaten-diagramm-tabelle-gerade-a" fest titel="Ein Automat, zwei Zustände" alphabet="ab" zustaende=">z0* z1" uebergaenge="z0 a z1; z1 a z0; z0 b z0; z1 b z1" wort="abba"></automat-labor>

::::collapsible{title="Auflösung"}

Akzeptiert werden `aa`, `aba` und `abba`, nicht aber `bab`. Bei jedem `a` wechselt der Zustand, bei `b` passiert nichts. In `z0` ist der Automat deshalb immer nach einer **geraden Anzahl** von `a`. Auch das Wort ohne Zeichen gehört dazu, denn 0 ist gerade.
::::

## Die genaue Beschreibung

:::snippet{#definition}
Ein :t[deterministischer endlicher Automat]{#deterministischer-endlicher-automat} (**DEA**) ist ein 5-Tupel **A = (Z, Σ, δ, z₀, E)** mit

- **Z**: endliche, nicht leere Menge der **Zustände**
- **Σ** (Sigma): endliche, nicht leere Menge der Eingabezeichen, das **Eingabealphabet**
- **δ** (Delta): Z × Σ → Z, die **Zustandsübergangsfunktion**
- **z₀** ∈ Z: der **Startzustand**
- **E** ⊆ Z: die Menge der **Endzustände**

δ ordnet **jedem** Zustand und **jedem** Zeichen **genau einen** Folgezustand zu. Deshalb heißt der Automat *deterministisch*: Es steht immer fest, wie es weitergeht.
:::

:::snippet{#definition}
Ein **Wort** ist eine endliche Folge von Zeichen aus Σ. Das **leere Wort** ohne Zeichen heißt :t[ε]{#leeres-wort} (Epsilon).

Der Automat **akzeptiert** ein Wort, wenn er nach dem Lesen **aller** Zeichen in einem Endzustand ist.
:::

Der Automat von oben ist A = ({z₀, z₁}, {a, b}, δ, z₀, {z₀}). Die Funktion δ schreibt man als **Zustandsübergangstabelle**: je Zustand eine Zeile, je Zeichen eine Spalte.

| δ | a | b |
| --- | --- | --- |
| → z₀ (Ende) | z₁ | z₀ |
| z₁ | z₀ | z₁ |

:::snippet{#merken}
- Ein DEA hat **einen** Startzustand, aber beliebig viele Endzustände, auch keinen.
- ε wird genau dann akzeptiert, wenn der **Startzustand ein Endzustand** ist.
- In der Tabelle eines DEA bleibt **kein Feld leer**, und in keinem Feld stehen zwei Zustände.
- Wörter, die nicht mehr zu retten sind, landen in einem **Fangzustand**: Er ist kein Endzustand, und alle seine Übergänge führen zu ihm selbst.
:::

:::alert{info}
Manche Bücher lassen den Fangzustand und die Pfeile dorthin weg, um das Diagramm übersichtlich zu halten. In diesem Lernpfad zeichnen wir ihn beim DEA immer.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Von der Tabelle zum Diagramm**

Zeichne den Automaten zu dieser Tabelle. Startzustand ist z₀, einziger Endzustand ist z₂.

| δ | a | b |
| --- | --- | --- |
| z₀ | z₁ | z₀ |
| z₁ | z₁ | z₂ |
| z₂ | z₂ | z₂ |

Nenne danach zwei Wörter, die er akzeptiert, und zwei, die er nicht akzeptiert.
:::

<automat-labor id="automaten-diagramm-tabelle-tabelle" titel="Von der Tabelle zum Diagramm" alphabet="ab" zustaende=">z0 z1 z2" uebergaenge="z0 a z1" tests="ε:nein; a:nein; b:nein; ab:ja; ba:nein; bab:ja; abba:ja; bbaa:nein"></automat-labor>

::::collapsible{title="Tipp 1: Eine Zeile, ein Zustand"}

Die Zeile z₀ sagt, welche Pfeile bei z₀ **beginnen**: mit `a` nach z₁, mit `b` zurück zu z₀. Der zweite Pfeil ist eine Schleife.
::::

::::collapsible{title="Tipp 2: Den Endzustand setzen"}

Wähle z₂ im Diagramm aus und setze den Haken bei „Endzustand“.
::::

:::protect{password="auto-1-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-diagramm-tabelle-tabelle-loesung" fest titel="Lösung" alphabet="ab" zustaende=">z0 z1 z2*" uebergaenge="z0 a z1; z0 b z0; z1 a z1; z1 b z2; z2 ab z2" nur="diagramm tabelle"></automat-labor>

Akzeptiert werden zum Beispiel `ab` und `bab`, nicht akzeptiert werden `ba` und `aa`. Der Automat akzeptiert genau die Wörter, in denen irgendwo `ab` vorkommt.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Vom Diagramm zum 5-Tupel**

Der Automat prüft Türcodes aus den Ziffern 0 und 1.

a) Gib A = (Z, Σ, δ, z₀, E) vollständig an, δ als Tabelle.

b) Notiere die Zustandsfolge für `0110` und für `100`.

c) Welcher Zustand ist ein Fangzustand? Woran erkennst du ihn?
:::

<automat-labor id="automaten-diagramm-tabelle-tuercode" fest titel="Türcodes" alphabet="01" zustaende=">z0@0,0 z1@150,0 z2*@300,0 z3@150,140" uebergaenge="z0 0 z1; z0 1 z3; z1 1 z2; z1 0 z3; z2 1 z2; z2 0 z3; z3 0 z3; z3 1 z3" nur="diagramm"></automat-labor>

::textinput{id="automaten-diagramm-tabelle-tuercode-text" placeholder="Z = … · Σ = … · E = … · Folge für 0110: … · Folge für 100: …" height="120px"}

:::protect{password="auto-1-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) A = ({z₀, z₁, z₂, z₃}, {0, 1}, δ, z₀, {z₂}) mit

| δ | 0 | 1 |
| --- | --- | --- |
| z₀ | z₁ | z₃ |
| z₁ | z₃ | z₂ |
| z₂ | z₃ | z₂ |
| z₃ | z₃ | z₃ |

b) `0110`: z₀, z₁, z₂, z₂, z₃, also nicht akzeptiert. `100`: z₀, z₃, z₃, z₃, also nicht akzeptiert.

c) z₃. Er ist kein Endzustand, und mit jedem Zeichen bleibt der Automat dort.
:::

:::snippet{#challenge}
**Knobelaufgabe: Wie viele Automaten gibt es?**

Betrachte alle DEAs mit den Zuständen z₀ und z₁, dem Alphabet {a, b} und dem Startzustand z₀.

a) Wie viele verschiedene Tabellen für δ gibt es? Wie viele Möglichkeiten gibt es für E?

b) Wie viele DEAs sind es insgesamt?

c) Finde zwei **verschiedene** dieser DEAs, die genau dieselben Wörter akzeptieren.
:::

::::collapsible{title="Tipp zu a)"}

Die Tabelle hat vier Felder. In jedem steht z₀ oder z₁. Bei E darfst du für jeden Zustand einzeln entscheiden, ob er dazugehört.
::::

:::protect{password="auto-1-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 2⁴ = 16 Tabellen und 2² = 4 Mengen E.

b) 16 · 4 = **64** DEAs.

c) Zum Beispiel alle DEAs mit E = {}: Sie akzeptieren kein einziges Wort, egal wie die Tabelle aussieht. Ebenso akzeptieren alle mit E = {z₀, z₁} jedes Wort. Unter den 64 Automaten stecken nur **26** verschiedene Sprachen. Diese Zahl hat ein Programm durch Ausprobieren ermittelt.
:::

---

## Selbsttest

::::multievent

**1. Wann akzeptiert ein DEA ein Wort?**

{r1{wenn er unterwegs einen Endzustand besucht}}

{r1{!wenn er nach dem letzten Zeichen in einem Endzustand ist}}

{r1{wenn er wieder im Startzustand ankommt}}

{h{Es zählt nur der Zustand ganz am Ende.}}
{H{Richtig!}}

**2. Welches Symbol steht für das leere Wort?**

{r2{Σ}}

{r2{δ}}

{r2{!ε}}

{h{Σ ist das Alphabet, δ die Übergangsfunktion.}}
{H{Richtig!}}

**3. Wann akzeptiert ein DEA das leere Wort?**

{r3{!wenn der Startzustand ein Endzustand ist}}

{r3{immer}}

{r3{nie, denn er liest ja nichts}}

{h{Wo steht der Automat, bevor er etwas gelesen hat?}}
{H{Richtig!}}

**4. Welche Aussagen gelten für jeden DEA?** (Mehrfachauswahl)

{c4{!Er hat genau einen Startzustand.}}

{c4{!Von jedem Zustand geht mit jedem Zeichen genau ein Übergang aus.}}

{c4{Er hat genau einen Endzustand.}}

{c4{Er hat einen Fangzustand.}}

{h{Sieh dir die Definition noch einmal an.}}
{H{Richtig. Endzustände darf es beliebig viele geben, und ein Fangzustand ist nicht immer nötig.}}

**5. Ein DEA hat 5 Zustände und das Alphabet {a, b, c}. Wie viele Felder hat seine Tabelle ohne die Beschriftung?**

Antwort: {z{15}}

{h{Zeilen mal Spalten.}}
{H{Richtig!}}

**6. Was bedeutet δ(z1, b) = z3?**

{r6{Von z3 kommt man mit b nach z1.}}

{r6{!Von z1 kommt man mit b nach z3.}}

{r6{z1 und z3 sind Endzustände.}}

{h{In der Klammer stehen der aktuelle Zustand und das gelesene Zeichen.}}
{H{Richtig!}}

::::
