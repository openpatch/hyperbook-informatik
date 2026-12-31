---
title: Die Maschine sucht Gruppen
index: 2
permaid: ki-gruppen-automatisch
scripts:
  - /wc/ki-punktwolke.js
---

# Die Maschine sucht Gruppen

Du hast die Gruppen mit einem Blick gesehen. Eine Maschine hat keine Augen, sie kennt nur Zahlenpaare. Wie könnte sie trotzdem herausfinden, welche Punkte zusammengehören?

## Eine Idee mit Mittelpunkten

Stell dir vor, drei Eisverkäufer stellen ihre Wagen irgendwo auf den Strand. Alle Badegäste gehen zum nächsten Wagen. Abends schaut jeder Verkäufer, wo seine Kundschaft lag, und stellt sich am nächsten Tag genau in deren Mitte. Was passiert nach ein paar Tagen?

::::snippet{#definition}

**Gruppen finden mit Mittelpunkten**

1. Lege fest, **wie viele** Gruppen du suchst, und setze so viele Mittelpunkte zufällig.
2. **Zuordnen:** Jeder Punkt gehört zum nächsten Mittelpunkt.
3. **Verschieben:** Jeder Mittelpunkt wandert in die Mitte seiner Punkte.
4. Wiederhole 2 und 3, bis sich keine Zuordnung mehr ändert.

Dieses Verfahren heißt :t[k-Means]{#k-means}. Das k steht für die Anzahl der Gruppen.

::::

::::snippet{#aufgabe}

**Basisaufgabe: Schritt für Schritt**

Das Bild zeigt alle 15 Spielstände des Spielestudios, auch die acht aus der letzten Lektion. Die Kreuze sind die Mittelpunkte. Das Werkzeug nennt die Gruppen *Cluster* und die Mittelpunkte *Zentren*.

a) Drücke mehrmals auf *Nächster Schritt*. Sage vor jedem Schritt voraus, wohin sich die Kreuze bewegen oder welche Punkte die Farbe wechseln.

b) Woran erkennst du, dass das Verfahren fertig ist?

c) Starte fünfmal neu und lass das Verfahren jedes Mal *Bis zum Ende* laufen. Kommt immer dieselbe Einteilung heraus?

::::

<ki-punktwolke id="ki-gruppen-automatisch-spiel" modus="kmeans" k="3" punkte="48,6;44,9;51,4;46,12;41,5;8,47;12,43;5,50;10,39;14,49;13,11;9,15;17,14;11,7;16,18" x-min="0" x-max="60" y-min="0" y-max="60" x-label="kämpfen (min je Stunde)" y-label="bauen (min je Stunde)"></ki-punktwolke>

:::::collapsible{title="Tipp 1: Was passiert als Nächstes?"}

Unter dem Bild steht, welcher Schritt folgt: *zuordnen* oder *verschieben*.

:::::

:::::collapsible{title="Tipp 2: zu c)"}

Achte auf Fälle, in denen zwei Kreuze in derselben Punktgruppe starten.

:::::

::::protect{password="ki-4-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Beim Zuordnen wechselt kein Punkt mehr die Gruppe. Das Werkzeug meldet dann „fertig“.

c) Nein. In etwa zwei von drei Fällen findet es die drei Gruppen mit je fünf Punkten. Starten zwei Kreuze in derselben Gruppe, wird diese manchmal geteilt, und die beiden anderen Gruppen werden zusammengefasst. Das Ergebnis hängt also vom zufälligen Anfang ab. Man lässt das Verfahren deshalb mehrmals laufen und nimmt die Einteilung, bei der die Punkte am dichtesten um ihre Mittelpunkte liegen.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Wie viele Gruppen?**

a) Stelle die Anzahl auf 2 und lass das Verfahren mehrmals laufen. Welche Gruppen verschmelzen?

b) Stelle die Anzahl auf 4. Was passiert mit den drei Gruppen?

c) Wer hat entschieden, wie viele Gruppen es gibt: die Maschine oder du? Woran könnte man eine passende Anzahl erkennen?

d) Schreibe für das Spielestudio einen kurzen Bericht: Welche drei Gruppen gibt es, was haben sie gemeinsam, was weiß man **nicht** über sie?

::textinput{id="ki-gruppen-automatisch-bericht" placeholder="Gruppe 1 …" height="150px"}

::::

:::::collapsible{title="Tipp zu c)"}

Vergleiche, wie weit die Punkte von ihrem Kreuz entfernt sind, bei 2, 3 und 4 Gruppen.

:::::

::::protect{password="ki-4-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Meistens kommt die Gruppe unten links zu einer der beiden anderen. Zu welcher, hängt vom Start ab.

b) Mindestens eine der drei Gruppen wird geteilt, obwohl es dort keine Lücke gibt.

c) Du. Das Verfahren findet immer genau so viele Gruppen, wie man verlangt, ob es sinnvoll ist oder nicht. Eine Anzahl passt gut, wenn die Punkte nah bei ihrem Mittelpunkt liegen und zwischen den Gruppen deutliche Lücken bleiben.

d) Zum Beispiel: „Fünf Spielstände mit viel Kampf (41 bis 51 min) und wenig Bauen. Fünf mit viel Bauen (39 bis 50 min) und wenig Kampf. Fünf, die beides wenig tun. Was die dritte Gruppe stattdessen tut, haben wir nicht gemessen. Außerdem sind 15 Spielstände zu wenige, um auf alle Spielenden zu schließen.“

::::

::::snippet{#merken}

Beim :t[unüberwachten Lernen]{#unueberwachtes-lernen} bekommt die Maschine nur Merkmale, **keine richtigen Antworten**. Sie sucht selbst nach Gruppen oder Auffälligkeiten. Das ist **Weg B** aus Kapitel 1.

Ob die Gruppen etwas bedeuten, entscheidet nicht die Maschine. Das müssen Menschen **deuten**.

::::

::::snippet{#aufgabe}

**Überwacht oder unüberwacht?** Begründe jeweils mit dem Wort *Label*.

a) Ein Musikdienst fasst Lieder mit ähnlichem Klang zu Gruppen zusammen, ohne vorher Musikrichtungen festzulegen.

b) Ein System lernt aus Fotos, die mit „reif“ oder „unreif“ beschriftet sind.

c) Eine Bank sucht nach Überweisungen, die ganz anders aussehen als alle übrigen.

::::

::::protect{password="ki-4-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Unüberwacht.** Die Lieder haben kein Label.

b) **Überwacht.** „Reif“ und „unreif“ sind die Labels.

c) **Unüberwacht.** Niemand hat vorher markiert, welche Überweisungen verdächtig sind. Das System sucht Punkte, die weit von allen Gruppen entfernt liegen.

::::

::::snippet{#challenge}

**Knobelaufgabe: Der Trick mit den Einheiten**

Miss *kämpfen* in Sekunden statt in Minuten. Aus 48 wird 2880, das Bauen bleibt in Minuten.

a) Wie verändern sich die Abstände zwischen den Punkten? Rechne ein Beispiel.

b) Welches Merkmal bestimmt jetzt fast allein, welche Punkte „ähnlich“ sind?

c) Was sollte man deshalb vor der Clusterbildung mit den Merkmalen tun?

::::

::::protect{password="ki-4-2-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Spielstände A (48 | 6) und B (44 | 9) unterscheiden sich um 4 min beim Kämpfen und 3 min beim Bauen. In Sekunden sind es beim Kämpfen 240. Der Unterschied beim Bauen fällt mit 3 kaum noch auf.

b) Das Kämpfen. Es hat die viel größeren Zahlen, obwohl sich am Spiel nichts geändert hat.

c) Man bringt alle Merkmale auf vergleichbare Größen, zum Beispiel auf Werte zwischen 0 und 1. Das heißt **Normieren**. Das Trainingslabor aus Kapitel 3 macht etwas Ähnliches von selbst.

::::

::::snippet{#brain}

Im Lernpfad für die Qualifikationsphase setzt du [k-Means](/oberstufe/ai/03-unueberwachtes-lernen/01-clusterbildung-mit-k-means) in Java um.

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A), hier: unüberwachtes Lernen -->

---

## Selbsttest

::::multievent

**1. Was passiert beim Schritt „Zuordnen“?**

{r1{Jeder Mittelpunkt wandert in die Mitte.}}

{r1{Jeder Punkt bekommt einen Namen.}}

{r1{!Jeder Punkt wird dem nächsten Mittelpunkt zugeteilt.}}

{h{Denke an die Badegäste.}}

{H{Richtig.}}

**2. Wann ist das Verfahren fertig?**

{r2{wenn alle Labels stimmen}}

{r2{!wenn sich keine Zuordnung mehr ändert}}

{r2{wenn alle Punkte in einer Gruppe sind}}

{h{Beobachte die Farben der Punkte.}}

{H{Richtig.}}

**3. Wer legt die Anzahl der Gruppen fest?**

{r3{!der Mensch, der das Verfahren benutzt}}

{r3{die Testdaten}}

{r3{das Verfahren von selbst}}

{h{Welchen Regler hast du verstellt?}}

{H{Richtig.}}

**4. Was stimmt für unüberwachtes Lernen? (Mehrfachauswahl)**

{c4{!Es braucht keine Labels.}}

{c4{Es bekommt Belohnungen.}}

{c4{Es findet immer die eine richtige Einteilung.}}

{c4{!Die Ergebnisse müssen gedeutet werden.}}

{h{Erinnere dich an die fünf Neustarts.}}

{H{Richtig.}}

**5. Warum startet man das Verfahren mehrmals?**

{r5{Es wird mit jedem Start schneller.}}

{r5{Beim ersten Mal ist es immer falsch.}}

{r5{!Das Ergebnis hängt von den zufälligen Startpunkten ab.}}

{h{Was passiert, wenn zwei Kreuze nebeneinander starten?}}

{H{Richtig.}}

**6. Ein Händler gruppiert Kundschaft nach Einkäufen. Eine Gruppe nennt er „Sparfüchse“. Was ist das?**

{r6{ein Label aus den Trainingsdaten}}

{r6{!eine Deutung durch Menschen}}

{r6{ein Messwert}}

{h{Hat das Verfahren diesen Namen gekannt?}}

{H{Richtig. Solche Namen können auch falsch oder ungerecht sein.}}

::::
