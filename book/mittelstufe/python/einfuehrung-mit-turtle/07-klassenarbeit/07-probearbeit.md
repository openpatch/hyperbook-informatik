---
title: Probe-Klassenarbeit
index: 7
permaid: turtle-klassenarbeit-probe
---

# Probe-Klassenarbeit

Diese Probearbeit mischt alle Kapitel. Sie ist so aufgebaut wie eine echte Klassenarbeit.

:::snippet{#merken}
**So bearbeitest du die Probearbeit:**

- **Zeit:** 45 Minuten. Stell dir einen Wecker.
- **Hilfsmittel:** keine. Kein Computer, keine Lernpfad-Seiten, keine Notizen.
- **Punkte:** Insgesamt gibt es 40 Punkte. Die Punkte stehen bei jeder Teilaufgabe.
- Schreib deine Programme ordentlich auf Papier und achte auf die **Einrückung**.

Erst wenn die Zeit um ist: Prüfe deine Programme im Editor am Ende der Seite und vergleiche mit dem Erwartungshorizont.
:::

## Aufgabe 1: Programme lesen (8 Punkte)

:::snippet{#aufgabe}
```python
noten = [3, 1, 4, 2, 5]

gut = 0
for n in noten:
    if n <= 2:
        gut = gut + 1
print(gut)

print(noten[1] + noten[len(noten) - 1])

i = 0
while noten[i] != 4:
    i = i + 1
print(i)
```

a) Notiere die drei Ausgaben. **(3 P)**

b) Beschreibe in eigenen Worten, was die `while`-Schleife herausfindet. **(2 P)**

c) Was passiert, wenn die Zahl 4 **nicht** in der Liste vorkommt? Begründe. **(3 P)**
:::

## Aufgabe 2: Turtle und Funktionen (8 Punkte)

:::snippet{#aufgabe}
```python
from turtle import *

for i in range(6):
    forward(80)
    left(60)
```

a) Skizziere, was die Turtle zeichnet, und benenne die Figur. **(2 P)**

b) Verändere das Programm so, dass ein gleichseitiges **Dreieck** entsteht. Begründe deine Änderung. **(2 P)**

c) Schreibe eine Funktion `vieleck(ecken, seite)`, die ein regelmäßiges Vieleck mit der angegebenen Anzahl Ecken und Seitenlänge zeichnet. Gib einen Aufruf an, der ein Quadrat mit der Seitenlänge 50 zeichnet. **(4 P)**
:::

## Aufgabe 3: Eintritt ins Schwimmbad (10 Punkte)

:::snippet{#aufgabe}
Im Schwimmbad gelten diese Preise:

- Kinder **unter 6 Jahren** und Personen **ab 65 Jahren** haben freien Eintritt.
- Alle anderen zahlen 5 Euro. Wer Schülerin oder Schüler ist, zahlt nur 3 Euro.

a) Schreibe eine Bedingung, die genau dann wahr ist, wenn eine Person mit dem Alter `alter` freien Eintritt hat. **(2 P)**

b) Schreibe die Funktion `eintritt(alter, schueler)`, die den Preis in Euro zurückgibt. `schueler` ist ein Wahrheitswert. **(5 P)**

c) Gib drei sinnvolle Testfälle für deine Funktion mit dem erwarteten Ergebnis an. Mindestens einer soll eine **Grenze** prüfen. **(3 P)**
:::

## Aufgabe 4: Temperaturen auswerten (8 Punkte)

:::snippet{#aufgabe}
Eine Wetterstation speichert die Tiefstwerte einer Woche:

```python
temperaturen = [3, -2, 5, 8, -1, 0, 4]
```

a) Schreibe eine Funktion `frosttage(werte)`, die zurückgibt, an wie vielen Tagen die Temperatur **unter 0** lag. **(3 P)**

b) Schreibe eine Funktion `mittelwert(werte)`, die den Mittelwert der Liste zurückgibt. **(3 P)**

c) Jemand möchte das Maximum mit `groesstes = 0` als Startwert bestimmen. Erkläre an einem Beispiel, warum das problematisch ist, und nenne einen besseren Startwert. **(2 P)**
:::

## Aufgabe 5: Fachbegriffe (6 Punkte)

:::snippet{#aufgabe}
a) Erkläre den Unterschied zwischen einem **Parameter** und einem **Argument**. Verwende dafür die Funktion `vieleck` aus Aufgabe 2. **(2 P)**

b) Erkläre den Unterschied zwischen `return` und `print` in einer Funktion. **(2 P)**

c) Erkläre, was ein **Index** ist und warum der letzte gültige Index einer Liste `len(liste) - 1` ist. **(2 P)**
:::

---

## Nach der Bearbeitung: Prüfen

Prüfe deine Lösungen erst, wenn die 45 Minuten um sind.

**Aufgabe 1 und 2:** Gib das Programm ein und vergleiche.

:::codebude{id="c1c488a14715191f2bcd59281a62e1b5e67b0a0a2622796cc35657d67fdd1e18" height="500px" dock="Python: Probearbeit – Aufgabe 1 und 2"}

```python
from turtle import *

noten = [3, 1, 4, 2, 5]

gut = 0
for n in noten:
    if n <= 2:
        gut = gut + 1
print(gut)

print(noten[1] + noten[len(noten) - 1])

i = 0
while noten[i] != 4:
    i = i + 1
print(i)

for i in range(6):
    forward(80)
    left(60)
```

:::

**Aufgabe 3 und 4:** Übertrage deine Funktionen und klicke auf **Testen**.

:::codebude{id="837c8daae094c150957f5578a32f00681a8bd2c43b170b93536568ff9f596eac" height="450px" dock="Python: Probearbeit – Aufgabe 3 und 4"}

```python
def eintritt(alter, schueler):
    # Deine Lösung aus Aufgabe 3
    return 0


def frosttage(werte):
    # Deine Lösung aus Aufgabe 4 a)
    return 0


def mittelwert(werte):
    # Deine Lösung aus Aufgabe 4 b)
    return 0
```

```python file="test_1.py" role="test" hidden
from main import *


def test_1_freier_eintritt_und_die_grenzen_6_und_65_stimmen():
    fehler = []
    if eintritt(5, False) != 0:
        fehler.append("eintritt(5, False) sollte 0 sein")
    if eintritt(6, False) != 5:
        fehler.append("eintritt(6, False) sollte 5 sein")
    if eintritt(64, False) != 5:
        fehler.append("eintritt(64, False) sollte 5 sein")
    if eintritt(65, False) != 0:
        fehler.append("eintritt(65, False) sollte 0 sein")
    assert len(fehler) == 0, f"{fehler[0]}"
```

```python file="test_2.py" role="test" hidden
from main import *


def test_2_schuelerpreis_und_normalpreis_stimmen():
    fehler = []
    if eintritt(14, True) != 3:
        fehler.append("eintritt(14, True) sollte 3 sein")
    if eintritt(30, False) != 5:
        fehler.append("eintritt(30, False) sollte 5 sein")
    if eintritt(4, True) != 0:
        fehler.append("eintritt(4, True) sollte 0 sein – freier Eintritt geht vor")
    assert len(fehler) == 0, f"{fehler[0]}"
```

```python file="test_3.py" role="test" hidden
from main import *


def test_3_es_gab_2_frosttage_0_zaehlt_nicht():
    assert frosttage([3, -2, 5, 8, -1, 0, 4]) == 2, f"erwartet 2, erhalten {frosttage([3, -2, 5, 8, -1, 0, 4])}"
```

```python file="test_4.py" role="test" hidden
from main import *


def test_4_der_mittelwert_stimmt():
    assert mittelwert([3, -2, 5, 8, -1, 0, 4]) == 17 / 7, " ".join(map(str, ("erwartet", 17 / 7, "erhalten", mittelwert([3, -2, 5, 8, -1, 0, 4]))))
```

:::

:::protect{password="turtle-ka-7-1" description="Erwartungshorizont. Erfrage das Passwort bei deiner Lehrkraft."}

### Aufgabe 1 (8 P)

a) **(3 P)** je Ausgabe 1 P:

```
2
6
2
```

- `gut`: Nur 1 und 2 sind höchstens 2, also 2.
- `noten[1] + noten[4]` = 1 + 5 = 6.
- `i`: Bei Index 0 steht 3, bei Index 1 steht 1, bei Index 2 steht die 4 – die Schleife stoppt bei `i = 2`.

b) **(2 P)** Die Schleife sucht die **Position** (den Index), an der die Zahl 4 zum ersten Mal in der Liste steht.

c) **(3 P)** Die Bedingung `noten[i] != 4` bleibt immer wahr, also wird `i` immer weiter erhöht (1 P). Bei `i = 5` gibt es kein Element mehr (1 P): Das Programm bricht mit einem Fehler wegen eines ungültigen Index ab (1 P).

### Aufgabe 2 (8 P)

a) **(2 P)** Ein regelmäßiges **Sechseck** mit der Seitenlänge 80.

b) **(2 P)** `range(3)` und `left(120)`. Die Turtle dreht sich insgesamt einmal ganz herum, also um 360°. Bei 3 Ecken sind das 360 / 3 = 120° pro Ecke.

c) **(4 P)** Kopf mit zwei Parametern (1 P), Schleife über `ecken` (1 P), Winkel `360 / ecken` (1 P), Aufruf (1 P):

```python
def vieleck(ecken, seite):
    for i in range(ecken):
        forward(seite)
        left(360 / ecken)


vieleck(4, 50)
```

### Aufgabe 3 (10 P)

a) **(2 P)**

```python
alter < 6 or alter >= 65
```

Häufiger Fehler: `and` statt `or`. Niemand ist gleichzeitig jünger als 6 und mindestens 65.

b) **(5 P)** Kopf und Rückgabe (1 P), Bedingung für freien Eintritt zuerst (2 P), Schülerpreis (1 P), Normalpreis (1 P):

```python
def eintritt(alter, schueler):
    if alter < 6 or alter >= 65:
        return 0
    elif schueler:
        return 3
    else:
        return 5
```

Die Reihenfolge ist wichtig: Ein fünfjähriges Kind, das schon zur Schule geht, hat trotzdem freien Eintritt.

c) **(3 P)** je sinnvollem Testfall mit richtigem Ergebnis 1 P, zum Beispiel:

| Aufruf | erwartet | prüft |
| --- | --- | --- |
| `eintritt(6, False)` | 5 | Grenze: mit 6 Jahren nicht mehr frei |
| `eintritt(65, False)` | 0 | Grenze: ab 65 frei |
| `eintritt(14, True)` | 3 | Schülerpreis |

### Aufgabe 4 (8 P)

a) **(3 P)** Zähler (1 P), Schleife mit Bedingung `< 0` (1 P), Rückgabe (1 P):

```python
def frosttage(werte):
    anzahl = 0
    for wert in werte:
        if wert < 0:
            anzahl = anzahl + 1
    return anzahl
```

Für die Beispielliste ergibt sich 2. Die 0 zählt nicht, weil sie nicht **unter** 0 liegt.

b) **(3 P)** Summe bilden (1 P), durch `len(werte)` teilen (1 P), Rückgabe (1 P):

```python
def mittelwert(werte):
    summe = 0
    for wert in werte:
        summe = summe + wert
    return summe / len(werte)
```

c) **(2 P)** Bei einer Liste mit lauter negativen Werten, etwa `[-3, -7, -1]`, ist keine Zahl größer als 0. Das Ergebnis wäre 0, obwohl 0 gar nicht in der Liste vorkommt (1 P). Besser ist das erste Element als Startwert: `groesstes = werte[0]` (1 P).

### Aufgabe 5 (6 P)

a) **(2 P)** Ein **Parameter** ist der Platzhalter in der Definition: `ecken` und `seite` in `def vieleck(ecken, seite):`. Ein **Argument** ist der konkrete Wert beim Aufruf: `4` und `50` in `vieleck(4, 50)`.

b) **(2 P)** `return` **liefert** einen Wert an die aufrufende Stelle zurück, mit dem man weiterrechnen kann, und beendet die Funktion. `print` **zeigt** einen Wert nur auf dem Bildschirm an. Eine Funktion ohne `return` liefert `None`.

c) **(2 P)** Der Index ist die Position eines Elements in der Liste. Gezählt wird ab 0 (1 P). Bei `len(liste)` Elementen gehen die Indizes deshalb von 0 bis `len(liste) - 1` (1 P).

### Bewertung

| Punkte | Einschätzung |
| --- | --- |
| 34–40 | Du bist gut vorbereitet. |
| 26–33 | Solide – übe gezielt die Aufgaben, bei denen du Punkte verloren hast. |
| unter 26 | Geh zurück zur [Checkliste](./01-checkliste) und arbeite die passenden Übungsseiten durch. |

:::
