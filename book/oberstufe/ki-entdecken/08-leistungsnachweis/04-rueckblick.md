---
title: Rückblick auf den ganzen Lernpfad
index: 4
permaid: ki-rueckblick
---

# Rückblick auf den ganzen Lernpfad

## Das kann ich jetzt

- [ ] Ich kann diskriminative und generative KI-Systeme an Beispielen beschreiben. ([Kapitel 1](../01-was-ist-ki), [Kapitel 6](../06-generative-ki))
- [ ] Ich kann überwachtes, unüberwachtes und bestärkendes Lernen beschreiben. ([Kapitel 5](../05-lernen-durch-belohnung/03-rueckblick))
- [ ] Ich kann den Unterschied von Trainings- und Testdaten erläutern. ([Kapitel 2](../02-entscheidungsbaeume/02-trainieren-und-testen))
- [ ] Ich kann ein Modell trainieren und meine Versuche dokumentieren. ([Kapitel 3](../03-ein-modell-trainieren))
- [ ] Ich kann Möglichkeiten und Grenzen eines KI-Systems erläutern. ([Kapitel 7](../07-grenzen-und-datensicherheit/01-moeglichkeiten-und-grenzen))
- [ ] Ich kann Fälle mit den Schutzzielen der Datensicherheit beurteilen. ([Kapitel 7](../07-grenzen-und-datensicherheit/02-sind-die-daten-sicher))
- [ ] Ich kann begründen, wie ich generative KI überlegt nutze. ([Kapitel 6](../06-generative-ki/02-antworten-pruefen))

## Gemischte Aufgaben

> **Der erfundene Fall:** Ein Zoo entwickelt drei Systeme. **System A** erkennt auf Kamerabildern, welches Tier gerade frisst. **System B** teilt die Besuchstage in Gruppen ein, ohne dass jemand die Gruppen vorgibt. **System C** steuert die Heizung im Tropenhaus und bekommt Punkte, wenn die Temperatur stimmt und wenig Energie verbraucht wird. Zusätzlich beantwortet ein **Chatbot** Fragen der Gäste.

::::snippet{#aufgabe}

**Basisaufgabe: Einordnen**

a) Ordne den Systemen A, B und C die passende Art des maschinellen Lernens zu und begründe.

b) Welches der vier Systeme ist generativ?

c) Welche Daten braucht System A zum Trainieren, welche zum Testen?

::::

:::::collapsible{title="Tipp"}

Suche nach Labels, nach Gruppen und nach Punkten.

:::::

::::protect{password="ki-8-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **A: überwacht**, denn zu den Trainingsbildern muss bekannt sein, welches Tier zu sehen ist. **B: unüberwacht**, es gibt keine vorgegebenen Gruppen. **C: bestärkend**, das System wird für sein Handeln belohnt.

b) Der Chatbot. Er erzeugt neue Texte.

c) Beides sind Kamerabilder mit dem richtigen Tiernamen. Die Testbilder dürfen im Training **nicht** vorgekommen sein. Sie zeigen, ob A auch neue Bilder richtig erkennt.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Erläutern und beurteilen**

a) System A erkennt im Training 99 % der Bilder richtig, im Test 71 %. Alle Trainingsbilder stammen von sonnigen Tagen. Erläutere zwei mögliche Ursachen für den Unterschied.

b) Der Chatbot nennt falsche Fütterungszeiten. Erkläre, wie das passieren kann, obwohl die richtigen Zeiten auf der Webseite stehen.

c) System C hängt am offenen Gäste-WLAN. Beurteile die Datensicherheit mit den drei Schutzzielen.

::::

:::::collapsible{title="Tipp zu a)"}

Eine Ursache liegt im Modell, die andere in den Daten.

:::::

::::protect{password="ki-8-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Überanpassung:** Das Modell hat Einzelheiten der Trainingsbilder auswendig gelernt. **Unpassende Daten:** Trübe Tage und Regen kamen im Training nicht vor, im Test vermutlich schon.

b) Ein Chatbot erzeugt wahrscheinliche Wortfolgen. Eine Uhrzeit klingt an dieser Stelle immer passend, auch die falsche. Er liest nicht zuverlässig auf der Webseite nach, wenn das nicht eigens eingebaut ist.

c) **Integrität:** Jemand im WLAN könnte falsche Temperaturen senden. **Verfügbarkeit:** Bei Überlastung oder Ausfall des WLANs wird nicht mehr geregelt, was für die Tiere gefährlich ist. **Vertraulichkeit:** Temperaturen sind nicht geheim. *Urteil:* So nicht vertretbar. Nötig sind ein eigenes, geschütztes Netz und eine einfache Notregelung mit festen Grenzwerten.

::::

::::snippet{#challenge}

**Knobelaufgabe: Die Landkarte**

Stelle den gesamten Lernpfad auf einem einzigen Blatt dar. Verbinde mindestens zehn Fachwörter mit beschrifteten Pfeilen, zum Beispiel *Testdaten – zeigen → Überanpassung*. Vergleicht eure Landkarten. Welche Verbindungen fehlen bei dir?

::::

---

## Selbsttest

::::multievent

**1. Eine KI schreibt eine Zusammenfassung. Was für ein System ist das?**

{r1{!generativ}}

{r1{diskriminativ}}

{h{Es entsteht ein neuer Text.}}

{H{Richtig.}}

**2. Woran misst du, ob dein Modell für neue Fälle taugt?**

{r2{!am Ergebnis auf den Testdaten}}

{r2{am Ergebnis auf den Trainingsdaten}}

{r2{an der Zahl der Durchläufe}}

{h{Welche Daten kennt das Modell noch nicht?}}

{H{Richtig.}}

**3. Welche Art zu lernen braucht Labels?**

{r3{bestärkendes Lernen}}

{r3{unüberwachtes Lernen}}

{r3{!überwachtes Lernen}}

{h{Karteikarten mit Lösung.}}

{H{Richtig.}}

**4. Ein Baum mit null Trainingsfehlern macht im Test viele Fehler. Wie heißt das?**

{r4{!Überanpassung}}

{r4{Unteranpassung}}

{r4{Integrität}}

{h{Er hat zu viel auswendig gelernt.}}

{H{Richtig.}}

**5. Unbekannte löschen alle Messdaten, eine Kopie gibt es nicht. Welches Schutzziel ist vor allem verletzt?**

{r5{Vertraulichkeit}}

{r5{!Verfügbarkeit}}

{h{Die Daten fehlen, wenn man sie braucht.}}

{H{Richtig.}}

**6. Was trifft auf große Sprachmodelle zu? (Mehrfachauswahl)**

{c6{Sie geben nur geprüfte Tatsachen aus.}}

{c6{Sie brauchen keine Trainingsdaten.}}

{c6{!Sie können falsche Aussagen überzeugend formulieren.}}

{c6{!Sie erzeugen Texte nach Wahrscheinlichkeit.}}

{h{Denke an die Stadt Berlin und das Land Italien.}}

{H{Richtig.}}

**7. Ein Modell ordnet 18 von 24 Testbeispielen richtig zu. Wie viel Prozent sind das? {z{75}} %**

{h{Teile 18 durch 24.}}

{H{Richtig.}}

::::
