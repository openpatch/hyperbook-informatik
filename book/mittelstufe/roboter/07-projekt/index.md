---
name: Projekt
index: 7
lang: de
permaid: roboter-projekt
scripts:
  - /wc/zustands-automat.js
---

# Projekt

Jetzt baut ihr einen Helfer, den es so noch nicht gibt. Nicht irgendeinen, sondern einen, der **ein Problem löst**.

## Hier lernst du …

- ein Projekt in Schritten zu planen
- dein Vorgehen so zu dokumentieren, dass andere es verstehen
- dein Ergebnis zu testen und vorzustellen

## Schritt 1: Ein Problem finden

::::snippet{#aufgabe}
**Problem beschreiben**

Wem hilft euer Roboter? In welcher Situation? Schreibt **einen** Satz: „Unser Roboter hilft … dabei, …“

Beispiele: Er warnt, wenn eine Tasse zu nah an der Tischkante steht. Er bringt Stifte von Tisch zu Tisch. Er zählt, wie viele Leute durch die Tür gehen.
::::

::textinput{id="roboter-projekt-problem" placeholder="Unser Roboter hilft … dabei, …" height="80px"}

## Schritt 2: Planen

::::snippet{#aufgabe}
**Bauplan**

Haltet fest:

- **Sensoren und Aktoren:** Was misst er, was tut er?
- **Verhalten:** ein Ablaufplan oder ein Zustandsübergangsdiagramm
- **Muss und Kann:** Was muss er am Ende können? Was wäre schön?
- **Aufgaben:** Wer macht was?
::::

::textinput{id="roboter-projekt-plan" placeholder="Sensoren: … Aktoren: … Muss: … Kann: …" height="180px"}

Hier könnt ihr das Verhalten als Automat entwerfen:

<zustands-automat id="roboter-projekt-entwurf" analyse max-zustaende="8" titel="Verhalten unseres Roboters" eingaben="Kante; Hindernis; Knopf; Zeit" zustaende=">WARTEN@120,120"></zustands-automat>

## Schritt 3: Bauen und programmieren

::::snippet{#merken}
- **Klein anfangen:** Erst eine Fähigkeit, dann testen, dann die nächste.
- **Sichern:** Speichert nach jedem Schritt, der funktioniert, eine Kopie mit Nummer.
- **Eigene Blöcke** mit sprechenden Namen anlegen.
- **Schwellenwerte messen**, nicht raten.
::::

::codebude{type="ev3" id=@werkstatt height="700px" dock="Unsere Werkstatt"}

## Schritt 4: Testen

::::snippet{#aufgabe}
**Testprotokoll**

Schreibt mindestens fünf Testfälle auf, davon zwei Grenzfälle.

| Nr. | Ausgangslage | erwartet | beobachtet | Was haben wir geändert? |
| --- | --- | --- | --- | --- |
| 1 | … | … | … | … |
::::

::textinput{id="roboter-projekt-tests" placeholder="1. … erwartet: … beobachtet: … geändert: …" height="200px"}

## Schritt 5: Dokumentieren

::::snippet{#aufgabe}
**Dokumentation**

Eure Dokumentation enthält:

1. **Problem und Idee:** Wem hilft der Roboter?
2. **Aufbau:** Foto oder Skizze mit Anschlüssen
3. **Verhalten:** Ablaufplan oder Zustandsübergangsdiagramm
4. **Programm:** Bildschirmfoto mit kurzen Erklärungen, **warum** ihr es so gelöst habt
5. **Tests:** euer Protokoll
6. **Rückblick:** Was hat nicht geklappt? Was würdet ihr beim nächsten Mal anders machen?
7. **Quellen und Hilfen:** auch Vorlagen aus diesem Buch und die Nutzung von KI
::::

::::collapsible{title="Tipp: Gute Erklärungen"}

Schwach: „Hier haben wir 45 eingestellt.“ Besser: „Weiß misst 84 %, schwarz 6 %. Wir nehmen die Mitte, damit Schatten nicht stören.“

::::

## Schritt 6: Vorstellen

Zeigt den Roboter **live** und auch einen Test, der zuerst schiefging. Plant fünf Minuten: Problem, Vorführung, eine interessante Stelle im Programm, Rückblick.

## Rückblick auf den ganzen Lernpfad

- [ ] Ich kann **Sensoren und Aktoren** unterscheiden. ([Kapitel 1](../01-messen-entscheiden-handeln))
- [ ] Ich kann mit **Schwellenwerten, Schleifen und Verzweigungen** steuern. ([Kapitel 2](../02-steuern))
- [ ] Ich kann **Variablen und eigene Blöcke** benutzen und **gezielt testen**. ([Kapitel 3](../03-variablen-bloecke-testen))
- [ ] Ich kann einen Roboter als **Automaten** entwerfen. ([Kapitel 4](../04-roboter-als-automat))
- [ ] Ich kann vernetzte Systeme **beurteilen**. ([Kapitel 5](../05-internet-der-dinge))
- [ ] Ich kann Auswirkungen auf die **Arbeitswelt** diskutieren. ([Kapitel 6](../06-chancen-risiken-arbeitswelt))
