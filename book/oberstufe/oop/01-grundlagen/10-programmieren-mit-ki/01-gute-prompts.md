---
title: Gute Prompts
index: 1
permaid: java-ki-prompts
scripts:
  - /wc/prompt-baukasten.js
---

# Gute Prompts

Du hast eine Woche lang deine Schritte gezählt und willst wissen, an wie vielen Tagen du dein Ziel geschafft hast. Du schreibst: „Mach mir Code, der meine Schritte auswertet.“ Was bekommst du?

## Ein Prompt, zwei Antworten

Der zweite Versuch ist schon genauer:

> Schreibe eine Java-Methode, die zählt, an wie vielen Tagen ich mehr oder weniger mein Schrittziel von 8000 geschafft habe.

So könnten zwei KI-Antworten aussehen (von uns geschrieben):

```java
// Antwort A
int zaehleTage(int[] pSchritte) {
    int tage = 0;
    for (int schritte : pSchritte) {
        if (schritte > 8000) {
            tage++;
        }
    }
    return tage;
}
```

```java
// Antwort B
int zaehleTage(int[] pSchritte) {
    int tage = 0;
    for (int schritte : pSchritte) {
        if (schritte >= 7500) {
            tage++;
        }
    }
    return tage;
}
```

:::snippet{#aufgabe}
Die Schritte einer Woche: `9200, 8000, 4100, 7600, 12050, 8000, 7100`

a) Sage voraus, was Antwort A und was Antwort B liefert.

b) Prüfe deine Vorhersage im Programm.

c) Welche Antwort ist falsch? Begründe mit dem Prompt.
:::

:::codebude{id="java-ki-prompts-zwei-antworten" height="600px" dock="Java: Ein Prompt, zwei Antworten"}

```java Main.java
void main() {
    int[] woche = {9200, 8000, 4100, 7600, 12050, 8000, 7100};

    IO.println("Antwort A: " + zaehleTageA(woche));
    IO.println("Antwort B: " + zaehleTageB(woche));
}

int zaehleTageA(int[] pSchritte) {
    int tage = 0;
    for (int schritte : pSchritte) {
        if (schritte > 8000) {
            tage++;
        }
    }
    return tage;
}

int zaehleTageB(int[] pSchritte) {
    int tage = 0;
    for (int schritte : pSchritte) {
        if (schritte >= 7500) {
            tage++;
        }
    }
    return tage;
}
```

:::

::::collapsible{title="Auflösung"}

a) und b) Antwort A liefert **2**, Antwort B liefert **5**.

c) Das lässt sich mit diesem Prompt **nicht entscheiden**. „Mehr oder weniger geschafft“ legt keine Grenze fest. A verlangt mehr als 8000 Schritte, B ist mit 7500 zufrieden. Vermutlich wolltest du „mindestens 8000“. Dann wären es **4** Tage, und beide Antworten lägen daneben.

Der Fehler steckt also nicht im Code, sondern im Auftrag.

::::

:::snippet{#merken}
Was dein Prompt offenlässt, entscheidet das KI-System. Es fragt nicht immer nach, und es sagt dir nicht immer, was es angenommen hat.
:::

## Die fünf Bausteine

| Baustein | Leitfrage | Beispiel |
| --- | --- | --- |
| **Ziel** | Was soll der Code leisten? | „Zähle die Tage, an denen das Schrittziel erreicht ist.“ |
| **Vorgaben** | Welche Sprache, welcher Methodenkopf, welche Regeln? | „Java, `int zaehleTage(int[] pSchritte, int pZiel)`. Erreicht heißt: mindestens `pZiel`.“ |
| **Beispiele** | Welches Ergebnis erwarte ich wofür? | „`{8000}` mit Ziel 8000 ergibt 1.“ |
| **Einschränkungen** | Was soll nicht vorkommen? | „Nur Schleifen, Verzweigungen und Felder.“ |
| **Ausgabeform** | Wie soll die Antwort aussehen? | „Nur die Methode, kurz kommentiert.“ |

:::snippet{#merken}
**Beispiele sind der stärkste Baustein.** Sie zeigen, wie du eine Regel meinst, und du kannst sie später als Tests benutzen. Rechne die Ergebnisse deshalb **selbst** aus. Nimm mindestens einen **Grenzfall** dazu, also einen Wert genau an der Stelle, an der sich das Verhalten ändert.
:::

Um deine Aufgabe zu beschreiben, brauchst du keine Namen, Adressen oder Noten echter Personen. Solche Angaben gehören nicht in einen Prompt. Erfinde stattdessen Beispieldaten.

## Basisaufgabe: Den Schritte-Prompt vervollständigen

:::snippet{#aufgabe}
Im Baukasten steht ein halb fertiger Prompt für die Schritte-Methode.

a) Fülle die Lücken `___` und die leeren Bausteine. Die Knöpfe mit dem Plus fügen dir einen Satzanfang ein.

b) Hake die vier Punkte unter „Das prüfst du selbst“ ehrlich ab.
:::

<prompt-baukasten id="java-ki-prompts-baukasten-schritte" aufgabe="Vervollständige den Prompt für die Schritte-Methode." ziel="Schreibe eine Java-Methode, die zählt, an wie vielen Tagen ein Schrittziel erreicht wurde." vorgaben="Der Methodenkopf lautet: int zaehleTage(int[] pSchritte, int pZiel) | Ein Tag zählt, wenn ___." beispiele="{9000, 5000} mit Ziel 8000 ergibt 1"></prompt-baukasten>

::::collapsible{title="Tipp 1: Welche Regel fehlt?"}

Denk an einen Tag mit **genau** 8000 Schritten. Zählt er oder nicht? Schreibe das eindeutig hin.

::::

::::collapsible{title="Tipp 2: Welche Beispiele?"}

Sinnvoll sind: ein Tag genau auf dem Ziel, eine Woche ohne Treffer und ein leeres Feld.

::::

::::collapsible{title="Tipp 3: Satzanfänge"}

- Vorgaben: „Ein Tag zählt, wenn die Schrittzahl mindestens …“
- Beispiele: „{8000} mit Ziel 8000 ergibt …“, „{} mit Ziel 8000 ergibt …“
- Einschränkungen: „Benutze nur …“
- Ausgabeform: „Gib nur … aus.“

::::

:::protect{password="java-ef-10-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Ein möglicher Prompt:

```
Ziel:
Schreibe eine Java-Methode, die zählt, an wie vielen Tagen ein Schrittziel erreicht wurde.

Vorgaben:
Der Methodenkopf lautet: int zaehleTage(int[] pSchritte, int pZiel)
Ein Tag zählt, wenn die Schrittzahl mindestens so groß ist wie pZiel.

Beispiele:
{9000, 5000} mit Ziel 8000 ergibt 1
{8000} mit Ziel 8000 ergibt 1
{7999} mit Ziel 8000 ergibt 0
{} mit Ziel 8000 ergibt 0

Einschränkungen:
Benutze nur Schleifen, Verzweigungen und Felder.
Frag nach, wenn eine Angabe fehlt.

Ausgabeform:
Gib nur die Methode aus, ohne Hauptprogramm.
Kommentiere sie kurz auf Deutsch.
```

Andere Formulierungen sind genauso gut. Entscheidend sind die eindeutige Grenze („mindestens“) und die beiden Beispiele direkt an dieser Grenze.

:::

## Standardaufgabe: Ein eigener Auftrag

:::snippet{#aufgabe}
In einem Spiel sammelst du Punkte. Am Ende soll eine Methode sagen, ob du eine Medaille bekommst: Bronze, Silber oder Gold.

a) Notiere alle Fragen, die ein Programmierer dir stellen müsste, bevor er anfangen kann.

b) Beantworte die Fragen selbst und schreibe einen vollständigen Prompt.

c) Schreibe zu **jeder** Grenze ein Beispiel genau auf der Grenze und eines knapp darunter.
:::

::textinput{id="java-ki-prompts-fragen" placeholder="Offene Fragen: Ab wie vielen Punkten ...?" height="130px"}

<prompt-baukasten id="java-ki-prompts-baukasten-medaille" aufgabe="Schreibe den Prompt für die Medaillen-Methode."></prompt-baukasten>

::::collapsible{title="Tipp: Welche Fragen sind offen?"}

Ab wie vielen Punkten gibt es welche Medaille? Was passiert darunter? Was passiert bei negativen Punktzahlen? Soll die Methode etwas ausgeben oder etwas zurückgeben? Welchen Datentyp hat das Ergebnis?

::::

:::protect{password="java-ef-10-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Offen sind mindestens: die drei Grenzen, ob die Grenze selbst schon dazugehört, das Ergebnis ohne Medaille, der Umgang mit ungültigen Werten, Methodenname und Rückgabetyp.

b) und c) Eine Möglichkeit:

```
Ziel:
Schreibe eine Java-Methode, die zu einer Punktzahl die passende Medaille liefert.

Vorgaben:
Der Methodenkopf lautet: String medaille(int pPunkte)
Ab 50 Punkten gibt es "Bronze", ab 80 "Silber", ab 100 "Gold".
"Ab" heißt: Die Grenze selbst gehört dazu.
Sonst liefert die Methode "keine". Das gilt auch für negative Werte.

Beispiele:
medaille(49) ergibt "keine"
medaille(50) ergibt "Bronze"
medaille(79) ergibt "Bronze"
medaille(80) ergibt "Silber"
medaille(99) ergibt "Silber"
medaille(100) ergibt "Gold"
medaille(-5) ergibt "keine"

Einschränkungen:
Benutze nur Verzweigungen, keine Bibliotheken.

Ausgabeform:
Gib nur die Methode aus. Nenne danach in einem Satz, welche Annahmen du getroffen hast.
```

Deine Grenzen dürfen anders sein. Bei drei Grenzen brauchst du sechs Beispiele: je eines auf und eines knapp unter der Grenze.

:::

## Knobelaufgabe: Spiel selbst die KI

:::snippet{#challenge}
Arbeitet zu zweit und **ohne** Chatbot.

1. Jede Person denkt sich eine kleine Methode aus und schreibt einen Prompt dafür, aber ohne Beispiele.
2. Tauscht die Prompts. Die andere Person programmiert genau das, was dort **steht**. Wo etwas offen ist, wählt sie absichtlich die ungünstigste erlaubte Deutung.
3. Vergleicht: Welcher Satz hat das Missverständnis möglich gemacht? Welches einzelne Beispiel hätte es verhindert?

Schreibt eure beste Lücke auf und stellt sie im Kurs vor.
:::

:::codebude{id="java-ki-prompts-ki-spielen" height="460px" dock="Java: Spiel selbst die KI"}

```java Main.java
void main() {
    // Rufe hier die Methode auf.
    IO.println("Meine Deutung des Prompts:");
}

// Schreibe hier die Methode, die im Prompt verlangt wird.
```

:::

::textinput{id="java-ki-prompts-missverstaendnis" placeholder="Unser Missverständnis: ... Dieses Beispiel hätte es verhindert: ..." height="120px"}

---

## Selbsttest

::::multievent{id="java-ki-prompts-selbsttest"}

**1. Im Prompt steht: Zähle die Tage über 8000. Du meinst aber mindestens 8000. Welches Beispiel deckt das Missverständnis auf?**

{r1{ein Tag mit 12000 Schritten}}

{r1{!ein Tag mit genau 8000 Schritten}}

{r1{ein Tag mit 300 Schritten}}

{h{Gesucht ist ein Wert, bei dem sich beide Deutungen unterscheiden.}}
{H{Richtig! Nur auf der Grenze liefern beide Deutungen verschiedene Ergebnisse.}}

**2. Zu welchem Baustein gehört der Satz: Gib nur die Methode aus, ohne Hauptprogramm?**

{r2{Ziel}}

{r2{Beispiele}}

{r2{!Ausgabeform}}

{h{Der Satz sagt nichts über das Problem, sondern über die Antwort.}}
{H{Richtig!}}

**3. Warum solltest du die Ergebnisse deiner Beispiele selbst ausrechnen?**

{r3{!Weil du damit später prüfst, ob der Code stimmt.}}

{r3{Weil ein KI-System keine Zahlen lesen kann.}}

{r3{Weil der Prompt dadurch länger wird.}}

{h{Was wäre, wenn das KI-System sich beim Beispiel und beim Code gleich irrt?}}
{H{Richtig! Eine Prüfung taugt nur, wenn sie unabhängig vom geprüften Code ist.}}

**4. Was passiert mit Angaben, die in deinem Prompt fehlen?** (Mehrfachauswahl)

{c1{!Das System trifft oft selbst eine Annahme.}}

{c1{!Zwei Antworten auf denselben Prompt können sich deshalb unterscheiden.}}

{c1{Das System weiß durch Nachdenken, was du gemeint hast.}}

{c1{Der Code lässt sich dann nicht starten.}}

{h{Denk an die Antworten A und B vom Anfang. Liefen beide?}}
{H{Richtig! Beide Programme liefen, und beide passten zum ungenauen Prompt.}}

**5. Welche Angabe gehört nicht in einen Prompt?**

{r4{der Methodenkopf}}

{r4{erfundene Beispieldaten}}

{r4{!die Notenliste deines Kurses mit Namen}}

{h{Welche Angabe betrifft echte Personen?}}
{H{Richtig! Erfundene Daten erfüllen denselben Zweck.}}

::::
