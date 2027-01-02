---
name: Gruppen finden
index: 4
lang: de
permaid: maschinen-gruppen
scripts:
  - /wc/ki-punktwolke.js
---

# Gruppen finden

Der erfundene Schreibwarenladen „Tintenfisch“ hat 18 Kundenkarten ausgewertet: Wie oft kommt jemand, und wie viel gibt er aus? Niemand hat gesagt, welche „Sorten“ von Kunden es gibt. Findet die Maschine sie trotzdem?

## Für dieses Kapitel musst du …

- wissen, was ein Label ist ([Kapitel 2](../02-lernen-mit-beispielen))

## Hier lernst du …

- wie eine Maschine Gruppen ohne Vorgabe findet
- Gruppen zu deuten und sinnvoll zu benennen
- warum die Anzahl der Gruppen eine Entscheidung ist

::::snippet{#definition}
Beim :t[unüberwachten Lernen]{#unueberwachtes-lernen} gibt es keine Label. Das Verfahren sucht nach Ähnlichkeiten. Eine gefundene Gruppe heißt :t[Cluster]{#cluster}.
::::

::::snippet{#merken}
**So sucht das Verfahren k-Means:**

1. Lege fest, wie viele Gruppen es geben soll. Diese Zahl heißt **k**.
2. Setze k Mittelpunkte irgendwohin.
3. Ordne jeden Punkt dem **nächsten** Mittelpunkt zu.
4. Verschiebe jeden Mittelpunkt in die Mitte seiner Gruppe.
5. Wiederhole 3 und 4, bis sich nichts mehr ändert.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Schritt für Schritt**

a) **Erst mit dem Auge:** Wie viele Gruppen siehst du?

b) Führe das Verfahren schrittweise aus. Beobachte, wie die Mittelpunkte wandern.

c) Wie viele Schritte dauert es, bis sich nichts mehr ändert?
::::

<ki-punktwolke id="maschinen-gruppen-kunden" modus="kmeans" k="3" bearbeitbar punkte="2,45,Kunde;3,52,Kunde;1,38,Kunde;2,60,Kunde;3,41,Kunde;4,55,Kunde;12,6,Kunde;14,4,Kunde;11,8,Kunde;13,5,Kunde;15,7,Kunde;12,9,Kunde;6,20,Kunde;7,24,Kunde;5,17,Kunde;8,21,Kunde;5,23,Kunde;7,18,Kunde" x-label="Besuche pro Monat" y-label="Ausgabe je Besuch (€)" x-min="0" x-max="18" y-min="0" y-max="70"></ki-punktwolke>

::::snippet{#aufgabe}
**Standardaufgabe: Gruppen deuten**

a) Beschreibe jede der drei Gruppen mit ihren Zahlen und gib ihr einen Namen.

b) Der Laden möchte jeder Gruppe ein passendes Angebot machen. Schlage je eines vor.

c) Stelle k auf 2 und auf 4. Welche Einteilung ist „richtig“?

d) Die Maschine hat die Gruppen gefunden. Wer hat ihnen eine **Bedeutung** gegeben?
::::

::textinput{id="maschinen-gruppen-deuten" placeholder="Gruppe 1: … Gruppe 2: … Gruppe 3: …" height="180px"}

::::protect{password="maschine-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel: „Großeinkäufer“ (1 bis 4 Besuche, 38 bis 60 €), „Stammkunden für Kleinigkeiten“ (11 bis 15 Besuche, 4 bis 9 €), „Mittlere“ (5 bis 8 Besuche, 17 bis 24 €).

b) Zum Beispiel: Lieferung für Großeinkäufer, Stempelkarte für häufige Besuche, Set-Angebote für die mittlere Gruppe.

c) Es gibt keine richtige Anzahl. Mit k = 2 bleiben meist die Großeinkäufer für sich, und die beiden anderen Gruppen verschmelzen. Mit k = 4 wird eine Gruppe geteilt, ohne dass man etwas Neues erfährt. Sinnvoll ist, was dem Laden hilft.

d) Du. Das Verfahren kennt nur Abstände zwischen Zahlen.

::::

::::snippet{#challenge}
**Knobelaufgabe: Der Ausreißer**

a) Füge einen Kunden hinzu, der 16-mal im Monat kommt und jedes Mal 65 € ausgibt. Was passiert mit den Gruppen?

b) Starte mehrmals neu. Kommt immer dasselbe heraus? Woran könnte das liegen?

c) Ein Kunde landet in der Gruppe „Großeinkäufer“ und bekommt keine Rabatte mehr, weil „der sowieso kauft“. Beurteile das. Welche Daten hatte er dafür freigegeben?
::::

::::protect{password="maschine-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Ausreißer zieht einen Mittelpunkt zu sich, oder er bildet eine eigene Gruppe, und zwei andere verschmelzen.

b) Nicht unbedingt. Das Ergebnis kann vom Startplatz der Mittelpunkte abhängen.

c) Der Kunde wird wegen eines Musters benachteiligt, ohne es zu wissen. Er hatte die Karte wohl wegen der Rabatte. Fair wäre, den Zweck offenzulegen und die Auswertung ablehnen zu können.

::::

---

## Selbsttest

::::multievent

**1. Was fehlt beim unüberwachten Lernen?**

{r1{!die Label}}

{r1{die Daten}}

{r1{das Verfahren}}

{H{Richtig.}}

**2. Was bedeutet k bei k-Means?**

{r2{die Anzahl der Schritte}}

{r2{!die Anzahl der Gruppen}}

{r2{die Anzahl der Kunden}}

{H{Richtig.}}

**3. Zu welchem Mittelpunkt gehört ein Punkt?**

{r3{zum ersten}}

{r3{!zum nächsten}}

{r3{zum größten}}

{H{Richtig.}}

**4. Wer entscheidet, was eine Gruppe bedeutet?**

{r4{!ein Mensch}}

{r4{das Verfahren}}

{H{Richtig.}}

::::
