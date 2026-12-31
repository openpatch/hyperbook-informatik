---
title: Kellerautomaten entwickeln
index: 2
lang: de
permaid: automaten-keller-entwickeln
keywords:
  - automaten
  - qphase
  - lk
scripts:
  - /wc/automat-labor.js
---

# Kellerautomaten entwickeln

:::alert{info}
**Nur Leistungskurs.** Diese Seite gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du sie überspringen.
:::

Der Keller merkt sich, was noch **offen** ist. Mit dieser Idee löst du Aufgaben von der Klammerprüfung bis zum Palindrom. Beim Palindrom taucht allerdings eine Frage auf, die der Automat nicht beantworten kann: Wo ist die Mitte?

<!-- KLP QPh LK, Formale Sprachen und Automaten: entwickeln Kellerautomaten (M), ermitteln die Sprache, die ein Kellerautomat akzeptiert (DI), bewerten Kellerautomaten (A) -->

## Ein Rezept für den Keller

:::snippet{#merken}
1. **Was ist noch offen?** Überlege, was der Keller nach jedem Zeichen bedeuten soll.
2. **Wann wird abgelegt**, wann weggenommen? Beim ersten Ablegen liegt `#` oben, danach etwas anderes. Das sind oft zwei Übergänge.
3. **Welche Phasen** hat das Wort? Jede Phase bekommt einen Zustand.
4. **Wann ist alles erledigt?** Liegt wieder `#` oben, führt meist ein ε-Übergang in den Endzustand.
:::

## Raten, wo die Mitte ist

Gesucht ist ein Automat für Palindrome **gerader** Länge, also für Wörter wie `abba` oder `baab`. Die erste Hälfte kommt auf den Keller, die zweite wird mit ihm verglichen. Weil der Keller die Reihenfolge umdreht, passt das genau. Nur: Woher weiß der Automat, dass die Mitte erreicht ist?

Er weiß es nicht. Er **rät** in jedem Schritt beides: „noch erste Hälfte“ und „schon zweite Hälfte“.

:::snippet{#aufgabe}
**Erst vorhersagen:** Nach wie vielen Zeichen von `abba` verlässt der **erfolgreiche** Weg den Zustand z₀? Verfolge die Konfigurationen mit „Schritt“.
:::

<automat-labor id="automaten-keller-entwickeln-palindrom" typ="ka" fest titel="Palindrome gerader Länge" alphabet="ab" kelleralphabet="#AB" zustaende=">z0@0,0 z1@210,0 z2*@400,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 a,B/AB z0; z0 b,#/B# z0; z0 b,A/BA z0; z0 b,B/BB z0; z0 ε,#/# z1; z0 ε,A/A z1; z0 ε,B/B z1; z1 a,A/ε z1; z1 b,B/ε z1; z1 ε,#/# z2" wort="abba"></automat-labor>

::::collapsible{title="Auflösung"}

Nach **zwei** Zeichen. Dann liegt `BA#` im Keller, und der Rest `ba` passt Zeichen für Zeichen. Alle anderen Vermutungen scheitern. Trotzdem wird das Wort akzeptiert, denn ein erfolgreicher Weg genügt.
::::

:::snippet{#satz}
Bei Kellerautomaten macht das Raten einen Unterschied: Es gibt Sprachen, die ein **nichtdeterministischer** Kellerautomat akzeptiert, aber **kein deterministischer**. Die Palindrome über {a, b} sind ein Beispiel. Bei endlichen Automaten war das anders: Dort können DEA und NEA gleich viel.
:::

Deshalb ist mit „Kellerautomat“ in diesem Lernpfad immer der nichtdeterministische gemeint.

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Klammern**

Der Kellerautomat soll genau die richtig geklammerten Ausdrücke akzeptieren, auch ε. Ergänze die fehlenden Übergänge. Als Kellerzeichen dient `K` für eine offene Klammer.

Was bedeutet es, wenn am Wortende noch ein `K` oben liegt? Und was, wenn eine schließende Klammer kommt, während `#` oben liegt?
:::

<automat-labor id="automaten-keller-entwickeln-klammern" typ="ka" titel="Klammern" alphabet="()" kelleralphabet="#K" zustaende=">z0@0,0 z1*@200,0" uebergaenge="z0 (,#/K# z0; z0 ε,#/# z1" tests="ε:ja; ():ja; (()):ja; ()():ja; (:nein; ):nein; )(:nein; (():nein; ()):nein; (()()):ja"></automat-labor>

::::collapsible{title="Tipp"}

Es fehlen zwei Übergänge, beide von z₀ nach z₀: eine öffnende Klammer, wenn schon eine offen ist, und eine schließende.
::::

:::protect{password="auto-8-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

<automat-labor id="automaten-keller-entwickeln-klammern-loesung" typ="ka" fest titel="Klammern (Lösung)" alphabet="()" kelleralphabet="#K" zustaende=">z0@0,0 z1*@200,0" uebergaenge="z0 (,#/K# z0; z0 (,K/KK z0; z0 ),K/ε z0; z0 ε,#/# z1" nur="diagramm tabelle lauf"></automat-labor>

Ein `K` am Wortende bedeutet: Eine Klammer ist noch offen, das Wort wird abgelehnt. Kommt `)` bei `#`, ist nichts offen, was geschlossen werden könnte. Dafür gibt es keinen Übergang, der Weg endet.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Zwei Klammerarten in Java**

Ein Editor soll runde und eckige Klammern prüfen. `([])[]` ist richtig, `([)]` ist falsch.

a) Entwickle auf dem Papier den Kellerautomaten. Welche Kellerzeichen brauchst du? Warum genügt ein Zähler jetzt nicht mehr?

b) Implementiere `istRichtig` mit der Klasse `Stack`. Andere Zeichen als Klammern sollen ignoriert werden.

c) Bewerte: Ist dein Programm deterministisch? Woran siehst du das?
:::

:::codebude{id="automaten-keller-entwickeln-klammerpruefer" height="640px" dock="Java: Klammern prüfen"}


```java Main.java
void main() {
    Klammerpruefer pruefer = new Klammerpruefer();
    String[] texte = {"([])[]", "([)]", "((", "feld[(i+1)*2]"};
    for (int i = 0; i < texte.length; i++) {
        IO.println(texte[i] + ": " + pruefer.istRichtig(texte[i]));
    }
}
```

```java Klammerpruefer.java
import nrw.Stack;

/** Prüft runde und eckige Klammern mit einem Keller. */
public class Klammerpruefer {

    public boolean istRichtig(String pText) {
        Stack<String> keller = new Stack<String>();
        for (int i = 0; i < pText.length(); i++) {
            String zeichen = pText.substring(i, i + 1);
            // Deine Lösung.
        }
        return false;
    }
}
```

```java KlammerprueferTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class KlammerprueferTest {

    private Klammerpruefer pruefer = new Klammerpruefer();

    @Test
    void testRichtig() {
        assertTrue(pruefer.istRichtig(""), "leerer Text");
        assertTrue(pruefer.istRichtig("([])[]"), "([])[]");
        assertTrue(pruefer.istRichtig("feld[(i+1)*2]"), "andere Zeichen ignorieren");
    }

    @Test
    void testFalscheArt() {
        assertFalse(pruefer.istRichtig("([)]"), "([)]");
        assertFalse(pruefer.istRichtig("(]"), "(]");
        assertTrue(pruefer.istRichtig("()"), "() muss richtig sein.");
    }

    @Test
    void testZuVielOderZuWenig() {
        assertFalse(pruefer.istRichtig("(("), "((");
        assertFalse(pruefer.istRichtig("())"), "())");
        assertFalse(pruefer.istRichtig("]"), "]");
        assertTrue(pruefer.istRichtig("[]"), "[] muss richtig sein.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Vom Automaten zum Programm"}

Eine öffnende Klammer legst du mit `push` ab. Bei einer schließenden prüfst du mit `isEmpty` und `top`, ob die passende öffnende oben liegt.
::::

::::collapsible{title="Tipp 2: Drei Fehlerquellen"}

Schließende Klammer bei leerem Keller, falsche Art oben, am Ende noch etwas im Keller.
::::

:::protect{password="auto-8-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zwei Kellerzeichen, etwa `R` für runde und `E` für eckige Klammern, dazu `#`. Ein einzelner Zähler weiß nur, **wie viele** Klammern offen sind, aber nicht, **welche** als Nächste geschlossen werden muss. Auch zwei Zähler genügen nicht: Bei `([)]` stimmen beide Anzahlen.

b)

```java
import nrw.Stack;

public class Klammerpruefer {

    public boolean istRichtig(String pText) {
        Stack<String> keller = new Stack<String>();
        for (int i = 0; i < pText.length(); i++) {
            String zeichen = pText.substring(i, i + 1);
            if (zeichen.equals("(") || zeichen.equals("[")) {
                keller.push(zeichen);
            } else if (zeichen.equals(")") || zeichen.equals("]")) {
                if (keller.isEmpty()) {
                    return false;
                }
                String offen = keller.top();
                if (zeichen.equals(")") && !offen.equals("(")) {
                    return false;
                }
                if (zeichen.equals("]") && !offen.equals("[")) {
                    return false;
                }
                keller.pop();
            }
        }
        return keller.isEmpty();
    }
}
```

c) Ja. In jeder Situation legen das gelesene Zeichen und das oberste Kellerzeichen den nächsten Schritt eindeutig fest. Das Programm muss nie raten.
:::

:::snippet{#challenge}
**Knobelaufgabe: Gleich viele, in beliebiger Reihenfolge**

a) Entwickle einen Kellerautomaten für alle Wörter über {a, b}, die **gleich viele** `a` und `b` enthalten, egal in welcher Reihenfolge.

b) Bewerte deinen Automaten: Ist er korrekt, hat er überflüssige Zustände, ist seine Arbeitsweise verständlich?
:::

<automat-labor id="automaten-keller-entwickeln-gleich" typ="ka" titel="Gleich viele a und b" alphabet="ab" kelleralphabet="#AB" zustaende=">z0" tests="ε:ja; ab:ja; ba:ja; abba:ja; aabb:ja; a:nein; aab:nein; babbaa:ja; bbb:nein; baabba:ja; abb:nein"></automat-labor>

::::collapsible{title="Tipp"}

Der Keller soll den **Überschuss** zeigen: lauter `A`, wenn bisher mehr `a` kamen, lauter `B`, wenn mehr `b` kamen. Was passiert, wenn ein `b` kommt, während `A` oben liegt?
::::

:::protect{password="auto-8-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-keller-entwickeln-gleich-loesung" typ="ka" fest titel="Gleich viele a und b (Lösung)" alphabet="ab" kelleralphabet="#AB" zustaende=">z0@0,0 z1*@200,0" uebergaenge="z0 a,#/A# z0; z0 a,A/AA z0; z0 a,B/ε z0; z0 b,#/B# z0; z0 b,B/BB z0; z0 b,A/ε z0; z0 ε,#/# z1" nur="diagramm tabelle lauf"></automat-labor>

b) Er ist korrekt, denn im Keller liegt über dem `#` immer genau der Überschuss. Nur wenn er null ist, liegt `#` oben, und der Endzustand ist erreichbar. Beide Zustände werden gebraucht: Wäre z₀ selbst Endzustand, würde jedes Wort akzeptiert, denn der Kellerinhalt zählt am Ende nicht. Jeder Übergang hat eine klare Bedeutung: Überschuss vergrößern oder ausgleichen.
:::

---

## Selbsttest

::::multievent

**1. Was bedeutet beim Klammerautomaten ein K im Keller?**

{r1{!eine Klammer, die noch geschlossen werden muss}}

{r1{eine geschlossene Klammer}}

{r1{ein Fehler}}

{h{Der Keller merkt sich, was offen ist.}}
{H{Richtig!}}

**2. Warum muss der Automat für Palindrome raten?**

{r2{weil der Keller zu klein ist}}

{r2{!weil er beim Lesen nicht erkennt, wo die Mitte ist}}

{r2{weil es zwei Kellerzeichen gibt}}

{h{Er liest jedes Zeichen nur einmal und kennt die Länge nicht.}}
{H{Richtig!}}

**3. Können deterministische Kellerautomaten genauso viel wie nichtdeterministische?**

{r3{ja}}

{r3{!nein}}

{h{Das ist anders als beim DEA und NEA.}}
{H{Richtig!}}

**4. In einem Wort steht genau in der Mitte ein c, zum Beispiel abcba. Was ändert sich für den Kellerautomaten?**

{r4{!Er muss nicht mehr raten.}}

{r4{Er braucht keinen Keller mehr.}}

{r4{Die Aufgabe wird unlösbar.}}

{h{Das c verrät ihm etwas.}}
{H{Richtig!}}

**5. Warum braucht der Automat für aⁿbⁿ für das erste a einen eigenen Übergang?**

{r5{!Beim ersten a liegt # oben, danach liegt A oben.}}

{r5{Das erste a wird nicht gelesen.}}

{r5{Der Automat muss den Zustand wechseln.}}

{h{Jeder Übergang passt nur zu einem bestimmten obersten Kellerzeichen.}}
{H{Richtig!}}

::::
