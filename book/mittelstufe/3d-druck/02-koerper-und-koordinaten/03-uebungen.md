---
title: Übungen – 3D-Körper
index: 3
permaid: 3d-druck-koerper-uebungen
---

# Übungen – 3D-Körper

Im Kapitel [3D-Körper – Vertiefung](./02-3d-koerper) hast du die grundlegenden 3D-Körper in OpenSCAD kennengelernt. Jetzt ist es an der Zeit, das Gelernte anzuwenden und ein eigenes 3D-Modell zu erstellen.

## Model 1

![](./model1.png)

::::snippet{#aufgabe}
Bilde das obige Modell in OpenSCAD nach.

:::codebude{id="beb1c1e48017ebcd0863498532e04ed74e05cc9425df00be734323639072cbbc" height="400px" dock="OpenSCAD: Model 1"}

```scad
// Beispiel: Grundform
cube([20, 20, 20]);
// Dein Code hier
```
:::

::::

::::snippet{#aufgabe}
Verändere den Quelltext so, dass aus dem runden Modell ein eckiges wird.

Tipp: Erinnere dich an `$fn` aus [3D-Körper – Vertiefung](./02-3d-koerper).

:::codebude{id="14bfed0c11e546e98cec7dfa6017d0eb70e899269717c2210b2335102322410f" height="400px" dock="OpenSCAD: Model 1 (2)"}

```scad
// Starte mit einer runden Kugel
$fn=50;
sphere(d=50);
```
:::

::::

## Model Fernsehturm

![](./fernsehturm.jpg){height="400px"}

::::snippet{#aufgabe}
Bilde den Berliner Fernsehturm in OpenSCAD nach. Nutze dafür nur Zylinder und Kugeln.

:::codebude{id="df65db9d9434430ddbb3d3212b0c9bc0085c4da33d71f40e6520fac5720a0ade" height="400px" dock="OpenSCAD: Model Fernsehturm"}

```scad
// Beispiel: Grundform mit Zylindern und Kugeln
cylinder(h=100, r=20);
translate([0, 0, 100]) sphere(r=15);
// Dein Code hier
```
:::

::::
---

## Selbsttest

::::multievent

**1. Du willst mehrere Körper an verschiedenen Stellen platzieren. Was brauchst du?**

{r1{für jeden Körper eine eigene Datei}}

{r1{!vor jedem Körper ein translate mit seinen Koordinaten}}

{r1{eine Schleife}}

{r1{einen Slicer}}

{h{Ohne Verschiebung starten alle Körper im Ursprung und liegen übereinander.}}
{H{Richtig.}}

**2. Dein Modell sieht in der Vorschau eckig aus, obwohl es rund sein soll. Was hilft?**

{r2{den Radius vergrößern}}

{r2{!die Auflösung über die Variable fn erhöhen}}

{r2{center auf true setzen}}

{r2{das Modell drehen}}

{h{Die Rundung wird durch viele ebene Flächen angenähert.}}
{H{Richtig.}}

**3. Woran erkennst du, dass zwei Körper beim Drucken ein einziges Teil ergeben?**

{r3{Sie haben dieselbe Farbe.}}

{r3{!Sie berühren oder überlappen sich.}}

{r3{Sie stehen in derselben Zeile im Quelltext.}}

{r3{Das lässt sich nicht erkennen.}}

{h{Der Drucker trägt Material auf – was zusammenhängt, bleibt zusammen.}}
{H{Richtig. Getrennt stehende Teile fallen nach dem Druck auseinander.}}

::::
