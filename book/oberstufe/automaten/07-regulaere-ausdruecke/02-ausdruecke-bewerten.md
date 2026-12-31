---
title: Ausdrücke in Java schreiben und bewerten
index: 2
lang: de
permaid: automaten-regex-java
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/regex-tester.js
---

# Ausdrücke in Java schreiben und bewerten

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Ein Formular nimmt die Uhrzeit `29:00` an und lehnt `7:45` ab. Irgendwo dahinter steckt ein regulärer Ausdruck, den niemand gründlich geprüft hat.

<!-- KLP QPh LK, Formale Sprachen und Automaten: bewerten reguläre Ausdrücke (A) -->

## Dieselbe Idee, eine andere Schreibweise

In Java prüft `wort.matches(ausdruck)`, ob ein **ganzes** Wort passt. `|`, `*`, `+`, `?`, `{n}`, `[…]` und Klammern bedeuten dasselbe wie im Unterricht. Einiges ist anders:

:::snippet{#merken}
| | Unterricht | Java |
| --- | --- | --- |
| beliebiges Zeichen | gibt es nicht | `.` |
| ein echter Punkt | `.` | `\.` |
| eine Ziffer | `[0-9]` | `[0-9]` oder `\d` |
| leeres Wort | `ε` | eine leere Möglichkeit wie in `(a\|)` |
| Zeichen wie `+` oder `(` als Text | steht hier nicht zur Verfügung | mit `\` schützen: `\+`, `\(` |

Im Java-Quelltext steht ein `\` in einem String **doppelt**: Aus `\d` wird `"\\d"`, aus `\.` wird `"\\."`.
:::

:::snippet{#aufgabe}
**Erst vorhersagen:** Der Ausdruck lautet `3.50`. Passt `3x50`? Schalte zwischen beiden Schreibweisen um.
:::

<regex-tester id="automaten-regex-java-punkt" wechsel titel="Der Punkt macht den Unterschied" ausdruck="3.50" tests="3.50:ja; 3x50:nein; 350:nein"></regex-tester>

::::collapsible{title="Auflösung"}

In der Schreibweise des Unterrichts passt nur `3.50`. In Java steht der Punkt für ein **beliebiges** Zeichen, also passt auch `3x50`. Richtig wäre dort `3\.50`, im Quelltext `"3\\.50"`.
::::

:::codebude{id="automaten-regex-java-matches" height="560px" dock="Java: Ausdrücke in Java"}


```java Main.java
void main() {
    pruefe("3.50", "3x50");
    pruefe("3\\.50", "3x50");
    pruefe("3\\.50", "3.50");
    pruefe("\\d+", "2027");
    pruefe("(a|)b", "b");
}

void pruefe(String pAusdruck, String pWort) {
    IO.println(pAusdruck + "  passt zu  " + pWort + ": " + pWort.matches(pAusdruck));
}
```

:::

## Einen Ausdruck bewerten

:::snippet{#merken}
1. **Passt alles Richtige?** Teste typische Eingaben **und** Grenzfälle, zum Beispiel die kleinste und die größte erlaubte.
2. **Passt nichts Falsches?** Teste knapp daneben: ein Zeichen zu viel, eines zu wenig, ein Wert über der Grenze, das leere Wort.
3. **Ist er verständlich?** Kannst du jeden Teil in Worten erklären?
4. **Ist er das richtige Werkzeug?** Manches prüft man besser mit einer Zahl oder einer Liste.

Wie beim Automaten gilt: Ein Gegenbeispiel widerlegt, viele Treffer beweisen nichts.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Die Antwort des Chatbots**

Eine generative KI sollte einen Ausdruck für Preise wie `0,99` oder `12,50` liefern: mindestens eine Ziffer, ein Komma, genau zwei Ziffern. Die folgende Antwort ist für diese Aufgabe nachgestellt:

> „`[0-9]*,[0-9]{2}` erkennt zuverlässig alle Preise.“

a) Finde mit eigenen Testwörtern ein Gegenbeispiel.

b) Passt der Ausdruck auf zu viel oder auf zu wenig?

c) Verbessere ihn.
:::

<regex-tester id="automaten-regex-java-ki" titel="Preise" ausdruck="[0-9]*,[0-9]{2}" tests="0,99:ja; 12,50:ja; 100,00:ja; ,50:nein; 12:nein; 12,5:nein; 12,505:nein; 12.50:nein"></regex-tester>

::::collapsible{title="Tipp"}

Was erlaubt der Stern ganz am Anfang?
::::

:::protect{password="auto-7-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `,50` passt, obwohl keine Ziffer vor dem Komma steht.

b) Auf zu viel.

c) `[0-9]+,[0-9]{2}`: Das Plus verlangt mindestens eine Ziffer.

<regex-tester id="automaten-regex-java-ki-loesung" fest titel="Verbesserter Ausdruck" ausdruck="[0-9]+,[0-9]{2}" tests="0,99:ja; ,50:nein"></regex-tester>
:::

:::alert{info}
Lass dir von [AIS.chat](https://ais.chat) einen Ausdruck zu einem eigenen Beispiel geben. Lege deine Testwörter fest, **bevor** du die Antwort liest. Achte darauf, welche Schreibweise der Chatbot verwendet, und gib keine persönlichen Daten ein.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Vier Vorschläge für die Uhrzeit**

Gesucht ist ein Ausdruck für Uhrzeiten von `00:00` bis `23:59`, immer mit zwei Ziffern für Stunde und Minute.

1. `[0-9]{2}:[0-9]{2}`
2. `[0-2][0-9]:[0-5][0-9]`
3. `([01][0-9]|2[0-3]):[0-5][0-9]`
4. `[01][0-9]|2[0-3]:[0-5][0-9]`

a) Bewerte jeden Vorschlag. Gib zu jedem falschen ein Gegenbeispiel an und sage, ob er zu viel oder zu wenig zulässt.

b) Vorschlag 4 unterscheidet sich von 3 nur durch die Klammern. Erkläre, was dadurch passiert.

c) Implementiere die Methoden `istUhrzeit` und `istKurzzeit` in Java. `istKurzzeit` soll zusätzlich einstellige Stunden wie `7:45` erlauben.
:::

<regex-tester id="automaten-regex-java-uhrzeit" titel="Uhrzeiten" ausdruck="[0-9]{2}:[0-9]{2}" tests="00:00:ja; 23:59:ja; 07:45:ja; 19:30:ja; 24:00:nein; 29:00:nein; 12:60:nein; 7:45:nein; 1200:nein; 07:nein"></regex-tester>

:::codebude{id="automaten-regex-java-zeitpruefer" height="600px" dock="Java: Uhrzeiten prüfen"}


```java Main.java
void main() {
    Zeitpruefer pruefer = new Zeitpruefer();
    String[] zeiten = {"07:45", "7:45", "24:00"};
    for (int i = 0; i < zeiten.length; i++) {
        IO.println(zeiten[i] + ": " + pruefer.istUhrzeit(zeiten[i]) + " / " + pruefer.istKurzzeit(zeiten[i]));
    }
}
```

```java Zeitpruefer.java
/** Prüft Uhrzeiten mit regulären Ausdrücken. */
public class Zeitpruefer {

    /** 00:00 bis 23:59, immer zweistellig. */
    public boolean istUhrzeit(String pText) {
        return pText.matches("");
    }

    /** Wie istUhrzeit, aber auch 0:00 bis 9:59 mit einstelliger Stunde. */
    public boolean istKurzzeit(String pText) {
        return pText.matches("");
    }
}
```

```java ZeitprueferTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class ZeitprueferTest {

    private Zeitpruefer pruefer = new Zeitpruefer();

    @Test
    void testUhrzeit() {
        assertTrue(pruefer.istUhrzeit("00:00"), "00:00");
        assertTrue(pruefer.istUhrzeit("23:59"), "23:59");
        assertFalse(pruefer.istUhrzeit("24:00"), "24:00");
        assertFalse(pruefer.istUhrzeit("12:60"), "12:60");
        assertFalse(pruefer.istUhrzeit("7:45"), "7:45");
        assertFalse(pruefer.istUhrzeit("07"), "07");
    }

    @Test
    void testKurzzeit() {
        assertTrue(pruefer.istKurzzeit("7:45"), "7:45");
        assertTrue(pruefer.istKurzzeit("07:45"), "07:45");
        assertTrue(pruefer.istKurzzeit("20:15"), "20:15");
        assertFalse(pruefer.istKurzzeit("24:00"), "24:00");
        assertFalse(pruefer.istKurzzeit(":30"), ":30");
    }
}
```

:::

::::collapsible{title="Tipp zu b)"}

`|` bindet am schwächsten. Schreibe die beiden Hälften links und rechts vom `|` einzeln auf.
::::

::::collapsible{title="Tipp zu c)"}

Die führende Ziffer 0 oder 1 darf fehlen. Dafür gibt es das Fragezeichen.
::::

:::protect{password="auto-7-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

1. falsch, lässt zu viel zu: `99:99`
2. falsch, lässt zu viel zu: `29:00`
3. **richtig**
4. falsch in beide Richtungen: `07` passt, `07:45` passt nicht

b) Ohne Klammern bedeutet der Ausdruck: **entweder** `[01][0-9]` allein **oder** `2[0-3]:[0-5][0-9]`. Doppelpunkt und Minuten gehören nur noch zur zweiten Möglichkeit.

c)

```java
public class Zeitpruefer {

    public boolean istUhrzeit(String pText) {
        return pText.matches("([01][0-9]|2[0-3]):[0-5][0-9]");
    }

    public boolean istKurzzeit(String pText) {
        return pText.matches("([01]?[0-9]|2[0-3]):[0-5][0-9]");
    }
}
```

<regex-tester id="automaten-regex-java-uhrzeit-loesung" fest titel="Vorschlag 3" ausdruck="([01][0-9]|2[0-3]):[0-5][0-9]" tests="00:00:ja; 23:59:ja; 24:00:nein"></regex-tester>
:::

:::snippet{#challenge}
**Knobelaufgabe: Geburtstage**

a) Entwickle in der Schreibweise des Unterrichts einen Ausdruck für Datumsangaben ohne Jahr von `01.01.` bis `31.12.`. Er soll wissen, dass es keinen 31. April und keinen 30. Februar gibt. Der `29.02.` ist erlaubt.

b) Warum genügt das für ein Datum **mit** Jahr nicht mehr? Wäre die Sprache aller gültigen Daten von 1900 bis 2099 trotzdem regulär?

c) Beurteile: Würdest du dieses Problem in einem echten Programm mit einem regulären Ausdruck lösen?
:::

<regex-tester id="automaten-regex-java-datum" titel="Datum ohne Jahr" ausdruck="[0-9]{2}.[0-9]{2}." tests="01.01.:ja; 31.12.:ja; 29.02.:ja; 30.02.:nein; 30.04.:ja; 31.04.:nein; 31.08.:ja; 00.05.:nein; 32.01.:nein; 10.13.:nein; 10.00.:nein; 1.1.:nein; 09.10.:ja"></regex-tester>

::::collapsible{title="Tipp"}

Drei Fälle, verbunden mit `|`: Tag 01 bis 29 mit jedem Monat, Tag 30 mit jedem Monat außer Februar, Tag 31 mit den sieben langen Monaten.
::::

:::protect{password="auto-7-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<regex-tester id="automaten-regex-java-datum-loesung" fest titel="Datum ohne Jahr (Lösung)" ausdruck="((0[1-9]|[12][0-9]).(0[1-9]|1[0-2])|30.(0[13-9]|1[0-2])|31.(0[13578]|1[02]))." tests="31.12.:ja; 29.02.:ja; 30.02.:nein; 31.04.:nein; 30.11.:ja; 31.10.:ja; 31.11.:nein"></regex-tester>

b) Ob der 29. Februar erlaubt ist, hängt dann vom Jahr ab (Schaltjahr). Regulär ist die Sprache trotzdem, denn zwischen 1900 und 2099 gibt es nur endlich viele gültige Daten.

c) Eher nicht. Der Ausdruck ist lang, schwer zu lesen und schwer zu ändern. Besser prüft ein regulärer Ausdruck nur die **Form** `[0-9]{2}.[0-9]{2}.[0-9]{4}`, und danach rechnet das Programm mit Zahlen oder nutzt eine geprüfte Datumsklasse.
:::

---

## Selbsttest

::::multievent

**1. Wofür steht der Punkt in einem regulären Ausdruck in Java?**

{r1{für einen Punkt}}

{r1{!für ein beliebiges Zeichen}}

{r1{für das Ende des Wortes}}

{h{In der Schreibweise des Unterrichts ist das anders.}}
{H{Richtig!}}

**2. Wie schreibt man in Java einen Ausdruck für einen echten Punkt?**

{r2{!mit einem Rückwärtsschrägstrich davor}}

{r2{mit zwei Punkten}}

{r2{in runden Klammern}}

{h{Sonderzeichen werden geschützt.}}
{H{Richtig!}}

**3. Der Ausdruck [0-2][0-9] soll Stunden prüfen. Welches ist ein Gegenbeispiel?**

{r3{23}}

{r3{07}}

{r3{!27}}

{r3{30}}

{h{Gesucht ist ein Wort, das passt, aber nicht passen dürfte.}}
{H{Richtig. 30 passt ohnehin nicht.}}

**4. Ein Ausdruck passt zu allen 20 richtigen Testwörtern. Was fehlt für eine gute Prüfung noch?**

{r4{!Testwörter, die nicht passen dürfen}}

{r4{weitere 20 richtige Wörter}}

{r4{nichts}}

{h{Der Ausdruck könnte einfach alles zulassen.}}
{H{Richtig!}}

**5. Ein Ausdruck soll Stunden von 00 bis 23 prüfen. Welche Testwörter liegen direkt an der Grenze?** (Mehrfachauswahl)

{c5{!23}}

{c5{!24}}

{c5{11}}

{c5{15}}

{h{Grenzfälle sind der letzte erlaubte und der erste verbotene Wert.}}
{H{Richtig!}}

**6. Welche Prüfung überlässt man besser dem Programm als einem regulären Ausdruck?**

{r6{!ob eine Postleitzahl wirklich vergeben ist}}

{r6{ob eine Eingabe genau fünf Ziffern hat}}

{r6{ob ein Wort mit einem Buchstaben beginnt}}

{h{Form oder Bedeutung?}}
{H{Richtig!}}

::::
