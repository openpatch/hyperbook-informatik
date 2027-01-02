---
title: Wie Dinge miteinander reden
index: 1
lang: de
permaid: roboter-vernetzen
---

# Wie Dinge miteinander reden

Im erfundenen Haus der Familie Aydin gibt es zwölf vernetzte Geräte. Müssen sich alle gegenseitig kennen? Das wären ziemlich viele Verbindungen.

::::snippet{#definition}
Das :t[Internet der Dinge]{#internet-der-dinge} (englisch *Internet of Things*, kurz IoT) besteht aus Gegenständen mit Sensoren oder Aktoren, die über ein Netz Daten austauschen.
::::

## Der Vermittler

Meist reden die Geräte nicht direkt miteinander. Sie schicken Nachrichten an einen **Vermittler**. Jede Nachricht hat ein **Thema** und einen **Wert**. Wer sich für ein Thema angemeldet hat, bekommt die Nachricht.

```mermaid
sequenceDiagram
    participant F as Fenstersensor
    participant V as Vermittler
    participant H as Heizung
    participant A as App
    H->>V: Ich will alles zum Thema „bad/fenster“
    A->>V: Ich will alles zum Thema „bad/fenster“
    F->>V: bad/fenster = offen
    V->>H: bad/fenster = offen
    V->>A: bad/fenster = offen
    Note over H: Heizung schaltet ab
```

::::snippet{#aufgabe}
**Basisaufgabe: Nachrichten verfolgen**

a) Wer sendet, wer empfängt? Woher weiß der Vermittler, an wen er die Nachricht weitergibt?

b) Der Fenstersensor weiß nichts von der Heizung. Warum ist das praktisch, wenn die Familie eine neue Heizung kauft?

c) Was passiert, wenn der Vermittler ausfällt?
::::

::::protect{password="robo-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Fenstersensor sendet, Heizung und App empfangen. Beide haben sich vorher für das Thema angemeldet.

b) Am Sensor muss nichts geändert werden. Die neue Heizung meldet sich einfach für dasselbe Thema an.

c) Keine Nachricht kommt mehr an. Sicherheitsrelevante Geräte brauchen deshalb einen Plan ohne Netz.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Theaterstück im Klassenraum**

Spielt zu sechst: ein Vermittler, zwei Sensoren (Tür, Helligkeit), drei Empfänger (Lampe, Alarm, App). Nachrichten sind Zettel mit Thema und Wert.

a) Jeder Empfänger meldet sich für ein bis zwei Themen an. Spielt fünf Nachrichten durch.

b) Eine siebte Person fälscht einen Zettel: `tuer = zu`. Was passiert? Welches Schutzziel ist verletzt?

c) Eine achte Person liest nur mit und schreibt eine Liste. Was weiß sie nach einer Woche?
::::

::::protect{password="robo-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

b) Alle Empfänger, die sich für dieses Thema angemeldet haben, glauben die falsche Nachricht. Der Alarm geht nicht los. Verletzt ist die **Integrität**. Echte Systeme prüfen deshalb, wer eine Nachricht geschickt hat.

c) Wann jemand kommt und geht, also auch, wann niemand zu Hause ist. Verletzt ist die **Vertraulichkeit**. Gegen das Mitlesen hilft Verschlüsselung.

::::

::::snippet{#challenge}
**Knobelaufgabe: Wie viele Verbindungen?**

a) Zwölf Geräte sind alle direkt miteinander verbunden, jedes mit jedem. Wie viele Verbindungen sind das? Wie viele sind es mit einem Vermittler?

b) Stelle eine Formel für n Geräte auf.
::::

::::protect{password="robo-5-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Direkt: 12 · 11 : 2 = 66. Mit Vermittler: 12.

b) Direkt: n · (n − 1) : 2. Mit Vermittler: n.

::::

---

## Selbsttest

::::multievent

**1. Was enthält eine Nachricht mindestens?**

{r1{!Thema und Wert}}

{r1{Name und Passwort der Familie}}

{r1{ein Bild}}

{H{Richtig.}}

**2. Woher bekommt die Heizung die Nachricht des Fenstersensors?**

{r2{!vom Vermittler}}

{r2{direkt vom Fenstersensor}}

{H{Richtig.}}

**3. Fünf Geräte sind alle direkt miteinander verbunden. Wie viele Verbindungen gibt es? {z{10}}**

{H{Richtig.}}

**4. Was macht einen Gegenstand zum Teil des Internets der Dinge?**

{r4{Er hat einen Bildschirm.}}

{r4{!Er misst oder handelt und tauscht Daten über ein Netz aus.}}

{r4{Er braucht Strom.}}

{H{Richtig.}}

::::
