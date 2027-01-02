---
name: Lernen mit Beispielen
index: 2
lang: de
permaid: maschinen-beispiele
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Lernen mit Beispielen

Auf dem Schulhof sitzen Vögel. Die Bio-AG hat fünfzehn gemessen und bestimmt. Kann eine Maschine daraus lernen, den sechzehnten zu erkennen?

## Für dieses Kapitel musst du …

- die drei Lernarten kennen ([Kapitel 1](../01-regeln-oder-daten))

## Hier lernst du …

- aus Daten einen Entscheidungsbaum zu bauen
- ein Modell mit neuen Daten zu testen
- das Ergebnis eines Modells zu deuten

::::snippet{#definition}
- :t[Trainingsdaten]{#trainingsdaten} sind die Beispiele, aus denen die Maschine lernt.
- Ein **Merkmal** ist eine Eigenschaft, etwa die Länge. Die richtige Antwort heißt **Label** (Etikett).
- Ein :t[Entscheidungsbaum]{#entscheidungsbaum} stellt eine Frage nach der anderen, bis die Antwort feststeht.
- :t[Testdaten]{#testdaten} sind Beispiele, die beim Training **nicht** dabei waren.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Von Hand**

Baue den Baum selbst. Wähle eine Frage, sieh dir die Gruppen an und frage weiter, bis in jeder Gruppe nur noch eine Vogelart ist.

a) Mit welcher Frage trennst du möglichst viele Vögel auf einmal?

b) Wie viele Fragen braucht dein Baum insgesamt?
::::

<ki-entscheidungsbaum id="maschinen-beispiele-hand" titel="Vögel auf dem Schulhof" daten="Länge (cm),Farbe,Gang,Antwort;15,braun,hüpft,Spatz;14,braun,hüpft,Spatz;16,braun,hüpft,Spatz;14,gelb,hüpft,Kohlmeise;13,gelb,hüpft,Kohlmeise;15,gelb,hüpft,Kohlmeise;25,schwarz,hüpft,Amsel;24,schwarz,hüpft,Amsel;26,schwarz,hüpft,Amsel;33,grau,läuft,Taube;32,grau,läuft,Taube;34,grau,läuft,Taube;47,schwarz,läuft,Krähe;45,schwarz,läuft,Krähe;48,schwarz,läuft,Krähe" testdaten="15,braun,hüpft,Spatz;46,schwarz,läuft,Krähe;31,grau,läuft,Taube;14,gelb,hüpft,Kohlmeise;25,braun,hüpft,Amsel"></ki-entscheidungsbaum>

::::collapsible{title="Tipp"}

Mit einer Frage allein geht es nicht. Eine gute erste Frage macht aus einer gemischten Gruppe zwei Gruppen, die schon deutlich weniger gemischt sind.

::::

::::protect{password="maschine-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel „Gang = läuft?“. Das trennt Tauben und Krähen von allen anderen. Auch „Länge“ mit einer Grenze um 20 cm ist gut.

b) Vier Fragen genügen, weil fünf Arten zu trennen sind. Jede Ja-nein-Frage macht aus einer Gruppe zwei.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Die Maschine sucht**

Hier darf die Maschine die Fragen selbst suchen.

a) Lass sie den Baum bauen. Vergleiche ihn mit deinem: Welche Fragen sind gleich?

b) Prüfe beide Bäume mit den **Testdaten**. Der fünfte Testvogel ist eine **weibliche Amsel**. Sie ist braun. Was sagen die Bäume?

c) Erkläre: Warum kann ein Baum, der bei allen Trainingsdaten richtigliegt, bei neuen Vögeln falschliegen?
::::

<ki-entscheidungsbaum id="maschinen-beispiele-automatik" automatik titel="Die Maschine baut" daten="Länge (cm),Farbe,Gang,Antwort;15,braun,hüpft,Spatz;14,braun,hüpft,Spatz;16,braun,hüpft,Spatz;14,gelb,hüpft,Kohlmeise;13,gelb,hüpft,Kohlmeise;15,gelb,hüpft,Kohlmeise;25,schwarz,hüpft,Amsel;24,schwarz,hüpft,Amsel;26,schwarz,hüpft,Amsel;33,grau,läuft,Taube;32,grau,läuft,Taube;34,grau,läuft,Taube;47,schwarz,läuft,Krähe;45,schwarz,läuft,Krähe;48,schwarz,läuft,Krähe" testdaten="15,braun,hüpft,Spatz;46,schwarz,läuft,Krähe;31,grau,läuft,Taube;14,gelb,hüpft,Kohlmeise;25,braun,hüpft,Amsel"></ki-entscheidungsbaum>

::textinput{id="maschinen-beispiele-vergleich" placeholder="a) … b) … c) …" height="160px"}

::::protect{password="maschine-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Das hängt von den Fragen ab. Ein Baum, der „braun“ mit „Spatz“ gleichsetzt, hält die weibliche Amsel für einen Spatz. Ein Baum, der hüpfende Vögel zuerst nach der **Länge** trennt, liegt richtig.

c) In den Trainingsdaten kommen nur schwarze Amseln vor. Der Baum kann nicht wissen, dass es braune gibt. Er hat gelernt, was in **diesen** Daten zusammenpasst, nicht, was eine Amsel ist.

::::

::::snippet{#challenge}
**Knobelaufgabe: Der Unbekannte**

Ein Rotkehlchen landet: 14 cm, braun, hüpft.

a) Was antwortet der Baum? Kann er „Kenne ich nicht“ sagen?

b) Welches Merkmal würdest du zusätzlich erheben?

c) Eine Vogel-App antwortet: „Spatz, 96 % sicher“. Was bedeutet diese Zahl, und was bedeutet sie nicht?
::::

::::protect{password="maschine-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Er antwortet „Spatz“. Ein Entscheidungsbaum wählt immer eine Antwort, die er aus dem Training kennt.

b) Zum Beispiel „rote Brust“. Außerdem braucht man Rotkehlchen in den Trainingsdaten, sonst nützt das Merkmal nichts.

c) Unter allem, was das Modell kennt, passt „Spatz“ am besten. Es bedeutet nicht, dass die Antwort in 96 von 100 Fällen stimmt, vor allem nicht bei Vögeln, die im Training fehlten.

::::

::::snippet{#merken}
**Überwachtes Lernen:** Aus Beispielen mit Label entsteht ein Modell. Ob es etwas taugt, zeigen erst Daten, die es **noch nie gesehen** hat.
::::

---

## Selbsttest

::::multievent

**1. Was ist ein Label?**

{r1{eine Frage im Baum}}

{r1{die Anzahl der Beispiele}}

{r1{!die richtige Antwort zu einem Beispiel}}

{H{Richtig.}}

**2. Warum testet man mit neuen Daten?**

{r2{Neue Daten sind kürzer.}}

{r2{Alte Daten sind verboten.}}

{r2{!Auswendig Gelerntes zählt nicht als Können.}}

{H{Richtig.}}

**3. In einer Gruppe sind nur noch Tauben. Was tut der Baum?**

{r3{!Er fragt nicht weiter und antwortet „Taube“.}}

{r3{Er stellt noch eine Frage.}}

{H{Richtig.}}

**4. Von 5 Testvögeln wird einer falsch erkannt. Wie viel Prozent sind richtig? {z{80}}**

{H{Richtig.}}

**5. Was antwortet ein Entscheidungsbaum bei einer Vogelart, die im Training fehlte?**

{r5{„Kenne ich nicht“}}

{r5{!eine der gelernten Arten}}

{H{Richtig.}}

::::
