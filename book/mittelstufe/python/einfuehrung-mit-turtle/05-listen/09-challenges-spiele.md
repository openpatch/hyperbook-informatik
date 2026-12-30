---
title: Challenge – Spiele aus Listen
index: 9
permaid: turtle-challenges-spiele-listen
---

# Challenge: Spiele aus Listen

Diese Seite ist die **Alternative** zu [Kunst aus Listen](./08-challenges-listen). Beide brauchen dasselbe: Listen, Schleifen über Listen und den Zugriff mit dem Index. Beide sind freiwillig. Such dir aus, was dich mehr reizt – oder mach beides.

Hier baust du kleine Spiele mit der Turtle. Wie Tasten, Klicks und der Takt funktionieren, kennst du aus [Tastatur und Maus](../04-funktionen/04-tastatur-und-maus) und den [Spielen aus Funktionen](../04-funktionen/07-challenges-spiele).

## Was Listen einem Spiel bringen

:::snippet{#merken}
Listen machen zwei Dinge in einem Spiel leichter:

- **Viele Figuren.** Eine Liste kann auch Turtles enthalten: `steine = [stein1, stein2, stein3]`. Mit `for stein in steine:` bewegst du alle auf einmal. Ein weiterer Stein ist dann nur ein weiterer Eintrag – an den Regeln änderst du nichts.
- **Das Spielfeld als Daten.** Wo die Zielscheiben stehen, welche schon getroffen sind, in welcher Reihenfolge Felder aufleuchten: All das steht in Listen. Änderst du die Liste, hast du ein neues Level.
:::

:::snippet{#brain}
**Eine Liste kann sich etwas merken.** In Kapitel 4 durfte eine Funktion eine Variable von außen nicht verändern. Deshalb steckte der Spielstand dort in den Turtles.

Bei einer Liste ist das anders. Diese Zeile in einer Funktion geht schief:

```python
stand = stand + 1          # Fehler: stand ist hier unbekannt
```

Diese aber nicht:

```python
stand[0] = stand[0] + 1    # klappt
```

Der Unterschied: In der ersten Zeile soll der Name `stand` auf etwas Neues zeigen. In der zweiten zeigt `stand` weiter auf **dieselbe** Liste – nur ihr Inhalt ändert sich. Das darf eine Funktion.
:::

## So arbeitest du mit einer Challenge

:::snippet{#challenge}
Eine Challenge ist keine normale Aufgabe:

- Es gibt **kein fertiges Spiel**, das du nachbauen musst. Die Programme hier sind Startpunkte, keine Vorlagen.
- Es gibt **keine Lösung** zum Nachschlagen. Es gibt nur deine eigenen Spiele.
- Dafür gibt es eine **Regel**, an die du dich halten solltest. Genau die Einschränkung macht es interessant.

Fertig bist du, wenn jemand dein Spiel spielen will.

Und denk daran: Die Zeichenfläche hört erst auf Tasten und Klicks, wenn du sie einmal **angeklickt** hast.
:::

## Challenge 1: Steinregen

Von oben fallen Steine. Weiche ihnen mit den Pfeiltasten aus. Gestartet wird mit einem Klick auf die Zeichenfläche.

Vielleicht erinnerst du dich an den Steinschlag aus Kapitel 4: Dort brauchte jeder weitere Stein eigene Zeilen in `schritt`. Hier stecken alle Steine in **einer** Liste.

:::snippet{#challenge}
**Die Regel:** Die Funktion `schritt` darfst du nicht verändern.

a) Spiel ein paar Runden und dreh an den Reglern.

b) Lass **fünf** Steine fallen. Wo musst du dafür etwas ändern – und wo nicht?

c) Gib jedem Stein eine eigene Farbe. Lege dafür eine Liste `farben` an, die genauso lang ist wie `steine`.

d) Ab hier gilt die Regel nicht mehr: Jeder Stein soll sein **eigenes Tempo** bekommen. Lege eine Liste `tempi` an. Warum reicht die `for-in`-Schleife in `schritt` dann nicht mehr aus?

e) Jeder Stein, der unten ankommt, ohne dich zu treffen, gibt einen **Punkt**. Wo baust du das ein?
:::

:::codebude{id="f9eda3953708de7aab9e199140af3d0b7370652d365093d7916175ce158f6cdc" height="650px" dock="Python: Challenge 1: Steinregen"}

```python
from turtle import *
from random import randint

hideturtle()
speed(0)

# --- Die Regler ---
TAKT = 30        # Millisekunden zwischen zwei Schritten
TEMPO = 6        # wie weit ein Stein pro Schritt fällt
SCHRITT = 25     # wie weit die Spielfigur pro Tastendruck geht
TREFFER = 20     # ab diesem Abstand gilt ein Stein als Treffer
RAND = 200


# --- Die Figuren ---
def figur(form, farbe, x, y):
    neu = Turtle()
    neu.speed(0)
    neu.penup()
    neu.shape(form)
    neu.color(farbe)
    neu.goto(x, y)
    return neu


def spielfeld():
    penup()
    goto(-RAND, -RAND)
    pendown()
    for i in range(4):
        forward(2 * RAND)
        left(90)
    penup()


def ende(text):
    goto(0, 0)
    write(text, align="center", font=("Arial", 24, "bold"))


spielfeld()
spieler = figur("turtle", "green", 0, -RAND + 15)
spieler.setheading(90)

# --- Die Steine ---
steine = [
    figur("circle", "gray", -120, RAND),
    figur("circle", "gray", 40, RAND + 150),
]

for stein in steine:
    stein.setheading(270)


# --- Die Regeln ---
def links():
    if spieler.xcor() > -RAND + SCHRITT:
        spieler.goto(spieler.xcor() - SCHRITT, spieler.ycor())


def rechts():
    if spieler.xcor() < RAND - SCHRITT:
        spieler.goto(spieler.xcor() + SCHRITT, spieler.ycor())


def fallen(stein):
    stein.forward(TEMPO)
    if stein.ycor() < -RAND:
        stein.goto(randint(-RAND, RAND), RAND)


def getroffen(stein):
    return spieler.distance(stein) < TREFFER


def schritt():
    treffer = False
    for stein in steine:
        fallen(stein)
        if getroffen(stein):
            treffer = True

    if treffer:
        ende("Getroffen!")
    else:
        ontimer(schritt, TAKT)


def start(x, y):
    onscreenclick(None)
    schritt()


onkey(links, "Left")
onkey(rechts, "Right")
listen()
onscreenclick(start)
```

:::

::::collapsible{title="Tipp 1: Mehr Steine"}

Ein neuer Stein ist nur ein neuer Eintrag in der Liste:

```python
steine = [
    figur("circle", "gray", -120, RAND),
    figur("circle", "gray", 40, RAND + 150),
    figur("circle", "gray", 150, RAND + 300),
]
```

Gib den Steinen unterschiedliche Höhen über dem Rand, sonst fallen sie wie eine Wand.

::::

::::collapsible{title="Tipp 2: Farben aus einer Liste"}

Die Farben setzt du einmal am Anfang, in der Schleife, die auch die Steine nach unten dreht. Weil du dort auf **zwei** Listen zugreifst, brauchst du den Index:

```python
for i in range(len(steine)):
    steine[i].setheading(270)
    steine[i].color(farben[i])
```

::::

::::collapsible{title="Tipp 3: Eigenes Tempo"}

`for stein in steine:` liefert dir den Stein, aber nicht seine Nummer. Ohne Nummer findest du sein Tempo in `tempi` nicht. Das ist dieselbe Faustregel wie bei den Bäumen mit zwei Listen.

Dafür braucht `fallen` einen zweiten Parameter: `fallen(stein, tempo)`.

::::

::::collapsible{title="Tipp 4: Eine Punkteleiste"}

Eine Punkteleiste wie in Kapitel 4 ist eine Turtle, die bei jedem Punkt einen Punkt zeichnet und ein Stück weiterläuft. Der richtige Moment dafür ist in `fallen`: genau dann, wenn ein Stein unten ankommt und wieder nach oben springt.

::::

## Challenge 2: Zielscheiben

Auf dem Feld stehen Zielscheiben. Klick sie alle an. Eine getroffene Scheibe wird grau.

:::snippet{#challenge}
**Die Regel:** Die Scheiben stehen nur in den Listen. Für eine neue Scheibe ergänzt du Einträge in den Listen – aber keine Zeile in den Funktionen.

a) Spiel eine Runde. Welche Liste merkt sich, welche Scheiben schon getroffen sind?

b) Baue ein **zweites Level** mit mehr Scheiben an anderen Stellen. Was musst du alles ändern, damit es keine Fehlermeldung gibt?

c) Manche Scheiben sollen **zwei Treffer** aushalten. Ersetze `getroffen` durch eine Liste `leben` mit Zahlen: Jeder Treffer zieht eins ab, bei 0 wird die Scheibe grau.

d) Ab hier gilt die Regel nicht mehr: Bau ein **Zeitlimit** ein. Nach 10 Sekunden ist das Spiel vorbei, wenn nicht alle Scheiben getroffen sind.

e) **Der Wettbewerb:** Baut euch gegenseitig Levels – nur durch Ändern der Listen. Wer baut das schwerste Level, das trotzdem schaffbar ist?
:::

:::codebude{id="8e88a3e3057aabdc1321644d85ade0b7f54b77a4b56da75350637393a9952c81" height="650px" dock="Python: Challenge 2: Zielscheiben"}

```python
from turtle import *

hideturtle()
speed(0)
penup()

# --- Das Level ---
xs = [-150, 0, 150, -80, 80]
ys = [100, 160, 100, -80, -80]
getroffen = [False, False, False, False, False]

# --- Die Regler ---
GROESSE = 50     # Durchmesser einer Scheibe


def scheibe(x, y, farbe):
    goto(x, y)
    pencolor(farbe)
    dot(GROESSE)
    pencolor("white")
    dot(GROESSE * 0.6)
    pencolor(farbe)
    dot(GROESSE * 0.3)


def alle_scheiben():
    for i in range(len(xs)):
        if getroffen[i]:
            scheibe(xs[i], ys[i], "lightgray")
        else:
            scheibe(xs[i], ys[i], "red")


def ende(text):
    goto(0, 0)
    pencolor("black")
    write(text, align="center", font=("Arial", 24, "bold"))


# --- Die Regeln ---
def nah(x, y, i):
    abstand = ((x - xs[i]) ** 2 + (y - ys[i]) ** 2) ** 0.5
    return abstand < GROESSE / 2


def alle_getroffen():
    for wert in getroffen:
        if not wert:
            return False
    return True


def klick(x, y):
    for i in range(len(xs)):
        if nah(x, y, i):
            getroffen[i] = True
    alle_scheiben()
    if alle_getroffen():
        onscreenclick(None)
        ende("Alle getroffen!")


alle_scheiben()
onscreenclick(klick)
```

:::

::::collapsible{title="Tipp 1: Drei Listen, eine Länge"}

`xs`, `ys` und `getroffen` gehören zusammen: Eintrag Nummer `i` in jeder Liste beschreibt dieselbe Scheibe. Sind die Listen unterschiedlich lang, greift die Schleife irgendwann ins Leere – und Python meldet einen ungültigen Index.

::::

::::collapsible{title="Tipp 2: Leben statt Wahrheitswerte"}

Aus `getroffen` wird zum Beispiel `leben = [1, 2, 1, 2, 1]`. In `klick` ziehst du eins ab, aber nur, solange noch Leben übrig ist:

```python
if nah(x, y, i) and leben[i] > 0:
    leben[i] = leben[i] - 1
```

Überleg dir, was dann in `alle_scheiben` und `alle_getroffen` anders werden muss. Eine Scheibe mit zwei Leben könnte zum Beispiel orange sein.

::::

::::collapsible{title="Tipp 3: Ein Zeitlimit"}

`ontimer` ruft eine Funktion nach einer bestimmten Zeit auf – auch, wenn sie sich nicht selbst wieder aufruft:

```python
def zeit_um():
    if not alle_getroffen():
        onscreenclick(None)
        ende("Zeit um!")


ontimer(zeit_um, 10000)
```

::::

## Challenge 3: Farbfolge

Vier Felder leuchten nacheinander auf. Merk dir die Reihenfolge und klick sie danach genauso nach. Gestartet wird mit einem Klick auf die Zeichenfläche.

:::snippet{#challenge}
**Die Regel:** Die Folge steht nur in der Liste `folge`. Eine andere Folge bedeutet: eine andere Liste – kein anderer Code.

a) Spiel ein paar Runden und verändere die Liste `folge`. Wie lang muss sie sein, damit du dich verschätzt?

b) Was bedeutet die Zahl 2 in `folge`? Erkläre, wie aus `folge[stand[0]]` ein Feld auf dem Bildschirm wird.

c) Erkläre, warum `stand` eine Liste mit nur einem Element ist und keine einfache Zahl. Lies dafür den Kasten „Eine Liste kann sich etwas merken“ oben.

d) Die Folge soll bei jedem Spiel **anders** sein. Benutze `randint` beim Anlegen der Liste.

e) Bau ein **fünftes Feld** ein. Welche Listen musst du dafür verlängern?

f) **Die Kür:** Nach jeder geschafften Runde wird die Folge um ein Feld länger und von vorn vorgespielt. Dafür brauchst du einen neuen Befehl: `folge.append(randint(0, 3))` hängt ein Element hinten an die Liste an.
:::

:::codebude{id="407527ce826f782403c33c5f97f244eadf0ec28589833a61695f0d96c76be7f9" height="650px" dock="Python: Challenge 3: Farbfolge"}

```python
from turtle import *

hideturtle()
speed(0)
penup()

# --- Die Felder ---
farben = ["red", "green", "blue", "gold"]
hell = ["pink", "lightgreen", "lightblue", "lightyellow"]
xs = [-90, 90, -90, 90]
ys = [90, 90, -90, -90]

# --- Die Folge ---
folge = [0, 3, 1, 2]
stand = [0]      # welcher Eintrag der Folge gerade dran ist

# --- Die Regler ---
TAKT = 700       # Millisekunden zwischen zwei Feldern
GROESSE = 150    # Durchmesser eines Feldes


def feld(nummer, farbe):
    goto(xs[nummer], ys[nummer])
    pencolor(farbe)
    dot(GROESSE)


def alle_felder():
    for i in range(len(farben)):
        feld(i, farben[i])


def aufleuchten(nummer):
    feld(nummer, hell[nummer])
    ontimer(alle_felder, TAKT // 2)


def ende(text):
    goto(0, 0)
    pencolor("black")
    write(text, align="center", font=("Arial", 24, "bold"))


# --- Die Regeln ---
def vorspielen():
    if stand[0] < len(folge):
        aufleuchten(folge[stand[0]])
        stand[0] = stand[0] + 1
        ontimer(vorspielen, TAKT)
    else:
        stand[0] = 0
        onscreenclick(klick)


def welches_feld(x, y):
    for i in range(len(xs)):
        abstand = ((x - xs[i]) ** 2 + (y - ys[i]) ** 2) ** 0.5
        if abstand < GROESSE / 2:
            return i
    return -1


def klick(x, y):
    nummer = welches_feld(x, y)
    if nummer == -1:
        return
    aufleuchten(nummer)
    if nummer != folge[stand[0]]:
        onscreenclick(None)
        ende("Falsch!")
    else:
        stand[0] = stand[0] + 1
        if stand[0] == len(folge):
            onscreenclick(None)
            ende("Geschafft!")


def start(x, y):
    onscreenclick(None)
    vorspielen()


alle_felder()
onscreenclick(start)
```

:::

::::collapsible{title="Tipp 1: Vier parallele Listen"}

`farben`, `hell`, `xs` und `ys` beschreiben zusammen die Felder: Feld Nummer 2 ist blau, leuchtet hellblau auf und steht bei (-90, -90). `folge` enthält nur die **Nummern** der Felder, nicht die Farben.

::::

::::collapsible{title="Tipp 2: Eine zufällige Folge"}

Du kannst `randint` direkt in die Liste schreiben. Vergiss den Import nicht:

```python
from random import randint

folge = [randint(0, 3), randint(0, 3), randint(0, 3), randint(0, 3)]
```

::::

::::collapsible{title="Tipp 3: Die Kür"}

Die Stelle, an der bisher „Geschafft!“ erscheint, ist die richtige. Statt das Spiel zu beenden:

1. hängst du ein neues Feld an `folge` an,
2. setzt `stand[0]` zurück auf 0,
3. schaltest die Klicks ab, solange vorgespielt wird,
4. und rufst `vorspielen` mit `ontimer` auf – mit etwas Pause, damit man das letzte Aufleuchten noch sieht.

Wie lang war deine längste Folge?

::::

## Dein Spiel

:::snippet{#challenge}
Zum Abschluss: Bau aus einer der Challenges **dein eigenes** Spiel.

1. Überleg zuerst, welche **Daten** dein Spiel hat: Welche Figuren gibt es? Wo stehen sie? Was muss sich das Spiel merken?
2. Leg für diese Daten **Listen** an. Was zusammengehört, steht in parallelen Listen am selben Index.
3. Schreib die Regeln als Funktionen, die über die Listen laufen.
4. Bau ein zweites Level, indem du **nur die Listen** änderst. Klappt das?
:::

:::codebude{id="5d28e06955a6514ed118d62bac5eb52c9d95a927fc6e9e74c25c23d70944591a" height="650px" dock="Python: Dein Spiel"}

```python
from turtle import *
from random import randint

hideturtle()
speed(0)

# --- Die Daten ---


# --- Die Regler ---


# --- Die Regeln ---

```

:::

:::snippet{#brain}
Auf der [Kunstseite](./08-challenges-listen) steckt das Bild in der Liste. Hier steckt das **Level** in der Liste. Es ist dieselbe Idee: Die Daten bestimmen, was passiert, und das Programm bleibt gleich.
:::

---

Auch hier gibt es keinen Selbsttest. Fertig bist du, wenn jemand dein Spiel spielen will.
