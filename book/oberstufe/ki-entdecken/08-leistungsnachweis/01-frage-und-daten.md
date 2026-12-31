---
title: Frage und Daten
index: 1
permaid: ki-gkl-frage-daten
---

# Frage und Daten

„Ich trainiere mal ein Modell“ ist noch kein Plan. Ein gutes Projekt beginnt mit einer Frage, die sich mit Daten beantworten lässt. Welche passt zu dir?

## Den Rahmen klären

::::snippet{#aufgabe}

**Checkliste für das Gespräch mit deiner Lehrkraft**

- [ ] Arbeite ich allein oder zu zweit?
- [ ] Welchen Datensatz darf ich benutzen? Darf ich eigene Daten erheben?
- [ ] Bis wann gebe ich was ab, und wann stelle ich vor?
- [ ] Wie lang sollen Dokumentation und Vortrag sein?
- [ ] Welche Hilfsmittel sind erlaubt, und wie gebe ich sie an?
- [ ] Wonach wird bewertet?

::textinput{id="ki-gkl-frage-daten-rahmen" placeholder="Notizen zu Terminen, Umfang und Kriterien" height="130px"}

::::

## Woran erkennt man einen guten Datensatz?

::::snippet{#merken}

Ein Datensatz eignet sich, wenn

- es eine **klare Klasse** gibt, die vorhergesagt werden soll,
- jedes Beispiel mindestens **zwei Merkmale** hat, die Zahlen sind,
- es genug Beispiele gibt, als Faustregel mindestens etwa **20 je Klasse**,
- die Klassen ungefähr **gleich oft** vorkommen,
- alle wichtigen Fälle vertreten sind,
- **keine personenbezogenen Daten** darin stecken und du sagen kannst, woher er kommt.

::::

::::snippet{#aufgabe}

**Basisaufgabe: Drei Datensätze prüfen**

Welcher Datensatz eignet sich? Prüfe mit der Liste.

1. 60 Papierflieger mit Flügelbreite, Gewicht und der Angabe „fliegt weit“ oder „fliegt kurz“
2. 12 Fotos von Hunden und Katzen
3. 300 Zeilen mit Namen, Adresse und Einkaufssumme aus einem gefundenen Ausdruck

::::

:::::collapsible{title="Tipp"}

Geh die Liste Punkt für Punkt durch. Ein einziger schwerer Mangel genügt, um einen Datensatz abzulehnen.

:::::

::::protect{password="ki-8-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. **Geeignet.** Zahlen als Merkmale, zwei klare Klassen, genug Beispiele. Zu prüfen ist noch, ob beide Klassen etwa gleich oft vorkommen.
2. **Ungeeignet** für das Trainingslabor: viel zu wenige Beispiele, und Fotos sind keine einzelnen Zahlenmerkmale.
3. **Nicht erlaubt.** Es sind personenbezogene Daten Fremder. Außerdem fehlt eine Klasse, die man vorhersagen könnte.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Deine Fragestellung**

Formuliere deine Frage nach diesem Muster:

> *Kann ein Modell aus … (Merkmale) vorhersagen, ob … (Klasse), und welche … (Merkmale, Einstellungen) sind dafür wichtig?*

Notiere dazu drei Vermutungen, die du mit Versuchen prüfen kannst.

::textinput{id="ki-gkl-frage-daten-frage" placeholder="Meine Frage: … Vermutung 1: … Vermutung 2: … Vermutung 3: …" height="180px"}

::::

:::::collapsible{title="Tipp 1: Welche Daten gibt es?"}

Im Trainingslabor der nächsten Lektion findest du einen neuen Datensatz zu Papierfliegern und die Datensätze aus Kapitel 3. Du kannst dort auch eigene Daten eingeben.

:::::

:::::collapsible{title="Tipp 2: Beispiele für Vermutungen"}

„Das Gewicht ist wichtiger als die Rumpflänge.“ – „Ohne Zwischenschicht wird das Testergebnis nicht gut.“ – „Mit allen Merkmalen wird das Modell besser als mit zwei.“

:::::

::::protect{password="ki-8-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Beispiel zu den Papierfliegern:

**Frage:** Kann ein Modell aus Flügelbreite, Rumpflänge, Gewicht und Abwurfhöhe vorhersagen, ob ein Papierflieger weit fliegt, und welche Merkmale sind dafür wichtig?

**Vermutungen:** (1) Zwei der vier Merkmale genügen. (2) Es gibt eine mittlere, günstige Flügelbreite, deshalb reicht eine gerade Grenze nicht. (3) Ein sehr großes Netz ist im Training besser, im Test aber nicht.

Eine gute Vermutung lässt sich durch einen Versuch **widerlegen**. „Das Modell wird irgendwie gut“ ist keine.

::::

::::snippet{#challenge}

**Knobelaufgabe: Eigene Daten erheben**

Plane eine Messreihe zu Gegenständen, zum Beispiel Papierflieger, Blätter, Münzen, Seifenblasen oder Kekse.

- Welche Merkmale misst du womit? Wie genau?
- Wie legst du die Klasse fest, sodass zwei Personen immer dieselbe wählen?
- Wie sorgst du dafür, dass alle wichtigen Fälle vorkommen?
- Was könnte deine Messung verfälschen?

Miss keine Menschen und benutze keine Daten über andere.

::::

---

## Selbsttest

::::multievent

**1. Welche Frage eignet sich am besten?**

{r1{!Kann ein Modell aus Länge und Breite vorhersagen, von welcher Baumart ein Blatt stammt?}}

{r1{Wie funktioniert die Welt?}}

{r1{Welches Blatt ist am schönsten?}}

{h{Gibt es Merkmale und eine klare Klasse?}}

{H{Richtig.}}

**2. Warum sollten die Klassen ungefähr gleich oft vorkommen?**

{r2{Sonst darf man keine Testdaten benutzen.}}

{r2{Sonst rechnet der Browser zu langsam.}}

{r2{!Sonst kann ein Modell hohe Trefferquoten erreichen, ohne die seltene Klasse zu erkennen.}}

{h{Was erreicht ein Modell, das immer die häufige Klasse nennt?}}

{H{Richtig.}}

**3. Welche Daten darfst du **nicht** verwenden?**

{r3{den erfundenen Datensatz aus dem Trainingslabor}}

{r3{selbst gemessene Blattlängen}}

{r3{!eine Liste mit Namen und Noten}}

{h{Es geht um Daten über andere Menschen.}}

{H{Richtig.}}

**4. Was macht eine gute Vermutung aus?**

{r4{Sie stimmt auf jeden Fall.}}

{r4{!Ein Versuch kann zeigen, dass sie falsch ist.}}

{r4{Sie ist möglichst allgemein formuliert.}}

{h{Was lernst du aus einem Versuch, dessen Ausgang schon feststeht?}}

{H{Richtig.}}

**5. Wer legt fest, wie dein Leistungsnachweis bewertet wird?**

{r5{dieser Lernpfad}}

{r5{!deine Lehrkraft}}

{r5{das Trainingslabor}}

{h{Sieh in den Kasten am Anfang des Kapitels.}}

{H{Richtig. Frag nach den Kriterien, bevor du beginnst.}}

::::
