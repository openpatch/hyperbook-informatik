---
title: Rückblick
index: 6
lang: de
permaid: automaten-keller-rueckblick
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
---

# Rückblick

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Vom endlichen Automaten zum Kellerautomaten: Ein einziger Stapel macht den Unterschied zwischen „bis 20 zählen“ und „beliebig weit zählen“.

## Das kann ich jetzt

- [ ] Ich kann die Arbeitsweise eines Kellerautomaten mit Konfigurationen beschreiben. ([8.1](./01-ein-keller-als-speicher))
- [ ] Ich kann die Sprache eines Kellerautomaten ermitteln. ([8.1](./01-ein-keller-als-speicher), [8.2](./02-kellerautomaten-entwickeln))
- [ ] Ich kann Kellerautomaten entwickeln und bewerten. ([8.2](./02-kellerautomaten-entwickeln))
- [ ] Ich kann kontextfreie Grammatiken entwickeln und bewerten. ([8.3](./03-kontextfreie-grammatiken-entwickeln))
- [ ] Ich kann den Zusammenhang zwischen Grammatik und Kellerautomat erläutern. ([8.4](./04-grammatik-und-kellerautomat))
- [ ] Ich kann die Grenzen von Kellerautomaten erläutern. ([8.5](./05-grenzen-von-kellerautomaten))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Eine fremde Sprache**

a) Untersuche mit dem Kellerautomaten die Wörter `acb`, `aacbb`, `ab` und `accb`.

b) Ermittle seine Sprache.

c) Warum genügt dafür kein endlicher Automat?
:::

<automat-labor id="automaten-keller-rueckblick-fremd" typ="ka" fest titel="Welche Sprache?" alphabet="abc" kelleralphabet="#A" zustaende=">z0@0,0 z1@170,0 z2*@340,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 c,A/A z1; z1 b,A/ε z1; z1 ε,#/# z2"></automat-labor>

:::protect{password="auto-8-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `acb` und `aacbb` werden akzeptiert, `ab` und `accb` nicht.

b) { aⁿcbⁿ | n ≥ 1 }

c) Angenommen, es gäbe einen DEA mit k Zuständen. Von den Wörtern a, aa, …, aᵏ⁺¹ enden zwei im selben Zustand, aⁱ und aʲ mit i ≠ j. Mit der Fortsetzung cbⁱ müsste er das erste akzeptieren und das zweite ablehnen. Das geht nicht.
:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Nachrichten in Nachrichten**

In einem Chat kann man auf Nachrichten antworten, und auf die Antworten wieder. Vereinfacht: `b` beginnt eine Nachricht, `e` beendet sie, dazwischen dürfen beliebig viele weitere Nachrichten stehen. Ein gültiger Verlauf besteht aus **genau einer** äußeren Nachricht, zum Beispiel `be`, `bbee` oder `bbebee`, aber nicht `bebe`.

a) Entwickle eine kontextfreie Grammatik.

b) Entwickle einen Kellerautomaten.

c) Erläutere, warum die Sprache nicht regulär ist.
:::

<grammatik-ableitung id="automaten-keller-rueckblick-chat-g" aendern titel="a) Grammatik" regeln="S → bSe" tests="ε:nein; be:ja; bbee:ja; bbebee:ja; bebe:nein; b:nein; eb:nein; bbe:nein; bbbeebee:ja; bbeebe:nein"></grammatik-ableitung>

<automat-labor id="automaten-keller-rueckblick-chat-a" typ="ka" titel="b) Kellerautomat" alphabet="be" kelleralphabet="#N" zustaende=">z0" tests="ε:nein; be:ja; bbee:ja; bbebee:ja; bebe:nein; b:nein; eb:nein; bbe:nein; bbbeebee:ja; bbeebe:nein"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Eine Nachricht S ist `b`, dann eine **Folge** von Nachrichten, dann `e`. Gib der Folge ein eigenes Nichtterminal L.
::::

::::collapsible{title="Tipp zu b)"}

Wie bei den Klammern, aber sobald die äußere Nachricht geschlossen ist, darf nichts mehr kommen. Ein eigener Zustand für „die äußere Nachricht läuft“ verhindert das leere Wort.
::::

:::protect{password="auto-8-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<grammatik-ableitung id="automaten-keller-rueckblick-chat-g-loesung" titel="a) Grammatik (Lösung)" regeln="S → bLe; L → SL | ε" ziel="bbebee"></grammatik-ableitung>

<automat-labor id="automaten-keller-rueckblick-chat-a-loesung" typ="ka" fest titel="b) Kellerautomat (Lösung)" alphabet="be" kelleralphabet="#N" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 b,#/N# z1; z1 b,N/NN z1; z1 e,N/ε z1; z1 ε,#/# z2" nur="diagramm tabelle lauf"></automat-labor>

c) Ein endlicher Automat müsste sich merken, wie viele Nachrichten gerade offen sind. Diese Zahl ist nicht begrenzt. Genauer: Von b, bb, …, bᵏ⁺¹ enden bei k Zuständen zwei im selben Zustand, und die Fortsetzung eⁱ passt nur zu einem der beiden Wörter.
:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Ungerade Palindrome**

Verändere den Automaten für Palindrome gerader Länge aus [Lektion 8.2](./02-kellerautomaten-entwickeln) so, dass er **alle** Palindrome über {a, b} akzeptiert.

Wie viele zusätzliche Übergänge brauchst du? Begründe, dass keine falschen Wörter dazukommen.
:::

<automat-labor id="automaten-keller-rueckblick-palindrom" typ="ka" titel="Alle Palindrome" alphabet="ab" kelleralphabet="#AB" zustaende=">z0@0,0 z1@210,0 z2*@400,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 a,B/AB z0; z0 b,#/B# z0; z0 b,A/BA z0; z0 b,B/BB z0; z0 ε,#/# z1; z0 ε,A/A z1; z0 ε,B/B z1; z1 a,A/ε z1; z1 b,B/ε z1; z1 ε,#/# z2" tests="ε:ja; a:ja; b:ja; aa:ja; ab:nein; aba:ja; bab:ja; abb:nein; abba:ja; ababa:ja; aabab:nein"></automat-labor>

::::collapsible{title="Tipp"}

Bei ungerader Länge gibt es ein Zeichen genau in der Mitte. Es wird gelesen, aber mit nichts verglichen.
::::

:::protect{password="auto-8-6-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-keller-rueckblick-palindrom-loesung" typ="ka" fest titel="Alle Palindrome (Lösung)" alphabet="ab" kelleralphabet="#AB" zustaende=">z0@0,0 z1@230,0 z2*@420,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 a,B/AB z0; z0 b,#/B# z0; z0 b,A/BA z0; z0 b,B/BB z0; z0 ε,#/# z1; z0 ε,A/A z1; z0 ε,B/B z1; z0 a,#/# z1; z0 a,A/A z1; z0 a,B/B z1; z0 b,#/# z1; z0 b,A/A z1; z0 b,B/B z1; z1 a,A/ε z1; z1 b,B/ε z1; z1 ε,#/# z2" nur="diagramm tabelle lauf"></automat-labor>

**Sechs** Übergänge: für jedes mittlere Zeichen (`a` oder `b`) und jedes mögliche oberste Kellerzeichen (`#`, `A`, `B`) einer von z₀ nach z₁, der den Keller unverändert lässt.

Falsche Wörter kommen nicht dazu: Vor dem mittleren Zeichen wurde ein Wort w gestapelt. Danach muss genau wᴿ folgen, damit wieder `#` oben liegt. Das Wort hat also die Form w x wᴿ mit einem einzelnen Zeichen x und ist damit ein Palindrom.
:::

---

## Selbsttest

::::multievent

**1. Ein Kellerautomat hat drei Zustände und akzeptiert unendlich viele Wörter mit beliebig hohem Keller. Ist seine Zustandsmenge endlich?**

{r1{!ja}}

{r1{nein}}

{h{Zustände und Kellerinhalt sind zwei verschiedene Dinge.}}
{H{Richtig!}}

**2. Wozu dient das Zeichen # in den meisten Automaten dieses Kapitels?**

{r2{!um zu erkennen, dass alles Gestapelte abgebaut ist}}

{r2{um das Ende des Wortes zu markieren}}

{r2{um einen Fehler anzuzeigen}}

{h{Es liegt ganz unten im Keller, nicht im Eingabewort.}}
{H{Richtig!}}

**3. Welche Beschreibungen erfassen genau die kontextfreien Sprachen?** (Mehrfachauswahl)

{c3{!kontextfreie Grammatiken}}

{c3{!nichtdeterministische Kellerautomaten}}

{c3{deterministische Kellerautomaten}}

{c3{reguläre Ausdrücke}}

{h{Denk an die Palindrome.}}
{H{Richtig!}}

**4. Welche Produktion hält a und b im Gleichgewicht?**

{r4{S → aS}}

{r4{S → AB}}

{r4{!S → aSb}}

{h{Beide müssen im selben Schritt entstehen.}}
{H{Richtig!}}

**5. Welche Sprache liegt außerhalb der kontextfreien?**

{r5{richtig geklammerte Ausdrücke}}

{r5{alle Wörter mit gleich vielen a und b}}

{r5{!alle Wörter der Form ww über a und b}}

{h{Bei welcher hilft die umgekehrte Reihenfolge des Kellers nicht?}}
{H{Richtig!}}

::::
