---
title: Einen Baum bauen
index: 1
permaid: ki-baum-bauen
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Einen Baum bauen

Im Fundbüro liegen jeden Montag neue Sachen auf dem Tisch. Sie sollen in drei Kisten: *Kleidung*, *Technik*, *Schreibzeug*. Eine Aushilfe kennt die Sachen nicht. Welche Fragen soll sie stellen, damit jedes Teil in die richtige Kiste kommt?

## Merkmale und Klassen

Zehn Fundstücke sind schon richtig einsortiert. Diese Beispiele sollen helfen:

::::snippet{#definition}

Ein **Merkmal** ist eine Eigenschaft, die man für jedes Beispiel notiert, hier *Weich*, *Akku* und *Länge*.

Die **Klasse** ist die Antwort, die am Ende herauskommen soll, hier die Kiste. Ist sie bei einem Beispiel schon bekannt, nennt man sie :t[Label]{#label} (Etikett).

::::

::::snippet{#definition}

Ein :t[Entscheidungsbaum]{#entscheidungsbaum} besteht aus Fragen und Antworten. Man beginnt oben bei der **Wurzel**, beantwortet jede Frage mit Ja oder Nein und folgt dem passenden Ast. Unten steht ein **Blatt** mit der Klasse.

::::

::::snippet{#aufgabe}

**Vorhersage:** Welche **eine** Frage trennt die zehn Fundstücke deiner Meinung nach am besten? Notiere sie, bevor du weitermachst.

::textinput{id="ki-baum-bauen-vorhersage" placeholder="Ich würde zuerst fragen: …" height="80px"}

::::

::::snippet{#aufgabe}

**Basisaufgabe: Der erste Baum**

a) Klappe die Trainingsdaten auf und lies zwei Zeilen laut vor: „Die Mütze ist weich, …“

b) Baue einen Baum, der alle zehn Fundstücke richtig einsortiert. Wähle dazu ein Blatt aus, stelle eine Frage ein und drücke auf *Frage einsetzen*.

c) Wie viele Fragen brauchst du mindestens?

::::

<ki-entscheidungsbaum id="ki-baum-bauen-fundbuero" namen titel="Das Fundbüro sortiert vor" daten="Gegenstand,Weich,Akku,Länge (cm),Kiste;Mütze,ja,nein,24,Kleidung;Schal,ja,nein,160,Kleidung;Handschuh,ja,nein,22,Kleidung;T-Shirt,ja,nein,65,Kleidung;Kopfhörer,nein,ja,18,Technik;Smartwatch,nein,ja,24,Technik;Powerbank,nein,ja,14,Technik;Lineal,nein,nein,30,Schreibzeug;Füller,nein,nein,14,Schreibzeug;Textmarker,nein,nein,13,Schreibzeug"></ki-entscheidungsbaum>

:::::collapsible{title="Tipp 1: Wo fange ich an?"}

Am Anfang liegen alle zehn Beispiele in einem einzigen Blatt. Suche ein Merkmal, bei dem eine ganze Klasse „ja“ hat und alle anderen „nein“.

:::::

:::::collapsible{title="Tipp 2: Und danach?"}

Klicke auf das Blatt, in dem noch verschiedene Klassen liegen. Unter dem Baum kannst du dort die nächste Frage einsetzen.

:::::

:::::collapsible{title="Tipp 3: Gerüst"}

Beginne mit *Weich ist ja*. Im Nein-Ast liegen dann nur noch Technik und Schreibzeug. Welches Merkmal trennt diese beiden?

:::::

::::protect{password="ki-2-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

c) **Zwei Fragen** genügen. Eine kann nicht reichen, denn eine Frage hat nur zwei Antworten, es gibt aber drei Klassen.

Zum Beispiel: *Weich?* Ja → Kleidung. Nein → *Akku?* Ja → Technik. Nein → Schreibzeug.

Auch andersherum geht es: *Akku?* Ja → Technik. Nein → *Weich?* Ja → Kleidung. Nein → Schreibzeug.

::::

## Ein neues Fundstück

Der Baum soll nicht die alten zehn Sachen sortieren. Die liegen ja schon richtig. Er soll bei **neuen** Sachen helfen.

::::snippet{#aufgabe}

**Standardaufgabe: Neue Fundstücke**

Klappe *Baum befragen* auf und lass deinen Baum entscheiden:

| Fundstück | Weich | Akku | Länge |
| --- | --- | --- | --- |
| Geodreieck | nein | nein | 16 cm |
| Mäppchen aus Stoff | ja | nein | 21 cm |
| beheizbarer Handschuh | ja | ja | 24 cm |
| Brotdose | nein | nein | 18 cm |

a) In welche Kiste kommt jedes Teil? Wo würdest du widersprechen?

b) Vergleiche mit jemandem, der die Fragen in anderer Reihenfolge gestellt hat. Bei welchem Fundstück antworten eure Bäume verschieden?

c) Woran liegt es, dass der Baum bei manchen Fundstücken falsch liegt, obwohl er alle zehn Beispiele richtig hatte?

::::

:::::collapsible{title="Tipp zu b)"}

Sieh dir den beheizbaren Handschuh an. Welche Frage kommt in jedem Baum zuerst?

:::::

::::protect{password="ki-2-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Mit dem Baum *Weich?* zuerst: Geodreieck → Schreibzeug (passt), Mäppchen → Kleidung (gehört eher zum Schreibzeug), beheizbarer Handschuh → Kleidung (passt), Brotdose → Schreibzeug (passt nicht, aber eine passende Kiste gibt es gar nicht).

b) Beim beheizbaren Handschuh. Fragt der Baum zuerst nach dem Akku, landet er in der Kiste Technik. Beide Bäume machen auf den Beispielen null Fehler und antworten trotzdem verschieden.

c) In den Beispielen kamen kein weiches Schreibzeug, keine Kleidung mit Akku und keine Brotdose vor. Der Baum kann nur Muster nutzen, die in seinen Beispielen stecken. Und er **muss** eine der bekannten Klassen nennen, auch wenn keine passt.

::::

## So lernt eine Maschine

Hier hast du dir die Fragen selbst überlegt. Eine Maschine kann das auch, ganz ohne zu wissen, was ein Schal ist:

1. Nimm alle Beispiele eines Blatts.
2. Probiere **jede mögliche Frage** aus.
3. Zähle für jede Frage, wie viele Beispiele danach noch falsch einsortiert wären.
4. Setze die Frage mit den **wenigsten Fehlern** ein.
5. Wiederhole das für jedes neue Blatt, bis nichts mehr zu verbessern ist.

::::snippet{#merken}

Beim :t[überwachten Lernen]{#ueberwachtes-lernen} bekommt die Maschine Beispiele **mit richtiger Antwort** (Label). Sie sucht nach Regeln, die von den Merkmalen zur Antwort führen. Das ist **Weg A** aus Kapitel 1. „Überwacht“ heißt hier: Für jedes Beispiel steht fest, was herauskommen soll.

::::

::::snippet{#challenge}

**Knobelaufgabe: Nur mit dem Maßband**

Lösche den Baum. Stelle jetzt nur noch Fragen nach der **Länge**.

a) Wie wenige Fehler schaffst du auf den zehn Beispielen?

b) Begründe, warum null Fehler unmöglich sind.

c) Warum wäre dieser Baum für neue Fundstücke trotzdem unbrauchbar?

::::

::::protect{password="ki-2-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zwei Fehler sind das Minimum. Dafür genügen vier Fragen, zum Beispiel mit den Grenzen 16, 20, 27 und 47,5 cm.

b) Mütze und Smartwatch sind beide 24 cm lang, Powerbank und Füller beide 14 cm. Eine Frage nach der Länge kann sie nicht trennen. In jedem der zwei Paare bleibt deshalb ein Fehler.

c) Die Grenzen passen nur zufällig zu diesen zehn Sachen. Die Länge sagt fast nichts darüber aus, ob etwas Kleidung, Technik oder Schreibzeug ist.

::::

<!-- KLP EF: beschreiben die grundlegenden Funktionsweisen der Arten des maschinellen
     Lernens (A), hier: überwachtes Lernen; überführen unterschiedliche Darstellungen
     (textuell, grafisch) informatischer Zusammenhänge in eine andere Darstellungsform -->

---

## Selbsttest

::::multievent

**1. Was ist beim Fundbüro ein Merkmal?**

{r1{Schreibzeug}}

{r1{Technik}}

{r1{!Akku}}

{h{Merkmale beschreiben ein Fundstück. Klassen sind die Kisten.}}

{H{Richtig.}}

**2. Wo beginnt man, wenn man einen Entscheidungsbaum benutzt?**

{r2{an einer beliebigen Stelle}}

{r2{!bei der Wurzel}}

{r2{bei einem Blatt}}

{h{Der Baum steht auf dem Kopf.}}

{H{Richtig. Die Wurzel ist oben, die Blätter sind unten.}}

**3. Woran erkennt man überwachtes Lernen?**

{r3{Die Maschine bekommt Punkte für gute Züge.}}

{r3{Ein Mensch beobachtet die Maschine beim Rechnen.}}

{r3{!Zu jedem Trainingsbeispiel ist die richtige Antwort bekannt.}}

{h{Was steht in der letzten Spalte der Tabelle?}}

{H{Richtig. Diese Antwort heißt Label.}}

**4. Wie sucht die Maschine ihre nächste Frage aus?**

{r4{Sie überlegt, was die Wörter bedeuten.}}

{r4{!Sie probiert alle Fragen und nimmt die mit den wenigsten Fehlern.}}

{r4{Sie nimmt immer das erste Merkmal der Tabelle.}}

{h{Lies die fünf Schritte noch einmal.}}

{H{Richtig. Bedeutung kennt sie nicht, sie zählt nur.}}

**5. Zwei Bäume machen auf den Beispielen null Fehler. Was folgt daraus?**

{r5{!Sie können bei neuen Fällen trotzdem verschieden antworten.}}

{r5{Sie sind gleich.}}

{r5{Sie liegen auch bei allen neuen Fällen richtig.}}

{h{Denke an den beheizbaren Handschuh.}}

{H{Richtig.}}

**6. Ein Baum soll vier Klassen unterscheiden. Jede Frage teilt ein Blatt in zwei Blätter. Wie viele Fragen braucht er mindestens? {z{3}}**

{h{Ohne Frage gibt es ein Blatt. Jede Frage macht ein Blatt mehr.}}

{H{Richtig. Drei Fragen ergeben vier Blätter.}}

::::
