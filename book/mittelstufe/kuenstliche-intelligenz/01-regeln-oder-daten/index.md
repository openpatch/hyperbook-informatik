---
name: Regeln oder Daten?
index: 1
lang: de
permaid: maschinen-regeln
scripts:
  - /wc/sortier-karten.js
---

# Regeln oder Daten?

Zwei Programme sollen Werbe-Mails aussortieren. Das eine prüft jede Mail anhand einer Liste verbotener Wörter. Das andere hat zehntausend alte Mails gesehen. Welches ist klüger?

## Hier lernst du …

- was maschinelles Lernen von festen Regeln unterscheidet
- drei Lernarten zu benennen

::::snippet{#definition}
Bei :t[künstlicher Intelligenz]{#kuenstliche-intelligenz} (KI) lösen Maschinen Aufgaben, für die Menschen Intelligenz brauchen.

Beim :t[maschinellen Lernen]{#maschinelles-lernen} schreibt niemand die Regeln auf. Ein Verfahren gewinnt sie aus **Daten**. Das Ergebnis heißt **Modell**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Regel oder gelernt?**

Ordne die Systeme ein.
::::

<sortier-karten id="maschinen-regeln-systeme" titel="Woher kommt das Verhalten?" kategorien="feste Regeln|aus Daten gelernt" karten="Ein Taschenrechner addiert. => feste Regeln ;; Das Handy entsperrt sich mit deinem Gesicht. => aus Daten gelernt => Es wurde mit sehr vielen Gesichtern trainiert. ;; Die Heizung springt unter 19 Grad an. => feste Regeln => Jemand hat den Wert eingestellt. ;; Eine App erkennt die Vogelstimme im Garten. => aus Daten gelernt ;; Die Ampel schaltet alle 40 Sekunden. => feste Regeln ;; Ein Dienst schlägt dir Videos vor. => aus Daten gelernt => Er lernt aus dem Verhalten vieler Menschen. ;; Ein Programm schreibt einen Text über Delfine. => aus Daten gelernt ;; Die Schranke öffnet sich, wenn das Ticket bezahlt ist. => feste Regeln"></sortier-karten>

## Drei Arten zu lernen

::::snippet{#merken}
- **Überwachtes Lernen:** Die Maschine bekommt Beispiele **mit richtiger Antwort**.
- **Unüberwachtes Lernen:** Die Maschine bekommt Daten **ohne Antworten** und sucht selbst nach Ähnlichkeiten.
- **Bestärkendes Lernen:** Die Maschine **probiert aus** und bekommt Belohnungen oder Strafen.
::::

::::snippet{#aufgabe}
**Standardaufgabe: Einen Hund erziehen, Pilze sammeln, Socken sortieren**

Vergleiche mit dem Lernen im Alltag.

a) Ordne jeder Situation eine Lernart zu und begründe:
1. Ein Hund bekommt ein Leckerli, wenn er sich hinsetzt.
2. Eine Pilzsammlerin zeigt dir zwanzig Pilze und nennt jeden beim Namen.
3. Du sortierst einen Berg Socken, ohne dass dir jemand sagt, wie.

b) Erfinde zu jeder Lernart eine eigene Situation.

c) Wo hinkt der Vergleich zwischen Mensch und Maschine?
::::

::textinput{id="maschinen-regeln-alltag" placeholder="1. … 2. … 3. …" height="180px"}

::::protect{password="maschine-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 1. bestärkend, denn auf Verhalten folgt eine Belohnung. 2. überwacht, denn zu jedem Beispiel gehört die richtige Antwort. 3. unüberwacht, denn du findest selbst Gruppen, etwa nach Farbe oder Größe.

c) Zum Beispiel: Menschen verstehen oft schon nach einem Beispiel, worum es geht. Maschinen brauchen viele. Und die Maschine weiß nicht, was ein Hund oder ein Pilz **ist**.

::::

::::snippet{#challenge}
**Knobelaufgabe: Klüger durch Daten?**

Zurück zu den Werbe-Mails. Das Programm mit der Wortliste sperrt jede Mail mit dem Wort „Gewinn“.

a) Finde eine erwünschte Mail, die es sperrt, und eine Werbung, die es durchlässt.

b) Warum kommt das gelernte Modell damit oft besser zurecht?

c) Nenne eine Aufgabe, bei der du **feste Regeln** immer vorziehen würdest. Warum?
::::

::::protect{password="maschine-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Gesperrt würde: „Herzlichen Glückwunsch zum Gewinn der Mathe-Olympiade!“ Durchgelassen würde: „Dein iPhone-Gew1nn wartet.“

b) Es berücksichtigt viele Merkmale gleichzeitig, etwa Absender, Links und Wortkombinationen, und kann mit neuen Beispielen nachtrainiert werden.

c) Zum Beispiel beim Berechnen von Noten oder Steuern: Die Regeln sind bekannt, das Ergebnis muss immer stimmen und sich genau erklären lassen.

::::

---

## Selbsttest

::::multievent

**1. Was unterscheidet maschinelles Lernen vor allem von festen Regeln?**

{r1{Man braucht keinen Computer.}}

{r1{!Die Regeln werden aus Daten gewonnen und nicht von Hand geschrieben.}}

{r1{Das Programm wird schneller.}}

{H{Richtig.}}

**2. Welche Lernart arbeitet mit Belohnungen?**

{r2{!bestärkendes Lernen}}

{r2{unüberwachtes Lernen}}

{r2{überwachtes Lernen}}

{H{Richtig.}}

**3. Zu jedem Beispiel gehört die richtige Antwort. Welche Lernart ist das?**

{r3{!überwachtes Lernen}}

{r3{unüberwachtes Lernen}}

{r3{bestärkendes Lernen}}

{H{Richtig.}}

**4. Wann sind feste Regeln besser?**

{r4{!wenn die Regeln bekannt sind und das Ergebnis immer stimmen muss}}

{r4{wenn niemand die Regeln kennt}}

{H{Richtig.}}

::::
