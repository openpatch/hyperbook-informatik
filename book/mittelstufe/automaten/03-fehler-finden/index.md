---
name: Fehler finden
index: 3
lang: de
permaid: zustaende-fehler
scripts:
  - /wc/zustands-automat.js
---

# Fehler finden

Ein Aufzug, der im dritten Stock stehen bleibt und auf nichts mehr reagiert. Eine Ampel, die für alle grün zeigt. Oft ist nicht die Technik schuld, sondern der Plan.

## Für dieses Kapitel musst du …

- Eingabefolgen im Diagramm verfolgen können ([Kapitel 2](../02-diagramme-lesen))

## Hier lernst du …

- vier typische Fehler zu erkennen
- Testfolgen so zu wählen, dass sie Fehler aufdecken

::::snippet{#definition}
Vier typische Fehler in Automaten:

- **Fehlender Übergang:** Für eine Eingabe ist nichts festgelegt.
- **Sackgasse:** Aus einem Zustand führt kein Weg mehr heraus.
- **Unerreichbarer Zustand:** Vom Start aus kommt man nie dorthin.
- **Falscher Übergang:** Alles ist festgelegt, aber das Gerät tut das Falsche.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Die Garage**

Das Garagentor hat einen Taster, einen Sensor „oben“ und einen Sensor „unten“.

a) Suche im Diagramm: Welcher Zustand ist eine **Sackgasse**? Gibt es einen **unerreichbaren** Zustand?

b) Öffne danach „Auf Lücken untersuchen“ und vergleiche.

c) Repariere das Tor: Steht es ganz offen, soll es mit dem Taster zufahren.
::::

<zustands-automat id="zustaende-fehler-garage" analyse titel="Das Garagentor" eingaben="Taster; oben; unten" zustaende=">zu@110,130; fährt hoch@320,130; offen@530,130; fährt runter@110,340; steht@430,340" uebergaenge="zu | Taster | fährt hoch ;; zu | oben | zu ;; zu | unten | zu ;; fährt hoch | Taster | steht ;; fährt hoch | oben | offen ;; fährt hoch | unten | fährt hoch ;; offen | Taster | offen ;; offen | oben | offen ;; offen | unten | offen ;; fährt runter | Taster | steht ;; fährt runter | oben | fährt runter ;; fährt runter | unten | zu ;; steht | Taster | fährt runter ;; steht | oben | steht ;; steht | unten | steht" tests="Taster, oben => offen ;; Taster, oben, Taster => fährt runter ;; Taster, oben, Taster, unten => zu ;; Taster, Taster, Taster => fährt runter ;; Taster, Taster, Taster, unten => zu"></zustands-automat>

::::collapsible{title="Tipp zu a)"}

Gehe jeden Zustand durch und frage: Führt mindestens ein Pfeil **hinaus**? Und kommt man vom Start aus **hinein**?

::::

::::protect{password="zustand-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Sackgasse ist **offen**: Alle Pfeile führen dorthin zurück. Unerreichbar ist keiner: „fährt runter“ erreicht man über „steht“: Taster, Taster, Taster.

c) In der Zeile „offen“ führt der Taster jetzt zu „fährt runter“.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Der gemeine Fehler**

Hier ist kein Übergang vergessen, und es gibt keine Sackgasse. Trotzdem ist die Waschmaschine gefährlich.

**So soll sie sein:** „Start“ beginnt das Waschen nur bei geschlossener Tür. Während des Waschens darf sich die Tür **nicht** öffnen lassen.

a) Überlege dir drei Eingabefolgen, mit denen du die Regeln prüfst. Notiere zu jeder das **erwartete** Ergebnis.

b) Finde den Fehler durch Ausprobieren.

c) Repariere ihn und führe die Tests aus.
::::

<zustands-automat id="zustaende-fehler-waschmaschine" analyse titel="Die Waschmaschine" eingaben="Tür; Start; Zeit" zustaende=">Tür offen@110,150; bereit@330,60; wäscht@530,200" uebergaenge="Tür offen | Tür | bereit ;; Tür offen | Start | Tür offen ;; Tür offen | Zeit | Tür offen ;; bereit | Tür | Tür offen ;; bereit | Start | wäscht ;; bereit | Zeit | bereit ;; wäscht | Tür | Tür offen ;; wäscht | Start | wäscht ;; wäscht | Zeit | bereit" tests="Tür, Start => wäscht ;; Start => Tür offen ;; Tür, Start, Tür => wäscht ;; Tür, Start, Zeit, Tür => Tür offen"></zustands-automat>

::textinput{id="zustaende-fehler-testfolgen" placeholder="1. … → erwartet: …" height="120px"}

::::collapsible{title="Tipp zu a)"}

Teste nicht nur, was funktionieren soll, sondern auch, was **verboten** ist.

::::

::::protect{password="zustand-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Die Folge „Tür, Start, Tür“ endet in „Tür offen“: Die Maschine lässt sich mitten im Waschen öffnen. In der Zeile „wäscht“ muss „Tür“ zu „wäscht“ zurückführen.

Die Untersuchung auf Lücken findet diesen Fehler nicht. Sie weiß nicht, was das Gerät **soll**.

::::

::::snippet{#merken}
Ein Programm kann prüfen, ob ein Automat **vollständig** ist. Ob er **richtig** ist, zeigen nur Tests, die ein Mensch aus der Beschreibung ableitet.
::::

::::snippet{#challenge}
**Knobelaufgabe: Sabotage**

Baue in die reparierte Waschmaschine einen neuen Fehler ein, den die vier Tests **nicht** bemerken. Lass eine andere Person den Fehler suchen. Schreibt zusammen einen fünften Test, der ihn findet.
::::

::::protect{password="zustand-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Beispiel: In „bereit“ führt „Zeit“ zu „wäscht“. Die Maschine beginnt dann von selbst. Kein vorhandener Test benutzt „Zeit“ in „bereit“. Der neue Test „Tür, Zeit → bereit“ deckt den Fehler auf.

::::

---

## Selbsttest

::::multievent

**1. Was ist eine Sackgasse?**

{r1{!ein Zustand, aus dem kein Weg herausführt}}

{r1{ein Zustand, in den kein Weg hineinführt}}

{r1{ein fehlender Startzustand}}

{H{Richtig.}}

**2. Welcher Fehler lässt sich nicht automatisch finden?**

{r2{Ein Zustand ist unerreichbar.}}

{r2{!Ein Übergang führt zum falschen Zustand.}}

{r2{Ein Übergang fehlt.}}

{H{Richtig.}}

**3. Woher kommen gute Tests?**

{r3{!aus der Beschreibung, was das Gerät tun soll}}

{r3{aus dem fertigen Diagramm}}

{r3{aus dem Zufall}}

{H{Richtig.}}

**4. Alle Tests sind bestanden. Ist der Automat sicher fehlerfrei?**

{r4{!Nein, es könnte ein Test fehlen.}}

{r4{Ja, immer.}}

{H{Richtig.}}

::::
