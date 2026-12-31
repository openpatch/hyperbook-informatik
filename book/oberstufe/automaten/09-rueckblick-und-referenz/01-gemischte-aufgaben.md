---
title: Gemischte Aufgaben
index: 1
lang: de
permaid: automaten-rueckblick
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Gemischte Aufgaben

In einer Klausur steht selten dabei, aus welchem Kapitel eine Aufgabe stammt. Diese Aufgaben verlangen deshalb immer mehrere zugleich.

## Das kann ich jetzt

- [ ] Ich kann DEAs und NEAs entwickeln und als Diagramm und Tabelle darstellen. ([Kapitel 1](../01-zustaende-und-uebergaenge), [2](../02-automaten-entwickeln), [3](../03-nichtdeterministische-automaten))
- [ ] Ich kann die Sprache eines Automaten ermitteln. ([Kapitel 2](../02-automaten-entwickeln))
- [ ] Ich kann Automaten begründet bewerten. ([Kapitel 2](../02-automaten-entwickeln))
- [ ] Ich kann Grammatiken regulärer Sprachen entwickeln, lesen und bewerten. ([Kapitel 4](../04-regulaere-grammatiken))
- [ ] Ich kann den Zusammenhang zwischen Grammatiken und endlichen Automaten erläutern. ([Kapitel 5](../05-automat-und-grammatik))
- [ ] Ich kann die Grenzen endlicher Automaten erläutern. ([Kapitel 6](../06-grenzen-und-kontextfreie-grammatiken))

## Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Der Kaugummiautomat**

Ein Kaugummiautomat nimmt 10-Cent-Münzen (`z`) und 20-Cent-Münzen (`x`). Ein Kaugummi kostet **30 Cent**. Akzeptiert werden nur Münzfolgen, die **genau** 30 Cent ergeben.

a) Stelle die Zustandsübergangstabelle des DEA auf. Zeichne ihn danach.

b) Gib **alle** Wörter der Sprache an.

c) Ist die Sprache regulär? Begründe auf zwei verschiedene Arten.
:::

<automat-labor id="automaten-rueckblick-kaugummi" titel="Der Kaugummiautomat" alphabet="zx" zustaende=">0" tests="ε:nein; z:nein; zx:ja; xz:ja; zzz:ja; xx:nein; zz:nein; zzx:nein; zxz:nein; zzzz:nein"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Welche Beträge kann der Automat anzeigen? Mehr als 30 Cent ist nicht mehr zu retten.
::::

:::protect{password="auto-9-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-rueckblick-kaugummi-loesung" fest titel="Der Kaugummiautomat (Lösung)" alphabet="zx" zustaende=">0@0,0 10@140,0 20@280,0 30*@420,0 F@280,150" uebergaenge="0 z 10; 0 x 20; 10 z 20; 10 x 30; 20 z 30; 20 x F; 30 zx F; F zx F" nur="diagramm tabelle"></automat-labor>

b) `zx`, `xz` und `zzz`

c) Ja. Erstens gibt es den DEA aus a). Zweitens hat die Sprache nur endlich viele Wörter, und jede endliche Sprache ist regulär.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Vier Darstellungen**

Betrachte alle Wörter über {a, b}, die mit `b` beginnen **und** mindestens ein `a` enthalten.

a) Entwickle einen NEA.

b) Übersetze ihn in eine rechtsreguläre Grammatik.

c) Entwickle einen DEA. Bewerte im Vergleich: Welche Vorteile haben NEA und DEA hier?

d) Erkläre am Wort `bba` den Zusammenhang zwischen dem Weg im NEA und der Ableitung.
:::

<automat-labor id="automaten-rueckblick-vier-nea" typ="nea" titel="a) NEA" alphabet="ab" zustaende=">S" tests="ε:nein; b:nein; ba:ja; ab:nein; bba:ja; bab:ja; bbb:nein; aba:nein; baa:ja"></automat-labor>

<grammatik-ableitung id="automaten-rueckblick-vier-grammatik" aendern form-zeigen titel="b) Grammatik" regeln="S → b" verlangt="rechtsregulaer" tests="ε:nein; b:nein; ba:ja; ab:nein; bba:ja; bab:ja; bbb:nein; aba:nein; baa:ja"></grammatik-ableitung>

<automat-labor id="automaten-rueckblick-vier-dea" typ="dea" titel="c) DEA" alphabet="ab" zustaende=">z0" max-zustaende="4" tests="ε:nein; b:nein; ba:ja; ab:nein; bba:ja; bab:ja; bbb:nein; aba:nein; baa:ja"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Drei Phasen: noch nichts gelesen, mit `b` begonnen und noch kein `a`, `a` gefunden.
::::

:::protect{password="auto-9-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-rueckblick-vier-nea-loesung" typ="nea" fest titel="a) NEA (Lösung)" alphabet="ab" zustaende=">S A B*" uebergaenge="S b A; A b A; A a B; B ab B" nur="diagramm"></automat-labor>

<grammatik-ableitung id="automaten-rueckblick-vier-grammatik-loesung" titel="b) Grammatik (Lösung)" regeln="S → bA; A → bA | aB; B → aB | bB | ε" verlangt="rechtsregulaer" ziel="bba"></grammatik-ableitung>

<automat-labor id="automaten-rueckblick-vier-dea-loesung" typ="dea" fest titel="c) DEA (Lösung)" alphabet="ab" max-zustaende="4" zustaende=">z0@0,0 z1@150,0 z2*@300,0 F@75,140" uebergaenge="z0 b z1; z0 a F; z1 b z1; z1 a z2; z2 ab z2; F ab F" nur="diagramm tabelle"></automat-labor>

c) Hier ist der Unterschied klein: Dem NEA fehlt nur der Übergang für Wörter, die mit `a` beginnen. Der NEA ist übersichtlicher. Der DEA braucht dafür einen Fangzustand, lässt sich aber direkt als Tabelle programmieren.

d) Weg: S –b→ A –b→ A –a→ B. Ableitung: S ⇒ bA ⇒ bbA ⇒ bbaB ⇒ bba. Jeder Übergang entspricht einem Schritt, das Nichtterminal ist der aktuelle Zustand, und B → ε entspricht dem Endzustand B.
:::

:::snippet{#aufgabe}
**Aufgabe 3 (Standard): Bewerten und widerlegen**

Eine Gruppe sucht eine Grammatik für alle Wörter über {a, b}, in denen **jedes `a` direkt von einem `b` gefolgt** wird. Ihr Vorschlag lautet: S → abS | bS | ε.

a) Prüfe, ob die Sprache stimmt.

b) Die Gruppe behauptet: „Unsere Grammatik ist rechtsregulär.“ Nimm Stellung.

c) Verbessere den Vorschlag so, dass er unserer Definition entspricht.
:::

<grammatik-ableitung id="automaten-rueckblick-vorschlag" titel="Vorschlag der Gruppe" regeln="S → abS | bS | ε" woerter="4"></grammatik-ableitung>

:::protect{password="auto-9-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ja. Jedes `a` entsteht zusammen mit einem `b` direkt dahinter, und beliebig viele weitere `b` sind möglich. Umgekehrt zerfällt jedes passende Wort in Stücke `ab` und `b`.

b) Nach unserer Definition nicht: S → abS hat **zwei** Terminale auf der rechten Seite. Der Gedanke dahinter ist aber richtig, denn das Wort wächst nur am rechten Ende. Die Sprache ist regulär.

c)

<grammatik-ableitung id="automaten-rueckblick-vorschlag-loesung" form-zeigen titel="Verbesserte Grammatik" regeln="S → aA | bS | ε; A → bS" verlangt="rechtsregulaer" ziel="babb"></grammatik-ableitung>
:::

:::snippet{#challenge}
**Aufgabe 4 (Knobeln): Der Fahrstuhl**

Ein Fahrstuhl steht im Erdgeschoss. `h` bedeutet „ein Stockwerk hoch“, `r` „ein Stockwerk runter“. Unter das Erdgeschoss kann er nicht fahren. Gesucht sind alle Fahrten, die im Erdgeschoss **enden**.

a) Das Haus hat die Stockwerke 0, 1 und 2. Entwickle einen DEA. Verbotene Fahrten sollen im Fangzustand landen.

b) Begründe, dass es für ein Haus mit **beliebig vielen** Stockwerken keinen endlichen Automaten gibt.

c) Welche bekannte Sprache steckt hinter b)? Gib eine passende kontextfreie Grammatik aus Kapitel 6 an und ersetze die Zeichen.

d) Beurteile: Ist die Grenze aus b) für einen Aufzughersteller von Bedeutung?
:::

<automat-labor id="automaten-rueckblick-fahrstuhl" titel="Der Fahrstuhl" alphabet="hr" zustaende=">0" tests="ε:ja; hr:ja; h:nein; r:nein; hhrr:ja; hrhr:ja; hhhrrr:nein; hhr:nein; hrr:nein; hhrhrr:ja"></automat-labor>

:::protect{password="auto-9-1-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-rueckblick-fahrstuhl-loesung" fest titel="Der Fahrstuhl (Lösung)" alphabet="hr" zustaende=">0*@0,0 1@160,0 2@320,0 F@160,150" uebergaenge="0 h 1; 1 r 0; 1 h 2; 2 r 1; 0 r F; 2 h F; F hr F" nur="diagramm tabelle"></automat-labor>

b) Angenommen, es gäbe einen DEA mit k Zuständen. Von den Wörtern ε, h, hh, …, hᵏ enden zwei im selben Zustand, hⁱ und hʲ mit i ≠ j. Hängt man rⁱ an, muss der DEA gleich antworten. Die erste Fahrt endet aber im Erdgeschoss, die zweite nicht. Widerspruch.

c) Es sind die richtig geklammerten Ausdrücke: `h` ist die öffnende, `r` die schließende Klammer. Aus S → (S)S | ε wird

<grammatik-ableitung id="automaten-rueckblick-fahrstuhl-grammatik" titel="Fahrten ohne Obergrenze" regeln="S → hSrS | ε" ziel="hhrhrr"></grammatik-ableitung>

d) Praktisch kaum: Jedes echte Haus hat eine feste Zahl von Stockwerken, und ein Automat mit entsprechend vielen Zuständen genügt. Von Bedeutung ist die Grenze, wenn **ein** Automat für alle denkbaren Häuser passen soll.
:::

---

## Selbsttest

::::multievent

**1. Welche Beschreibungen gehören zu genau den regulären Sprachen?** (Mehrfachauswahl)

{c1{!DEA}}

{c1{!NEA}}

{c1{!rechtsreguläre Grammatiken}}

{c1{kontextfreie Grammatiken}}

{h{Eine davon beschreibt auch aⁿbⁿ.}}
{H{Richtig!}}

**2. Ein DEA mit 4 Zuständen und 3 Zeichen: Wie viele Übergänge hat er, wenn man jedes Zeichen einzeln zählt?**

Antwort: {z{12}}

{h{Zeilen mal Spalten.}}
{H{Richtig!}}

**3. Wann ist ε in der Sprache einer Grammatik mit Startsymbol S?**

{r3{!wenn man S in endlich vielen Schritten zum leeren Wort ableiten kann}}

{r3{immer}}

{r3{nur wenn S das einzige Nichtterminal ist}}

{h{Eine Produktion S → ε ist der einfachste Fall.}}
{H{Richtig!}}

**4. Welche Eigenschaft kann kein endlicher Automat für beliebig lange Wörter prüfen?**

{r4{ob die Anzahl der a durch 7 teilbar ist}}

{r4{!ob es genauso viele a wie b gibt}}

{r4{ob das Wort auf abba endet}}

{h{Welche Anzahl kann beliebig groß werden?}}
{H{Richtig!}}

**5. Ein Gegenbeispiel ist ein Wort, das …** (Mehrfachauswahl)

{c5{!zur Sprache gehört, aber nicht akzeptiert wird}}

{c5{!nicht zur Sprache gehört, aber akzeptiert wird}}

{c5{weder zur Sprache gehört noch akzeptiert wird}}

{h{Automat und Sprache müssen sich widersprechen.}}
{H{Richtig!}}

**6. Ein NEA mit 3 Zuständen wird in einen DEA umgewandelt. Wie viele Zustände können höchstens entstehen?**

Antwort: {z{8}}

{h{Jede Menge von Zuständen kann vorkommen, auch die leere.}}
{H{Richtig!}}

::::
