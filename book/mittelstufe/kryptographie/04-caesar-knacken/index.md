---
name: Caesar knacken
index: 4
lang: de
permaid: geheim-knacken
scripts:
  - /wc/krypto-werkbank.js
---

# Caesar knacken

Jetzt wechselst du die Seite. Vor dir liegt ein Geheimtext, der nicht für dich bestimmt ist, und du kennst den Schlüssel nicht. Wie weit kommst du?

## Für dieses Kapitel musst du …

- mit Caesar ver- und entschlüsseln können ([Kapitel 3](../03-caesar))

## Hier lernst du …

- alle Schlüssel systematisch auszuprobieren
- Buchstaben zu zählen und daraus den Schlüssel zu finden
- wann diese Angriffe scheitern

## Angriff 1: Alles ausprobieren

::::snippet{#aufgabe}
**Basisaufgabe: Der Zettel im Flur**

Auf dem Flur liegt der Zettel `NZI YRSVE UZV CRDGV ZD BVCCVI IVGRIZVIK`.

a) **Erst überlegen:** Wie viele Schlüssel gibt es, die den Text wirklich verändern?

b) Öffne „Alle Schlüssel durchprobieren“ und finde den Klartext. Welcher Schlüssel war es?

c) Woran erkennst du die richtige Zeile?
::::

<krypto-werkbank id="geheim-knacken-zettel" verfahren="caesar" richtung="entschluesseln" text="NZI YRSVE UZV CRDGV ZD BVCCVI IVGRIZVIK" schluessel="0" titel="Der Zettel im Flur" werkzeuge="durchprobieren"></krypto-werkbank>

::::collapsible{title="Tipp zu b)"}

Lies in jeder Zeile nur das erste Wort. Es hat drei Buchstaben und kommt im Deutschen sehr oft vor.

::::

::::protect{password="geheim-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 25. Beim Schlüssel 0 bleibt der Text, wie er ist, und 26 ist dasselbe wie 0.

b) Schlüssel 17: `WIR HABEN DIE LAMPE IM KELLER REPARIERT`

c) Nur eine Zeile besteht aus sinnvollen Wörtern.

::::

::::snippet{#definition}
Beim **vollständigen Durchprobieren** (englisch *brute force*) testet man jeden möglichen Schlüssel. Das klappt immer, wenn es nur wenige Schlüssel gibt.
::::

## Angriff 2: Buchstaben zählen

In deutschen Texten ist **E** der häufigste Buchstabe. Etwa jeder sechste Buchstabe ist ein E. Danach folgt N.

::::snippet{#aufgabe}
**Standardaufgabe: Ohne Durchprobieren**

Diese Nachricht ist länger. Finde den Schlüssel, **ohne** alle Möglichkeiten durchzugehen.

a) Öffne „Häufigkeiten im Geheimtext“. Welcher Buchstabe kommt am häufigsten vor?

b) Angenommen, er steht für E. Um wie viele Plätze wurde verschoben?

c) Stelle den Schlüssel ein und lies die Nachricht.

d) Erkläre in zwei Sätzen, warum dieser Angriff funktioniert.
::::

<krypto-werkbank id="geheim-knacken-lang" verfahren="caesar" richtung="entschluesseln" text="PU KLY UHLJOZALU DVJOL RVTTA LPU NLOLPTLY NHZA PU KPL ZJOBSL. LY DPYK HSSLU RSHZZLU LADHZ BLILY ZLPUL YLPZLU LYGHLOSLU. IPAAL ZHNA LZ UPJOA DLPALY" schluessel="0" titel="Eine längere Nachricht" werkzeuge="haeufigkeiten"></krypto-werkbank>

::::collapsible{title="Tipp zu b)"}

Zähle im Alphabet von E bis zu dem Buchstaben, den du gefunden hast.

::::

::::protect{password="geheim-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) L kommt 27-mal vor, bei 120 Buchstaben also mehr als jeder fünfte.

b) Von E bis L sind es 7 Plätze: F, G, H, I, J, K, L.

c) `IN DER NAECHSTEN WOCHE KOMMT EIN GEHEIMER GAST IN DIE SCHULE. ER WIRD ALLEN KLASSEN ETWAS UEBER SEINE REISEN ERZAEHLEN. BITTE SAGT ES NICHT WEITER`

d) Bei Caesar wird jedes E durch **denselben** Buchstaben ersetzt. Deshalb ist dieser Buchstabe im Geheimtext genauso häufig wie das E im Klartext.

::::

::::snippet{#definition}
Bei der :t[Häufigkeitsanalyse]{#haeufigkeitsanalyse} zählt man die Buchstaben des Geheimtextes und vergleicht sie mit einer normalen Sprache.
::::

::::snippet{#challenge}
**Knobelaufgabe: Den Angriff austricksen**

Der Klartext `ANNA MAG BANANEN` wird mit dem Schlüssel 10 zu `KXXK WKQ LKXKXOX`.

a) Welchen Schlüssel findet die Häufigkeitsanalyse, wenn sie den häufigsten Buchstaben für E hält?

b) Erfinde einen sinnvollen Satz mit mindestens acht Wörtern, in dem E **nicht** der häufigste Buchstabe ist. Lass eine andere Person deinen Geheimtext angreifen.

c) Formuliere eine Regel: Wann kann man sich auf die Häufigkeitsanalyse verlassen?
::::

::::protect{password="geheim-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) K und X kommen je fünfmal vor. Von E bis K sind es 6 Plätze, von E bis X 19. Beides ist falsch, denn der Schlüssel war 10.

c) Je **länger** der Text, desto eher passen die Häufigkeiten. Bei kurzen oder ungewöhnlichen Texten kann der Angriff danebenliegen. Bei Caesar bleibt dann immer noch das Durchprobieren.

::::

::::snippet{#merken}
Caesar ist aus **zwei** Gründen unsicher: Es gibt nur 25 Schlüssel, und die Häufigkeiten der Buchstaben bleiben erhalten.
::::

::::snippet{#brain}
Stell dir vor, die Buchstaben werden nicht verschoben, sondern beliebig vertauscht. Dafür gibt es unvorstellbar viele Schlüssel. Welcher der beiden Angriffe klappt dann nicht mehr, welcher schon?
::::

---

## Selbsttest

::::multievent

**1. Wie viele Caesar-Schlüssel verändern den Text wirklich? {z{25}}**

{H{Richtig.}}

**2. Welcher Buchstabe ist in deutschen Texten am häufigsten?**

{r2{A}}

{r2{S}}

{r2{!E}}

{H{Richtig.}}

**3. Im Geheimtext ist H am häufigsten. Welcher Caesar-Schlüssel ist wahrscheinlich? {z{3}}**

{h{Von E bis H.}}

{H{Richtig.}}

**4. Bei welchem Text klappt die Häufigkeitsanalyse eher?**

{r4{!bei einem langen Brief}}

{r4{bei einem einzelnen Wort}}

{H{Richtig.}}

**5. Was braucht man für das vollständige Durchprobieren?**

{r5{einen besonders langen Text}}

{r5{!eine überschaubare Zahl möglicher Schlüssel}}

{r5{den Klartext}}

{H{Richtig.}}

::::
