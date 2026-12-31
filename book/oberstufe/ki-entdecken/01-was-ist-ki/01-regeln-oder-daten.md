---
title: Regeln oder Daten?
index: 1
permaid: ki-regeln-oder-daten
---

# Regeln oder Daten?

Dein Postfach läuft über. Du willst unerwünschte Werbung automatisch aussortieren. Welche Anweisung würdest du einem Computer geben, damit er Werbung erkennt?

## Ein Filter aus festen Regeln

Hier sind acht erfundene Nachrichten. Ein Mensch hat bei jeder notiert, ob sie Spam ist, also unerwünschte Werbung oder Betrug.

| Nr. | Nachricht | Spam? |
| --- | --- | --- |
| 1 | Gratis Eintrittskarten! Jetzt klicken! | ja |
| 2 | Das Training am Dienstag fällt aus. | nein |
| 3 | Du hast gewonnen! Klicke hier. | ja |
| 4 | Wir haben 3 : 1 gewonnen! Fotos im Anhang. | nein |
| 5 | Dein Paket wartet. Zahle 2 € Zollgebühr. | ja |
| 6 | Gratis Eis beim Sommerfest! | nein |
| 7 | Letzte Mahnung: Dein Konto wird gesperrt! | ja |
| 8 | Kannst du mir die Hausaufgabe erklären? | nein |

::::snippet{#aufgabe}

**Basisaufgabe: Eine Regel prüfen**

Jemand schlägt diese Regel vor: *Enthält die Nachricht das Wort „gratis“ oder das Wort „gewonnen“, dann ist sie Spam. Sonst nicht.*

a) Schätze zuerst: Bei wie vielen der acht Nachrichten liegt die Regel falsch?

b) Wende die Regel auf jede Nachricht an und zähle nach.

c) Es gibt zwei Arten von Fehlern. Beschreibe beide.

::::

:::::collapsible{title="Tipp 1: Wie gehe ich vor?"}

Markiere zuerst alle Nachrichten, in denen eines der beiden Wörter steht. Das sind die Nachrichten, die der Filter aussortiert.

:::::

:::::collapsible{title="Tipp 2: zu c)"}

Vergleiche mit der letzten Spalte. Welche Nachricht verschwindet zu Unrecht? Welche kommt zu Unrecht durch?

:::::

::::protect{password="ki-1-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Die Regel sortiert die Nachrichten 1, 3, 4 und 6 aus. Richtig sind 1 und 3, falsch sind 4 und 6. Die Nachrichten 5 und 7 übersieht sie. Damit liegt sie bei **4 von 8** Nachrichten falsch.

c) **Fehlalarm:** Eine erwünschte Nachricht wird aussortiert (4 und 6). **Übersehen:** Spam kommt durch (5 und 7).

::::

::::snippet{#aufgabe}

**Standardaufgabe: Eigene Regeln**

a) Formuliere höchstens drei Regeln, die alle acht Nachrichten richtig einordnen.

b) Erfinde zwei neue Nachrichten, eine erwünschte und eine unerwünschte, an denen deine Regeln scheitern.

c) Tauscht eure Regeln aus. Schafft ihr es, die Regeln der anderen zu überlisten?

::textinput{id="ki-regeln-oder-daten-regeln" placeholder="Meine Regeln: 1. Wenn … dann …" height="140px"}

::::

::::protect{password="ki-1-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel: Spam ist eine Nachricht, wenn sie (1) das Wort „klick“ enthält, (2) zu einer Zahlung auffordert („Zahle“) oder (3) mit einer Sperrung droht („gesperrt“). Damit sind 1, 3, 5 und 7 erkannt und 2, 4, 6 und 8 kommen durch.

b) Zum Beispiel erwünscht, aber aussortiert: „Klick mal auf das Foto von unserer Katze!“ Unerwünscht, aber durchgelassen: „Verdiene 500 € am Tag, ganz ohne Arbeit.“

c) Mit etwas Fantasie lässt sich jede kurze Regelliste überlisten. Betrüger ändern außerdem ihre Texte, sobald ein Filter sie erkennt. Dann muss jemand die Regeln wieder anpassen.

::::

## Aus Beispielen lernen

Statt Regeln zu schreiben, kann man auch **Beispiele** sammeln: Tausende Nachrichten, bei denen feststeht, ob sie Spam sind. Ein Lernverfahren sucht darin selbst nach Hinweisen, die Spam von erwünschter Post unterscheiden. Ändern sich die Betrugsmaschen, sammelt man neue Beispiele und lässt noch einmal lernen.

::::snippet{#definition}

Ein **regelbasiertes System** folgt Regeln, die Menschen festgelegt haben.

Ein **datenbasiertes System** leitet seine Regeln mit einem Lernverfahren aus Beispieldaten ab. Das nennt man :t[maschinelles Lernen]{#maschinelles-lernen}. Das Ergebnis des Lernens heißt **Modell**.

::::

```mermaid
flowchart LR
    subgraph R ["Regelbasiert"]
        A["Mensch schreibt<br/>Regeln"] --> B["Programm wendet<br/>Regeln an"]
    end
    subgraph D ["Datenbasiert"]
        C["Mensch sammelt<br/>Beispiele"] --> E["Lernverfahren<br/>erzeugt ein Modell"] --> F["Programm wendet<br/>Modell an"]
    end
```

Der Begriff :t[Künstliche Intelligenz]{#kuenstliche-intelligenz} (KI) ist weiter gefasst und nicht scharf abgegrenzt. Er steht für Systeme, die Aufgaben lösen, für die man sonst menschliche Intelligenz braucht. Auch regelbasierte Systeme wurden und werden so genannt, etwa ein Schachprogramm mit festen Bewertungsregeln. Heute meint man mit KI meistens Systeme, die aus Daten gelernt haben.

::::snippet{#merken}

Regeln sind gut, wenn sich die Aufgabe **genau beschreiben** lässt. Man kann dann nachlesen, warum das System so entscheidet. Lernen aus Daten hilft, wenn niemand die Regeln vollständig aufschreiben kann, es aber **viele Beispiele** gibt.

::::

::::snippet{#aufgabe}

**Regeln oder Daten?** Entscheide für jedes System, was besser passt, und begründe kurz.

a) Ein Getränkeautomat gibt das Wechselgeld zurück.

b) Eine App erkennt auf einem Foto, welche Blume darauf zu sehen ist.

c) Eine Ampel schaltet nachts auf gelbes Blinken.

d) Ein Dienst schlägt Lieder vor, die dir gefallen könnten.

e) Ein Handy wandelt Gesprochenes in Text um.

::::

::::protect{password="ki-1-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Regeln.** Der Betrag lässt sich genau ausrechnen. Ein gelerntes Modell, das manchmal falsch liegt, will hier niemand.

b) **Daten.** Niemand kann alle Blumen, Blickwinkel und Lichtverhältnisse in Regeln fassen. Beispielfotos gibt es viele.

c) **Regeln.** Eine Uhrzeit genügt.

d) **Daten.** Geschmack ist schwer zu beschreiben. Der Dienst nutzt, was du und andere gehört haben.

e) **Daten.** Jede Stimme klingt anders. Regeln für alle Aussprachen kann niemand aufschreiben.

::::

::::snippet{#challenge}

**Knobelaufgabe: Der Stuhl**

Schreibe Regeln, mit denen ein Computer auf einem Foto einen Stuhl von allem anderen unterscheiden kann. Dein Gegenüber sucht Stühle, die deine Regeln nicht erkennen, und Dinge, die fälschlich als Stuhl gelten.

- Wie viele Runden braucht ihr, bis niemandem mehr ein Gegenbeispiel einfällt?
- Welche Beispiele müsste man sammeln, damit ein lernendes System die Aufgabe schafft? Was wäre eine **schlechte** Sammlung?

::::

<!-- KLP EF: erläutern Funktionsweisen und Möglichkeiten unterschiedlicher Arten des
     informatischen Problemlösens; Vorbereitung auf: beschreiben die grundlegenden
     Funktionsweisen der Arten des maschinellen Lernens (A) -->

---

## Selbsttest

::::multievent

**1. Woher hat ein datenbasiertes System seine Regeln?**

{r1{!Ein Lernverfahren leitet sie aus Beispielen ab.}}

{r1{Das System denkt sie sich ohne Vorgaben aus.}}

{r1{Programmiererinnen und Programmierer schreiben sie einzeln auf.}}

{h{Was sammelt man, bevor das Lernen beginnt?}}

{H{Richtig. Ohne Beispiele gibt es nichts zu lernen.}}

**2. Ein Filter sortiert eine erwünschte Nachricht aus. Was ist das für ein Fehler?**

{r2{gar kein Fehler}}

{r2{ein übersehener Fall}}

{r2{!ein Fehlalarm}}

{h{Der Filter hat Alarm geschlagen, obwohl alles in Ordnung war.}}

{H{Richtig.}}

**3. Für welche Aufgaben sind feste Regeln die bessere Wahl? (Mehrfachauswahl)**

{c3{!Wechselgeld berechnen}}

{c3{!eine Tür nachts um 22 Uhr verriegeln}}

{c3{Handschrift lesen}}

{c3{Tierstimmen auf Tonaufnahmen erkennen}}

{h{Wo kannst du genau aufschreiben, was zu tun ist?}}

{H{Richtig. Beide Aufgaben lassen sich vollständig beschreiben.}}

**4. Das Ergebnis des maschinellen Lernens nennt man {t{Modell}}.**

{h{Das Wort steht im Kasten mit der Definition.}}

{H{Richtig.}}

**5. Betrüger ändern ihre Texte. Was tut man bei einem datenbasierten Spam-Filter?**

{r5{Man wartet, bis sich das Modell von allein an die neuen Texte gewöhnt.}}

{r5{Man löscht alle alten Beispiele.}}

{r5{!Man sammelt neue Beispiele und lässt noch einmal lernen.}}

{h{Das Modell kennt nur, was in seinen Beispielen vorkam.}}

{H{Richtig.}}

**6. Welche Aussage über KI stimmt?**

{r6{KI ist ein genau abgegrenzter Begriff.}}

{r6{Jedes Programm ist KI.}}

{r6{!Heute meint man damit meistens Systeme, die aus Daten gelernt haben.}}

{h{Lies noch einmal den Absatz nach dem Schaubild.}}

{H{Richtig. Der Begriff ist weit und nicht scharf abgegrenzt.}}

::::
