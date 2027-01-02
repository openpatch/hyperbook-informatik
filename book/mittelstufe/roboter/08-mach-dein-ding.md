---
title: Mach dein Ding
index: 8
lang: de
permaid: roboter-mini-projekt
scripts:
  - /wc/smart-home-regeln.js
---

# Mach dein Ding

Drei Ideen, viele Wege. Such dir aus, was dich reizt.

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | eine Vorlage verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Mein Traumzimmer

- **Klein:** Schreibe drei Regeln für ein Zimmer, in dem du dich wohlfühlst.
- **Mittel:** Fünf Regeln ohne Konflikt, die an einem Wintertag Energie sparen. Vergleiche die Heizstunden mit denen einer anderen Person.
- **Groß:** Baue ein Modell aus einem Schuhkarton und lass den EV3 eine der Regeln wirklich ausführen, etwa indem er mit dem mittleren Motor einen Rollladen bewegt.

<smart-home-regeln id="roboter-mini-projekt-zimmer" titel="Mein Traumzimmer" regeln="Uhrzeit = 7 -> Rollladen = auf"></smart-home-regeln>

## Idee 2: Ein Parcours für andere

- **Klein:** Klebe eine Strecke mit Linie und zwei Farbfeldern. Schreibe Regeln dazu, was der Roboter bei jeder Farbe tun soll.
- **Mittel:** Ein Parcours mit drei Stationen und einer Punkteliste. Löse ihn selbst einmal.
- **Groß:** Veranstalte ein Rennen. Jede Gruppe bekommt dieselbe Zeit und dieselben drei Probefahrten.

::codebude{type="ev3" project="02-steuern/linie" id=@parcours height="640px" dock="Start für deinen Parcours"}

## Idee 3: Ein Helfer für jemanden

Entwirf ein Gerät für eine Person, die etwas nicht oder nur schwer kann, zum Beispiel sehen, hören oder greifen.

- **Klein:** Eine Skizze mit Sensoren, Aktoren und zwei Wenn-dann-Sätzen.
- **Mittel:** Ein Modell aus Pappe oder LEGO mit einem Programm für die wichtigste Funktion.
- **Groß:** Sprich mit jemandem, für den das Gerät nützlich wäre, wenn diese Person das möchte. Verbessere deinen Entwurf nach dem Gespräch.

## Planen

**Was entsteht, und für wen?**

::textinput{id="roboter-mini-projekt-ziel" placeholder="Ein … für …" height="80px"}

**Was brauche ich dafür?**

::textinput{id="roboter-mini-projekt-material" placeholder="Sensoren, Aktoren, Material: …" height="100px"}

## Checkliste

- [ ] Ich habe klein angefangen und jeden Schritt getestet.
- [ ] Meine Schwellenwerte sind gemessen.
- [ ] Eine andere Person hat es ausprobiert, und ich habe danach etwas verbessert.
- [ ] Quellen und die Nutzung von KI sind angegeben.
