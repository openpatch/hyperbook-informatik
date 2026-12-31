---
title: Rückblick
index: 3
permaid: netzwerke-client-server-rueckblick
scripts:
  - /wc/netz-simulator.js
---

# Rückblick

Client und Server sind Rollen. Was ein Rechner weiß, hängt davon ab, welche Nachrichten bei ihm angekommen sind. Wenn du das an einem Diagramm erklären kannst, bist du bereit für das nächste Kapitel.

## Das kann ich jetzt

- [ ] Ich kann die Aufgaben von Client und Server unterscheiden. ([1.1](./01-rollen-und-nachrichten))
- [ ] Ich kann erklären, wozu IP-Adresse und Port dienen. ([1.1](./01-rollen-und-nachrichten))
- [ ] Ich kann einen Ablauf als Sequenzdiagramm zeichnen und lesen. ([1.2](./02-sequenzdiagramme))
- [ ] Ich kann erklären, warum Client und Server Verschiedenes wissen können. ([1.2](./02-sequenzdiagramme))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Vom Text zum Diagramm**

Cem und Dina spielen. Cem meldet sich zuerst an, dann Dina. Dina wählt Papier, danach wählt Cem Papier. Dann beendet Cem das Spiel.

a) Zeichne das vollständige Sequenzdiagramm auf Papier.

b) Prüfe es im Simulator.
:::

<netz-simulator id="netzwerke-client-server-rueckblick-spiel" clients="Cem, Dina" titel="Schere, Stein, Papier"></netz-simulator>

::::collapsible{title="Tipp: Zähle die Nachrichten"}

Insgesamt sind es 15 Nachrichten: 5 von den Clients und 10 vom Server. Verbindungsaufbau und -ende zählen nicht mit.

::::

::::protect{password="netz-1-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. Cem: `ANMELDEN Cem`
2. an Cem: `WILLKOMMEN Cem`
3. Dina: `ANMELDEN Dina`
4. an Dina: `WILLKOMMEN Dina`
5. an Dina: `START Cem`
6. an Cem: `START Dina`
7. Dina: `WAHL PAPIER`
8. an Dina: `ANGENOMMEN`
9. Cem: `WAHL PAPIER`
10. an Cem: `ANGENOMMEN`
11. an Cem: `ERGEBNIS UNENTSCHIEDEN PAPIER`
12. an Dina: `ERGEBNIS UNENTSCHIEDEN PAPIER`
13. Cem: `ENDE`
14. an Cem: `TSCHUESS`
15. an Dina: `GEGNERWEG`

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Störung untersuchen**

Schalte im Simulator den Verlust ein. Beide sind angemeldet. Dina wählt. Die Antwort `ANGENOMMEN` geht verloren.

a) Was glaubt Dina? Was weiß der Server?

b) Dina wählt noch einmal. Was passiert?

c) Bei TCP verschwindet eine einzelne Nachricht nicht einfach, denn TCP wiederholt verlorene Teile. Wann kann der Fall trotzdem eintreten?
:::

::::protect{password="netz-1-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Dina hält sich für `AMZUG`, also glaubt sie, noch wählen zu können. Der Server führt sie als `GEWAEHLT`.

b) Der Server hat für eine zweite Wahl keine Regel und ignoriert sie. Dina bekommt keine Antwort und weiß nicht, warum.

c) Wenn die **Verbindung abreißt** oder das Programm abstürzt, bevor es die Nachricht gelesen hat. Danach ist unklar, was die andere Seite noch bekommen hat. Der Simulator zeigt diese Unsicherheit vereinfacht als einzelne verlorene Nachricht.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Zwei Boten**

Zwei Personen können sich nur über Nachrichten verabreden, die verloren gehen können. Beide wollen sicher sein, dass die andere Person Bescheid weiß.

Reicht eine Bestätigung? Reicht eine Bestätigung der Bestätigung? Begründe allgemein.
:::

::::protect{password="netz-1-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Es reicht nie. Wer die **letzte** Nachricht schickt, weiß nicht, ob sie angekommen ist. Hängt die Verabredung von ihr ab, ist die Unsicherheit noch da. Hängt sie nicht von ihr ab, könnte man sie weglassen, und dann ist die vorletzte die letzte. Dieses Argument trifft jedes Protokoll mit endlich vielen Nachrichten. Bekannt ist das als **Problem der zwei Generäle**.

In der Praxis begnügt man sich mit „sehr wahrscheinlich“: Man fragt nach einer Wartezeit erneut und gibt irgendwann auf.

::::

---

## Selbsttest

::::multievent{id="netzwerke-client-server-rueckblick-quiz"}

**1. Was braucht ein Client, um einen Server zu erreichen?**

{r1{nur den Namen der Person}}

{r1{!IP-Adresse und Port}}

{r1{nur den Port}}

{h{Man braucht das Haus und die Wohnung.}}
{H{Richtig.}}

**2. Wer entscheidet in unserem Spiel über Sieg und Niederlage?**

{r2{der Client, der zuerst gewählt hat}}

{r2{jeder Client für sich}}

{r2{!der Server}}

{h{Nur einer kennt beide Wahlen, bevor das Ergebnis verschickt wird.}}
{H{Richtig.}}

**3. Ada wartet auf ein Ergebnis. Was ist sicher?**

{r3{Ben hat noch nicht gewählt.}}

{r3{Die Verbindung ist unterbrochen.}}

{r3{!Bei Ada ist noch kein Ergebnis angekommen.}}

{h{Unterscheide zwischen Beobachtung und Vermutung.}}
{H{Richtig. Alles andere kann Ada nicht wissen.}}

**4. Welche Nachrichten sendet nur der Server?** (Mehrfachauswahl)

{c1{!WILLKOMMEN}}

{c1{!ERGEBNIS}}

{c1{WAHL}}

{c1{ANMELDEN}}

{h{Denke an die Richtung der Pfeile.}}
{H{Richtig.}}

**5. Zwei Clients senden fast gleichzeitig. Welche Nachricht verarbeitet der Server zuerst?**

{r4{immer die zuerst gesendete}}

{r4{!die zuerst angekommene}}

{r4{die kürzere}}

{h{Der Server sieht nur, was ankommt.}}
{H{Richtig.}}

::::
