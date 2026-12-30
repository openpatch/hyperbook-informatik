---
title: "BOSL2: diff() – Löcher und Aussparungen"
index: 4
permaid: 3d-druck-loecher-diff
---

# BOSL2: diff() – Löcher und Aussparungen

Du kennst bereits `difference()` aus [Kombination von Objekten](../03-transformationen/02-kombination-von-objekten). Dabei ist die Reihenfolge entscheidend: Das erste Objekt bleibt, alle weiteren werden abgezogen. Das kann bei komplexen Modellen schnell unübersichtlich werden.

BOSL2 bietet eine einfachere Alternative: `diff()`. Dabei markierst du Objekte mit **Tags** (Etiketten), die bestimmen, ob ein Objekt hinzugefügt oder entfernt wird.

## Syntax

```scad
diff() {
    Grundkörper();
    tag("remove") Abzugskörper();
}
```

Das Tag `"remove"` markiert ein Objekt zum Abziehen. Die Reihenfolge im Block spielt keine Rolle mehr.

## Vergleich: difference() vs. diff()

:::codebude{id="07a12b5f3e50e2daea0d640ef6b787769a01be9e303a9126d1e5a621c8255678" height="400px" dock="OpenSCAD: Vergleich: difference() vs. diff()"}
```scad
include <BOSL2/std.scad>
// OpenSCAD difference() – Reihenfolge ist entscheidend
translate([-50, 0, 0])
difference() {
    cube([40, 40, 20], center=true);
    cylinder(h=30, r=8, center=true);
}

// BOSL2 diff() – Tag bestimmt was abgezogen wird
translate([50, 0, 0])
diff() {
    cuboid([40, 40, 20]);
    tag("remove") cyl(h=30, r=8);
}
```
:::

::::snippet{#aufgabe}
Erstelle mit `diff()` einen Quader mit drei Löchern: je eines von oben, von vorne und von der Seite.

:::codebude{id="05af3d23050196011dec7cc8b4a188e726f8ac4b3f371482f90668c18300832e" height="500px" dock="OpenSCAD: Vergleich: difference() vs. diff() (2)"}
```scad
include <BOSL2/std.scad>
diff() {
    cuboid([60, 40, 20]);
    // Dein Code hier: 3 Löcher mit tag("remove")
}
```
:::

::::

## Kombination mit position()

`diff()` und `position()` lassen sich kombinieren – so kannst du Aussparungen präzise platzieren:

:::codebude{id="ace2f2420f6aa81cf54c8ec8f59d37cf315039e9d88c3e73655d025f2ffe8494" height="400px" dock="OpenSCAD: Kombination mit position()"}
```scad
include <BOSL2/std.scad>
diff() {
    cuboid([60, 40, 20]) {
        // Loch von oben, zentriert
        tag("remove") position(TOP) cyl(h=25, r=8, anchor=TOP);
        // Loch von vorne
        tag("remove") position(FRONT) orient(FRONT) cyl(h=25, r=5, anchor=TOP);
    }
}
```
:::

::::snippet{#aufgabe}
Modelliere eine einfache Dose (Zylinder) mit einem Deckel (flacher Quader mit Loch in der Mitte). Nutze `diff()` für das Loch im Deckel.

:::codebude{id="b8fe020993a7d370e4dbfd6345dcf783dc204c4cb25671eb1bc5a03858f570d7" height="500px" dock="OpenSCAD: Kombination mit position() (2)"}
```scad
include <BOSL2/std.scad>
// Dose
cyl(h=40, r=15);
// Deckel mit Loch
translate([0, 0, 40]) diff() {
    cuboid([35, 35, 3]);
    // Dein Code hier: Loch in der Mitte
}
```
:::

::::

---

## Selbsttest

::::multievent

**1. Worin unterscheidet sich diff von difference?**

{r1{Es gibt keinen Unterschied.}}

{r1{!Bei diff wird das abzuziehende Objekt an Ort und Stelle markiert, statt am Ende einer Liste zu stehen.}}

{r1{diff funktioniert nur mit Würfeln.}}

{r1{diff ist Teil von OpenSCAD selbst.}}

{h{Denk an ein Modell mit zehn Bohrungen – wo stehen die abzuziehenden Zylinder jeweils?}}
{H{Richtig – dadurch bleibt zusammen, was zusammengehört.}}

**2. Wann lohnt sich diff besonders?**

{r2{bei einem einzigen Loch}}

{r2{!bei vielen Löchern in einem verschachtelten Modell}}

{r2{bei farbigen Modellen}}

{r2{beim Slicen}}

{h{Bei einem einzigen Loch tut es difference genauso.}}
{H{Richtig – der Gewinn ist Übersichtlichkeit, nicht Funktion.}}

**3. Gilt die Regel, abziehende Körper etwas größer zu machen, auch bei diff?**

{r3{Nein, das erledigt diff selbst.}}

{r3{!Ja – zwei exakt aufeinanderliegende Flächen bleiben auch hier ein Problem.}}

{r3{Nur bei Zylindern.}}

{r3{Nur in der Vorschau.}}

{h{Das Problem entsteht aus der Geometrie, nicht aus dem Befehl.}}
{H{Richtig.}}

::::
