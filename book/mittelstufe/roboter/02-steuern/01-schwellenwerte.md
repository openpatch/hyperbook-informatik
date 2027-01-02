---
title: Warten, bis etwas passiert
index: 1
lang: de
permaid: roboter-schwelle
---

# Warten, bis etwas passiert

Der Roboter rollt auf eine Kiste zu. Wann soll er bremsen? Bei 15 cm? Bei 3 cm? Diese Zahl musst du festlegen.

::::snippet{#definition}
Ein :t[Schwellenwert]{#schwellenwert} ist die Grenze, ab der ein Programm anders reagiert. Beispiel: „Wenn der Abstand kleiner als **15 cm** ist, halte an.“
::::

::::snippet{#aufgabe}
**Basisaufgabe: Anhalten vor der Kiste**

Welt: **Tisch mit Kiste**.

a) Lies das Programm und sage vorher, wo der Roboter stehen bleibt.

b) Starte es. Stelle den Schwellenwert dann auf 5 cm und auf 40 cm.

c) Was geschieht bei Tempo 80 % und 5 cm? Erkläre.
::::

::codebude{type="ev3" project="vor-der-kiste" id=@kiste height="640px" dock="Anhalten vor der Kiste"}

::textinput{id="roboter-schwelle-kiste" placeholder="bei 5 cm: … bei 40 cm: … bei hohem Tempo: …" height="100px"}

::::protect{password="robo-2-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Etwa 15 cm vor der Kiste.

b) Bei 5 cm steht er kurz vor der Kiste, bei 40 cm sehr früh.

c) Der Bremsweg wird länger, dazu vergeht Zeit zwischen Messung und Bremsen. Je schneller ein Fahrzeug ist, desto größer muss der Schwellenwert sein.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Rettung an der Tischkante**

Welt: **Tisch mit Kiste**. Dieses Programm dreht den Roboter zur Tischkante und lässt ihn vier Sekunden fahren. Er stürzt ab.

a) Welchen Lichtwert misst der Farbsensor neben dem Tisch? Überlege, was dort das Licht zurückwirft.

b) Ersetze die Wartezeit durch eine Bedingung, sodass er an der Kante anhält.

c) Begründe deinen Schwellenwert mit Messwerten.
::::

::codebude{type="ev3" project="tischkante" id=@kante height="640px" dock="Rettung an der Tischkante"}

::::collapsible{title="Tipp 1"}

Neben dem Tisch kommt fast kein Licht zurück. Suche den Block „warte, bis …“ und eine Bedingung für das reflektierte Licht.

::::

::::collapsible{title="Tipp 2"}

Der Tisch wirft viel Licht zurück, der Abgrund 0 %. Dein Schwellenwert muss dazwischenliegen.

::::

::::protect{password="robo-2-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In der Simulation 0 %.

b)

```text
fahre los, Lenkung 0
warte, bis reflektiertes Licht < 10 %
halte an
```

c) Der Tisch liefert rund 84 %, der Abgrund 0 %. Der Wert 10 liegt sicher dazwischen und spricht nicht auf dunkle Flecken an, die heller als 10 % sind. Auf einem schwarzen Tisch (6 %) würde das Programm aber sofort anhalten.

::::

::::snippet{#merken}
**So findest du einen Schwellenwert:** Miss beide Situationen, die du unterscheiden willst. Nimm die Mitte. Beispiel: schwarz 6 %, weiß 84 %, Mitte (6 + 84) : 2 = **45 %**. Beim echten Roboter musst du neu messen, denn das Licht im Raum ändert die Werte.
::::

::::snippet{#challenge}
**Knobelaufgabe: Zwei Sicherheitsstufen**

Der Roboter soll bei 40 cm Abstand auf 10 % Tempo verlangsamen und erst bei 5 cm anhalten. Welche Vorteile hat das gegenüber einem einzigen Schwellenwert? Baue es.
::::

::::protect{password="robo-2-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
setze Fahrtempo auf 40 %
fahre los, Lenkung 0
warte, bis Abstand < 40 cm
setze Fahrtempo auf 10 %
fahre los, Lenkung 0
warte, bis Abstand < 5 cm
halte an
```

Der Roboter ist insgesamt schnell und bremst trotzdem genau. Autos und Aufzüge arbeiten ähnlich.

::::

---

## Selbsttest

::::multievent

**1. Hell misst 80 %, dunkel 10 %. Welcher Schwellenwert liegt in der Mitte? {z{45}}**

{H{Richtig.}}

**2. Was passiert bei zu hohem Tempo und kleinem Schwellenwert?**

{r2{!Der Roboter hält zu spät an.}}

{r2{Der Sensor misst nicht mehr.}}

{r2{Der Roboter hält zu früh an.}}

{H{Richtig.}}

**3. Warum misst man beim echten Roboter neu?**

{r3{Der EV3 rechnet mit anderen Zahlen.}}

{r3{!Licht und Untergrund sind anders als in der Simulation.}}

{H{Richtig.}}

::::
