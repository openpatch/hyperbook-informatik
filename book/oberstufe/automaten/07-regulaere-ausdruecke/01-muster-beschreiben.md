---
title: Muster beschreiben
index: 1
lang: de
permaid: automaten-regex-muster
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/regex-tester.js
---

# Muster beschreiben

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

„Beliebig viele `a`, dann ein `b`“ sind viele Worte für eine einfache Sache. Kürzer geht es so: `a*b`.

<!-- KLP QPh LK, Formale Sprachen und Automaten: entwickeln reguläre Ausdrücke (M) -->

## Drei Bausteine

:::snippet{#definition}
Ein :t[regulärer Ausdruck]{#regulaerer-ausdruck} über einem Alphabet Σ beschreibt eine Sprache. Die einfachsten Ausdrücke sind ein einzelnes **Zeichen** aus Σ und **ε**. Aus zwei Ausdrücken R und S baut man neue:

| Schreibweise | Name | passende Wörter |
| --- | --- | --- |
| RS | Verkettung | ein Wort zu R, direkt danach ein Wort zu S |
| R\|S | Alternative | ein Wort zu R **oder** ein Wort zu S |
| R\* | Wiederholung | beliebig viele Wörter zu R hintereinander, auch keines |

**Klammern** fassen zusammen. Ohne Klammern bindet \* am stärksten, dann die Verkettung, zuletzt `|`.
:::

:::snippet{#beispiel}
| Ausdruck | Sprache |
| --- | --- |
| `ab*` | ein `a`, dann beliebig viele `b`: `a`, `ab`, `abb`, … |
| `(ab)*` | beliebig oft `ab`: ε, `ab`, `abab`, … |
| `a\|bc` | nur `a` und `bc` |
| `(a\|b)c` | nur `ac` und `bc` |
| `(a\|b)*` | alle Wörter über {a, b} |
:::

Im Kurs benutzen wir außerdem **Abkürzungen**. Sie machen Ausdrücke kürzer, aber nicht mächtiger:

| Abkürzung | bedeutet | ausführlich |
| --- | --- | --- |
| R+ | mindestens einmal | RR\* |
| R? | einmal oder keinmal | R\|ε |
| R{3} | genau dreimal | RRR |
| R{2,4} | zwei- bis viermal | RR\|RRR\|RRRR |
| [abc] | eines dieser Zeichen | a\|b\|c |
| [0-9] | eine Ziffer | 0\|1\|…\|9 |

:::alert{info}
**Schreibweise des Unterrichts:** Alle anderen Zeichen stehen für sich selbst, auch der Punkt. In Java ist das anders. Darum geht es in der [nächsten Lektion](./02-ausdruecke-bewerten). Der Tester prüft immer, ob das **ganze** Wort passt.
:::

:::snippet{#aufgabe}
**Erst vorhersagen:** Welche der Testwörter passen zu `a(b|c)*d?` Entscheide, bevor du sie einträgst: `a`, `ad`, `abcbd`, `abdd`, `d`.
:::

<regex-tester id="automaten-regex-muster-vorhersage" ausdruck="a(b|c)*d?" titel="Vorhersagen prüfen"></regex-tester>

::::collapsible{title="Auflösung"}

Es passen `a`, `ad` und `abcbd`. In `abdd` steht ein `d` zu viel, bei `d` fehlt das `a` am Anfang.
::::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Drei kleine Muster**

Entwickle zu jeder Sprache über {a, b} einen regulären Ausdruck.

a) Das Wort endet auf `ab`.

b) Das Wort beginnt mit `a` und endet mit `b`.

c) Das Wort hat genau drei Zeichen.
:::

<regex-tester id="automaten-regex-muster-basis-a" titel="a) Endet auf ab" ausdruck="ab" tests="ab:ja; aab:ja; bbab:ja; ε:nein; aba:nein; b:nein; abab:ja"></regex-tester>

<regex-tester id="automaten-regex-muster-basis-b" titel="b) Beginnt mit a und endet mit b" ausdruck="" tests="ab:ja; aab:ja; abab:ja; a:nein; b:nein; ba:nein; abba:nein; ε:nein"></regex-tester>

<regex-tester id="automaten-regex-muster-basis-c" titel="c) Genau drei Zeichen" ausdruck="" tests="aaa:ja; bab:ja; ab:nein; abab:nein; ε:nein; bbb:ja"></regex-tester>

::::collapsible{title="Tipp 1: Alles Mögliche"}

„Irgendein Wort über {a, b}“ schreibst du als `(a|b)*`. Überlege, an welchen Stellen das erlaubt ist.
::::

::::collapsible{title="Tipp 2: Ein Zeichen, egal welches"}

`(a|b)` ohne Stern oder `[ab]` steht für genau ein Zeichen.
::::

:::protect{password="auto-7-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<regex-tester id="automaten-regex-muster-basis-a-loesung" fest titel="Lösung a)" ausdruck="(a|b)*ab"></regex-tester>

<regex-tester id="automaten-regex-muster-basis-b-loesung" fest titel="Lösung b)" ausdruck="a(a|b)*b"></regex-tester>

<regex-tester id="automaten-regex-muster-basis-c-loesung" fest titel="Lösung c)" ausdruck="[ab]{3}"></regex-tester>
:::

:::snippet{#aufgabe}
**Standardaufgabe: Postleitzahlen**

a) Eine deutsche Postleitzahl hat fünf Ziffern. Entwickle einen Ausdruck.

b) Keine deutsche Postleitzahl beginnt mit `00`. Verbessere deinen Ausdruck, sodass solche Eingaben nicht mehr passen.

c) Ist danach garantiert, dass **keine** Eingabe mehr passt, die keine vergebene Postleitzahl ist? Was kann ein regulärer Ausdruck hier leisten, und was müsste ein Programm zusätzlich tun?
:::

<regex-tester id="automaten-regex-muster-plz" titel="Postleitzahlen" ausdruck="[0-9]" tests="40212:ja; 01067:ja; 10115:ja; 99999:ja; 00123:nein; 4021:nein; 402122:nein; 4O212:nein; ε:nein"></regex-tester>

::::collapsible{title="Tipp zu b)"}

Unterscheide zwei Fälle: Die erste Ziffer ist 0. Oder sie ist es nicht. Welche Ziffern sind dann an zweiter Stelle erlaubt?
::::

:::protect{password="auto-7-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `[0-9]{5}`

b)

<regex-tester id="automaten-regex-muster-plz-loesung" fest titel="Ohne 00 am Anfang" ausdruck="(0[1-9]|[1-9][0-9])[0-9]{3}" tests="40212:ja; 01067:ja; 00123:nein"></regex-tester>

c) Nein. Der Ausdruck prüft nur die **Form**. Nicht jede Zahl in dieser Form ist vergeben. Das ließe sich nur mit einer Liste aller Postleitzahlen prüfen. Man könnte zwar alle gültigen Zahlen mit `|` verbinden, aber ein solcher Ausdruck wäre riesig und müsste bei jeder Änderung angepasst werden. In der Testliste steckt übrigens eine Eingabe mit dem Buchstaben O statt einer Null.
:::

:::snippet{#challenge}
**Knobelaufgabe: Verbote**

Verbote sind mit regulären Ausdrücken unbequem, denn es gibt kein „nicht“. Entwickle Ausdrücke über {a, b} für:

a) Das Wort enthält **kein** `aa`.

b) Das Wort enthält `ab` **nicht**.

Begründe jeweils, warum dein Ausdruck alle erlaubten Wörter erfasst.
:::

<regex-tester id="automaten-regex-muster-verbot" titel="a) Kein aa" ausdruck="" tests="ε:ja; a:ja; b:ja; aba:ja; bab:ja; abab:ja; bb:ja; aa:nein; baa:nein; abaab:nein; bba:ja"></regex-tester>

::::collapsible{title="Tipp zu a)"}

Nach jedem `a` kommt ein `b`, außer das Wort ist zu Ende. Baue das Wort aus den Stücken `b` und `ab`. Welches Ende fehlt dann noch?
::::

:::protect{password="auto-7-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<regex-tester id="automaten-regex-muster-verbot-loesung" fest titel="Kein aa" ausdruck="(b|ab)*(a|ε)"></regex-tester>

Zerlege ein Wort ohne `aa` von links: Jedes `b` ist ein Stück `b`, jedes `a` mit dem folgenden `b` ein Stück `ab`. Nur ein `a` ganz am Ende bleibt übrig, dafür steht `(a|ε)`.

b)

<regex-tester id="automaten-regex-muster-verbot-ab-loesung" fest titel="Kein ab" ausdruck="b*a*"></regex-tester>

Sobald ein `a` vorkam, darf nie wieder ein `b` folgen. Also stehen alle `b` vorn und alle `a` hinten.
:::

---

## Selbsttest

::::multievent

**1. Welche Wörter passen zu a*b?** (Mehrfachauswahl)

{c1{!b}}

{c1{!aab}}

{c1{a}}

{c1{aba}}

{h{Der Stern erlaubt auch null Wiederholungen. Das b muss genau einmal kommen.}}
{H{Richtig!}}

**2. Welche Sprache beschreibt (ab)*?**

{r2{beliebig viele a, dann beliebig viele b}}

{r2{!beliebig oft ab hintereinander, auch keinmal}}

{r2{ein a, dann beliebig viele b}}

{h{Der Stern gilt für die ganze Klammer.}}
{H{Richtig!}}

**3. Was bindet am stärksten?**

{r3{!der Stern}}

{r3{die Verkettung}}

{r3{das Oder}}

{h{In ab* gilt der Stern nur für das b.}}
{H{Richtig!}}

**4. Wofür ist R+ eine Abkürzung?**

{r4{R oder ε}}

{r4{!R, danach beliebig viele weitere R}}

{r4{genau zwei R}}

{h{Mindestens einmal.}}
{H{Richtig!}}

**5. Wie viele Wörter passen zum Ausdruck [ab]{3}?**

Antwort: {z{8}}

{h{Drei Stellen, je zwei Möglichkeiten.}}
{H{Richtig!}}

**6. Kannst du mit regulären Ausdrücken genau die Wörter aⁿbⁿ beschreiben?**

{r6{ja, mit a*b*}}

{r6{!nein}}

{h{a*b* passt auch zu aab.}}
{H{Richtig. Warum das so ist, klärt Lektion 7.3.}}

::::
