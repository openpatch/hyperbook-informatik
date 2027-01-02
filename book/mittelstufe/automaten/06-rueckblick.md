---
title: Rückblick
index: 6
lang: de
permaid: zustaende-rueckblick
scripts:
  - /wc/zustands-automat.js
---

# Rückblick

Vom Lichtschalter zum Zahlenschloss: Zeig, was du jetzt kannst.

## Das kann ich jetzt

- [ ] Ich kann **Zustand, Eingabe, Übergang und Aktion** an einem Gerät erklären. ([Kapitel 1](./01-zustaende))
- [ ] Ich kann im Diagramm eine **Eingabefolge verfolgen** und eine Tabelle daraus machen. ([Kapitel 2](./02-diagramme-lesen))
- [ ] Ich kann **Fehler** in einem Automaten finden und mit einem Test belegen. ([Kapitel 3](./03-fehler-finden))
- [ ] Ich kann zu einer Beschreibung einen **eigenen Automaten** entwickeln. ([Kapitel 4](./04-automaten-entwickeln))
- [ ] Ich kann einen Automaten als **Regeln** für ein Programm aufschreiben. ([Kapitel 5](./05-vom-automaten-zum-programm))

## Gemischte Aufgaben

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Die Handysperre**

a) Welcher Zustand folgt auf: falscher Code, falscher Code, richtiger Code?

b) Welche Folge führt am schnellsten zu „lange zu“?

c) Schreibe die Tabelle auf.
::::

<zustands-automat id="zustaende-rueckblick-handy" fest titel="Eine Handysperre" eingaben="richtig; falsch; Zeit" zustaende=">gesperrt@110,90; 1 Fehler@330,90; lange zu@540,220; offen@220,330" uebergaenge="gesperrt | richtig | offen ;; gesperrt | falsch | 1 Fehler ;; gesperrt | Zeit | gesperrt ;; 1 Fehler | richtig | offen ;; 1 Fehler | falsch | lange zu | Alarm ;; 1 Fehler | Zeit | 1 Fehler ;; lange zu | richtig | lange zu ;; lange zu | falsch | lange zu ;; lange zu | Zeit | gesperrt ;; offen | richtig | offen ;; offen | falsch | offen ;; offen | Zeit | gesperrt"></zustands-automat>

::::protect{password="zustand-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) gesperrt → 1 Fehler → lange zu → **lange zu**. Der richtige Code hilft jetzt nicht mehr, man muss warten.

b) falsch, falsch

c)

| Zustand | richtig | falsch | Zeit |
| --- | --- | --- | --- |
| → gesperrt | offen | 1 Fehler | gesperrt |
| 1 Fehler | offen | lange zu / Alarm | 1 Fehler |
| lange zu | lange zu | lange zu | gesperrt |
| offen | offen | offen | gesperrt |

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der Handtrockner**

Ein Handtrockner hat einen Sensor. Er meldet „Hand“, wenn eine Hand darunter ist, und „keine Hand“, wenn sie weg ist. Außerdem gibt es das Signal „30 Sekunden“.

- Bei „Hand“ geht das Gebläse an, bei „keine Hand“ aus.
- Läuft es 30 Sekunden am Stück, schaltet es ab, auch wenn die Hand noch da ist. Erst wenn die Hand weg war, darf es wieder angehen.

Entwickle den Automaten.
::::

<zustands-automat id="zustaende-rueckblick-trockner" analyse titel="Der Handtrockner" eingaben="Hand; keine Hand; 30 Sekunden" aktionen="Gebläse an; Gebläse aus" zustaende=">wartet@150,140" tests="Hand, keine Hand => ! Gebläse an, Gebläse aus ;; Hand, Hand => ! Gebläse an ;; Hand, 30 Sekunden, Hand => ! Gebläse an, Gebläse aus ;; Hand, 30 Sekunden, keine Hand, Hand => ! Gebläse an, Gebläse aus, Gebläse an ;; keine Hand, 30 Sekunden => !"></zustands-automat>

::::collapsible{title="Tipp"}

In welchen zwei Situationen ist das Gebläse aus, aber das Gerät reagiert verschieden auf „Hand“?

::::

::::protect{password="zustand-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Drei Zustände: wartet, läuft, blockiert.

| Zustand | Hand | keine Hand | 30 Sekunden |
| --- | --- | --- | --- |
| → wartet | läuft / Gebläse an | wartet | wartet |
| läuft | läuft | wartet / Gebläse aus | blockiert / Gebläse aus |
| blockiert | blockiert | wartet | blockiert |

::::

::::snippet{#aufgabe}
**Aufgabe 3 (Knobeln): Automat oder nicht?**

Welche dieser Geräte lassen sich gut als Automat mit wenigen Zuständen beschreiben, welche nicht? Begründe: Drehtür, Taschenrechner, Rolltreppe mit Lichtschranke, Notizbuch-App.
::::

::::protect{password="zustand-6-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Gut geeignet: Drehtür und Rolltreppe, sie unterscheiden nur wenige Situationen (steht, läuft, Störung). Schlecht geeignet: Taschenrechner und Notizbuch-App. Sie müssen sich beliebige Zahlen oder Texte merken, jede Zahl wäre ein eigener Zustand.

::::

---

## Selbsttest

::::multievent

**1. Wo steht in einem Zustandsübergangsdiagramm die Eingabe?**

{r1{unter dem Diagramm}}

{r1{im Kasten}}

{r1{!am Pfeil}}

{H{Richtig.}}

**2. Welche Fehler findet ein Programm auch ohne die Beschreibung des Geräts? (mehrere Antworten)**

{c2{!unerreichbare Zustände}}

{c2{!fehlende Übergänge}}

{c2{falsche Reihenfolge der Ampelfarben}}

{H{Richtig.}}

**3. 3 Zustände, 4 Eingaben: Wie viele Felder hat die Tabelle? {z{12}}**

{H{Richtig.}}

**4. Wann braucht ein Gerät einen weiteren Zustand?**

{r4{!wenn es auf dieselbe Eingabe anders reagieren soll als bisher}}

{r4{wenn es einen neuen Namen bekommt}}

{r4{wenn es schneller werden soll}}

{H{Richtig.}}

::::
