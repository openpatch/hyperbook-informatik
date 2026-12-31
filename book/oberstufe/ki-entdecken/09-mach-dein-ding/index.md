---
name: Mach dein Ding
index: 9
lang: de
permaid: ki-mach-dein-ding
scripts:
  - /wc/ki-entscheidungsbaum.js
  - /wc/ki-trainingslabor.js
  - /wc/ki-bigramm.js
---

# Mach dein Ding

Du hast Bäume gebaut, Netze trainiert und Texte erzeugt. Was würdest du damit anstellen, wenn niemand eine Aufgabe stellt?

:::alert{info}
**Freiwillig und ohne Note.** Niemand muss hier etwas abgeben. Such dir eine Idee aus, verändere sie oder nimm eine ganz eigene. Unfertige Projekte sind ausdrücklich erlaubt.
:::

## Wie groß soll es werden?

| Größe | Zeit | Zum Beispiel |
| --- | --- | --- |
| **klein** | etwa 1 Stunde | ein Startgerüst mit eigenen Inhalten füllen |
| **mittel** | 2 bis 3 Stunden | eigene Daten sammeln, testen und verbessern |
| **groß** | offen, gern zu zweit | mehrere Versuche, andere ausprobieren lassen, vorstellen |

## Erst planen

::::snippet{#aufgabe}

**Drei Fragen vor dem Start**

Für wen ist das? Wer soll es ausprobieren?

::textinput{id="ki-mach-dein-ding-fuer-wen" placeholder="Für … , weil …" height="80px"}

Was soll es können? Schreibe höchstens drei Dinge auf.

::textinput{id="ki-mach-dein-ding-was" placeholder="1. … 2. … 3. …" height="100px"}

Was lasse ich weg? So wirst du fertig.

::textinput{id="ki-mach-dein-ding-weglassen" placeholder="Erst einmal nicht dabei: …" height="80px"}

::::

::::snippet{#merken}

**Spielregeln**

- Keine personenbezogenen Daten anderer: keine Namen, Fotos, Nachrichten oder Messwerte von Menschen.
- Gib Quellen an, auch die Nutzung generativer KI.
- Das Projekt bleibt in deinem Browser. Nichts wird automatisch veröffentlicht.

::::

## Idee 1: Der Ratgeber

Baue einen Entscheidungsbaum, der bei einer kleinen Frage hilft: *Welches Brettspiel passt heute? Welches Buch nehme ich mit? Was koche ich?* Das Startgerüst ist ein Ratgeber für freie Abende. Unter *Eigene Daten eingeben* ersetzt du ihn durch deinen.

<ki-entscheidungsbaum id="ki-mach-dein-ding-ratgeber" namen automatik eigene-daten titel="Mein Ratgeber: Was mache ich heute Abend?" daten="Lage,Zeit (min),Leute,Müde,Vorschlag;Freitag,150,4,nein,Brettspiel;Regentag,120,1,nein,Buch;Klausurwoche,30,1,ja,Musik;Besuch,90,3,ja,Film;Ferien,180,2,nein,Film;Pause,20,1,nein,Musik;Sonntag,60,1,ja,Buch;Geburtstag,120,5,nein,Brettspiel" testdaten="Montag,25,1,ja,Musik;Samstag,140,4,nein,Brettspiel;Zugfahrt,90,1,nein,Buch"></ki-entscheidungsbaum>

:::::collapsible{title="So kommst du weiter"}

1. **Klein:** Ändere fünf Zeilen in der Tabelle, sodass sie zu dir passen. Lass die Maschine den Baum bauen.
2. **Mittel:** Erfinde ein eigenes Thema mit mindestens 15 Beispielen und drei Merkmalen. Lass jemanden mit *Baum befragen* testen. Stimmt der Rat?
3. **Groß:** Sammle Beispiele von mehreren Freiwilligen, ohne Namen. Baue den Baum einmal selbst und einmal mit der Maschine. Welcher überzeugt mehr?

:::::

## Idee 2: Mein eigenes Modell

Miss Dinge aus deiner Umgebung und trainiere ein Modell damit: Blätter, Steine, Papierflieger, Schrauben, Kekse. Das Startgerüst enthält erfundene Blattmaße.

<ki-trainingslabor id="ki-mach-dein-ding-modell" titel="Mein eigenes Modell" daten="Länge (cm),Breite (cm),Blatt;9.8,1.7,Weide;8.9,4.4,Buche;10.4,2.1,Weide;7.6,5.2,Buche;8.1,1.4,Weide;9.3,5.6,Buche;11.2,2.3,Weide;6.9,3.6,Buche;9.1,1.9,Weide;8.2,4.9,Buche;10.9,1.6,Weide;10.1,6.1,Buche;7.4,1.2,Weide;7.9,4.1,Buche;12.0,2.6,Weide;9.7,5.0,Buche;8.6,2.0,Weide;6.4,3.9,Buche;9.9,2.4,Weide;8.8,5.3,Buche;10.0,1.5,Weide;7.2,4.6,Buche;8.4,1.8,Weide;9.0,3.8,Buche;11.6,1.9,Weide;8.5,4.0,Buche;9.4,2.8,Weide;7.0,3.1,Buche;10.7,2.2,Weide;9.6,4.7,Buche" daten-name="Blätter: schmal oder breit?" eigene-daten schichten="1" neuronen="4" lernrate="0.03" startwert="5"></ki-trainingslabor>

:::::collapsible{title="So kommst du weiter"}

1. **Klein:** Miss zehn echte Blätter von zwei Pflanzen und hänge sie an die Tabelle an.
2. **Mittel:** Miss mindestens 20 Dinge je Klasse. Welches Merkmal trennt die Klassen am besten?
3. **Groß:** Lass eine zweite Person dieselben Dinge messen. Wird das Modell mit ihren Werten schlechter? Warum?

Jede Zeile enthält zuerst die Merkmale und am Ende die Klasse, getrennt durch Semikolon. In der ersten Zeile stehen die Überschriften.

:::::

## Idee 3: Die Dichtmaschine

Füttere das kleine Sprachmodell mit deinen eigenen Sätzen. Je öfter Wörter in verschiedenen Sätzen vorkommen, desto überraschender werden die Mischungen.

<ki-bigramm id="ki-mach-dein-ding-textgenerator" sauber ansicht="tabelle,erzeugen" korpus="Der Regen tanzt auf dem Dach. Der Wind singt auf dem Hof. Mein Fahrrad träumt von dem Meer. Der Mond schläft auf dem Dach. Mein Rucksack träumt von dem Mond. Der Wind tanzt mit dem Regen. Mein Fahrrad singt mit dem Wind."></ki-bigramm>

:::::collapsible{title="So kommst du weiter"}

1. **Klein:** Ersetze die Sätze durch zehn eigene und erzeuge ein Gedicht aus den drei besten Zeilen.
2. **Mittel:** Schreibe zwei Trainingstexte in verschiedenen Stimmungen, etwa Gruselgeschichte und Wetterbericht. Was passiert, wenn du sie mischst?
3. **Groß:** Stelle ein Heft mit Maschinengedichten zusammen. Schreibe zu jedem, was von dir ist und was die Maschine beigetragen hat.

Benutze eigene Texte. Liedtexte und Bücher anderer sind meist geschützt.

:::::

## Deine freie Idee

Nichts dabei? Dann erfinde etwas. Vielleicht helfen diese Anstöße:

- ein Spiel wie NIM mit eigenen Regeln, Bechern und echten Perlen, das aus Partien in der Pause lernt
- ein Quiz: *Mensch oder Maschine, wer hat diesen Satz geschrieben?*
- ein Erklärvideo oder Comic über einen Irrtum einer KI
- ein Plakat mit den besten Regeln eures Kurses für generative KI

::textinput{id="ki-mach-dein-ding-idee" placeholder="Meine Idee: …" height="140px"}

## Bin ich fertig?

- [ ] Jemand anderes hat es ausprobiert.
- [ ] Ich kann in zwei Sätzen erklären, wie es funktioniert.
- [ ] Ich weiß, wann es falschliegt.
- [ ] Es enthält keine Daten über andere Menschen.
- [ ] Quellen und Hilfen stehen dabei.
- [ ] Ich habe eine Kopie außerhalb des Browsers gespeichert.

## Rückmeldung holen

::::snippet{#aufgabe}

**Bogen für Testpersonen**

| | Rückmeldung |
| --- | --- |
| Das hat mir gefallen: | |
| Hier habe ich gestockt: | |
| Das hat mich überrascht: | |
| Eine Idee für die nächste Version: | |

::textinput{id="ki-mach-dein-ding-rueckmeldung" placeholder="Was ich nach der Rückmeldung ändere: …" height="120px"}

::::

## Ausstellung im Kurs

Wer mag, zeigt sein Projekt bei einem **Rundgang**: Die eine Hälfte bleibt an den Geräten, die andere geht herum, probiert aus und hinterlässt Zettel mit einem Lob und einer Frage. Nach zehn Minuten wird getauscht. Auch halb fertige Projekte sind willkommen, denn an ihnen lässt sich am besten weiterdenken.
