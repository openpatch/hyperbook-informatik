---
title: Text
index: 2
permaid: 3d-druck-text
---

# Text

Der Text-Befehl `text()` erstellt eine 2D-Form. Da OpenSCAD nur 3D-Objekte darstellen kann, **musst du Text immer mit `linear_extrude()` extrudieren**, um ihn sichtbar zu machen.

:::codebude{id="a9d82c38e45774320836a4083d4a69465e45865a716d8d263fd10409fd724d9e" height="600px" dock="OpenSCAD: Text"}
```scad
mein_text = "Hallo Welt!";
linear_extrude(height=5) 
    text(mein_text, size=10, halign="center", valign="center");
```
:::

:::alert{info}
**Wichtig:** `text()` allein erstellt eine 2D-Form, die in OpenSCAD **nicht sichtbar** ist. Du **musst** immer `linear_extrude()` verwenden, um Text in 3D darzustellen.
:::

## Eigene Schriftarten

Von OpenSCAD können TrueType Fonts (.ttf) und OpenType Fonts (.otf) verwendet
werden. Du kannst eigene Schriftarten in dein Projekt einbinden, indem du sie
in den Projektordner kopierst (online als Binärdatei hinzufügst) und mit dem `use`-Befehl einbindest.

:::codebude{id="153df59e6d92af88f87688629568892b14414b7a2791b80eae5f0f6f0608499e" height="600px" dock="OpenSCAD: Eigene Schriftarten"}

::file{path="Super Bouncer.ttf" src="./Super Bouncer.ttf"}

```scad
use </Super Bouncer.ttf>
linear_extrude(height=5)
    text("Hallo Welt!", size=10, font="Super Bouncer");
```
:::

---

## Selbsttest

::::multievent

**1. Was passiert, wenn du text ohne linear_extrude benutzt?**

{r1{Es entsteht ein Fehler.}}

{r1{!Der Text bleibt flach und lässt sich nicht drucken.}}

{r1{Der Text wird automatisch 1 mm hoch.}}

{r1{Der Text erscheint spiegelverkehrt.}}

{h{text erzeugt eine zweidimensionale Form.}}
{H{Richtig – erst das Hochziehen macht daraus einen Körper.}}

**2. Wie machst du eine Beschriftung, die in die Oberfläche eingeprägt ist?**

{r2{mit color}}

{r2{!indem man den hochgezogenen Text mit difference vom Werkstück abzieht}}

{r2{mit einer Schleife}}

{r2{mit negativer Textgröße}}

{h{Eingeprägt heißt: An dieser Stelle fehlt Material.}}
{H{Richtig. Für erhabene Schrift legt man den Text stattdessen mit union oben auf.}}

**3. Worauf musst du bei kleiner Schrift im Druck achten?**

{r3{auf die Farbe}}

{r3{!Sehr feine Linien fallen schmaler aus als die Düse breit ist und verschwinden.}}

{r3{auf die Schriftart}}

{r3{gar nichts}}

{h{Wie dünn kann eine Linie werden, die aus einer 0,4 Millimeter breiten Düse kommt?}}
{H{Richtig – Buchstaben unter etwa 5 Millimetern Höhe werden schnell unlesbar.}}

::::
