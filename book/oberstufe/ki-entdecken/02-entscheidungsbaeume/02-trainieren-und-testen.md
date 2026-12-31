---
title: Trainieren und testen
index: 2
permaid: ki-trainings-testdaten
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Trainieren und testen

Ein Filmclub hat aufgeschrieben, welche Filme beim Publikum gut ankamen. Mit diesen Daten soll ein Baum vorhersagen, ob sich ein neuer Film lohnt. Aber woher weiß man vorher, ob man dem Baum glauben darf?

## Zwei Sorten Daten

Stell dir vor, du bekommst die Übungsaufgaben mit Lösungen und lernst sie auswendig. In der Klausur stehen dann genau dieselben Aufgaben. Zeigt deine Note, ob du das Thema verstanden hast?

::::snippet{#definition}

Mit :t[Trainingsdaten]{#trainingsdaten} lernt das Modell.

Mit :t[Testdaten]{#testdaten} wird es danach geprüft. Das Modell hat sie beim Training **nicht gesehen**. Die richtigen Antworten sind den Prüfenden bekannt, dem Modell aber nicht.

::::

::::snippet{#merken}

**Trainingsfehler:** Wie viele Trainingsbeispiele ordnet das Modell falsch ein?

**Testfehler:** Wie viele Testbeispiele ordnet es falsch ein?

Ob ein Modell für **neue** Fälle taugt, zeigt nur der Testfehler.

::::

## Der Filmclub

Hier sind 14 Filme zum Trainieren. Acht weitere Filme sind als Testdaten zurückgelegt.

::::snippet{#aufgabe}

**Basisaufgabe: Dein Baum mit drei Fragen**

a) Baue von Hand einen Baum mit **höchstens drei Fragen**. Schau dabei nur auf die Trainingsdaten. Wie wenige Fehler schaffst du?

b) Sage voraus: Bei wie vielen der acht Testfilme liegt dein Baum falsch?

c) Drücke auf *Mit Testdaten prüfen* und vergleiche.

::::

<ki-entscheidungsbaum id="ki-trainings-testdaten-film" namen automatik titel="Welcher Film kommt im Filmclub an?" daten="Film,Genre,Länge (min),Untertitel,Tag,Kam an?;Mondkatzen,Komödie,88,nein,Fr,ja;Nachtbus 7,Drama,124,nein,Fr,nein;Pommes für alle,Komödie,95,nein,Sa,ja;Rote Zone,Action,98,ja,Fr,ja;Stille Wasser,Drama,131,ja,Sa,nein;Kettensprenger,Action,136,nein,Sa,nein;Tante Emmas Coup,Komödie,118,ja,Fr,ja;Der lange Weg,Drama,142,ja,Fr,nein;Sprint,Action,92,nein,Sa,ja;Das leere Haus,Drama,97,nein,Fr,nein;Ferien im Funkloch,Komödie,127,nein,Fr,ja;Hafenlicht,Drama,109,nein,Sa,ja;Eiszeit 3000,Action,128,ja,Fr,nein;Opa zieht aus,Komödie,101,ja,Sa,nein" testdaten="Kiosk um Mitternacht,Komödie,93,ja,Sa,ja;Gegenwind,Action,96,ja,Sa,ja;Winterbriefe,Drama,112,ja,Sa,nein;Turbo Zwei,Action,133,nein,Fr,nein;Klassenfahrt ins Chaos,Komödie,104,nein,Sa,ja;Der Uhrmacher,Drama,107,ja,Fr,nein;Hauptgewinn,Komödie,121,ja,Sa,ja;Letzte Fähre,Drama,99,nein,Sa,nein"></ki-entscheidungsbaum>

::textinput{id="ki-trainings-testdaten-vorhersage" placeholder="Mein Baum: … Trainingsfehler: … von 14. Meine Vorhersage für den Test: … von 8. Ergebnis: …" height="120px"}

:::::collapsible{title="Tipp 1: Welche Frage zuerst?"}

Vergleiche die Genres. Bei welchem Genre kamen fast alle Filme an, bei welchem fast keiner?

:::::

:::::collapsible{title="Tipp 2: Und die Actionfilme?"}

Sieh dir ihre Längen an. Zwei kamen an, zwei nicht. Unter dem Baum kannst du bei *Länge* eine Grenze auswählen.

:::::

:::::collapsible{title="Tipp 3: Gerüst"}

*Genre ist Komödie?* Ja → kommt an. Nein → *Genre ist Drama?* Ja → kommt nicht an. Nein → jetzt fehlt noch eine Frage nach der Länge.

:::::

::::protect{password="ki-2-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Der Baum aus Tipp 3 mit der letzten Frage *Länge höchstens 113 min?* macht **2 Fehler auf den 14 Trainingsfilmen** (Hafenlicht und Opa zieht aus) und **0 Fehler auf den 8 Testfilmen**.

Auch andere Bäume sind möglich. Wichtig ist, dass du Trainings- und Testfehler getrennt angibst.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Mensch gegen Maschine**

a) Notiere die Ergebnisse deines Baums. Drücke dann auf *Baum löschen* und auf *Maschine baut ab hier alles*. Wie groß ist der Trainingsfehler der Maschine?

b) Sage den Testfehler voraus und prüfe ihn.

c) Welche Fragen der Maschine wirken auf dich zufällig? Begründe an einem Blatt.

d) Erkläre, warum der Baum mit dem kleineren Trainingsfehler nicht der bessere sein muss.

::::

:::::collapsible{title="Tipp zu c)"}

Suche Blätter, in denen nur ein oder zwei Filme liegen. Würdest du aus einem einzigen Film eine Regel machen?

:::::

::::protect{password="ki-2-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **0 von 14.** Die Maschine stellt so lange Fragen, bis jeder Trainingsfilm stimmt.

b) **3 von 8** Testfilmen sind falsch: Winterbriefe, Klassenfahrt ins Chaos und Letzte Fähre.

c) Zum Beispiel die Frage nach dem Wochentag bei den kürzeren Dramen. Sie wurde nur gestellt, um „Hafenlicht“ von den anderen Dramen zu trennen. Dass ein Drama am Samstag ankommt, ist aber vermutlich Zufall. Die Maschine macht daraus eine Regel, und deshalb sind Winterbriefe und Letzte Fähre falsch.

d) Der große Baum hat auch die Ausnahmen auswendig gelernt. Bei neuen Filmen führen diese Sonderregeln in die Irre. Der kleine Baum nimmt zwei Fehler im Training in Kauf und trifft dafür das allgemeine Muster.

::::

::::snippet{#merken}

Passt sich ein Modell zu genau an die Trainingsdaten an, samt allen Zufällen, spricht man von :t[Überanpassung]{#ueberanpassung}. Du erkennst sie daran, dass der Trainingsfehler klein, der Testfehler aber deutlich größer ist.

::::

## Testdaten nicht verbrauchen

Was passiert, wenn du deinen Baum so lange änderst, bis der Testfehler bei null liegt? Dann hast du die Testdaten doch zum Lernen benutzt. Sie sagen dir nichts mehr über neue Filme. Deshalb zählt das Werkzeug mit, wie oft du getestet hast.

::::snippet{#merken}

Lege Testdaten **vor** dem Training zurück. Prüfe damit **selten**, am besten erst am Schluss.

::::

::::snippet{#challenge}

**Knobelaufgabe: Sabotage**

Du willst, dass der Filmclub falsche Vorhersagen bekommt, darfst aber nur die Trainingsdaten verändern.

a) Welche drei Trainingsfilme würdest du ändern oder erfinden? Begründe, was der Baum daraus lernt.

b) Woran könnte der Filmclub deine Sabotage bemerken?

c) Wie könnten schlechte Trainingsdaten auch **ohne** böse Absicht entstehen? Finde zwei Ursachen.

Zum Ausprobieren kannst du die Daten im Startgerüst von [Mach dein Ding](../09-mach-dein-ding) durch eigene ersetzen.

::::

::::protect{password="ki-2-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung:

a) Drei erfundene kurze Komödien, die angeblich nicht ankamen. Schon steht es bei den Komödien 4 zu 4. Fragen nach Länge oder Tag, die nur zu den erfundenen Filmen passen, rücken dann in den Baum.

b) Mit Testdaten, die du nicht angefasst hast. Der Testfehler steigt. Außerdem hilft es, zu notieren, woher jede Zeile stammt.

c) Zum Beispiel wurde nur an einem verregneten Wochenende gezählt, es wurden nur Filme eines Genres gezeigt, oder jemand hat sich vertippt.

::::

<!-- KLP EF: erläutern den Unterschied von Trainings- und Testdaten (A); beurteilen
     anhand vorgegebener Kriterien informatische Problemlösungen -->

---

## Selbsttest

::::multievent

**1. Wozu dienen Testdaten?**

{r1{Sie machen das Training schneller.}}

{r1{!Sie zeigen, wie gut das Modell bei ungesehenen Fällen ist.}}

{r1{Sie ersetzen fehlende Trainingsdaten.}}

{h{Welche Daten hat das Modell beim Lernen nicht gesehen?}}

{H{Richtig.}}

**2. Ein Baum macht 0 Fehler im Training und viele Fehler im Test. Was ist wahrscheinlich passiert?**

{r2{!Er hat sich zu genau an die Trainingsdaten angepasst.}}

{r2{Die Testdaten wurden zum Training benutzt.}}

{r2{Er wurde mit zu wenig Fragen gebaut.}}

{h{Er kennt auch jede Ausnahme.}}

{H{Richtig. Das ist Überanpassung.}}

**3. Ein Modell ordnet 5 von 20 Testbeispielen falsch ein. Wie viel Prozent sind richtig? {z{75}} %**

{h{Rechne zuerst aus, wie viele richtig sind.}}

{H{Richtig. 15 von 20 sind 75 Prozent.}}

**4. Warum darf man ein Modell nicht mit seinen Trainingsdaten prüfen?**

{r4{!Es könnte die Antworten auswendig gelernt haben.}}

{r4{Trainingsdaten sind immer falsch.}}

{r4{Das dauert zu lange.}}

{h{Denke an die Klausur mit den bekannten Übungsaufgaben.}}

{H{Richtig.}}

**5. Was verdirbt die Aussagekraft der Testdaten? (Mehrfachauswahl)**

{c5{!Man ändert das Modell so oft, bis der Test perfekt ausfällt.}}

{c5{!Testbeispiele stehen auch in den Trainingsdaten.}}

{c5{Das Modell hat die Testdaten nie gesehen.}}

{c5{Man prüft erst ganz am Schluss.}}

{h{Testdaten sollen neu für das Modell sein.}}

{H{Richtig.}}

**6. Ein sehr kleiner Trainingsfehler bei großem Testfehler ist ein Zeichen für {t{Überanpassung}}.**

{h{Das Modell hat sich zu genau angepasst.}}

{H{Richtig.}}

::::
