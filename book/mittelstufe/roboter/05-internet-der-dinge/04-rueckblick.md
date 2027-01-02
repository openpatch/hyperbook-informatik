---
title: Rückblick
index: 4
lang: de
permaid: roboter-5-rueckblick
scripts:
  - /wc/smart-home-regeln.js
---

# Rückblick

Dinge, die reden, Regeln, die streiten, und die Frage, ob es das alles braucht.

## Das kann ich jetzt

- [ ] Ich kann erklären, wie Geräte über einen **Vermittler** Nachrichten austauschen. ([Wie Dinge miteinander reden](./01-dinge-vernetzen))
- [ ] Ich kann **Regeln** entwerfen und **Konflikte** auflösen. ([Regeln für ein Haus](./02-regeln))
- [ ] Ich kann **Anwendungsbereiche** nach Kriterien ordnen und beurteilen. ([Wo vernetzte Dinge helfen](./03-anwendungsbereiche))

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Alarm mit Fehlalarm**

Der Alarm soll angehen, wenn niemand da ist und sich etwas bewegt. An diesem Tag bewegt sich um 10 Uhr etwas im leeren Haus. Daran erkennst du, ob deine Regel funktioniert.

a) Erstelle die Regel, sodass beide Wünsche erfüllt sind.

b) Es stellt sich heraus: Um 10 Uhr fuhr nur der Saugroboter. Wie verhinderst du solche Fehlalarme in Zukunft?
::::

<smart-home-regeln id="roboter-5-rueckblick-alarm" titel="Die Alarmanlage" regeln="Anwesend = nein -> Alarm = an" ziele="Alarm = an @ 10-11 ;; Alarm = aus @ 11-15"></smart-home-regeln>

::::protect{password="robo-5-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Wenn Anwesend = nein **und** Bewegung = ja, dann Alarm = an. Er schlägt um 10 Uhr an.

b) Zum Beispiel den Saugroboter fahren lassen, wenn jemand da ist, oder die Regel um eine Uhrzeit ergänzen. Mit der Uhrzeit ist das Haus in dieser Stunde aber ungeschützt. Besser wäre ein Sensor, der nur auf Türen und Fenster reagiert.

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Beratung**

Oma Krüger (erfunden, 81) lebt allein. Ihr Enkel möchte Kameras in allen Räumen aufstellen, „damit nichts passiert“. Sie möchte das nicht.

a) Schlage eine Lösung mit weniger Daten vor.

b) Beurteile beide Lösungen nach drei Kriterien.

c) Wer sollte entscheiden?
::::

::::protect{password="robo-5-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel ein Notrufknopf am Handgelenk oder ein Sturzmelder, der nur im Notfall eine Nachricht schickt.

b) Nutzen: Beide melden Notfälle, die Kamera nur, wenn jemand hinsieht. Daten: Die Kamera zeigt das ganze Privatleben, der Knopf fast nichts. Ausfall: Beide brauchen Strom und Netz. Der Knopf muss getragen werden.

c) Oma Krüger. Es sind ihre Wohnung und ihre Daten.

::::

---

## Selbsttest

::::multievent

**1. Wer verteilt Nachrichten an alle, die sich für ein Thema angemeldet haben?**

{r1{der Sensor}}

{r1{!der Vermittler}}

{r1{der Aktor}}

{H{Richtig.}}

**2. Wie löst man einen Konflikt zwischen einer Regel und ihrer Ausnahme?**

{r2{Man löscht alle Regeln.}}

{r2{Man kauft ein zweites Gerät.}}

{r2{!Man baut die Ausnahme als Bedingung in die Regel ein.}}

{H{Richtig.}}

**3. Welche Kriterien helfen beim Beurteilen? (mehrere Antworten)**

{c3{!Nutzen}}

{c3{Farbe des Geräts}}

{c3{!Daten}}

{H{Richtig.}}

::::
