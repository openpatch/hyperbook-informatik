---
name: Welche Lernart passt?
index: 6
lang: de
permaid: maschinen-lernart
scripts:
  - /wc/sortier-karten.js
---

# Welche Lernart passt?

Eine Klinik, ein Musikdienst und ein Autobauer fragen dich um Rat: „Wir wollen KI. Welche?“ Zeit für drei gute Fragen.

## Für dieses Kapitel musst du …

- die Kapitel [2](../02-lernen-mit-beispielen), [4](../04-gruppen-finden) und [5](../05-lernen-durch-belohnung) bearbeitet haben

## Hier lernst du …

- eine passende Lernart auszuwählen
- deine Wahl mit Daten und Ziel zu begründen

```mermaid
flowchart TD
    A{Gibt es Beispiele mit richtiger Antwort?} -- ja --> B[überwachtes Lernen]
    A -- nein --> C{Kann die Maschine ausprobieren und Punkte bekommen?}
    C -- ja --> D[bestärkendes Lernen]
    C -- nein --> E{Sollen ähnliche Dinge zusammengefasst werden?}
    E -- ja --> F[unüberwachtes Lernen]
    E -- nein --> G[Vielleicht braucht es gar kein maschinelles Lernen.]
```

::::snippet{#aufgabe}
**Basisaufgabe: Zuordnen**

Welche Lernart passt? Prüfe danach und lies die Begründungen.
::::

<sortier-karten id="maschinen-lernart-anwendungen" titel="Drei Lernarten" kategorien="überwacht|unüberwacht|bestärkend" karten="Hautbilder, von Ärztinnen als „harmlos“ oder „auffällig“ markiert, sollen eingeordnet werden. => überwacht => Es gibt zu jedem Bild ein Label. ;; Ein Museum will Besucher nach ihren Wegen in Gruppen einteilen, ohne vorher zu wissen, welche es gibt. => unüberwacht => Es gibt keine richtigen Antworten, nur Ähnlichkeiten. ;; Ein Programm lernt ein Computerspiel, indem es Punkte sammelt. => bestärkend ;; Aus alten Verkäufen mit bekanntem Preis soll der Preis eines Fahrrads geschätzt werden. => überwacht => Der bekannte Preis ist das Label. ;; Ein Greifarm übt, bis er Tassen sicher anhebt. => bestärkend => Jeder gelungene Griff ist eine Belohnung. ;; Tausende Zeitungsartikel sollen nach ähnlichen Themen sortiert werden. => unüberwacht ;; Handgeschriebene Ziffern mit bekannter Bedeutung sollen gelesen werden. => überwacht ;; Eine Kühlanlage findet durch Ausprobieren die sparsamste Einstellung. => bestärkend"></sortier-karten>

::::snippet{#aufgabe}
**Standardaufgabe: Beraten**

Wähle zwei Anfragen. Nenne jeweils **Lernart**, **benötigte Daten** und **ein Risiko**. Begründe.

1. Eine Försterin möchte auf Fotos kranke Bäume erkennen.
2. Ein Musikdienst möchte neue Stimmungs-Listen erstellen, ohne Vorgaben.
3. Ein Hersteller möchte, dass ein Laufroboter auf Eis nicht umfällt.
4. Eine Schule möchte vorhersagen, wer sitzen bleibt.
::::

::textinput{id="maschinen-lernart-beraten" placeholder="Anfrage …: …" height="180px"}

::::protect{password="maschine-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. Überwacht. Fotos mit dem Label „gesund“ oder „krank“. Risiko: Alle kranken Bäume wurden im Herbst fotografiert.
2. Unüberwacht. Eigenschaften der Lieder, etwa Tempo und Lautstärke. Risiko: Gruppen, die niemand sinnvoll deuten kann.
3. Bestärkend, zuerst in einer Simulation. Punkte für jede Sekunde ohne Sturz. Risiko: Er lernt, einfach stehen zu bleiben.
4. Überwacht, mit Daten früherer Jahrgänge. Risiko: Alte Benachteiligungen werden wiederholt, und die Vorhersage beeinflusst, wie man jemanden behandelt. Hier sollte man fragen, ob man das überhaupt tun soll.

::::

::::snippet{#challenge}
**Knobelaufgabe: Kombiniert**

Ein selbstfahrendes Auto braucht mehr als eine Lernart. Beschreibe für jede der drei Lernarten eine Teilaufgabe. Nenne auch eine Teilaufgabe, für die du feste Regeln verlangen würdest.
::::

::::protect{password="maschine-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Überwacht: Verkehrsschilder und Fußgänger erkennen. Unüberwacht: ungewöhnliche Fahrsituationen finden, die zu keiner bekannten Gruppe passen. Bestärkend: sanftes Einfädeln in der Simulation üben. Feste Regeln: „Bei Rot halten“ und „Bei Sensorausfall anhalten“, weil das immer gelten muss und überprüfbar sein soll.

::::

---

## Selbsttest

::::multievent

**1. Zu jedem Foto ist die Tierart bekannt. Welche Lernart passt?**

{r1{bestärkendes Lernen}}

{r1{unüberwachtes Lernen}}

{r1{!überwachtes Lernen}}

{H{Richtig.}}

**2. Ein Staubsauger lernt durch Punkte für saubere Fläche. Welche Lernart ist das?**

{r2{unüberwachtes Lernen}}

{r2{überwachtes Lernen}}

{r2{!bestärkendes Lernen}}

{H{Richtig.}}

**3. Welche Frage stellst du zuerst?**

{r3{Wie groß ist der Bildschirm?}}

{r3{!Gibt es Beispiele mit richtiger Antwort?}}

{H{Richtig.}}

**4. Kundendaten sollen ohne Vorgaben in Gruppen geteilt werden. Welche Lernart passt?**

{r4{bestärkendes Lernen}}

{r4{überwachtes Lernen}}

{r4{!unüberwachtes Lernen}}

{H{Richtig.}}

::::
