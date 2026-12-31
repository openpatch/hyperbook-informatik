---
title: Ein Keller als Speicher
index: 1
lang: de
permaid: automaten-kellerspeicher
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
---

# Ein Keller als Speicher

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Stell dir einen Stapel Teller vor. Für jedes `a` legst du einen Teller drauf, für jedes `b` nimmst du einen weg. Sind am Ende alle Teller weg, waren es gleich viele. Niemand musste zählen.

<!-- KLP QPh LK, Formale Sprachen und Automaten: entwickeln Kellerautomaten (M), ermitteln die Sprache, die ein Kellerautomat akzeptiert (DI) -->

## Zustand und Keller

Ein **Keller** ist ein [Stapel](/oberstufe/oop/02-erweiterungen/04-lineare-datenstrukturen/stapel): Man sieht nur das **oberste** Zeichen, und nur oben wird etwas abgelegt oder weggenommen.

:::snippet{#definition}
Ein :t[Kellerautomat]{#kellerautomat} ist ein 7-Tupel **K = (Z, Σ, Γ, δ, z₀, #, E)** mit

- **Z**, **Σ**, **z₀**, **E**: Zustände, Eingabealphabet, Startzustand und Endzustände wie bisher
- **Γ** (Gamma): endliche Menge der Kellerzeichen, das **Kelleralphabet**
- **#** ∈ Γ: das **Kellerstartzeichen**. Es liegt am Anfang als einziges im Keller.
- **δ**: ordnet jedem Zustand, jedem Eingabezeichen **oder ε** und jedem Kellerzeichen eine **endliche Menge** von Paaren aus neuem Zustand und Kellerwort zu, kurz δ: Z × (Σ ∪ {ε}) × Γ → endliche Teilmengen von Z × Γ\*

Der Automat ist **nichtdeterministisch**: Es darf mehrere, einen oder keinen passenden Übergang geben.
:::

An den Pfeilen steht **gelesenes Zeichen, oberstes Kellerzeichen / neues Kellerwort**:

| Beschriftung | Bedeutung |
| --- | --- |
| `a, # / A#` | lies `a`; oben liegt `#`; ersetze es durch `A#`, also: **lege A auf das #** |
| `a, A / AA` | lies `a`; oben liegt `A`; lege ein weiteres `A` darauf |
| `b, A / ε` | lies `b`; oben liegt `A`; **nimm es weg** |
| `ε, # / #` | lies **nichts**; oben liegt `#`; lass den Keller unverändert |

:::snippet{#merken}
- Jeder Schritt nimmt das oberste Kellerzeichen weg und legt das neue Kellerwort ab. Das **linke** Zeichen liegt danach **oben**.
- Ein Übergang mit **ε** an erster Stelle liest kein Zeichen. Ihn gibt es in diesem Lernpfad nur beim Kellerautomaten.
- Ist der Keller ganz leer, geht es nicht weiter. Deshalb lassen wir `#` meistens liegen.
:::

:::snippet{#definition}
Der Kellerautomat **akzeptiert** ein Wort, wenn es **mindestens einen** Weg gibt, bei dem das **ganze Wort gelesen** ist und der Automat in einem **Endzustand** steht. Was dann noch im Keller liegt, ist **egal**.
:::

:::alert{info}
Andere Bücher und Programme akzeptieren mit **leerem Keller** statt mit Endzuständen. Beide Vereinbarungen erfassen dieselben Sprachen. Sieh in einer Prüfung immer zuerst nach, welche gilt.
:::

## Der Automat für aⁿbⁿ

:::snippet{#aufgabe}
**Erst vorhersagen:** Der Automat soll { aⁿbⁿ | n ≥ 1 } akzeptieren. Was liegt nach `aab` im Keller? Was fehlt noch, damit das Wort akzeptiert wird? Lies danach `aabb` und `aab` Schritt für Schritt.
:::

<automat-labor id="automaten-kellerspeicher-anbn" typ="ka" fest titel="aⁿbⁿ mit n ≥ 1" alphabet="ab" kelleralphabet="#A" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 b,A/ε z1; z1 b,A/ε z1; z1 ε,#/# z2" wort="aabb"></automat-labor>

::::collapsible{title="Auflösung"}

Nach `aab` liegt noch ein `A` auf dem `#`. In z₁ ist nur `b, A / ε` möglich, und das Wort ist zu Ende. z₁ ist kein Endzustand, also wird `aab` nicht akzeptiert.

Bei `aabb` ist nach dem letzten `b` wieder `#` oben. Mit `ε, # / #` geht es ohne Lesen in den Endzustand z₂.
::::

Den Ablauf schreibt man als Folge von **Konfigurationen** (Zustand, Rest des Wortes, Keller von oben nach unten):

(z₀, aabb, #) ⊢ (z₀, abb, A#) ⊢ (z₀, bb, AA#) ⊢ (z₁, b, A#) ⊢ (z₁, ε, #) ⊢ (z₂, ε, #)

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Konfigurationen verfolgen**

Benutze den Automaten für aⁿbⁿ.

a) Schreibe die Folge der Konfigurationen für `aaabbb` auf.

b) Untersuche `abb` und `ba`: Mit welcher Konfiguration geht es nicht mehr weiter, und warum?

c) Der Automat hat zwei Arbeitszustände, z₀ und z₁. Welches Wort würde fälschlich akzeptiert, wenn man sie zu einem zusammenlegt?
:::

::textinput{id="automaten-kellerspeicher-konfig" placeholder="a) (z0, aaabbb, #) … b) … c) …" height="120px"}

::::collapsible{title="Tipp zu c)"}

z₁ bedeutet: „Ab jetzt kommen nur noch `b`.“ Was wäre ohne diese Unterscheidung nach einem `b` wieder erlaubt?
::::

:::protect{password="auto-8-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) (z₀, aaabbb, #) ⊢ (z₀, aabbb, A#) ⊢ (z₀, abbb, AA#) ⊢ (z₀, bbb, AAA#) ⊢ (z₁, bb, AA#) ⊢ (z₁, b, A#) ⊢ (z₁, ε, #) ⊢ (z₂, ε, #)

b) `abb`: Bei (z₁, b, #) passt nur noch der ε-Übergang nach (z₂, b, #). Dort ist ein `b` übrig, und z₂ hat keine Übergänge. Das Wort ist nicht ganz gelesen. `ba`: Schon bei (z₀, ba, #) gibt es keinen Übergang mit `b` und `#`.

c) Zum Beispiel `abab`: Nach `ab` wäre wieder `#` oben, und der Automat dürfte erneut `a` stapeln.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Doppelt so viele b**

Verändere den Automaten so, dass er { aⁿb²ⁿ | n ≥ 1 } akzeptiert: Auf n Zeichen `a` folgen **doppelt** so viele `b`.
:::

<automat-labor id="automaten-kellerspeicher-doppelt" typ="ka" titel="Doppelt so viele b" alphabet="ab" kelleralphabet="#A" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 b,A/ε z1; z1 b,A/ε z1; z1 ε,#/# z2" tests="ε:nein; ab:nein; abb:ja; aabb:nein; aabbbb:ja; aabbb:nein; abbb:nein; aaabbbbbb:ja; bba:nein; abbabb:nein"></automat-labor>

::::collapsible{title="Tipp 1"}

Jedes `a` muss Platz für zwei `b` schaffen. Wie viele Teller legst du also je `a` auf den Stapel?
::::

::::collapsible{title="Tipp 2"}

Du musst nur zwei Übergänge ändern. Lösche sie und trage sie mit einem längeren Kellerwort neu ein.
::::

:::protect{password="auto-8-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-kellerspeicher-doppelt-loesung" typ="ka" fest titel="Doppelt so viele b (Lösung)" alphabet="ab" kelleralphabet="#A" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 a,#/AA# z0; z0 a,A/AAA z0; z0 b,A/ε z1; z1 b,A/ε z1; z1 ε,#/# z2" nur="diagramm tabelle lauf"></automat-labor>

Jedes `a` legt zwei `A` ab. Man könnte auch je `a` ein `A` ablegen und nur bei jedem zweiten `b` eines wegnehmen. Dann braucht man aber einen Zustand mehr.
:::

:::snippet{#challenge}
**Knobelaufgabe: Mehr a als b**

a) Entwickle einen Kellerautomaten für { aⁿbᵐ | n > m ≥ 1 }.

b) Bei deinem Automaten bleibt am Ende etwas im Keller liegen. Warum ist das nach unserer Vereinbarung erlaubt?

c) Wie müsstest du ihn ändern, wenn mit **leerem Keller** akzeptiert würde?
:::

<automat-labor id="automaten-kellerspeicher-mehr" typ="ka" titel="Mehr a als b" alphabet="ab" kelleralphabet="#A" zustaende=">z0" tests="ε:nein; a:nein; ab:nein; aab:ja; aabb:nein; aaab:ja; aaabb:ja; abb:nein; aaba:nein; aaabbb:nein"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Übernimm den Automaten für aⁿbⁿ. Woran erkennst du nach dem letzten `b`, dass es mehr `a` waren?
::::

:::protect{password="auto-8-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-kellerspeicher-mehr-loesung" typ="ka" fest titel="Mehr a als b (Lösung)" alphabet="ab" kelleralphabet="#A" zustaende=">z0@0,0 z1@180,0 z2*@360,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 b,A/ε z1; z1 b,A/ε z1; z1 ε,A/A z2" nur="diagramm tabelle lauf"></automat-labor>

Liegt nach dem letzten `b` noch ein `A` oben, waren es mehr `a`. Der ε-Übergang ist auch schon früher möglich. Das schadet nicht: In z₂ kann kein weiteres Zeichen gelesen werden, dieser Weg scheitert dann.

b) Akzeptiert wird, wenn das Wort gelesen und ein Endzustand erreicht ist. Der Kellerinhalt spielt keine Rolle.

c) In z₂ müsste der Automat den Rest wegräumen: `ε, A / ε` und `ε, # / ε`.
:::

---

## Selbsttest

::::multievent

**1. Wann akzeptiert ein Kellerautomat in diesem Lernpfad ein Wort?**

{r1{wenn der Keller leer ist}}

{r1{!wenn das ganze Wort gelesen und ein Endzustand erreicht ist}}

{r1{sobald er einen Endzustand besucht}}

{h{Der Kellerinhalt ist am Ende egal.}}
{H{Richtig!}}

**2. Was bewirkt der Übergang mit der Beschriftung b, A / ε?**

{r2{!Er liest b und nimmt ein A vom Keller.}}

{r2{Er liest b und legt ein A ab.}}

{r2{Er liest nichts.}}

{h{Das oberste Zeichen wird durch das leere Wort ersetzt.}}
{H{Richtig!}}

**3. Im Keller liegt A#, A ist oben. Der Übergang a, A / BA wird ausgeführt. Was liegt danach von oben nach unten im Keller?**

{r3{AB#}}

{r3{!BA#}}

{r3{BAA#}}

{h{Das A wird durch BA ersetzt, das linke Zeichen liegt oben.}}
{H{Richtig!}}

**4. Welches Zeichen liegt am Anfang im Keller?**

Antwort: {t{#}}

{h{Es hat im 7-Tupel einen eigenen Platz.}}
{H{Richtig!}}

**5. Warum kann ein Kellerautomat bei aⁿbⁿ beliebig weit zählen?**

{r5{Er hat unendlich viele Zustände.}}

{r5{!Sein Keller darf beliebig hoch werden.}}

{r5{Er liest das Wort mehrmals.}}

{h{Die Zustandsmenge ist weiterhin endlich.}}
{H{Richtig!}}

**6. Wie viele Zeichen liegen beim Automaten für aⁿbⁿ nach dem Lesen von aaab im Keller, das # mitgezählt?**

Antwort: {z{3}}

{h{Dreimal ablegen, einmal wegnehmen.}}
{H{Richtig!}}

::::
