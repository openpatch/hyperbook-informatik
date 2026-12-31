---
title: Kontextfreie Grammatiken
index: 2
lang: de
permaid: automaten-kontextfrei
keywords:
  - automaten
  - qphase
scripts:
  - /wc/grammatik-ableitung.js
---

# Kontextfreie Grammatiken

Für aⁿbⁿ gibt es keinen endlichen Automaten und keine reguläre Grammatik. Eine Grammatik mit nur zwei Produktionen beschreibt die Sprache trotzdem. Was macht sie anders?

<!-- KLP QPh, Formale Sprachen und Automaten: ermitteln die formale Sprache, die durch eine Grammatik erzeugt wird (A), bewerten Grammatiken (A) -->

## Von innen nach außen

:::snippet{#aufgabe}
**Erst vorhersagen:** Welches Wort entsteht, wenn du dreimal S → aSb und dann S → ε anwendest?
:::

<grammatik-ableitung id="automaten-kontextfrei-anbn" form-zeigen titel="Zwei Produktionen genügen" regeln="S → aSb | ε" ziel="aaabbb" woerter="8"></grammatik-ableitung>

::::collapsible{title="Auflösung"}

S ⇒ aSb ⇒ aaSbb ⇒ aaaSbbb ⇒ aaabbb. In **einem** Schritt entstehen ein `a` **und** ein `b`. So können sie nie aus dem Gleichgewicht geraten. Niemand muss zählen.
::::

:::snippet{#definition}
Eine Grammatik heißt :t[kontextfrei]{#kontextfreie-grammatik}, wenn links in jeder Produktion **genau ein Nichtterminal** steht. Rechts darf ein **beliebiges Wort** aus Terminalen und Nichtterminalen stehen, auch ε.

Eine Sprache heißt **kontextfrei**, wenn es eine kontextfreie Grammatik für sie gibt.
:::

*Kontextfrei* bedeutet: Ein Nichtterminal darf immer ersetzt werden, egal was links und rechts davon steht.

:::snippet{#merken}
- Jede reguläre Grammatik ist auch kontextfrei. Also ist **jede reguläre Sprache kontextfrei**.
- Umgekehrt gilt das nicht: { aⁿbⁿ | n ≥ 0 } ist kontextfrei, aber **nicht regulär**.
- Kontextfreie Grammatiken können **verschachteln**: Was zuerst geöffnet wird, wird zuletzt geschlossen.
:::

| | reguläre Grammatik | kontextfreie Grammatik |
| --- | --- | --- |
| rechte Seite | ε, ein Terminal oder ein Terminal mit einem Nichtterminal am festgelegten Ende | beliebig |
| Wort wächst | nur an einem Ende | auch in der Mitte |
| Beispiel | Preise, Postleitzahlen | Klammern, Rechenausdrücke |

:::alert{info}
**Im Grundkurs** liest, vergleichst und bewertest du kontextfreie Grammatiken. **Im Leistungskurs** entwickelst du sie in [Kapitel 8](../08-kellerautomaten) auch selbst.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Klammern ableiten**

Die Grammatik S → (S)S | ε erzeugt genau die richtig geklammerten Ausdrücke.

a) Leite `(()())` ab und sieh dir den Ableitungsbaum an.

b) Woran erkennst du im Baum, welche Klammern zusammengehören?

c) Begründe, warum `())(` nicht ableitbar ist.
:::

<grammatik-ableitung id="automaten-kontextfrei-klammern" form-zeigen titel="Klammerausdrücke" regeln="S → (S)S | ε" ziel="(()())"></grammatik-ableitung>

::::collapsible{title="Tipp zu a)"}

Die erste öffnende Klammer gehört zur letzten schließenden. Das rechte S im ersten Schritt wird also am Ende leer.
::::

:::protect{password="auto-6-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel: S ⇒ (S)S ⇒ ((S)S)S ⇒ (()S)S ⇒ (()(S)S)S ⇒ (()()S)S ⇒ (()())S ⇒ (()())

b) Zusammengehörige Klammern hängen am **selben** Knoten S, denn sie entstehen im selben Schritt.

c) Jede Klammer entsteht zusammen mit ihrer Partnerin, und die öffnende steht dabei immer links. In `())(` hat die letzte öffnende Klammer rechts keine Partnerin.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Eine Sprache ermitteln und abgrenzen**

Gegeben ist die Grammatik S → aSa | bSb | a | b | ε.

a) Ermittle die Sprache. Gib auch drei Wörter an, die **nicht** dazugehören.

b) Welche Produktionen musst du streichen, damit nur Wörter **gerader** Länge entstehen?

c) Ist die Sprache regulär? Begründe.
:::

<grammatik-ableitung id="automaten-kontextfrei-palindrome" form-zeigen titel="Welche Sprache?" regeln="S → aSa | bSb | a | b | ε" woerter="4"></grammatik-ableitung>

::textinput{id="automaten-kontextfrei-palindrome-text" placeholder="a) … nicht dazu gehören … b) … c) …" height="120px"}

:::protect{password="auto-6-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Alle **Palindrome** über {a, b}: Wörter, die vorwärts und rückwärts gleich lauten. In jedem Schritt kommt außen links und rechts dasselbe Zeichen dazu. Nicht dazu gehören zum Beispiel `ab`, `aab` und `abab`.

b) S → a und S → b. Dann bleibt in der Mitte immer ε.

c) Nein. Von den Wörtern b, ab, aab, …, aᵏb würden in einem DEA mit k Zuständen zwei im selben Zustand enden, aⁱb und aʲb mit i ≠ j. Mit der Fortsetzung aⁱ ist das erste ein Palindrom, das zweite nicht.
:::

:::snippet{#challenge}
**Knobelaufgabe: Punkt vor Strich**

Zwei Grammatiken erzeugen Rechenausdrücke. `x` steht für eine beliebige Zahl.

- **G₁:** E → E+E | E\*E | x
- **G₂:** E → E+T | T, T → T\*F | F, F → x

a) Leite `x+x*x` mit G₁ auf **zwei** Arten ab, sodass verschiedene Bäume entstehen.

b) Ein Programm rechnet einen Ausdruck aus, indem es den Baum von unten nach oben auswertet. Berechne für `2+3*4` beide Bäume aus a).

c) Leite denselben Ausdruck mit G₂ ab. Warum gibt es nur noch einen Baum, und warum ist es der richtige?

d) Bewerte beide Grammatiken für den Einsatz in einem Taschenrechner.
:::

<grammatik-ableitung id="automaten-kontextfrei-mehrdeutig" titel="Grammatik G₁" regeln="E → E+E | E*E | x" ziel="x+x*x"></grammatik-ableitung>

<grammatik-ableitung id="automaten-kontextfrei-eindeutig" titel="Grammatik G₂" regeln="E → E+T | T; T → T*F | F; F → x" ziel="x+x*x"></grammatik-ableitung>

::::collapsible{title="Tipp zu a)"}

Beginne einmal mit E → E+E und einmal mit E → E\*E.
::::

:::protect{password="auto-6-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Beginnt man mit E → E+E, hängt die Multiplikation **unter** dem Plus. Beginnt man mit E → E\*E, hängt die Addition unter dem Mal.

b) Erster Baum: 2 + (3 · 4) = **14**. Zweiter Baum: (2 + 3) · 4 = **20**. Dasselbe Wort bekommt zwei Bedeutungen.

c) In G₂ kann unter einem Mal nur noch F stehen, also kein Plus mehr. Das Plus muss deshalb zuerst, also weiter oben im Baum, erzeugt werden. Der einzige Baum ergibt 14. Punkt vor Strich steckt in der Grammatik.

d) Beide erzeugen dieselbe Sprache, und G₁ ist kürzer. G₁ ist aber **mehrdeutig** und legt das Ergebnis nicht fest. Für einen Taschenrechner ist G₂ geeignet. Kurz ist nicht immer gut.
:::

:::snippet{#brain}
**Grammatiken in echten Programmiersprachen:** Der Aufbau (die *Syntax*) von Java ist zu großen Teilen durch eine kontextfreie Grammatik festgelegt. Der Übersetzer baut aus deinem Quelltext einen Baum. Gelingt das nicht, meldet er einen Syntaxfehler, etwa bei einer fehlenden Klammer. Wörter wie Namen und Zahlen erkennt er vorher mit regulären Mitteln.
:::

---

## Selbsttest

::::multievent

**1. Was unterscheidet eine kontextfreie von einer regulären Grammatik?**

{r1{Links dürfen mehrere Nichtterminale stehen.}}

{r1{!Rechts darf ein beliebiges Wort aus Terminalen und Nichtterminalen stehen.}}

{r1{Es gibt kein Startsymbol.}}

{h{Vergleiche S → aSb mit S → aS.}}
{H{Richtig!}}

**2. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c2{!Jede reguläre Sprache ist kontextfrei.}}

{c2{Jede kontextfreie Sprache ist regulär.}}

{c2{!Die Sprache der aⁿbⁿ ist kontextfrei.}}

{c2{Eine Sprache kann nicht regulär und kontextfrei zugleich sein.}}

{h{Die regulären Sprachen sind ein Teil der kontextfreien.}}
{H{Richtig!}}

**3. Welche Grammatik ist kontextfrei, aber nicht regulär?**

{r3{!S → aSb oder S → ε}}

{r3{S → aS oder S → b}}

{r3{S → Sa oder S → b}}

{h{Suche ein Nichtterminal in der Mitte.}}
{H{Richtig!}}

**4. Wann heißt eine Grammatik mehrdeutig?**

{r4{wenn sie zwei Nichtterminale hat}}

{r4{!wenn ein Wort zwei verschiedene Ableitungsbäume hat}}

{r4{wenn sie mehrere Wörter erzeugt}}

{h{Denk an den Taschenrechner.}}
{H{Richtig!}}

**5. Welches Wort erzeugt S → aSa oder S → b nicht?**

{r5{aba}}

{r5{b}}

{r5{!abaa}}

{r5{aabaa}}

{h{Links und rechts vom b stehen immer gleich viele a.}}
{H{Richtig!}}

**6. Wie viele Schritte braucht aaabbb mit S → aSb und S → ε?**

Antwort: {z{4}}

{h{Drei Paare und ein Abschluss.}}
{H{Richtig!}}

::::
