---
title: Gemischte Aufgaben (Leistungskurs)
index: 2
lang: de
permaid: automaten-rueckblick-lk
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
  - /wc/regex-tester.js
---

# Gemischte Aufgaben (Leistungskurs)

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Welche Sprache braucht welche Maschine? Mit dieser Frage beginnt im Leistungskurs jede dieser Aufgaben, auch wenn sie nicht dabeisteht.

## Das kann ich jetzt

- [ ] Ich kann reguläre Ausdrücke entwickeln und bewerten. ([Kapitel 7](../07-regulaere-ausdruecke))
- [ ] Ich kann Kellerautomaten entwickeln, ihre Sprache ermitteln und sie bewerten. ([Kapitel 8](../08-kellerautomaten))
- [ ] Ich kann kontextfreie Grammatiken entwickeln. ([8.3](../08-kellerautomaten/03-kontextfreie-grammatiken-entwickeln))
- [ ] Ich kann Grammatiken und Kellerautomaten aufeinander beziehen. ([8.4](../08-kellerautomaten/04-grammatik-und-kellerautomat))
- [ ] Ich kann die Grenzen endlicher Automaten und die von Kellerautomaten erläutern. ([6.1](../06-grenzen-und-kontextfreie-grammatiken/01-grenzen-endlicher-automaten), [8.5](../08-kellerautomaten/05-grenzen-von-kellerautomaten))

## Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Vier Sprachen, vier Werkzeuge**

Gib zu jeder Sprache das einfachste passende Werkzeug an und beschreibe die Sprache damit: regulärer Ausdruck, kontextfreie Grammatik oder die Aussage „nicht kontextfrei“.

1. Wörter aus `a` und `b`, die `bb` enthalten
2. { aⁿbⁿ⁺¹ | n ≥ 0 }
3. { aⁿbⁿcⁿ | n ≥ 0 }
4. Dateinamen aus mindestens einem Kleinbuchstaben und der Endung `.txt`
:::

:::protect{password="auto-9-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. regulärer Ausdruck `(a|b)*bb(a|b)*`
2. kontextfreie Grammatik S → aSb | b. In der Mitte bleibt genau ein `b` mehr übrig.
3. nicht kontextfrei
4. regulärer Ausdruck `[a-z]+.txt` in der Schreibweise des Unterrichts. In Java müsste der Punkt geschützt werden: `[a-z]+\.txt`

<regex-tester id="automaten-rueckblick-lk-vier-1" fest titel="Zu 1" ausdruck="(a|b)*bb(a|b)*"></regex-tester>

<grammatik-ableitung id="automaten-rueckblick-lk-vier-2" titel="Zu 2" regeln="S → aSb | b" ziel="aabbb"></grammatik-ableitung>

<regex-tester id="automaten-rueckblick-lk-vier-4" fest titel="Zu 4" ausdruck="[a-z]+.txt" tests="info.txt:ja; .txt:nein; infoxtxt:nein; info.pdf:nein"></regex-tester>
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Übungssätze**

Ein Trainingsplan besteht aus Aufwärmübungen `w`, einer Pause `p` und Abkühlübungen `k`. Es soll **mindestens so viele** Abkühl- wie Aufwärmübungen geben: L = { wⁿpkᵐ | m ≥ n ≥ 0 }.

a) Zeige, dass L nicht regulär ist.

b) Entwickle eine kontextfreie Grammatik.

c) Entwickle einen Kellerautomaten.

d) Der Trainer möchte zusätzlich, dass nach den Abkühlübungen noch einmal genau n Dehnübungen `d` folgen. Beurteile, ob ein Kellerautomat dafür genügt, wenn auch genau n Abkühlübungen verlangt sind.
:::

<grammatik-ableitung id="automaten-rueckblick-lk-training-g" aendern titel="b) Grammatik" regeln="S → p" tests="ε:nein; p:ja; pk:ja; wpk:ja; wp:nein; wwpk:nein; wwpkkk:ja; wpkk:ja; kp:nein; pp:nein"></grammatik-ableitung>

<automat-labor id="automaten-rueckblick-lk-training-a" typ="ka" titel="c) Kellerautomat" alphabet="wpk" kelleralphabet="#W" zustaende=">z0" tests="ε:nein; p:ja; pk:ja; wpk:ja; wp:nein; wwpk:nein; wwpkkk:ja; wpkk:ja; kp:nein; pp:nein"></automat-labor>

::::collapsible{title="Tipp zu b)"}

Erzeuge zuerst Paare aus `w` und `k` und wechsle dann zu einem Nichtterminal, das die Mitte und die überzähligen `k` liefert. Wo stehen die überzähligen `k`?
::::

::::collapsible{title="Tipp zu c)"}

Was passiert mit einem `k`, wenn schon wieder `#` oben liegt? Es ist erlaubt, verändert den Keller aber nicht.
::::

:::protect{password="auto-9-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Angenommen, es gibt einen DEA mit k Zuständen. Von den Wörtern ε, w, ww, …, wᵏ enden zwei im selben Zustand, wⁱ und wʲ mit i < j. Die Fortsetzung pkⁱ passt zu wⁱ, nicht aber zu wʲ. Der DEA antwortet bei beiden gleich. Widerspruch.

b)

<grammatik-ableitung id="automaten-rueckblick-lk-training-g-loesung" titel="b) Grammatik (Lösung)" regeln="S → wSk | A; A → Ak | p" ziel="wpkk"></grammatik-ableitung>

c)

<automat-labor id="automaten-rueckblick-lk-training-a-loesung" typ="ka" fest titel="c) Kellerautomat (Lösung)" alphabet="wpk" kelleralphabet="#W" zustaende=">z0@0,0 z1@190,0 z2*@380,0" uebergaenge="z0 w,#/W# z0; z0 w,W/WW z0; z0 p,#/# z1; z0 p,W/W z1; z1 k,W/ε z1; z1 ε,#/# z2; z2 k,#/# z2" nur="diagramm tabelle lauf"></automat-labor>

d) Nein. Verlangt wäre { wⁿpkⁿdⁿ | n ≥ 0 }. Das ist im Kern aⁿbⁿcⁿ: Beim Vergleich der `k` mit den `w` wird der Keller geleert, für die `d` ist die Anzahl nicht mehr da.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Ein Übersetzer im Kleinen**

Rechenausdrücke bestehen aus `x`, `+` und runden Klammern, zum Beispiel `x+(x+x)`. Die Grammatik lautet S → S+T | T, T → (S) | x.

a) Leite `(x+x)+x` ab.

b) Beschreibe, welche Teile der Eingabe man besser mit einem regulären Ausdruck erkennt, wenn statt `x` echte Dezimalzahlen und Variablennamen erlaubt sind.

c) Erkläre, warum ein Übersetzer beide Werkzeuge nacheinander benutzt.

d) Übersetze die Grammatik mit dem Verfahren aus 8.4. Warum ist der entstehende Automat als Programmvorlage ungeeignet?
:::

<grammatik-ableitung id="automaten-rueckblick-lk-terme" titel="Rechenausdrücke" regeln="S → S+T | T; T → (S) | x" ziel="(x+x)+x"></grammatik-ableitung>

:::protect{password="auto-9-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) S ⇒ S+T ⇒ T+T ⇒ (S)+T ⇒ (S+T)+T ⇒ (T+T)+T ⇒ (x+T)+T ⇒ (x+x)+T ⇒ (x+x)+x

b) Zahlen und Namen. Sie sind einfach aufgebaut und nicht geschachtelt, zum Beispiel `[0-9]+(ε|,[0-9]+)` für Zahlen.

c) Zuerst zerlegt ein schneller endlicher Automat die Eingabe in Bausteine (Zahl, Name, Plus, Klammer). Danach prüft ein Verfahren mit Keller den verschachtelten Aufbau dieser Bausteine. So bleibt die Grammatik klein, und jeder Teil nutzt das einfachste Werkzeug.

d) Übergänge: `ε, # / S#`, die vier Ersetzungen `ε, S / S+T`, `ε, S / T`, `ε, T / (S)`, `ε, T / x`, vier Vergleiche für `x`, `+`, `(` und `)`, dazu `ε, # / #` in den Endzustand. Wegen S → S+T kann der Automat endlos ersetzen, ohne etwas zu lesen. Außerdem muss er raten. Ein Programm braucht eine umgeformte Grammatik ohne Linksrekursion.
:::

---

## Selbsttest

::::multievent

**1. Welche Zuordnung stimmt?**

{r1{!kontextfreie Grammatik und Kellerautomat}}

{r1{kontextfreie Grammatik und DEA}}

{r1{regulärer Ausdruck und Kellerautomat mit zwei Kellern}}

{h{Welche beiden beschreiben genau dieselben Sprachen?}}
{H{Richtig!}}

**2. Welche Sprachen sind nicht regulär, aber kontextfrei?** (Mehrfachauswahl)

{c2{!Palindrome über a und b}}

{c2{!aⁿbⁿ mit n ≥ 0}}

{c2{aⁿbⁿcⁿ mit n ≥ 0}}

{c2{alle Wörter ungerader Länge}}

{h{Suche Sprachen, für die ein Keller nötig ist und genügt.}}
{H{Richtig!}}

**3. Zwei Wörter enden bei einem DEA im selben Zustand. Was gilt?**

{r3{!Jede gemeinsame Fortsetzung führt zur gleichen Antwort.}}

{r3{Die Wörter sind gleich lang.}}

{r3{Beide werden akzeptiert.}}

{h{Das ist der Kern der Begründung für Grenzen.}}
{H{Richtig!}}

**4. Was gilt für einen Kellerautomaten, der seinen Keller nie benutzt?**

{r4{!Er erkennt eine reguläre Sprache.}}

{r4{Er akzeptiert kein Wort.}}

{r4{Er ist ungültig.}}

{h{Welches Gedächtnis bleibt ihm?}}
{H{Richtig!}}

**5. Ein Ausdruck passt bei allen Testwörtern richtig. Welche Aussage ist angemessen?**

{r5{Er ist bewiesen korrekt.}}

{r5{!Er ist bisher nicht widerlegt.}}

{r5{Er ist minimal.}}

{h{Testen und beweisen sind zwei verschiedene Dinge.}}
{H{Richtig!}}

::::
