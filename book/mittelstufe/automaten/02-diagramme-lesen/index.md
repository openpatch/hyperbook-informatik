---
name: Diagramme lesen
index: 2
lang: de
permaid: zustaende-lesen
scripts:
  - /wc/zustands-automat.js
---

# Diagramme lesen

Ein Technikteam bekommt den Plan eines fremden Geräts. Niemand hat es je gesehen. Trotzdem kann das Team genau sagen, was es tun wird. Das lernst du jetzt.

## Für dieses Kapitel musst du …

- Zustand, Eingabe, Übergang und Aktion unterscheiden ([Kapitel 1](../01-zustaende))

## Hier lernst du …

- Eingabefolgen im Diagramm zu verfolgen
- Diagramm und Tabelle ineinander zu übersetzen
- aus einem Diagramm auf den Zweck des Geräts zu schließen

## Eine Ampel für Autos

::::snippet{#aufgabe}
**Basisaufgabe: Mit dem Finger verfolgen**

Beginne bei „grün“. Verfolge die Pfeile mit dem Finger, **bevor** du klickst.

a) Taste, Zeit, Zeit, Zeit

b) Zeit, Zeit, Taste

c) Taste, Taste, Zeit

Notiere jeweils den letzten Zustand. Prüfe danach mit den Knöpfen.
::::

::textinput{id="zustaende-lesen-basis" placeholder="a) … b) … c) …" height="80px"}

<zustands-automat id="zustaende-lesen-ampel" fest titel="Ampel an einem Fußgängerüberweg" eingaben="Taste; Zeit" zustaende=">grün@120,100; gelb@470,100; rot@470,310; rot-gelb@120,310" uebergaenge="grün | Taste | gelb ;; grün | Zeit | grün ;; gelb | Zeit | rot ;; gelb | Taste | gelb ;; rot | Zeit | rot-gelb ;; rot | Taste | rot ;; rot-gelb | Zeit | grün ;; rot-gelb | Taste | rot-gelb" bild="grün=ampel:grün; gelb=ampel:gelb; rot=ampel:rot; rot-gelb=ampel:rot+gelb"></zustands-automat>

::::collapsible{title="Tipp"}

Schreibe nach jeder Eingabe den neuen Zustand auf: grün –Taste→ gelb –Zeit→ …

::::

::::protect{password="zustand-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) grün → gelb → rot → rot-gelb → **grün**

b) grün → grün → grün → **gelb**

c) grün → gelb → gelb → **rot**. Der zweite Tastendruck ändert nichts.

::::

## Diagramm und Tabelle

::::snippet{#merken}
Jedes Diagramm lässt sich als **Tabelle** schreiben: eine Zeile je Zustand, eine Spalte je Eingabe. Im Feld stehen der nächste Zustand und die Aktion. Das Diagramm zeigt gut den **Ablauf**, die Tabelle zeigt gut, ob **etwas fehlt**.
::::

::::snippet{#aufgabe}
**Standardaufgabe: Das unbekannte Gerät**

Von einem Gerät ist nur diese Tabelle erhalten:

| Zustand | bei K | bei T |
| --- | --- | --- |
| → A | B / „bitte warten“ | A |
| B | B / „bitte warten“ | C / öffnen |
| C | C | A / schließen |

a) Zeichne das Diagramm auf Papier.

b) Welche Aktionen entstehen bei der Folge K, T, T, K, K, T?

c) K steht für „Klingel“, T für „Zeit vergangen“. Was könnte das für ein Gerät sein? Gib den Zuständen sinnvolle Namen.

d) Baue es nach und prüfe b).
::::

<zustands-automat id="zustaende-lesen-unbekannt" titel="Das unbekannte Gerät" eingaben="K; T" aktionen="bitte warten; öffnen; schließen" zustaende=">A@120,140; B@330,60; C@520,200" tests="K, T, T, K, K, T => ! bitte warten, öffnen, schließen, bitte warten, bitte warten, öffnen ;; T => A ;; K, T, K => C"></zustands-automat>

::::collapsible{title="Tipp zu b)"}

Weg: A –K→ B –T→ C –T→ A –K→ B –K→ B –T→ C. Schreibe an jeden Pfeil die Aktion.

::::

::::protect{password="zustand-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) bitte warten, öffnen, schließen, bitte warten, bitte warten, öffnen

c) Zum Beispiel eine automatische Tür mit Klingel: A = „zu“, B = „wartet“, C = „offen“.

| Zustand | K | T |
| --- | --- | --- |
| → A | B / bitte warten | A |
| B | B / bitte warten | C / öffnen |
| C | C | A / schließen |

::::

::::snippet{#challenge}
**Knobelaufgabe: Rückwärts denken**

Der Automat unten gehört zu einem Kaugummiautomaten für 30 Cent. Er nimmt 10-Cent- und 20-Cent-Münzen.

a) Finde **alle** Münzfolgen, die vom Start aus zum ersten Kaugummi führen.

b) Bei manchen dieser Folgen verliert der Kunde Geld. Bei welchen?

c) Ändere **eine** Aktion so, dass der Automat fair ist. Was müsste das Gerät dafür zusätzlich können?
::::

<zustands-automat id="zustaende-lesen-kaugummi" fest titel="Kaugummi für 30 Cent" eingaben="10 ct; 20 ct" zustaende=">0 ct@110,220; 10 ct@310,80; 20 ct@510,220" uebergaenge="0 ct | 10 ct | 10 ct ;; 0 ct | 20 ct | 20 ct ;; 10 ct | 10 ct | 20 ct ;; 10 ct | 20 ct | 0 ct | Kaugummi ;; 20 ct | 10 ct | 0 ct | Kaugummi ;; 20 ct | 20 ct | 0 ct | Kaugummi"></zustands-automat>

::::protect{password="zustand-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 10+20, 20+10, 20+20, 10+10+10, 10+10+20.

b) Bei 20+20 und bei 10+10+20: Bezahlt werden 40 Cent, es gibt aber nur einen Kaugummi.

c) Im Zustand „20 ct“ bekommt der Übergang für die Eingabe „20 ct“ die Aktion „Kaugummi und 10 ct zurück“. Das Gerät braucht dafür einen Vorrat an Wechselgeld.

::::

---

## Selbsttest

::::multievent

**1. Ein Pfeil geht von A nach A. Was bedeutet das?**

{r1{Der Automat startet neu.}}

{r1{Der Automat ist kaputt.}}

{r1{!Die Eingabe ändert den Zustand nicht.}}

{H{Richtig.}}

**2. Was sieht man in der Tabelle leichter als im Diagramm?**

{r2{wie schnell der Automat ist}}

{r2{!ob ein Übergang fehlt}}

{r2{wie der Automat aussieht}}

{H{Richtig.}}

**3. Die Ampel oben ist „rot“. Danach kommt zweimal „Zeit“. Welcher Zustand folgt?**

{r3{!grün}}

{r3{gelb}}

{r3{rot}}

{H{Richtig.}}

**4. Wie viele Zeilen hat die Tabelle eines Automaten mit 5 Zuständen und 2 Eingaben, ohne Kopfzeile? {z{5}}**

{H{Richtig.}}

::::
