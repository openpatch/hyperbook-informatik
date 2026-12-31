---
title: Rückblick
index: 4
permaid: ai-bestaerkend-rueckblick
scripts:
  - /wc/ki-q-lernen.js
---

# Rückblick

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

Du kannst jetzt erklären, wie ein Agent allein durch Belohnungen einen Weg findet. Hier wendest du alles zusammen an.

## Das kann ich jetzt

- [ ] Ich kann eine Aufgabe mit Zuständen, Aktionen und Belohnungen beschreiben. ([Zustand, Aktion, Belohnung](./01-zustand-aktion-belohnung))
- [ ] Ich kann die drei Arten des maschinellen Lernens nach Daten und Rückmeldung vergleichen. ([Zustand, Aktion, Belohnung](./01-zustand-aktion-belohnung))
- [ ] Ich kann einen Q-Wert mit der Aktualisierungsregel berechnen. ([Die Q-Tabelle](./02-die-q-tabelle))
- [ ] Ich kann erklären, wie sich die Belohnung rückwärts ausbreitet. ([Die Q-Tabelle](./02-die-q-tabelle))
- [ ] Ich kann die Wirkung von Lernrate, Abzinsung und Erkundungsrate erläutern. ([Ausprobieren oder Bewährtes nutzen](./03-ausprobieren-oder-bewaehrtes-nutzen))
- [ ] Ich kann erklären, warum ein Agent erkunden muss. ([Ausprobieren oder Bewährtes nutzen](./03-ausprobieren-oder-bewaehrtes-nutzen))

## Das Wichtigste auf einen Blick

| Begriff | Bedeutung |
| --- | --- |
| **Agent** | handelt und lernt |
| **Zustand** z | Lage, in der der Agent entscheidet |
| **Aktion** a | was der Agent tun kann |
| **Belohnung** r | Zahl nach jeder Aktion, auch negativ |
| **Episode** | Durchlauf vom Start bis zum Ende |
| **Q-Wert** Q(z, a) | geschätzte gesamte Belohnung ab hier |
| **Lernrate** α | Anteil, um den der alte Wert auf den Zielwert zurückt |
| **Abzinsung** γ | Gewicht späterer Belohnungen |
| **Erkundungsrate** ε | Wahrscheinlichkeit für eine zufällige Aktion |

:::snippet{#merken}
**Zielwert** = r + γ · (größter Wert im neuen Zustand), am Ende der Episode nur r.

**Neuer Wert** = alter Wert + α · (Zielwert − alter Wert)
:::

## Gemischte Aufgaben

### Basisaufgabe: Eine Tabelle weiterführen

:::snippet{#aufgabe}
In der Gitterwelt aus Lektion 1 (Ziel 3, Falle 7, Hindernis 5, Start 8) hat ein Agent schon etwas gelernt. Es gilt α = 0,5, γ = 0,9 und ε = 0,2.

| Zustand | hoch | rechts | runter | links |
| --- | --- | --- | --- | --- |
| Feld 6 | 7 | −5 | 0 | −0,5 |
| Feld 10 | 1 | −1 | −0,5 | 0 |

a) Die Figur steht auf Feld 10 und geht nach oben auf Feld 6. Berechne den neuen Wert.

b) Danach geht sie auf Feld 6 nach rechts. Berechne auch hier den neuen Wert.

c) Wie oft ist die Figur vermutlich schon von Feld 6 in die Falle gelaufen, wenn der Wert −5 beträgt? Begründe rechnerisch.

d) War der Schritt in b) Nutzen oder Erkunden? Wie wahrscheinlich war er?
:::

::::collapsible{title="Tipp 1: zu a)"}

Der größte Wert in der Zeile von Feld 6 ist 7. Freie Felder geben −1.

::::

::::collapsible{title="Tipp 2: zu b) und c)"}

Feld 7 ist die Falle. Der Zielwert ist einfach −10. Für c) beginnst du mit dem Wert 0.

::::

:::protect{password="ai-8-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zielwert: −1 + 0,9 · 7 = 5,3. Neuer Wert: 1 + 0,5 · (5,3 − 1) = **3,15**

b) Zielwert: −10. Neuer Wert: −5 + 0,5 · (−10 − (−5)) = **−7,5**

c) **Einmal**: 0 + 0,5 · (−10 − 0) = −5.

d) Erkunden, denn der größte Wert der Zeile gehört zu „hoch“. Wahrscheinlichkeit: 0,2 · 0,25 = **0,05**.

:::

### Standardaufgabe: Ein Fehler im Verfahren

:::snippet{#aufgabe}
Jemand hat die Methode `aktualisiere` so begonnen:

```java
double max = 0;
if (!pEnde) {
    max = groessterWert(pZustand);
}
```

Der Rest der Methode ist richtig.

a) Finde den Fehler.

b) Der Agent durchläuft im Flur aus Lektion 2 (Ziel auf Feld 3, α = 0,5, γ = 0,9) dreimal hintereinander die Episode „rechts, rechts, rechts“. Berechne die Werte für die Felder 0, 1 und 2. „Links“ wurde nie gewählt, der Wert dort ist 0.

c) Welche Idee des Q-Lernens geht durch den Fehler verloren?

d) Beschreibe einen Test, der den Fehler aufdeckt.
:::

::::collapsible{title="Tipp 1: Welche Zeile?"}

Lies in der Regel nach, aus welcher Zeile der größte Wert stammen muss: aus der von z oder aus der von z′?

::::

::::collapsible{title="Tipp 2: zu b)"}

Auf den Feldern 0 und 1 ist der größte Wert der eigenen Zeile immer 0, denn der Wert für „rechts“ wird dort negativ.

::::

:::protect{password="ai-8-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es wird der größte Wert des **alten** Zustands benutzt. Richtig ist `groessterWert(pNeuerZustand)`.

b)

| nach Episode | Feld 0 | Feld 1 | Feld 2 |
| --- | --- | --- | --- |
| 1 | −0,5 | −0,5 | 5 |
| 2 | −0,75 | −0,75 | 7,5 |
| 3 | −0,875 | −0,875 | 8,75 |

c) Die Belohnung wandert nicht mehr rückwärts. Nur das Feld direkt vor dem Ziel lernt etwas Nützliches.

d) Zuerst Q(2, rechts) durch einen Schritt ins Ziel auf 5 bringen. Dann einen Schritt von Feld 1 nach Feld 2 machen und prüfen, ob Q(1, rechts) = 1,75 ist. Mit dem Fehler kommt −0,5 heraus.

:::

### Knobelaufgabe: Die Figur kommt nie an

:::snippet{#challenge}
Auf Feld 2 liegt ein **Bonus** 💎. Er gibt 2, beendet die Episode aber nicht. Gedacht war er als Hilfe: „Die Figur soll über das Bonusfeld zum Ziel gehen.“

a) Sage voraus, was die Figur nach 1000 Episoden tut. Probiere es aus.

b) Erkläre das Verhalten mit den Q-Werten von Feld 2. Warum nähert sich der größte Wert der 20?

c) Bis zu welchem Bonus lohnt sich der Weg zum Ziel? Rechne zuerst, prüfe dann mit dem Feld *Belohnung Bonus*.

d) Der Bonus soll nur beim **ersten** Mal zählen. Was muss der Zustand dann zusätzlich enthalten?
:::

<ki-q-lernen id="ai-bestaerkend-rueckblick-bonus" welt="S.B.Z" bearbeitbar ansicht="schritt,episoden,tabelle,rechnung,verlauf,einstellungen" titel="Bonus auf dem Weg"></ki-q-lernen>

::::collapsible{title="Tipp zu b)"}

Was passiert, wenn die Figur auf Feld 2 „hoch“ wählt? Auf welchem Feld steht sie danach, und welche Belohnung gibt es dort? Setze dann den Fehler auf 0.

::::

:::protect{password="ai-8-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Sie geht zum Bonusfeld und läuft dort immer wieder gegen den Rand. Das Ziel erreicht sie höchstens beim Erkunden.

b) Wer auf Feld 2 „hoch“ oder „runter“ wählt, steht danach wieder auf Feld 2 und bekommt 2. Ändert sich nichts mehr, gilt x = 2 + 0,9 · x, also 0,1 · x = 2 und **x = 20**. Der Weg zum Ziel ist nur −1 + 0,9 · 10 = 8 wert.

c) Allgemein ist Stehenbleiben b / (1 − 0,9) = 10 · b wert. Der Weg zum Ziel lohnt sich, solange 10 · b < 8 gilt, also für **b < 0,8**. Bei genau 0,8 sind beide gleich gut.

d) Der Zustand muss auch enthalten, ob der Bonus schon eingesammelt ist, zum Beispiel „Feld 2, Bonus weg“. Damit verdoppelt sich die Zahl der Zeilen. Ohne diese Angabe kann der Agent beide Lagen nicht unterscheiden.

:::

:::snippet{#brain}
Die Q-Tabelle braucht eine Zeile für **jeden** Zustand. Bei 12 Feldern ist das leicht. Beim Schach gibt es viel zu viele Stellungen für eine Tabelle. Dann schätzt zum Beispiel ein [neuronales Netz](../04-neuronale-netze) die Werte.
:::

---

## Selbsttest

::::multievent{id="ai-bestaerkend-rueckblick-test"}

**1. Welche Rückmeldung bekommt ein Agent beim bestärkenden Lernen?**

{r1{!eine Belohnung für seine Aktion}}

{r1{das richtige Label}}

{r1{gar keine}}

{h{Vergleiche mit überwachtem und unüberwachtem Lernen.}}

{H{Richtig! Eine Bewertung, aber keine Musterlösung.}}

**2. Alter Wert 4, Belohnung −1, größter Wert danach 5, α = 0,2 und γ = 1. Der neue Wert ist {t{4}}.**

{h{Berechne zuerst den Zielwert: −1 + 1 · 5.}}

{H{Richtig! Der Zielwert ist auch 4, also ist der Fehler 0.}}

**3. Alter Wert 6, die Figur erreicht das Ziel (10), α = 0,5 und γ = 0,9. Der neue Wert ist {t{8}}.**

{h{Am Ende der Episode ist der Zielwert gleich der Belohnung.}}

{H{Richtig! 6 + 0,5 · (10 − 6) = 8.}}

**4. Welche Einstellung regelt was? Ordne zu.**

Schrittweite beim Verbessern: {S4{Lernrate}}

Gewicht späterer Belohnungen: {S4{Abzinsung}}

Anteil zufälliger Aktionen: {S4{Erkundungsrate}}

{h{α, γ und ε: Sieh in der Übersichtstabelle nach.}}

{H{Richtig zugeordnet!}}

**5. Eine Figur läuft endlos im Kreis und sammelt dabei Bonuspunkte. Woran liegt das?**

{r5{!Die Belohnungen passen nicht zu dem, was gemeint war.}}

{r5{Q-Lernen kann nur kurze Wege lernen.}}

{r5{Die Q-Tabelle hat zu viele Zeilen.}}

{h{Rechnet sich das Verhalten für die Figur?}}

{H{Richtig! Sie macht genau das, was sich nach den Belohnungen lohnt.}}

**6. Warum steht für das Ziel keine Zeile in der Q-Tabelle des Werkzeugs?**

{r6{!Dort wird keine Aktion mehr gewählt, die Episode ist zu Ende.}}

{r6{Das Ziel hat immer den Wert 10.}}

{r6{Das Ziel ist der Figur unbekannt.}}

{h{Was passiert nach dem Erreichen des Ziels?}}

{H{Richtig! Deshalb zählt der größte Wert danach als 0.}}

**7. Welche Aussagen über Q-Lernen stimmen?** (Mehrfachauswahl)

{c7{!Pro Schritt ändert sich höchstens ein Q-Wert.}}

{c7{!Ohne Erkunden kann der beste Weg unentdeckt bleiben.}}

{c7{Der Agent braucht vorher eine Karte der Welt.}}

{c7{Die Belohnung am Ziel ändert sofort alle Werte auf dem Weg.}}

{h{Denke an den Flur und an die zwei Ziele.}}

{H{Richtig! Der Agent lernt nur aus eigenen Schritten.}}

::::
