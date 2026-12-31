---
title: Vom Automaten zur Grammatik
index: 1
lang: de
permaid: automaten-zur-grammatik
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Vom Automaten zur Grammatik

Lies diese beiden Zeilen nebeneinander: „In z₀ ein `a` lesen und nach z₁ gehen.“ „Aus Z₀ ein `a` erzeugen, übrig bleibt Z₁.“ Fällt dir etwas auf?

<!-- KLP QPh, Formale Sprachen und Automaten: erläutern den Zusammenhang zwischen Grammatiken und endlichen Automaten (A) -->

## Zwei Sprechweisen für dasselbe

<automat-labor id="automaten-zur-grammatik-beispiel-automat" fest titel="Mindestens ein b, als Automat" alphabet="ab" zustaende=">S A*" uebergaenge="S a S; S b A; A ab A" nur="diagramm lauf" wort="aba"></automat-labor>

<grammatik-ableitung id="automaten-zur-grammatik-beispiel-grammatik" titel="Mindestens ein b, als Grammatik" regeln="S → aS | bA; A → aA | bA | ε" ziel="aba"></grammatik-ableitung>

:::snippet{#aufgabe}
Lass den Automaten `aba` lesen und leite `aba` in der Grammatik ab. Schreibe beides untereinander:

- Weg im Automaten: S –a→ S –b→ …
- Ableitung: S ⇒ aS ⇒ …

Was entspricht dem Ende im Endzustand?
:::

::::collapsible{title="Auflösung"}

- Weg: S –a→ S –b→ A –a→ A, und A ist Endzustand
- Ableitung: S ⇒ aS ⇒ abA ⇒ abaA ⇒ aba

Das Nichtterminal am Ende der Satzform ist immer der **aktuelle Zustand**. Die Zeichen davor sind das **bisher Gelesene**. Dem Ende im Endzustand entspricht der Schritt A → ε.
::::

:::snippet{#merken}
**Vom endlichen Automaten zur rechtsregulären Grammatik**

| Automat | Grammatik |
| --- | --- |
| Zustand | Nichtterminal |
| Startzustand | Startsymbol |
| Eingabealphabet Σ | Terminale T |
| Übergang von A mit a nach B | Produktion A → aB |
| Endzustand A | Produktion A → ε |

Das Verfahren klappt für DEAs und für NEAs.
:::

**Warum das stimmt:** Jeder Weg des Automaten, der ein Wort w liest und in einem Endzustand endet, lässt sich Schritt für Schritt in eine Ableitung von w übersetzen und umgekehrt. Also akzeptiert der Automat genau die Wörter, die die Grammatik erzeugt.

:::alert{info}
Ein **Fangzustand** liefert Produktionen, die nie zu einem fertigen Wort führen. Du darfst sie und alle Produktionen, die zu ihnen führen, weglassen. Die Sprache ändert sich dadurch nicht.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Übersetzen**

Übersetze den Automaten in eine rechtsreguläre Grammatik. Zwei Produktionen stehen schon da.
:::

<automat-labor id="automaten-zur-grammatik-basis-automat" fest titel="Ungerade viele Einsen" alphabet="01" zustaende=">S A*" uebergaenge="S 0 S; S 1 A; A 0 A; A 1 S" nur="diagramm"></automat-labor>

<grammatik-ableitung id="automaten-zur-grammatik-basis" aendern form-zeigen titel="Deine Grammatik" regeln="S → 0S | 1A" verlangt="rechtsregulaer" tests="ε:nein; 1:ja; 0:nein; 01:ja; 10:ja; 11:nein; 0110:nein; 111:ja; 10101:ja"></grammatik-ableitung>

::::collapsible{title="Tipp"}

Von A gehen zwei Pfeile aus, und A ist Endzustand. Das sind drei Produktionen.
::::

:::protect{password="auto-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<grammatik-ableitung id="automaten-zur-grammatik-basis-loesung" titel="Lösung" regeln="S → 0S | 1A; A → 0A | 1S | ε" verlangt="rechtsregulaer" ziel="10101"></grammatik-ableitung>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Mit Fangzustand**

a) Übersetze den DEA **vollständig**, auch den Fangzustand F.

b) Streiche alle nutzlosen Produktionen.

c) Beschreibe die Sprache in Worten und erkläre am Wort `abab`, wie Weg und Ableitung zusammenhängen.
:::

<automat-labor id="automaten-zur-grammatik-fang-automat" fest titel="Ein DEA mit Fangzustand" alphabet="ab" zustaende=">S*@0,0 A@170,0 F@85,140" uebergaenge="S a A; S b F; A b S; A a F; F ab F" nur="diagramm tabelle"></automat-labor>

<grammatik-ableitung id="automaten-zur-grammatik-fang" aendern form-zeigen titel="Deine Grammatik" regeln="S → aA" verlangt="rechtsregulaer" tests="ε:ja; ab:ja; a:nein; ba:nein; abab:ja; aba:nein; aabb:nein; ababab:ja"></grammatik-ableitung>

::::collapsible{title="Tipp zu b)"}

Aus F entsteht nie ein Wort ohne Nichtterminal. Welche Produktionen enthalten ein F?
::::

:::protect{password="auto-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) S → aA | bF | ε, A → bS | aF, F → aF | bF

b)

<grammatik-ableitung id="automaten-zur-grammatik-fang-loesung" titel="Ohne nutzlose Produktionen" regeln="S → aA | ε; A → bS" verlangt="rechtsregulaer" ziel="abab"></grammatik-ableitung>

c) L = { (ab)ⁿ | n ≥ 0 }. Weg: S –a→ A –b→ S –a→ A –b→ S, und S ist Endzustand. Ableitung: S ⇒ aA ⇒ abS ⇒ abaA ⇒ ababS ⇒ abab. In jedem Schritt ist das Nichtterminal der aktuelle Zustand. Der letzte Schritt S → ε entspricht dem Ende im Endzustand S.
:::

:::snippet{#challenge}
**Knobelaufgabe: Linksregulär geht auch**

Aus einem Automaten kann man auch direkt eine **linksreguläre** Grammatik gewinnen. Dabei bekommt jedes Nichtterminal eine andere Bedeutung: „Aus A entstehen alle Wörter, die vom Startzustand **zu** A führen.“

a) Überlege: Was wird aus einem Übergang von A mit a nach B? Was gehört zum Startzustand, was zum Endzustand?

b) Wende dein Verfahren auf den Automaten „Mindestens ein b“ vom Anfang dieser Seite an.

c) Was tust du, wenn der Automat mehrere Endzustände hat?
:::

<grammatik-ableitung id="automaten-zur-grammatik-links" aendern form-zeigen titel="Linksregulär: mindestens ein b" regeln="A → Ab" start="A" verlangt="linksregulaer" tests="ε:nein; b:ja; a:nein; ab:ja; ba:ja; aab:ja; aaa:nein; bab:ja"></grammatik-ableitung>

:::alert{info}
Das Labor nimmt hier A als Startsymbol.
:::

::::collapsible{title="Tipp"}

Jedes Wort, das zu B führt, besteht aus einem Wort, das zu A führt, und dem letzten Zeichen a.
::::

:::protect{password="auto-5-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Aus dem Übergang von A mit a nach B wird **B → Aa**. Der Startzustand bekommt eine ε-Produktion, denn dorthin kommt man, ohne etwas zu lesen. Gibt es genau einen Endzustand, wird er das **Startsymbol**.

b)

<grammatik-ableitung id="automaten-zur-grammatik-links-loesung" titel="Linksregulär (Lösung)" regeln="A → Sb | Aa | Ab; S → Sa | ε" start="A" verlangt="linksregulaer" ziel="aba"></grammatik-ableitung>

c) Man führt ein neues Startsymbol S′ ein. Es bekommt alle rechten Seiten, die zu einem der Endzustände gehören. Ist der Startzustand ein Endzustand, gehört dazu auch S′ → ε.
:::

---

## Selbsttest

::::multievent

**1. Welche Produktion gehört zum Übergang von A mit b nach C?**

{r1{!A → bC}}

{r1{C → bA}}

{r1{A → Cb}}

{h{Erst wird das Zeichen gelesen, dann wechselt der Zustand.}}
{H{Richtig!}}

**2. Ein Endzustand B wird übersetzt. Welche Produktion kommt dazu?**

{r2{B → B}}

{r2{!B → ε}}

{r2{S → B}}

{h{Hier darf das Wort aufhören.}}
{H{Richtig!}}

**3. Ein DEA hat 3 Zustände, 2 Zeichen und einen Endzustand. Wie viele Produktionen liefert das Verfahren, wenn du nichts weglässt?**

Antwort: {z{7}}

{h{Ein Übergang je Zustand und Zeichen, dazu der Endzustand.}}
{H{Richtig!}}

**4. In der Ableitung steht gerade abbA. Was sagt das über den Automaten?**

{r4{!Er hat abb gelesen und ist im Zustand A.}}

{r4{Er hat noch abb vor sich.}}

{r4{Er hat abbA akzeptiert.}}

{h{Terminale sind schon erzeugt, also gelesen.}}
{H{Richtig!}}

**5. Warum darf man Produktionen zu einem Fangzustand weglassen?**

{r5{!Aus ihnen entsteht nie ein fertiges Wort.}}

{r5{Weil der Automat sonst kein DEA wäre.}}

{r5{Weil eine Grammatik keine Schleifen haben darf.}}

{h{Kommt man aus dem Fangzustand zu einem Endzustand?}}
{H{Richtig!}}

::::
