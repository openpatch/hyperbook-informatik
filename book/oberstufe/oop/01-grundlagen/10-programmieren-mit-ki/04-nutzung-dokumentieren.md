---
title: Nutzung dokumentieren
index: 4
permaid: java-ki-dokumentieren
---

# Nutzung dokumentieren

Drei Wochen nach der Abgabe fragt dich jemand: „Warum steht hier `pWerte[0]`?“ Kannst du antworten? Ein kurzes Protokoll hilft dir dabei. Und es zeigt ehrlich, was von dir stammt.

## Was ins Protokoll gehört

| Frage | Beispiel |
| --- | --- |
| **Wofür** habe ich KI genutzt? | Methode `hoechsteTemperatur` |
| **Welches System, wann?** | AIS.chat, 12. März |
| **Welcher Prompt?** | vollständig, auch die Nachbesserung |
| **Was habe ich übernommen?** | die Schleife mit dem Vergleich |
| **Was habe ich geprüft und geändert?** | Test mit Frosttagen war rot, Startwert auf `pWerte[0]` geändert |
| **Was ist meine eigene Leistung?** | Regeln, Beispiele, Tests, Hauptprogramm |

Im Quellcode reicht ein kurzer Hinweis an der betroffenen Stelle:

```java
/**
 * Liefert die höchste Temperatur.
 * KI-Hilfe: Schleife mit AIS.chat erzeugt, Startwert selbst korrigiert,
 * geprüft mit WetterTest (Protokoll Nr. 2).
 * @param pWerte Temperaturen, mindestens ein Element
 * @return der größte Wert im Feld
 */
int hoechsteTemperatur(int[] pWerte) {
```

:::snippet{#merken}
**Du verantwortest, was du abgibst**, auch wenn ein KI-System daran mitgeschrieben hat. Übernimm deshalb nur Code, den du Zeile für Zeile erklären kannst.

Was bei einer Aufgabe erlaubt ist, legt deine Lehrkraft fest. Frag **vorher**.
:::

## Auch Erklärungen prüfen

Ein KI-System kann Code auch erklären. Das hilft oft, aber eine Erklärung kann genauso falsch sein wie Code. So könnte eine KI antworten (von uns geschrieben):

> 1. „`(int) 2.9` rundet auf die nächste ganze Zahl, das Ergebnis ist 3.“
> 2. „`Math.round(2.5)` ergibt 3.“
> 3. „`7 / 2` ergibt 3.5, weil Java genau rechnet.“

:::snippet{#aufgabe}
a) Welche der drei Aussagen stimmen? Lege dich fest, bevor du das Programm startest.

b) Ergänze für jede Aussage eine Zeile, die sie überprüft.

c) Formuliere die falschen Aussagen richtig.
:::

:::codebude{id="java-ki-dokumentieren-erklaerungen" height="420px" dock="Java: Erklärungen prüfen"}

```java Main.java
void main() {
    IO.println("Aussage 1: " + (int) 2.9);
    // Ergänze die Prüfung von Aussage 2 und 3.
}
```

:::

::::collapsible{title="Auflösung"}

Nur Aussage 2 stimmt.

- `(int) 2.9` ergibt **2**. Die Nachkommastellen werden abgeschnitten, nicht gerundet.
- `Math.round(2.5)` ergibt **3**.
- `7 / 2` ergibt **3**, weil beide Zahlen ganze Zahlen sind. Erst `7 / 2.0` ergibt 3.5.

Ein winziges Programm klärt solche Fragen schneller als eine Diskussion.

::::

## Möglichkeiten und Grenzen

| Das gelingt oft gut | Darauf kannst du dich nicht verlassen |
| --- | --- |
| häufige Standardaufgaben, etwa Suchen oder Summieren | dass alle Grenzfälle bedacht sind |
| ein erstes Gerüst, das du ausbaust | dass jede verwendete Methode existiert |
| eine Fehlermeldung in einfachen Worten erklären | dass die Erklärung stimmt |
| Ideen für weitere Testfälle | dass die erwarteten Ergebnisse stimmen |
| verschiedene Lösungswege vorschlagen | dass das System dein eigentliches Ziel kennt |

Manche Systeme können Code auch selbst ausführen. Selbst dann gilt: Getestet ist nur, was wirklich getestet wurde, und die Regeln kommen von dir.

:::snippet{#brain}
Beim Lernen kommt eine Grenze dazu, die nichts mit dem System zu tun hat: Wenn du einen Algorithmus immer sofort erzeugen lässt, übst du ihn nicht. Ein guter Mittelweg ist: **erst selbst versuchen, dann vergleichen.** Oder bitte ausdrücklich um einen Tipp statt um die Lösung.
:::

## Basisaufgabe: Was fehlt im Protokoll?

:::snippet{#aufgabe}
Eine erfundene Person gibt dieses Protokoll ab:

> „Ich habe KI benutzt. Der Code ist von der KI und funktioniert. Ich habe ihn etwas angepasst.“

a) Welche der sechs Fragen aus der Tabelle oben bleiben offen?

b) Schreibe das Protokoll so um, dass man es nachvollziehen kann. Erfinde passende Angaben zur Methode `versandkosten` aus Lektion 2.
:::

::textinput{id="java-ki-dokumentieren-protokoll-basis" placeholder="Wofür: ... · System und Datum: ... · Prompt: ... · Übernommen: ... · Geprüft und geändert: ... · Eigene Leistung: ..." height="190px"}

::::collapsible{title="Tipp 1: Geh die Tabelle durch"}

Suche zu jeder der sechs Fragen eine Stelle im Protokoll. „Funktioniert“ ist noch keine Prüfung: Womit wurde getestet?

::::

::::collapsible{title="Tipp 2: Was wurde geändert?"}

In Lektion 2 gab es zwei Fehler, bei den Werten 50 und -1. Genau das gehört unter „geprüft und geändert“.

::::

:::protect{password="java-ef-10-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Alle sechs bleiben offen oder ungenau. Es fehlen der betroffene Programmteil, System und Datum, der Prompt, die übernommenen Teile, die Tests und die genaue Änderung.

b) Zum Beispiel:

- **Wofür:** Methode `versandkosten`
- **System und Datum:** AIS.chat, 12. März
- **Prompt:** „Schreibe eine Java-Methode int versandkosten(int pWarenwert) …“ (vollständig im Anhang)
- **Übernommen:** Aufbau mit drei Rückgaben
- **Geprüft und geändert:** Tests mit 10, 19, 20, 35, 49, 50, 80, 0 und -1. Bei 50 und -1 falsch. `> 50` zu `>= 50` geändert, Prüfung auf negative Werte ergänzt. Danach alle Tests grün.
- **Eigene Leistung:** Regeln, Testfälle und beide Korrekturen

:::

## Standardaufgabe: Fälle beurteilen

:::snippet{#aufgabe}
Beurteile jeden Fall mit **Kriterien**: Kann die Person den Code erklären? Ist die Nutzung offengelegt? Ist sie erlaubt? Hat sie dabei etwas gelernt? Sind Daten anderer geschützt?

**Fall 1:** Eine Person lässt sich eine Fehlermeldung erklären, prüft die Erklärung und behebt den Fehler selbst.

**Fall 2:** Eine Person kopiert die Aufgabe in den Chatbot und gibt die Antwort ohne Hinweis ab. Alle Tests sind grün.

**Fall 3:** Eine Person fügt eine Liste mit Namen und Handynummern der Mannschaft in den Prompt ein, damit das Programm sie sortiert.

**Fall 4:** Eine Person schreibt die Methode selbst und fragt danach: „Welche Testfälle habe ich vergessen?“
:::

::textinput{id="java-ki-dokumentieren-faelle" placeholder="Fall 1: sinnvoll, weil ... · Fall 2: ..." height="190px"}

:::protect{password="java-ef-10-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Fall 1** ist sinnvoll, wenn KI-Hilfe erlaubt ist: Die Person denkt selbst weiter und prüft die Erklärung. Ein kurzer Hinweis gehört trotzdem ins Protokoll.

**Fall 2** ist nicht in Ordnung. Grüne Tests ändern daran nichts: Die Person gibt eine fremde Leistung als eigene aus und kann den Code vermutlich nicht erklären.

**Fall 3** ist nicht in Ordnung. Namen und Handynummern sind personenbezogene Daten anderer. Zum Sortieren reicht eine Methode, die mit erfundenen Beispieldaten entwickelt wird. Die echte Liste bleibt auf dem eigenen Gerät.

**Fall 4** ist sinnvoll: Die Eigenleistung steht am Anfang. Die vorgeschlagenen Testfälle und ihre erwarteten Ergebnisse muss die Person selbst nachrechnen.

Andere Urteile sind möglich, wenn du sie mit Kriterien begründest.

:::

## Knobelaufgabe: Regeln für euren Kurs

:::snippet{#challenge}
Entwerft zu zweit **höchstens fünf** Regeln für die KI-Nutzung beim Programmieren in eurem Kurs.

Prüft jede Regel wie Code: Findet einen **Grenzfall**, bei dem sie unklar ist. Zählt automatische Codevervollständigung schon dazu? Und eine Suchmaschine, die KI-Antworten anzeigt? Bessert nach und stellt eure Regeln zur Diskussion.
:::

::textinput{id="java-ki-dokumentieren-regeln" placeholder="Regel 1: ... Grenzfall: ..." height="170px"}

---

## Selbsttest

::::multievent{id="java-ki-dokumentieren-selbsttest"}

**1. Was gehört in ein KI-Protokoll?** (Mehrfachauswahl)

{c1{!der verwendete Prompt}}

{c1{!was du geprüft und geändert hast}}

{c1{!System und Datum}}

{c1{deine Zugangsdaten zum Chatbot}}

{h{Was braucht jemand, um deine Arbeit nachzuvollziehen?}}
{H{Richtig! Zugangsdaten gehen niemanden etwas an.}}

**2. Wer ist verantwortlich, wenn abgegebener Code aus einem KI-System einen Fehler hat?**

{r1{das KI-System}}

{r1{!die Person, die ihn abgibt}}

{r1{niemand}}

{h{Wer hat entschieden, den Code zu übernehmen?}}
{H{Richtig! Deshalb prüfst du vor dem Übernehmen.}}

**3. Was ergibt der Ausdruck (int) 2.9 in Java?**

{z{2}}

{h{Es wird abgeschnitten, nicht gerundet.}}
{H{Richtig!}}

**4. Wie prüfst du am besten eine Erklärung zu einer Java-Anweisung?**

{r2{Ich frage dasselbe System, ob es sicher ist.}}

{r2{!Ich schreibe ein kleines Programm oder sehe in der Dokumentation nach.}}

{r2{Ich achte darauf, ob der Text überzeugend klingt.}}

{h{Gesucht ist eine Prüfung, die nicht vom selben System abhängt.}}
{H{Richtig!}}

**5. Ein Programm soll eine Mitgliederliste sortieren. Was gibst du in den Prompt ein?**

{r3{die echte Liste, damit das Ergebnis genau passt}}

{r3{!drei erfundene Namen als Beispiel}}

{r3{nur die Handynummern}}

{h{Braucht das System die echten Daten, um die Methode zu schreiben?}}
{H{Richtig! Für die Methode spielt der Inhalt der Liste keine Rolle.}}

::::
