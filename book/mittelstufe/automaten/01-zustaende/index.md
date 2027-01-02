---
name: Was sich ein Gerät merkt
index: 1
lang: de
permaid: zustaende-merken
scripts:
  - /wc/sortier-karten.js
  - /wc/zustands-automat.js
---

# Was sich ein Gerät merkt

Ein Lichtschalter mit einem einzigen Taster: Einmal drücken macht hell, noch einmal drücken macht dunkel. Der Taster ist jedes Mal derselbe. Was hat sich geändert?

## Hier lernst du …

- was ein Zustand ist und wann ein Gerät mehrere braucht
- Eingaben, Übergänge und Aktionen zu unterscheiden

## Zwei Zustände

::::snippet{#aufgabe}
**Ausprobieren**

Drücke mehrmals auf „Taster“. Beobachte die Lampe, das Diagramm und die Zeile „Weg“.
::::

<zustands-automat id="zustaende-merken-licht" fest titel="Ein Lichtschalter" eingaben="Taster" zustaende=">aus@170,120; an@430,120" uebergaenge="aus | Taster | an ;; an | Taster | aus" bild="aus=lampe:0; an=lampe:1"></zustands-automat>

::::snippet{#definition}
- Ein **Zustand** ist alles, was sich ein Gerät gerade merkt.
- Eine **Eingabe** kommt von außen: ein Knopfdruck, eine Münze, ein Sensorwert oder abgelaufene Zeit.
- Ein **Übergang** legt fest, in welchen Zustand eine Eingabe führt.
- Eine **Aktion** ist das, was das Gerät bei einem Übergang tut.

Ein Gerät, das man so beschreiben kann, nennt man :t[Automat]{#automat}. Die Zeichnung heißt :t[Zustandsübergangsdiagramm]{#zustandsuebergangsdiagramm}: Zustände sind Kästen, Übergänge sind Pfeile. An jedem Pfeil steht **Eingabe / Aktion**. Der Pfeil ohne Anfang zeigt auf den **Startzustand**.
::::

## Das Drehkreuz

Am Eingang eines Freizeitparks steht ein Drehkreuz. Nach einer Münze lässt es genau eine Person durch.

::::snippet{#aufgabe}
**Erst vorhersagen**

Das Drehkreuz ist gesperrt. Nacheinander passiert: Münze, Drücken, Drücken, Münze. In welchem Zustand ist es danach? Wie oft hat es sich gedreht? Schreibe deine Vermutung auf und prüfe sie.
::::

::textinput{id="zustaende-merken-vorhersage" placeholder="Zustand: … Drehungen: …" height="80px"}

<zustands-automat id="zustaende-merken-drehkreuz" fest titel="Ein Drehkreuz" eingaben="Münze; Drücken" zustaende=">gesperrt@170,130; frei@430,130" uebergaenge="gesperrt | Münze | frei | entriegeln ;; gesperrt | Drücken | gesperrt | klemmt ;; frei | Drücken | gesperrt | dreht sich ;; frei | Münze | frei | Münze behalten" bild="gesperrt=⛔; frei=🚶"></zustands-automat>

::::collapsible{title="Auflösung"}

Der Weg ist gesperrt → frei → gesperrt → gesperrt → frei. Am Ende ist das Kreuz **frei**, und es hat sich **einmal** gedreht.

::::

## Aufgaben

::::snippet{#aufgabe}
**Basisaufgabe: Was ist was?**

Ein Kopfhörer hat **eine** Taste. Ordne die Karten zu.
::::

<sortier-karten id="zustaende-merken-begriffe" titel="Kopfhörer mit einer Taste" kategorien="Zustand|Eingabe|Aktion" karten="Musik läuft => Zustand => Das merkt sich der Kopfhörer, bis etwas passiert. ;; Taste kurz drücken => Eingabe ;; Signalton „Bluetooth verbunden“ abspielen => Aktion ;; Musik ist angehalten => Zustand ;; Taste drei Sekunden halten => Eingabe => Kurz und lang drücken sind zwei verschiedene Eingaben. ;; ausgeschaltet => Zustand ;; das nächste Lied beginnen => Aktion"></sortier-karten>

::::collapsible{title="Tipp"}

Ein Zustand **dauert an**. Eine Eingabe und eine Aktion passieren in einem Moment. Die Eingabe kommt von außen, die Aktion vom Gerät.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Die Schreibtischlampe**

Eine Lampe hat einen Taster. Er schaltet reihum: aus, hell, gedimmt, wieder aus. Außerdem gibt es einen Bewegungsmelder. Meldet er „niemand da“, geht die Lampe aus, egal wie hell sie war.

a) Wie viele Zustände braucht die Lampe, wie viele Eingaben gibt es?

b) Vervollständige die Tabelle unter dem Diagramm.

c) Führe die Tests aus.
::::

<zustands-automat id="zustaende-merken-lampe" titel="Die Schreibtischlampe" eingaben="Taster; niemand da" zustaende=">aus@120,130; hell@330,60; gedimmt@520,200" uebergaenge="aus | Taster | hell" bild="aus=lampe:0; hell=lampe:1; gedimmt=lampe:0.4" tests="Taster => hell ;; Taster, Taster => gedimmt ;; Taster, Taster, Taster => aus ;; Taster, niemand da => aus ;; Taster, Taster, niemand da => aus ;; niemand da => aus"></zustands-automat>

::::collapsible{title="Tipp: Wie viele Übergänge?"}

Jeder Zustand braucht für jede Eingabe eine Antwort. Drei Zustände mal zwei Eingaben ergibt sechs Übergänge. Auch „bleibt aus“ ist einer.

::::

::::protect{password="zustand-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Drei Zustände, zwei Eingaben.

b)

| Zustand | Taster | niemand da |
| --- | --- | --- |
| aus | hell | aus |
| hell | gedimmt | aus |
| gedimmt | aus | aus |

::::

::::snippet{#challenge}
**Knobelaufgabe: Vergesslich oder schlau?**

a) Das Drehkreuz bekommt drei Münzen hintereinander. Wie viele Personen dürfen durch? Ist das fair?

b) Verändere den Plan im Kopf: Das Kreuz soll sich bis zu **drei** bezahlte Eintritte merken. Wie viele Zustände brauchst du?

c) Geht es auch mit beliebig vielen Personen? Begründe.
::::

::::protect{password="zustand-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nur eine. Der Automat merkt sich nicht, dass er schon Geld für zwei weitere hat.

b) Vier: gesperrt, frei für 1, frei für 2, frei für 3.

c) Nein. Jede mögliche Anzahl bräuchte einen eigenen Zustand, und ein Automat hat nur endlich viele. Echte Geräte benutzen dafür zusätzlich einen Zähler, also eine Variable.

::::

::::snippet{#merken}
Ein Gerät braucht so viele Zustände, wie es Situationen gibt, in denen es auf dieselbe Eingabe **verschieden** reagieren soll.
::::

---

## Selbsttest

::::multievent

**1. Warum passiert beim selben Taster einmal „hell“ und einmal „dunkel“?**

{r1{!Die Lampe ist in verschiedenen Zuständen.}}

{r1{Die Lampe wählt zufällig.}}

{r1{Der Taster ist kaputt.}}

{H{Richtig.}}

**2. Was ist „Zeit abgelaufen“ bei einer Ampel?**

{r2{ein Zustand}}

{r2{eine Aktion}}

{r2{!eine Eingabe}}

{H{Richtig.}}

**3. Ein Automat hat 4 Zustände und 3 Eingaben. Wie viele Übergänge muss man festlegen? {z{12}}**

{H{Richtig.}}

**4. Woran erkennst du im Diagramm den Startzustand?**

{r4{!Auf ihn zeigt ein Pfeil ohne Anfang.}}

{r4{Er hat die meisten Pfeile.}}

{r4{Er steht immer oben.}}

{H{Richtig.}}

**5. Was steht an einem Pfeil vor dem Schrägstrich?**

{r5{die Aktion}}

{r5{!die Eingabe}}

{r5{der nächste Zustand}}

{H{Richtig.}}

::::
