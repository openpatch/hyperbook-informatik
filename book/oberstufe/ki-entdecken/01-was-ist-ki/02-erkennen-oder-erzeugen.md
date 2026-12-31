---
title: Erkennen oder erzeugen?
index: 2
permaid: ki-erkennen-erzeugen
scripts:
  - /wc/category-drag.js
---

# Erkennen oder erzeugen?

Du fotografierst eine Pflanze, und eine App nennt dir ihren Namen. Du beschreibst eine Pflanze, die es nicht gibt, und ein Programm malt sie. Beide Systeme haben aus vielen Bildern gelernt. Tun sie dasselbe?

## Zwei Arten von Aufgaben

::::snippet{#definition}

Eine :t[diskriminative KI]{#diskriminative-ki} **unterscheidet**: Sie bekommt Daten und ordnet sie einer Klasse zu oder sagt einen Wert voraus. Ihre Frage lautet: *Was ist das?*

Eine :t[generative KI]{#generative-ki} **erzeugt**: Sie stellt neue Daten her, etwa Texte, Bilder oder Musik, die ihren Trainingsdaten ähneln. Ihr Auftrag lautet: *Mach etwas Passendes.*

::::

| | diskriminativ | generativ |
| --- | --- | --- |
| **Eingabe** | Foto einer Pflanze | „eine blaue Pflanze mit Propellerblättern“ |
| **Ausgabe** | „Löwenzahn“ | ein neues Bild |
| **Auswahl** | aus vorher festgelegten Klassen | praktisch unbegrenzt viele Ergebnisse |
| **Prüfen** | Stimmt die Klasse? | schwieriger: Passt es? Ist es wahr? |

::::snippet{#aufgabe}

**Basisaufgabe: Sortieren**

Ziehe jede Karte in das passende Feld und drücke auf *Überprüfen*.

::::

<category-drag id="ki-erkennen-erzeugen-sortieren" items="karte-spamfilter.svg:dis,karte-bildgenerator.svg:gen,karte-gesicht.svg:dis,karte-chatbot.svg:gen,karte-pflanzenapp.svg:dis,karte-musikgenerator.svg:gen,karte-schrift.svg:dis,karte-stimme.svg:gen" categories="dis:unterscheidet (diskriminativ),gen:erzeugt (generativ)"></category-drag>

:::::collapsible{title="Am Handy oder mit der Tastatur? Hier ist dieselbe Aufgabe zum Ankreuzen"}

::::multievent{id="ki-erkennen-erzeugen-ankreuzen"}

**Welche Systeme sind generativ?**

{c1{Spam-Filter}}

{c1{!Bildgenerator}}

{c1{Gesichtserkennung zum Entsperren}}

{c1{!Chatbot, der Texte schreibt}}

{c1{Pflanzen-App}}

{c1{!Programm, das Melodien erfindet}}

{c1{Erkennung von Handschrift}}

{c1{!Programm, das eine künstliche Stimme sprechen lässt}}

{h{Entsteht etwas Neues, oder wird etwas eingeordnet?}}

{H{Richtig.}}

::::

:::::

:::::collapsible{title="Tipp 1: Woran erkenne ich es?"}

Frage dich: Was kommt heraus? Ein Name, eine Klasse, ein Ja oder Nein? Oder ein neuer Text, ein neues Bild, ein neuer Klang?

:::::

::::protect{password="ki-1-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Diskriminativ:** Spam-Filter (Spam oder nicht), Gesichtserkennung (Besitzerin oder nicht), Pflanzen-App (Name der Pflanze), Handschrifterkennung (welches Zeichen?).

**Generativ:** Bildgenerator, Chatbot, Musikgenerator, künstliche Stimme. Hier entsteht jedes Mal etwas, das es so noch nicht gab.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Beschreiben**

Wähle zwei Beispiele, ein diskriminatives und ein generatives. Beschreibe jedes in drei Sätzen:

1. Was wird **eingegeben**?
2. Was kommt **heraus**?
3. Aus welchen **Beispielen** könnte das System gelernt haben?

::textinput{id="ki-erkennen-erzeugen-beschreiben" placeholder="Beispiel 1: …" height="180px"}

::::

::::protect{password="ki-1-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Mögliche Lösung:

**Pflanzen-App (diskriminativ).** Eingegeben wird ein Foto. Heraus kommt der wahrscheinlichste Pflanzenname. Gelernt hat das System aus vielen Fotos, bei denen Fachleute den Namen notiert haben.

**Chatbot (generativ).** Eingegeben wird eine Frage oder ein Auftrag als Text. Heraus kommt ein neu zusammengesetzter Text. Gelernt hat das System aus sehr vielen Texten.

::::

## Drei Wege zu lernen

Auch beim Lernen selbst gibt es Unterschiede. Du wirst in den nächsten Kapiteln drei Wege ausprobieren. Ihre Fachnamen bekommst du, wenn du sie erlebt hast. Vorab nur die Idee:

| Weg | Was bekommt die Maschine? | Vergleich |
| --- | --- | --- |
| **A** | Beispiele **mit** richtiger Antwort | Karteikarten mit Lösung auf der Rückseite |
| **B** | Daten **ohne** Antwort | einen Karton voller Fotos, die du selbst zu Stapeln ordnest |
| **C** | **Belohnung** oder Strafe für ihr Handeln | ein Spiel lernen, indem du spielst |

::::snippet{#aufgabe}

**Vorhersage:** Welcher Weg passt zu welchem Beispiel? Notiere deine Vermutung. In [Kapitel 5](../05-lernen-durch-belohnung/03-rueckblick) prüfst du sie.

1. Ein Roboter lernt, einen Ball zu balancieren.
2. Eine Pflanzen-App lernt aus Fotos mit Namen.
3. Ein Museum möchte wissen, welche Arten von Besuchern es hat.

::textinput{id="ki-erkennen-erzeugen-wege" placeholder="1: Weg …, weil …" height="110px"}

::::

::::snippet{#challenge}

**Knobelaufgabe: Beides zugleich?**

Ein Übersetzungsprogramm bekommt einen deutschen Satz und gibt einen englischen aus. Eine Suchmaschine ordnet Treffer und schreibt zusätzlich eine Zusammenfassung darüber. Ein Kamerafilter erkennt dein Gesicht und malt Hasenohren dazu.

Zerlege jedes System in Teile. Welche Teile unterscheiden, welche erzeugen? Finde ein weiteres System, in dem beides steckt.

::::

::::protect{password="ki-1-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Übersetzung:** Das Ergebnis ist ein neuer Text, also generativ. Hat man die Ausgangssprache nicht angegeben, muss sie vorher erkannt werden. Dieser Teil ist diskriminativ.

**Suchmaschine:** Das Bewerten der Treffer („passt“ oder „passt nicht“) ist diskriminativ, die Zusammenfassung ist generativ.

**Kamerafilter:** Das Finden des Gesichts ist diskriminativ. Die Hasenohren können eine fertige Grafik sein, dann ist gar keine generative KI beteiligt.

Viele Produkte verbinden mehrere Systeme. Beschreibe deshalb immer, welchen **Teil** du meinst.

::::

<!-- KLP EF: beschreiben vorgegebene Anwendungsbeispiele diskriminativer und generativer
     KI-Systeme (A) -->

---

## Selbsttest

::::multievent

**1. Ein System entscheidet, ob auf einem Röntgenbild ein Knochenbruch zu sehen ist. Was für eine KI ist das?**

{r1{eine generative KI}}

{r1{!eine diskriminative KI}}

{h{Entsteht ein neues Bild oder eine Einordnung?}}

{H{Richtig. Es gibt nur zwei mögliche Antworten: Bruch oder kein Bruch.}}

**2. Was ist typisch für generative KI?**

{r2{Sie braucht keine Trainingsdaten.}}

{r2{!Sie erzeugt neue Daten, die ihren Trainingsdaten ähneln.}}

{r2{Sie wählt immer aus wenigen festen Klassen.}}

{h{Denke an einen Bildgenerator.}}

{H{Richtig.}}

**3. Welche Systeme sind diskriminativ? (Mehrfachauswahl)**

{c3{ein Programm, das Kurzgeschichten schreibt}}

{c3{!ein System, das Verkehrsschilder erkennt}}

{c3{!eine App, die Vogelstimmen einer Art zuordnet}}

{c3{ein Programm, das Vogelstimmen nachahmt}}

{h{Erkennen und zuordnen gehört zusammen.}}

{H{Richtig.}}

**4. Warum ist die Ausgabe einer generativen KI oft schwerer zu prüfen?**

{r4{!Es gibt nicht nur eine richtige Lösung, und Falsches kann überzeugend aussehen.}}

{r4{Man darf sie nicht prüfen.}}

{r4{Sie gibt keine Ausgabe.}}

{h{Sieh dir die letzte Zeile der Vergleichstabelle an.}}

{H{Richtig.}}

**5. Eine KI, die Daten Klassen zuordnet, heißt {t{diskriminativ}}.**

{h{Das Wort kommt vom Unterscheiden.}}

{H{Richtig.}}

**6. Eine Maschine bekommt Beispiele und zu jedem die richtige Antwort. Womit lässt sich das vergleichen?**

{r6{mit einem Spiel, bei dem man erst am Ende gewinnt oder verliert}}

{r6{mit Fotos, die man ohne Vorgabe zu Stapeln ordnet}}

{r6{!mit Karteikarten, auf deren Rückseite die Lösung steht}}

{h{Bei welchem Vergleich kannst du sofort nachsehen, ob du richtig liegst?}}

{H{Richtig. Das ist Weg A. Du lernst ihn im nächsten Kapitel kennen.}}

::::
