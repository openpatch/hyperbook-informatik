---
title: Der Linie nach
index: 3
lang: de
permaid: roboter-linie
---

# Der Linie nach

In großen Lagerhallen folgen Transportwagen Linien auf dem Boden. Dein Roboter kann das auch, mit einem einzigen Lichtsensor.

## Die Idee: an der Kante entlang

Der Sensor sieht nur hell oder dunkel. Er weiß nicht, ob die Linie links oder rechts von ihm liegt. Deshalb folgt er nicht der Mitte, sondern der **Kante** der Linie.

- Dunkel (auf der Linie): nach links lenken.
- Hell (neben der Linie): nach rechts lenken.

::::snippet{#aufgabe}
**Basisaufgabe: Zickzack**

Welt: **Linie folgen**.

a) Starte das Programm und beobachte. Warum fährt der Roboter im Zickzack?

b) Ändere den Schwellenwert auf 20 und auf 70. Fährt er noch?

c) Ändere die Lenkung von 25 auf 60. Was wird besser, was schlechter?
::::

::codebude{type="ev3" project="linie" id=@zickzack height="640px" dock="Der Linie nach"}

::textinput{id="roboter-linie-zickzack" placeholder="a) … b) … c) …" height="120px"}

::::protect{password="robo-2-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das Programm kennt nur zwei Fälle, links oder rechts. Geradeaus kommt nicht vor.

b) Notiere, was du beobachtest. In der Regel gilt: Je näher der Schwellenwert an einem der beiden Messwerte liegt, desto störanfälliger wird die Fahrt. Die Mitte ist die sicherste Wahl.

c) Mit starker Lenkung schafft er engere Kurven, kommt aber langsamer voran und ruckelt mehr.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Sanft statt zackig**

Statt „links oder rechts“ soll der Roboter **umso stärker lenken, je weiter** der Messwert von der Mitte abweicht.

- *Fehler* = gemessenes Licht − 45
- Lenkung = *Fehler* · 0,9

a) Berechne die Lenkung für die Lichtwerte 6, 45 und 84.

b) Lege eine Variable *Fehler* an und baue das Programm um. Tempo 25 %.

c) Vergleiche beide Programme nach **Rundenzeit**, **Ruhe der Fahrt** und **Verständlichkeit**. Welches passt für einen Wagen, der Gläser transportiert? Begründe.
::::

::codebude{type="ev3" project="linie" id=@sanft height="640px" dock="Sanft der Linie nach"}

::::collapsible{title="Tipp zu b)"}

In der Schleife stehen dann nur noch zwei Blöcke: „setze Fehler auf …“ und „fahre los, Lenkung …“. Eine Verzweigung brauchst du nicht mehr.

::::

::::protect{password="robo-2-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 6 − 45 = −39, mal 0,9 ergibt rund **−35**. 45 ergibt **0**. 84 − 45 = 39, also rund **35**.

b)

```text
setze Fahrtempo auf 25 %
wiederhole fortlaufend
    setze Fehler auf (reflektiertes Licht − 45)
    fahre los, Lenkung (Fehler × 0.9)
```

c) Der sanfte Regler fährt ruhiger und passt zu den Gläsern. Das Zickzack-Programm ist leichter zu verstehen. Welches **angemessen** ist, hängt also von der Aufgabe ab.

::::

::::snippet{#challenge}
**Knobelaufgabe: Hindernis auf der Linie**

Auf der Strecke steht ein Gegenstand. Der Roboter soll ihn umfahren und danach wieder der Linie folgen. Plane den Ablauf als Ablaufplan. Probiere ihn mit dem **echten** Roboter aus, denn in dieser Welt der Simulation steht kein Hindernis.
::::

::::protect{password="robo-2-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Mögliche Idee: In der Schleife zuerst den Abstand prüfen. Falls kleiner als 10 cm: anhalten, nach rechts drehen, einen Bogen nach links fahren, **bis** der Lichtwert unter 45 fällt. Dann ist die Linie wieder erreicht, und die normale Verfolgung geht weiter.

::::

---

## Selbsttest

::::multievent

**1. Warum folgt der Roboter der Kante und nicht der Mitte?**

{r1{An der Kante ist er schneller.}}

{r1{Die Mitte ist zu dunkel.}}

{r1{!Mit einem Sensor weiß er sonst nicht, auf welcher Seite die Linie liegt.}}

{H{Richtig.}}

**2. Das Licht misst 65, die Mitte ist 45. Wie groß ist der Fehler? {z{20}}**

{H{Richtig.}}

**3. Die Lenkung ist Fehler mal 0,9. Wann fährt der Roboter genau geradeaus?**

{r3{wenn er auf Schwarz steht}}

{r3{nie}}

{r3{!wenn der Messwert genau die Mitte trifft}}

{H{Richtig.}}

**4. Wann ist ein Algorithmus angemessen?**

{r4{!wenn er zur Aufgabe und ihren Anforderungen passt}}

{r4{wenn er möglichst lang ist}}

{r4{wenn er möglichst kompliziert ist}}

{H{Richtig.}}

::::
