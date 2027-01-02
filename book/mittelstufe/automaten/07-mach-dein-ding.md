---
title: Mach dein Ding
index: 7
lang: de
permaid: zustaende-projekt
scripts:
  - /wc/zustands-automat.js
---

# Mach dein Ding

Fast alles, was reagiert, ist ein Automat: Haustiere aus Pixeln, Türen, Spiele, Geschichten. Bau einen, den es noch nicht gibt.

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | eine Vorlage verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Ein virtuelles Haustier

- **Klein:** Gib dem Tier unten neue Stimmungen oder Reaktionen.
- **Mittel:** Entwirf ein Tier mit mindestens fünf Zuständen, das auch krank werden und wieder gesund werden kann.
- **Groß:** Zeichne zu jedem Zustand ein Bild und führe das Tier als Theaterstück oder Trickfilm vor. Das Publikum ruft die Eingaben.

<zustands-automat id="zustaende-projekt-haustier" analyse max-zustaende="10" titel="Pixel, das Haustier" eingaben="füttern; spielen; Zeit" zustaende=">zufrieden@120,100; hungrig@470,100; müde@300,300" uebergaenge="zufrieden | füttern | zufrieden | rülpst ;; zufrieden | spielen | müde | hüpft ;; zufrieden | Zeit | hungrig | knurrt ;; hungrig | füttern | zufrieden | schmatzt ;; hungrig | spielen | hungrig | will nicht ;; hungrig | Zeit | hungrig | jammert ;; müde | füttern | müde | gähnt ;; müde | spielen | müde | schläft ein ;; müde | Zeit | zufrieden | streckt sich" bild="zufrieden=😺; hungrig=😿; müde=😴"></zustands-automat>

## Idee 2: Ein Textabenteuer

Jeder Ort ist ein Zustand, jeder Befehl eine Eingabe, jede Aktion ein Satz der Geschichte.

- **Klein:** Drei Orte, ein Schatz.
- **Mittel:** Sechs Orte mit einem guten und einem schlechten Ende.
- **Groß:** Ein Gegenstand, den man nur an einem Ort findet und an einem anderen braucht. Wie viele Zustände brauchst du dafür?

<zustands-automat id="zustaende-projekt-abenteuer" analyse max-zustaende="12" titel="Dein Abenteuer" eingaben="links; rechts; zurück" zustaende=">Eingang@120,90; Höhle@460,90" uebergaenge="Eingang | links | Höhle | Es tropft."></zustands-automat>

## Idee 3: Ein Schloss mit eigener Regel

- **Klein:** Verändere den Code des [Zahlenschlosses](./04-automaten-entwickeln).
- **Mittel:** Ein Schloss, das nach drei Fehlern für eine Weile sperrt.
- **Groß:** Ein Klopfcode. Baue das Schloss aus Pappe oder steuere damit einen Roboter.

<zustands-automat id="zustaende-projekt-eigenes" analyse max-zustaende="10" titel="Dein Schloss" eingaben="A; B; Zeit" zustaende=">zu@120,120"></zustands-automat>

## Planen

**Was ist es, und für wen?**

::textinput{id="zustaende-projekt-ziel" placeholder="Ein … für …" height="80px"}

**Eingaben, Aktionen, Zustände:**

::textinput{id="zustaende-projekt-plan" placeholder="Eingaben: … Aktionen: … Zustände: …" height="140px"}

## Checkliste

- [ ] Jeder Zustand hat für jede Eingabe eine Antwort.
- [ ] Die Namen der Zustände versteht man ohne Erklärung.
- [ ] Ich habe drei Testfolgen mit dem erwarteten Ergebnis aufgeschrieben.
- [ ] Eine andere Person hat es ausprobiert, und ich habe danach etwas verbessert.
