---
title: "BOSL2: Objekte positionieren mit Ankern"
index: 3
permaid: 3d-druck-positionierung
---

# BOSL2: Objekte positionieren mit Ankern

Bei normalem OpenSCAD musst du für jede Verschiebung die genauen Koordinaten ausrechnen – zum Beispiel: „Wie weit muss ich den Zylinder verschieben, damit er genau auf dem Quader sitzt?" Das ist mühsam.

BOSL2 löst dieses Problem mit einem **Anker-System**: Du beschreibst, *wo* ein Objekt an einem anderen befestigt werden soll, anstatt die Koordinaten selbst auszurechnen.

## Anker

Jedes BOSL2-Objekt hat benannte Ankerpunkte:

| Anker    | Bedeutung               |
| -------- | ----------------------- |
| `TOP`    | Mitte der Oberseite     |
| `BOTTOM` | Mitte der Unterseite    |
| `FRONT`  | Mitte der Vorderseite   |
| `BACK`   | Mitte der Rückseite     |
| `LEFT`   | Mitte der linken Seite  |
| `RIGHT`  | Mitte der rechten Seite |
| `CENTER` | Mittelpunkt             |

## `position()` – Objekte relativ platzieren

Mit `position(Anker)` platzierst du ein Kind-Objekt an einem Ankerpunkt des Eltern-Objekts:

```scad
Elternobjekt() {
    position(Anker) Kindobjekt();
}
```

Beispiel: Ein Zylinder sitzt genau oben auf einem Quader – ohne `translate`:

```scad
include <BOSL2/std.scad>
cuboid([40, 40, 20]) {
    position(TOP) cyl(h=30, r=8);
}
```

## Das `anchor`-Attribut – eigener Ankerpunkt eines Objekts

Jedes BOSL2-Objekt hat standardmäßig seinen Mittelpunkt (`CENTER`) als Referenzpunkt. Mit dem `anchor`-Attribut kannst du festlegen, welcher Punkt des Objekts als Referenz dient.

**Wozul?** Normalerweise wird ein Objekt mit seinem Mittelpunkt platziert. Mit `anchor` kannst du das ändern, sodass z.B. die Rückseite (`BACK`), Vorderseite (`FRONT`), Oberseite (`TOP`) usw. als Referenzpunkt dient.

Beispiel: Ein Würfel soll mit seiner Rückseite an der Vorderseite eines anderen Würfels platziert werden:

```scad
include <BOSL2/std.scad>
cuboid([40, 40, 40]) {
    position(FRONT) cube([50, 20, 20], anchor=BACK);
}
```

**Was passiert hier?**
1. `anchor=BACK` bewirkt, dass der kleine Würfel so verschoben wird, dass seine Rückseite am Ursprung (0,0,0) liegt
2. `position(FRONT)` platziert diesen verschobenen Würfel dann so, dass seine Rückseite an der Vorderseite (`FRONT`) des großen Würfels anliegt
3. Das Ergebnis: Die Rückseite des kleinen Würfels liegt bündig an der Vorderseite des großen Würfels

**Mögliche Ankerpunkte:**
- `CENTER` – Mittelpunkt (Standard)
- `TOP` – Mitte der Oberseite
- `BOTTOM` – Mitte der Unterseite
- `FRONT` – Mitte der Vorderseite
- `BACK` – Mitte der Rückseite
- `LEFT` – Mitte der linken Seite
- `RIGHT` – Mitte der rechten Seite

Du kannst auch Kombinationen verwenden, z.B. `TOP+LEFT` für die obere linke Kante.

::::snippet{#aufgabe}
Platziere mithilfe von `position()` einen kleineren Würfel auf der Vorderseite (`FRONT`) eines größeren Würfels.

:::codebude{id="4a13eb3b9f09cef7c0c603b51ea3297ee600e5fc142e8b291e3214fadd249fdd" height="400px" dock="OpenSCAD: Das anchor-Attribut – eigener Ankerpunkt eines Objekts"}
```scad
include <BOSL2/std.scad>
cuboid([40, 40, 40]) {
    position(FRONT) cube([20, 20, 20]);
}
```
:::

::::

## `orient()` – Objekte ausrichten

Mit `orient(Richtung)` richtest du ein Objekt entlang einer Achse aus:

:::codebude{id="162d6d92b65a73951e96164fe3363e5839239f0329f9ae40b363d0842093d73b" height="400px" dock="OpenSCAD: orient() – Objekte ausrichten"}
```scad
include <BOSL2/std.scad>
cuboid([40, 40, 40]) {
    position(RIGHT) orient(RIGHT) cyl(h=20, r=5);
}
```
:::

## Beispiel: Schraube mit Kopf

Hier siehst du, wie `position()` das Modellieren vereinfacht – ein Zylinder als Schaft mit einem flachen Quader als Kopf:

:::codebude{id="513be919b0d97e10caa8a4ed732aee99fff8c0e269344f77080eca88226fdb21" height="400px" dock="OpenSCAD: Beispiel: Schraube mit Kopf"}
```scad
include <BOSL2/std.scad>
// Schaft
cyl(h=40, r=4) {
    // Kopf sitzt oben auf dem Schaft
    position(TOP) cuboid([14, 14, 4], rounding=2, edges=TOP);
}
```
:::

::::snippet{#aufgabe}
Erstelle einen einfachen Pilz: Ein Zylinder als Stiel, eine flachgedrückte Kugel (`scale([1,1,0.5]) sphere(r=20)`) als Hut. Nutze `position(TOP)`, um den Hut auf dem Stiel zu platzieren.

:::codebude{id="d276096d6cef150e3b7ee1c41885487a2b2cc2899c1c1ecdde77a97f1e78dc6e" height="500px" dock="OpenSCAD: Beispiel: Schraube mit Kopf (2)"}
```scad
include <BOSL2/std.scad>
cyl(h=40, r=8) {
    position(TOP) scale([1,1,0.5]) sphere(r=20);
}
```
:::

::::

---

## Selbsttest

::::multievent

**1. Was ist ein Anker?**

{r1{eine Schraube im Modell}}

{r1{!ein benannter Punkt an einem Objekt, etwa seine Oberseite oder eine Kante}}

{r1{der Nullpunkt des Koordinatensystems}}

{r1{eine Farbe}}

{h{Damit kann man sagen wohin, ohne Koordinaten auszurechnen.}}
{H{Richtig.}}

**2. Welchen Vorteil hat das Positionieren über Anker gegenüber translate?**

{r2{Es ist kürzer zu tippen.}}

{r2{!Ändert sich die Größe des Objekts, stimmt die Position weiterhin – ohne dass man nachrechnen muss.}}

{r2{Es funktioniert auch ohne Bibliothek.}}

{r2{Es ist genauer.}}

{h{Was passiert bei translate mit halber Höhe, wenn die Höhe sich ändert?}}
{H{Richtig – das ist derselbe Gedanke wie bei Parametern statt fester Zahlen.}}

**3. Wozu dient das anchor-Attribut an einem Objekt?**

{r3{Es verschiebt das Objekt an den Nullpunkt.}}

{r3{!Es legt fest, welcher Punkt des Objekts als sein Bezugspunkt gilt.}}

{r3{Es dreht das Objekt.}}

{r3{Es rundet die Kanten ab.}}

{h{Standardmäßig ist das die Mitte – man kann aber auch eine Ecke wählen.}}
{H{Richtig.}}

::::
