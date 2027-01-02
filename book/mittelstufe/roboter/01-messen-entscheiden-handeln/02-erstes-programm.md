---
title: Dein erstes Roboterprogramm
index: 2
lang: de
permaid: roboter-start
---

# Dein erstes Roboterprogramm

Bevor ein teurer Roboter vom Tisch fällt, fällt besser ein simulierter. Im Fenster unten steht ein EV3 bereit.

## Dein Roboter

| Anschluss | Bauteil | Art |
| --- | --- | --- |
| 1 | Berührungssensor | Sensor |
| 2 | Kreiselsensor, misst Drehungen | Sensor |
| 3 | Farbsensor, schaut auf den Boden | Sensor |
| 4 | Ultraschallsensor, schaut nach vorn | Sensor |
| A | mittlerer Motor | Aktor |
| B und C | große Motoren an den Rädern | Aktor |

::::alert{info}
**So bedienst du das Fenster:** Ziehe Blöcke aus der Leiste und hänge sie unter „wenn das Programm startet“. Starte das Programm und beobachte den Roboter in der Simulation. Dort kannst du auch die **Welt** wechseln, etwa „Leere Fläche“ oder „Tisch mit Kiste“.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Vorhersagen und starten**

a) Lies das Programm. Was wird der Roboter tun? Schreibe es auf.

b) Wähle die Welt **Leere Fläche** und starte.

c) Ändere **eine** Zahl. Sage vorher, was sich ändert, und prüfe.
::::

::textinput{id="roboter-start-vorhersage" placeholder="Der Roboter wird …" height="80px"}

::codebude{type="ev3" project="erste-fahrt" id=@fahrt height="640px" dock="Deine erste Fahrt"}

::::protect{password="robo-1-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Das Programm stellt das Tempo auf 30 % und fährt dann 20 cm geradeaus. Eine größere Strecke verlängert die Fahrt, ein höheres Tempo verkürzt nur die Zeit.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Ein Quadrat**

Erweitere das Programm: Der Roboter soll ein Quadrat mit 25 cm Seitenlänge fahren.

- Für eine Drehung auf der Stelle stellst du die Lenkung auf **100**.
- Eine **Vierteldrehung** braucht in der Simulation **193 Grad** Motordrehung.

Kommst du mit höchstens sechs Blöcken aus?
::::

::::collapsible{title="Tipp 1"}

Schreibe zuerst nur eine Seite und eine Drehung. Prüfe, ob der Roboter danach im rechten Winkel steht.

::::

::::collapsible{title="Tipp 2"}

Seite und Drehung wiederholen sich viermal. Suche bei den Steuerblöcken nach „wiederhole … mal“.

::::

::::protect{password="robo-1-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```text
wenn das Programm startet
setze Fahrtempo auf 20 %
wiederhole 4 mal
    fahre vorwärts für 25 cm, Lenkung 0
    fahre mit Lenkung 100 für 193 Grad mit 20 % Tempo
```

::::

::::snippet{#challenge}
**Knobelaufgabe: Warum gerade 193?**

Der Roboter hat Räder mit 5,6 cm Durchmesser. Sie stehen 12 cm auseinander.

a) Bei einer Drehung auf der Stelle fährt jedes Rad auf einem Kreis. Wie groß ist dessen Umfang?

b) Welche Strecke fährt ein Rad bei einer **Vierteldrehung**? Wie viel Grad muss sich das Rad dafür drehen?

c) Bei deinem echten Roboter kommt etwas anderes heraus. Nenne zwei Gründe.
::::

::::protect{password="robo-1-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Kreis hat 12 cm Durchmesser, sein Umfang ist 12 cm · 3,14 ≈ 37,7 cm.

b) Ein Viertel davon sind rund 9,4 cm. Eine volle Radumdrehung schafft 5,6 cm · 3,14 ≈ 17,6 cm. 9,4 : 17,6 ≈ 0,536 Umdrehungen, also etwa 193 Grad.

c) Die Räder rutschen, stehen etwas anders als im Modell, oder der Boden ist glatt.

::::

## Was der Roboter misst

::::snippet{#aufgabe}
**Basisaufgabe: Messwerte lesen**

Dieses Programm fährt nicht. Es zeigt nur an, was die Sensoren messen: in Zeile 1 den Abstand, in Zeile 3 das reflektierte Licht, in Zeile 5 den Drehwinkel.

a) Starte es in der Welt **Farbfelder**. Ziehe den Roboter mit der Maus über verschiedene Farben. Notiere die Lichtwerte in Prozent.

b) Welche beiden Farben kann der Roboter am Lichtwert kaum unterscheiden?
::::

::codebude{type="ev3" project="sensoren-anzeigen" id=@sensoren height="640px" dock="Messwerte anzeigen"}

::textinput{id="roboter-start-messwerte" placeholder="weiß: … % schwarz: … % blau: … % grün: … % gelb: … % rot: … %" height="100px"}

::::protect{password="robo-1-2-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) In der Simulation etwa: weiß 84, gelb 68, rot 62, grün 17, blau 14, schwarz 6.

b) Blau und Grün, aber auch Gelb und Rot liegen dicht beieinander. Dafür kann der Farbsensor zusätzlich Farben erkennen.

::::

## Vom Bildschirm auf den echten Roboter

::::snippet{#merken}
1. Schalte den EV3 ein und prüfe, ob alle Kabel wie in der Tabelle stecken.
2. Wähle **Über USB verbinden** oder **Über Bluetooth verbinden**. Das klappt am Computer mit Chrome oder Edge.
3. Klicke auf **Auf dem Roboter**. Das Programm wird übertragen und startet.
4. Geht das nicht, speichere das Programm für das EV3-Laufwerk und kopiere die Datei auf den Roboter.

**Stelle den Roboter auf den Boden, nicht auf den Tisch.**
::::

---

## Selbsttest

::::multievent

**1. An welchem Anschluss steckt der Ultraschallsensor? {z{4}}**

{H{Richtig.}}

**2. Der Roboter dreht sich auf der Stelle. Wie steht die Lenkung?**

{r2{auf 50}}

{r2{!auf 100}}

{r2{auf 0}}

{H{Richtig.}}

**3. Der Lichtwert auf schwarzem Boden ist …**

{r3{!kleiner als auf weißem Boden.}}

{r3{größer als auf weißem Boden.}}

{r3{genauso groß.}}

{H{Richtig.}}

**4. Eine Vierteldrehung braucht 193 Grad Motordrehung. Wie viel Grad braucht eine halbe Drehung? {z{386}}**

{H{Richtig.}}

**5. Warum fährt der echte Roboter etwas anders als der simulierte?**

{r5{!Räder rutschen und sind nie genau gleich.}}

{r5{Der echte Roboter liest das Programm rückwärts.}}

{H{Richtig.}}

::::
