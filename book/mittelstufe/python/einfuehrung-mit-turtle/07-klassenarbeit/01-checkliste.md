---
title: "Checkliste: Das kann ich"
index: 1
permaid: turtle-klassenarbeit-checkliste
---

# Checkliste: Das kann ich

Geh die Liste in Ruhe durch. Hake nur ab, was du **ohne Nachschlagen** könntest – auch auf Papier. Bei allem, was offen bleibt, führt dich der Link rechts zur passenden Übungsseite.

:::snippet{#merken}
Ehrlich sein lohnt sich: Ein Haken, den du dir nur einredest, hilft dir in der Klassenarbeit nicht. Ein offener Punkt zeigt dir dagegen genau, wo du noch üben solltest.
:::

## Kapitel 1: Grundlagen

Üben: [Turtle, Rechnen und Variablen](./02-turtle-und-variablen)

- [ ] Ich kann mit `print()` etwas ausgeben lassen.
- [ ] Ich kann mit `+`, `-`, `*`, `/` und `**` rechnen und weiß, dass Punkt- vor Strichrechnung gilt.
- [ ] Ich kann `/`, `//` und `%` auseinanderhalten und weiß, wofür man `%` braucht.
- [ ] Ich kann die Turtle mit `forward`, `backward`, `left` und `right` bewegen und drehen.
- [ ] Ich kann Farbe, Stiftdicke und Füllfarbe einstellen und eine Fläche füllen.
- [ ] Ich kann den Stift anheben und die Turtle mit `goto` an eine bestimmte Stelle setzen.
- [ ] Ich kenne das Koordinatensystem der Turtle: Der Ursprung (0, 0) liegt in der Mitte.

## Kapitel 2: Variablen und Kontrollstrukturen

Üben: [Turtle, Rechnen und Variablen](./02-turtle-und-variablen) und [Schleifen und Verzweigungen](./03-schleifen-und-verzweigungen)

- [ ] Ich kann Variablen anlegen, verändern und ihren Wert in einer Tabelle verfolgen.
- [ ] Ich kann eine Eingabe mit `input` einlesen und mit `int` in eine Zahl umwandeln.
- [ ] Ich kann eine `for`-Schleife mit `range` schreiben und sagen, welche Werte die Schleifenvariable annimmt.
- [ ] Ich kann eine `while`-Schleife schreiben und erklären, warum sie endet – oder warum nicht.
- [ ] Ich kann verschachtelte Schleifen lesen und ausrechnen, wie oft der innere Teil ausgeführt wird.
- [ ] Ich kann mit `if`, `elif` und `else` verzweigen und weiß, dass die Reihenfolge der Bedingungen wichtig ist.
- [ ] Ich weiß, wozu die Einrückung und der Doppelpunkt da sind.

## Kapitel 3: Logik

Üben: [Logik](./04-logik)

- [ ] Ich weiß, dass ein Vergleich einen **Wahrheitswert** liefert: `True` oder `False`.
- [ ] Ich kann `and`, `or` und `not` anwenden und ihre Bedeutung erklären.
- [ ] Ich kann eine **Wahrheitstafel** aufstellen.
- [ ] Ich kenne die Vorfahrtsregeln: `not` vor `and` vor `or`.
- [ ] Ich kann eine Regel, die in Worten gegeben ist, als Bedingung aufschreiben.

## Kapitel 4: Funktionen

Üben: [Funktionen](./05-funktionen)

- [ ] Ich kann eine Funktion mit `def` definieren und aufrufen.
- [ ] Ich weiß, dass beim Definieren noch nichts ausgeführt wird.
- [ ] Ich kann Funktionen mit **Parametern** schreiben und den Unterschied zwischen Parameter und **Argument** erklären.
- [ ] Ich kann eine Funktion mit **Rückgabewert** schreiben und den Unterschied zwischen `return` und `print` erklären.
- [ ] Ich erkenne, wann sich eine eigene Funktion lohnt.

## Kapitel 5: Listen

Üben: [Listen](./06-listen)

- [ ] Ich kann eine Liste anlegen und mit dem **Index** auf einzelne Elemente zugreifen.
- [ ] Ich weiß, dass ab **0** gezählt wird, und kann den letzten gültigen Index angeben.
- [ ] Ich kann die Länge einer Liste mit `len` bestimmen und ein Element ändern.
- [ ] Ich kann eine Liste mit einem Zähler und mit einer `for-in`-Schleife durchlaufen.
- [ ] Ich kann Summe, Anzahl, Maximum und Mittelwert einer Liste bestimmen.
- [ ] Ich kann entscheiden, wann `for-in` passt und wann ich den Index brauche.

## Fachbegriffe

In einer Klassenarbeit sollst du Begriffe oft **mit eigenen Worten** erklären und ein **Beispiel** angeben. Probiere es für jeden Begriff zuerst im Kopf, dann schriftlich.

:::snippet{#aufgabe}
Erkläre jeden Begriff in ein bis zwei Sätzen und gib ein kurzes Python-Beispiel an.

| Begriff | Begriff | Begriff |
| --- | --- | --- |
| Variable | Zuweisung | Kommentar |
| Schleife | Schleifenvariable | Endlosschleife |
| Verzweigung | Bedingung | Wahrheitswert |
| Funktion | Parameter | Argument |
| Rückgabewert | Liste | Element |
| Index | Länge einer Liste | Syntaxfehler |
:::

::textinput{placeholder="Variable: ... Beispiel: ..."}

:::protect{password="turtle-ka-1-1" description="Mögliche Erklärungen. Erfrage das Passwort bei deiner Lehrkraft."}

| Begriff | Erklärung | Beispiel |
| --- | --- | --- |
| Variable | ein Name, unter dem ein Wert gespeichert ist | `alter = 14` |
| Zuweisung | gibt einer Variablen einen (neuen) Wert; rechts wird zuerst gerechnet | `punkte = punkte + 1` |
| Kommentar | Text für Menschen, den Python überspringt | `# zeichnet das Dach` |
| Schleife | wiederholt einen Block von Anweisungen | `for i in range(4):` |
| Schleifenvariable | Variable, die in jedem Durchlauf einen anderen Wert bekommt | `i` in `for i in range(4):` |
| Endlosschleife | Schleife, deren Bedingung nie falsch wird | `while True:` ohne Abbruch |
| Verzweigung | führt je nach Bedingung unterschiedliche Anweisungen aus | `if x > 0: ... else: ...` |
| Bedingung | Ausdruck, der wahr oder falsch ist | `alter >= 12 and groesse >= 140` |
| Wahrheitswert | einer der beiden Werte `True` und `False` | `3 < 5` ergibt `True` |
| Funktion | ein benannter Block, den man mehrfach aufrufen kann | `def quadrat(seite):` |
| Parameter | Platzhalter in der Definition einer Funktion | `seite` in `def quadrat(seite):` |
| Argument | der konkrete Wert beim Aufruf | `50` in `quadrat(50)` |
| Rückgabewert | Ergebnis, das eine Funktion mit `return` an die aufrufende Stelle liefert | `return breite * hoehe` |
| Liste | speichert mehrere Werte unter einem Namen | `noten = [2, 1, 3]` |
| Element | ein einzelner Wert in einer Liste | `1` in `[2, 1, 3]` |
| Index | Position eines Elements, gezählt ab 0 | `noten[0]` ist das erste Element |
| Länge einer Liste | Anzahl der Elemente | `len(noten)` ergibt 3 |
| Syntaxfehler | Verstoß gegen die Schreibregeln von Python; das Programm startet gar nicht | `for i in range(3)` ohne Doppelpunkt |

:::
