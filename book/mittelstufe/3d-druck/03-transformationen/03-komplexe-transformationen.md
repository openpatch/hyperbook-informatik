---
title: Komplexe Transformationen
index: 3
permaid: 3d-druck-komplexe-transformationen
---

# Komplexe Transformationen

## Minkowkski

Mit der Minkowski-Transformation kannst du die Form eines Objekts verändern, indem du es mit einem anderen Objekt kombinierst. Dabei wird die Form des ersten Objekts um die Form des zweiten Objekts erweitert.

Beispiel: Kanten abrunden

:::codebude{id="70b875fcba49e0d3dfab7e37824b3da70c6ca36d6f666bac81e9e35676a9edc4" height="600px" dock="OpenSCAD: Minkowkski"}
```scad
minkowski() {
    cube([20, 20, 20]);
    sphere(r=5);
}
```
:::

## Minimale Hülle

Die minimale Hülle eines Objekts ist die kleinste Form, die das Objekt vollständig umschließt. In OpenSCAD kannst du dies mit der hull-Operation erreichen:

:::codebude{id="ed11696d19744df60ca9310cc698733eafb3c18ea5e4a73c4356340963f0e64c" height="600px" dock="OpenSCAD: Minimale Hülle"}
```scad
hull() {
    translate([0, 0, 0]) sphere(r=5);
    translate([20, 0, 0]) sphere(r=5);
}
```
:::

## Rotierende Extrusion (Rotationskörper)

Mit der rotierenden Extrusion kannst du ein 2D-Profil um eine Achse rotieren, um ein 3D-Objekt zu erstellen. In OpenSCAD kannst du dies mit der `rotate_extrude`-Operation erreichen.

:::alert{info}
**2D-Formen** sind flache Formen ohne Höhe, zum Beispiel:
- `circle(r=5)` – ein Kreis mit Radius 5
- `square([10, 5])` – ein Rechteck mit Breite 10 und Höhe 5

Sie werden erst durch Extrusion zu 3D-Objekten.
:::

:::codebude{id="477a40277eafa170a903729d446fe08f5ab9f729f9b7bf2a41d177f2d2373534" height="600px" dock="OpenSCAD: Rotierende Extrusion (Rotationskörper)"}
```scad
rotate_extrude() {
    translate([10, 0, 0]) circle(r=5);
}
```
:::

## Linear Extrusion

Mit der linearen Extrusion kannst du ein 2D-Profil entlang einer geraden Linie extrudieren, um ein 3D-Objekt zu erstellen. In OpenSCAD kannst du dies mit der `linear_extrude`-Operation erreichen:

:::codebude{id="6599d6d29ea3a6e1dd5aad9b9d06547a0d33b3ccddc9a0adf349d59d972bd6f7" height="600px" dock="OpenSCAD: Linear Extrusion"}
```scad
linear_extrude(height=20) {
    circle(r=5);
}
```
:::

Die lineare Extrusion kann auch mit einem Twist versehen werden, um eine spiralförmige Extrusion zu erstellen:

:::codebude{id="e830dde75dbc246f9d205f90458be901ece4a9020458142043ec4a816ca0d639" height="600px" dock="OpenSCAD: Linear Extrusion (2)"}
```scad
linear_extrude(height=20, twist=60) {
    square(5);
}
```
:::
---

## Selbsttest

::::multievent

**1. Was macht hull aus zwei getrennten Kugeln?**

{r1{Es entfernt die kleinere.}}

{r1{!Es bildet die konvexe Hülle – eine durchgehende Form, die beide umschließt.}}

{r1{Es verschiebt sie zueinander.}}

{r1{Es färbt sie ein.}}

{h{Stell dir eine Folie vor, die stramm um beide gespannt wird.}}
{H{Richtig – damit entstehen abgerundete Griffe und Verbindungen mit wenigen Zeilen.}}

**2. Wozu dient linear_extrude?**

{r2{Es dreht ein Objekt um die z-Achse.}}

{r2{!Es zieht eine flache Form in die Höhe und macht daraus einen Körper.}}

{r2{Es verkleinert ein Objekt.}}

{r2{Es schneidet ein Objekt auf.}}

{h{Ohne diesen Befehl bleibt ein Text flach und lässt sich nicht drucken.}}
{H{Richtig.}}

**3. Was entsteht bei rotate_extrude aus einem Kreis, der neben der z-Achse liegt?**

{r3{eine Kugel}}

{r3{!ein Ring beziehungsweise Torus}}

{r3{ein Zylinder}}

{r3{ein Würfel}}

{h{Die Fläche wird um die Achse herumgeführt.}}
{H{Richtig. Liegt die Fläche auf der Achse, entsteht stattdessen ein Vollkörper.}}

**4. Was bewirkt minkowski mit einem Würfel und einer kleinen Kugel?**

{r4{Der Würfel wird durchbohrt.}}

{r4{!Die Kanten des Würfels werden abgerundet, das Objekt wächst dabei.}}

{r4{Die Kugel verschwindet im Würfel.}}

{r4{Es entsteht nur die Kugel.}}

{h{Die Kugel wird gewissermaßen an jeder Stelle der Oberfläche entlanggeführt.}}
{H{Richtig – und weil das Objekt dabei um den Kugelradius wächst, muss man den Würfel entsprechend kleiner anlegen.}}

::::
