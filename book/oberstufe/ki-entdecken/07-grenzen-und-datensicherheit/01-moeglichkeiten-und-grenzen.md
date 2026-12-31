---
title: Möglichkeiten und Grenzen
index: 1
permaid: ki-moeglichkeiten-grenzen
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Möglichkeiten und Grenzen

Eine App soll dir morgens sagen, welche Jacke du brauchst. Von Dezember bis Februar hat sie fleißig gelernt und keinen Fehler mehr gemacht. Im Juli rät sie dir zur leichten Jacke, bei 29 Grad. Was ist schiefgegangen?

## Der Winterbaum

::::snippet{#aufgabe}

**Basisaufgabe: Einen Fehler aufklären**

a) Drücke auf *Maschine baut ab hier alles*. Wie groß ist der Trainingsfehler? Welche Regel hat die Maschine gelernt?

b) Sieh dir die Trainingsdaten an. Was fehlt?

c) Prüfe mit den Testdaten. Bei welchen Tagen liegt der Baum falsch, und warum **kann** er dort nicht richtigliegen?

::::

<ki-entscheidungsbaum id="ki-moeglichkeiten-grenzen-jacke" namen automatik titel="Welche Jacke ziehe ich an?" daten="Tag,Temperatur (°C),Regen,Wind,Jacke;1.12.,-2,nein,ja,dick;5.12.,3,ja,ja,dick;12.12.,9,nein,nein,leicht;20.12.,1,nein,nein,dick;8.1.,-4,nein,nein,dick;15.1.,6,ja,nein,dick;3.2.,11,nein,ja,leicht;18.2.,10,ja,nein,leicht" testdaten="2.3.,5,ja,nein,dick;10.4.,13,nein,ja,leicht;12.6.,24,nein,nein,keine;5.7.,29,nein,nein,keine;14.8.,22,ja,nein,leicht;19.8.,27,nein,ja,keine"></ki-entscheidungsbaum>

:::::collapsible{title="Tipp 1: zu b)"}

Vergleiche die Temperaturen in den Trainings- und den Testdaten.

:::::

:::::collapsible{title="Tipp 2: zu c)"}

Welche Antworten kommen in den Trainingsdaten vor? Kann der Baum eine andere geben?

:::::

::::protect{password="ki-7-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Trainingsfehler ist 0 von 8. Die Regel lautet: höchstens 7,5 °C → dicke Jacke, sonst leichte Jacke.

b) Es fehlen warme Tage. Die höchste Temperatur im Training ist 11 °C. Auch die Antwort *keine* kommt nie vor.

c) Falsch sind der 12.6., der 5.7. und der 19.8., also 3 von 6 Testtagen. Richtig wäre jedes Mal *keine*. Diese Antwort kennt der Baum nicht. Kein noch so gutes Lernverfahren hätte daran etwas geändert. Der Fehler steckt in den **Daten**.

::::

::::snippet{#merken}

Trainingsdaten müssen zu den Fällen passen, für die man das Modell später benutzt. Fehlen wichtige Fälle oder ganze Gruppen, entsteht eine **Verzerrung**. Der Fachbegriff heißt :t[Bias]{#bias}.

::::

Beim Wetter ist das ärgerlich. Ernst wird es, wenn Menschen betroffen sind: Ein System zur Spracherkennung, das fast nur mit Stimmen von Erwachsenen trainiert wurde, versteht Kinder vermutlich schlechter. Es hat nichts gegen Kinder. Es kennt sie nur nicht.

## Was KI-Systeme können und was nicht

::::snippet{#definition}

| Stärken | Grenzen |
| --- | --- |
| finden Muster in sehr vielen Daten | kennen nur, was in den Daten steckt |
| antworten schnell und unermüdlich | irren sich auch dann, wenn sie sich „sicher“ geben |
| lösen Aufgaben, für die niemand Regeln aufschreiben kann | begründen ihre Antworten oft nicht verständlich |
| erzeugen Texte, Bilder und Ideen | prüfen nicht, ob etwas wahr oder gerecht ist |

::::

::::snippet{#merken}

**Vier Fragen, bevor du ein KI-System einsetzt**

1. **Braucht man es?** Oder genügt eine feste Regel?
2. **Passen die Daten?** Kommen alle wichtigen Fälle vor?
3. **Was kostet ein Fehler?** Ein schlechter Filmtipp ist harmlos, ein übersehener Notfall nicht.
4. **Wer entscheidet und wer haftet?** Kann ein Mensch das Ergebnis prüfen und ändern?

::::

::::snippet{#aufgabe}

**Standardaufgabe: Einsatz beurteilen**

Beurteile **zwei** der folgenden Vorhaben mit den vier Fragen. Formuliere am Ende eine klare Empfehlung.

a) Ein Schwimmbad lässt eine Kamera erkennen, ob jemand untergeht, und möchte dafür die Badeaufsicht verkleinern.

b) Eine Gärtnerei lässt Tomaten nach Reife sortieren.

c) Eine Schule möchte Aufsätze automatisch benoten lassen.

d) Ein Freibad möchte den Eintrittspreis nach Alter berechnen lassen, „mit KI“.

::textinput{id="ki-moeglichkeiten-grenzen-urteil" placeholder="Vorhaben … 1. Braucht man es? … 2. Passen die Daten? … 3. … 4. … Meine Empfehlung: …" height="200px"}

::::

:::::collapsible{title="Tipp 1: Frage 3 genauer"}

Unterscheide zwei Fehlerarten: Das System meldet etwas, das nicht da ist. Oder es übersieht etwas, das da ist.

:::::

:::::collapsible{title="Tipp 2: Eine Empfehlung formulieren"}

„Ich empfehle den Einsatz (nicht / nur unter der Bedingung, dass …), weil …“

:::::

::::protect{password="ki-7-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Mustererkennung kann helfen, aber ein übersehener Notfall kostet ein Leben. Spiegelungen und volle Becken sind schwierige Fälle. **Empfehlung:** als zusätzliche Warnung ja, als Ersatz für die Aufsicht nein.

b) Reife lässt sich schwer in Regeln fassen, Beispielbilder gibt es genug, und Fehler sind billig. **Empfehlung:** ja, mit gelegentlichen Stichproben.

c) Das System kann Muster finden, die mit guten Noten zusammenhängen, etwa Textlänge. Ob ein Gedanke gut ist, beurteilt es damit nicht. Fehler treffen einzelne Menschen, und eine Note muss begründet werden. **Empfehlung:** keine Benotung. Hinweise zur Rechtschreibung sind denkbar, wenn die Lehrkraft entscheidet.

d) Eine Preistabelle nach Alter ist eine feste Regel. **Empfehlung:** keine KI, eine Wenn-dann-Regel genügt.

::::

::::snippet{#challenge}

**Knobelaufgabe: Gerecht?**

Ein Betrieb hat früher fast nur Bewerbungen aus einem bestimmten Stadtteil angenommen. Mit diesen alten Entscheidungen trainiert er ein System, das neue Bewerbungen vorsortiert.

a) Was lernt das System vermutlich?

b) Der Betrieb löscht die Spalte *Stadtteil*. Warum kann das Problem trotzdem bleiben? Nenne ein Merkmal, das den Stadtteil verrät.

c) Wie könnte man mit Testdaten herausfinden, ob das System ungerecht ist?

::::

::::protect{password="ki-7-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es lernt die alte Bevorzugung. Für das System ist sie einfach ein Muster, das zu den „richtigen“ Antworten passt.

b) Andere Merkmale hängen mit dem Stadtteil zusammen, etwa die besuchte Schule, der Sportverein oder die Buslinie. Darüber findet das System dasselbe Muster wieder.

c) Man wertet die Ergebnisse **getrennt nach Gruppen** aus: Werden gleich gute Bewerbungen aus verschiedenen Stadtteilen gleich oft angenommen? Eine einzige Trefferquote über alle verdeckt den Unterschied.

::::

<!-- KLP EF: erläutern Möglichkeiten und Grenzen eines KI-Systems bei der Lösung von
     informatischen Problemstellungen (A); beurteilen anhand vorgegebener Kriterien
     informatische Problemlösungen -->

---

## Selbsttest

::::multievent

**1. Warum scheitert der Winterbaum im Sommer?**

{r1{Die Testdaten sind falsch.}}

{r1{!Warme Tage kamen in den Trainingsdaten nicht vor.}}

{r1{Er hatte zu viele Fragen.}}

{h{Sieh dir die Temperaturen im Training an.}}

{H{Richtig.}}

**2. Ein Modell wurde nur mit Fotos bei Tageslicht trainiert. Was ist nachts zu erwarten?**

{r2{das Modell schaltet sich ab}}

{r2{genauso gute Ergebnisse}}

{r2{!mehr Fehler}}

{h{Passen die Daten zum Einsatz?}}

{H{Richtig.}}

**3. Bei welchen Aufgaben sollte ein Mensch das letzte Wort haben? (Mehrfachauswahl)**

{c3{!medizinische Diagnosen}}

{c3{Sortieren von Schrauben nach Größe}}

{c3{Vorschläge für das nächste Lied}}

{c3{!Entscheidungen über Bewerbungen}}

{h{Was kostet ein Fehler?}}

{H{Richtig.}}

**4. Wann ist eine feste Regel besser als ein gelerntes Modell?**

{r4{wenn es sehr viele Beispielbilder gibt}}

{r4{!wenn sich die Aufgabe genau beschreiben lässt}}

{r4{wenn niemand die Regel kennt}}

{h{Denke an die Preistabelle.}}

{H{Richtig.}}

**5. Eine Verzerrung durch unpassende Trainingsdaten heißt {t{Bias}}.**

{h{Das Wort kommt aus dem Englischen und hat vier Buchstaben.}}

{H{Richtig.}}

**6. Ein System hat insgesamt 95 Prozent Treffer. Was verrät diese Zahl **nicht**?**

{r6{wie viele Fälle insgesamt richtig waren}}

{r6{!ob es bei einer kleinen Gruppe viel häufiger falschliegt}}

{r6{dass es Fehler macht}}

{h{Denke an die Auswertung nach Gruppen.}}

{H{Richtig.}}

::::
