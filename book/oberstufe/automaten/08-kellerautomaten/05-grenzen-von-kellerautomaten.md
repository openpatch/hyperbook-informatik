---
title: Grenzen von Kellerautomaten
index: 5
lang: de
permaid: automaten-keller-grenzen
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
---

# Grenzen von Kellerautomaten

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Mit einem Keller kannst du `a` gegen `b` aufrechnen. Und wenn danach noch genauso viele `c` kommen sollen? Der Stapel ist dann schon leer.

<!-- KLP QPh LK, Formale Sprachen und Automaten: erläutern die Grenzen von Kellerautomaten und kontextfreier Grammatiken (A); Informatik, Mensch und Gesellschaft: beurteilen Möglichkeiten und Grenzen des Problemlösens mit Informatiksystemen (A) -->

## Drei gleiche Anzahlen

:::snippet{#aufgabe}
**Erst überlegen:** Der folgende Automat soll { aⁿbⁿcⁿ | n ≥ 1 } akzeptieren. Er vergleicht `a` mit `b` und liest danach die `c`. Finde ein Wort, das er fälschlich akzeptiert.
:::

<automat-labor id="automaten-keller-grenzen-versuch" typ="ka" fest titel="Ein Versuch für aⁿbⁿcⁿ" alphabet="abc" kelleralphabet="#A" zustaende=">z0@0,0 z1@170,0 z2*@340,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 b,A/ε z1; z1 b,A/ε z1; z1 c,#/# z2; z2 c,#/# z2"></automat-labor>

::::collapsible{title="Auflösung"}

Zum Beispiel `abcc` oder `aabbc`. Nach den `b` liegt nur noch `#` im Keller. Die Information, **wie viele** `a` es waren, ist verbraucht. Der Automat akzeptiert in Wahrheit { aⁿbⁿcᵐ | n, m ≥ 1 }.
::::

:::snippet{#satz}
Die Sprachen { aⁿbⁿcⁿ | n ≥ 0 } und { ww | w ∈ {a, b}\* } sind **nicht kontextfrei**. Es gibt für sie weder einen Kellerautomaten noch eine kontextfreie Grammatik.
:::

:::snippet{#merken}
**Woran es liegt**

- Der Keller lässt sich nur **oben** lesen, und beim Lesen wird sein Inhalt **verbraucht**. Eine Anzahl kann man deshalb nur **einmal** vergleichen.
- Der Keller **dreht die Reihenfolge um**. Zum Vergleich mit dem gespiegelten Wort passt das, zum Vergleich mit demselben Wort in **gleicher** Reihenfolge nicht.
- Eine kontextfreie Produktion lässt zwei Stellen gleichzeitig wachsen, etwa links und rechts in S → aSb. Drei Stellen lassen sich so nicht im Gleichschritt halten.

Diese Überlegungen machen die Grenze **verständlich**, sind aber noch kein Beweis. Der vollständige Beweis braucht ein stärkeres Werkzeug, das über diesen Lernpfad hinausgeht.
:::

## Die Übersicht

:::snippet{#merken}
| Sprachklasse | Grammatik | Automat | Speicher | Beispiel |
| --- | --- | --- | --- | --- |
| **regulär** | rechts- oder linksregulär | DEA oder NEA | nur der Zustand | `(ab)*` |
| **kontextfrei** | kontextfrei | Kellerautomat | dazu ein Keller | aⁿbⁿ, Klammern, Palindrome |
| **darüber hinaus** | allgemeinere Regeln | stärkere Maschinen | frei lesbarer Speicher | aⁿbⁿcⁿ, ww |

Jede reguläre Sprache ist auch kontextfrei. Umgekehrt gilt das nicht.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Welche Maschine genügt?**

Gib zu jeder Sprache die **einfachste** Maschine an, die genügt: endlicher Automat, Kellerautomat oder keiner von beiden.

1. gültige Uhrzeiten von `00:00` bis `23:59`
2. { aⁿbⁿ | n ≥ 0 }
3. { aⁿbⁿcⁿ | n ≥ 0 }
4. { aⁿbᵐcᵏ | n, m, k ≥ 0 }
5. Rechenausdrücke mit beliebig tief geschachtelten Klammern
6. { ww | w ∈ {a, b}\* }
7. { wwᴿ | w ∈ {a, b}\* }
:::

::textinput{id="automaten-keller-grenzen-einordnen" placeholder="1. … 2. … 3. … 4. … 5. … 6. … 7. …" height="120px"}

::::collapsible{title="Tipp"}

Frage der Reihe nach: Muss sich die Maschine etwas beliebig Großes merken? Wenn ja: Genügt es, das Gemerkte **einmal** und in **umgekehrter** Reihenfolge zu lesen?
::::

:::protect{password="auto-8-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. endlicher Automat: Es gibt nur endlich viele Uhrzeiten.
2. Kellerautomat
3. keiner von beiden
4. endlicher Automat: Die Anzahlen sind unabhängig, nur die Reihenfolge zählt.
5. Kellerautomat
6. keiner von beiden: Der Keller liefert die erste Hälfte in der falschen Reihenfolge.
7. Kellerautomat: Hier passt die umgekehrte Reihenfolge genau.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Erläutern und beurteilen**

a) Paul schlägt für aⁿbⁿcⁿ vor: „Ich lege für jedes `a` **zwei** Zeichen auf den Keller. Eines nehme ich für ein `b` weg, eines für ein `c`.“ Untersuche den Vorschlag mit dem Wort `aabbbc`. Was geht schief?

b) Die Regel „Jede Variable muss vor ihrer Benutzung deklariert werden“ lässt sich nicht mit einer kontextfreien Grammatik ausdrücken. Erkläre den Zusammenhang mit der Sprache der Wörter ww.

c) **Beurteile:** Java-Übersetzer prüfen den Aufbau eines Programms mit einer Grammatik und die Deklarationen danach in einem eigenen Schritt. Ist diese Aufteilung sinnvoll? Nenne mindestens zwei Gründe.
:::

::textinput{id="automaten-keller-grenzen-beurteilen" placeholder="a) … b) … c) Gründe: … Mein Urteil: …" height="120px"}

:::protect{password="auto-8-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Im Keller liegen nach `aa` vier gleiche Zeichen. Für `bbb` und `c` werden vier weggenommen, der Keller ist abgeräumt, und das Wort wird akzeptiert. Der Automat prüft nur, ob `b` und `c` **zusammen** doppelt so oft vorkommen wie `a`. Auch zwei verschiedene Kellerzeichen helfen nicht: Sie liegen abwechselnd übereinander, und an die unteren kommt man nicht heran, ohne die oberen wegzunehmen.

b) Ein Variablenname kann beliebig lang sein. Beim Benutzen muss **derselbe** Name in **gleicher** Reihenfolge noch einmal auftauchen. Das ist im Kern der Vergleich w … w. Ein Keller könnte ihn nur gespiegelt vergleichen.

c) *Dafür:* Jeder Schritt nutzt das passende Werkzeug. Für kontextfreie Grammatiken gibt es schnelle, gut verstandene Verfahren. Der Baum aus dem ersten Schritt ist zugleich die Grundlage für den zweiten. Fehlermeldungen lassen sich genauer formulieren: „Klammer fehlt“ oder „Variable unbekannt“. *Dagegen:* Zwei Schritte sind aufwendiger zu programmieren. *Mögliches Urteil:* Die Aufteilung ist sinnvoll, weil eine einzige, mächtigere Prüfung langsamer und schwerer zu verstehen wäre.
:::

:::snippet{#challenge}
**Knobelaufgabe: „Oder“ ist leicht, „und“ ist schwer**

a) Entwickle einen Kellerautomaten für { aⁿbᵐcᵏ | n = m **oder** m = k, mit n, m, k ≥ 1 }.

b) Warum hilft dieselbe Idee nicht bei „n = m **und** m = k“?

c) Jemand gibt dem Automaten **zwei** Keller. Beschreibe, wie er damit aⁿbⁿcⁿ akzeptiert.
:::

<automat-labor id="automaten-keller-grenzen-oder" typ="ka" titel="n = m oder m = k" alphabet="abc" kelleralphabet="#AB" zustaende=">z0" tests="abc:ja; aabbc:ja; abbcc:ja; aabc:ja; abcc:ja; abbc:nein; aabbbc:nein; ε:nein; aabb:nein; aabbcc:ja; cba:nein"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Rate ganz am Anfang, welche der beiden Bedingungen gilt. Danach arbeitet jeder Teil für sich.
::::

:::protect{password="auto-8-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-keller-grenzen-oder-loesung" typ="ka" fest titel="n = m oder m = k (Lösung)" alphabet="abc" kelleralphabet="#AB" zustaende=">z0@0,0 p0@160,-90 p1@330,-90 p2*@500,-90 q0@160,90 q1@330,90 q2@500,90 q3@670,90 q4*@840,90" uebergaenge="z0 ε,#/# p0; p0 a,#/A# p0; p0 a,A/AA p0; p0 b,A/ε p1; p1 b,A/ε p1; p1 c,#/# p2; p2 c,#/# p2; z0 ε,#/# q0; q0 a,#/# q1; q1 a,#/# q1; q1 b,#/B# q2; q2 b,B/BB q2; q2 c,B/ε q3; q3 c,B/ε q3; q3 ε,#/# q4" nur="diagramm tabelle lauf"></automat-labor>

Oben wird n = m geprüft und die `c` sind frei, unten sind die `a` frei und m = k wird geprüft.

b) Raten hilft bei **oder**, weil ein erfolgreicher Weg genügt. Bei **und** müsste **derselbe** Weg beide Bedingungen prüfen. Dafür bräuchte er die Anzahl der `b` zweimal, der Keller gibt sie aber nur einmal her.

c) Für jedes `a` legt er in **beide** Keller ein Zeichen. Bei den `b` leert er den ersten, bei den `c` den zweiten. Mit zwei Kellern ist ein Automat sogar so mächtig wie ein allgemeines Computermodell.
:::

---

## Selbsttest

::::multievent

**1. Warum genügt ein Keller nicht für aⁿbⁿcⁿ?**

{r1{!Beim Vergleich mit den b wird die gemerkte Anzahl verbraucht.}}

{r1{Der Keller ist nicht hoch genug.}}

{r1{Drei verschiedene Zeichen sind nicht erlaubt.}}

{h{Was liegt nach den b noch im Keller?}}
{H{Richtig!}}

**2. Welche Sprachen sind kontextfrei?** (Mehrfachauswahl)

{c2{!aⁿbⁿ mit n ≥ 0}}

{c2{!Palindrome über a und b}}

{c2{aⁿbⁿcⁿ mit n ≥ 0}}

{c2{!alle Wörter, die auf ab enden}}

{h{Auch jede reguläre Sprache ist kontextfrei.}}
{H{Richtig!}}

**3. Warum passt der Keller gut zu Palindromen, aber nicht zu ww?**

{r3{Palindrome sind kürzer.}}

{r3{!Der Keller gibt die Zeichen in umgekehrter Reihenfolge zurück.}}

{r3{ww hat immer gerade Länge.}}

{h{Was zuletzt abgelegt wurde, kommt zuerst wieder heraus.}}
{H{Richtig!}}

**4. Welche Maschine genügt für aⁿbᵐ mit beliebigen n und m?**

{r4{!ein endlicher Automat}}

{r4{erst ein Kellerautomat}}

{r4{keine von beiden}}

{h{Die Anzahlen sind unabhängig.}}
{H{Richtig!}}

**5. Was bringt ein zweiter Keller?**

{r5{!Der Automat kann mehr Sprachen erkennen, zum Beispiel aⁿbⁿcⁿ.}}

{r5{Nichts, er kann dieselben Sprachen erkennen.}}

{r5{Er wird nur schneller.}}

{h{Man kann eine Anzahl dann zweimal speichern.}}
{H{Richtig!}}

::::
