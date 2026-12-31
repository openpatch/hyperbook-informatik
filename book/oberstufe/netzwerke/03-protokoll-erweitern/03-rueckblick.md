---
title: Rückblick
index: 3
permaid: netzwerke-erweitern-rueckblick
scripts:
  - /wc/protokoll-pruefer.js
---

# Rückblick

Ein Protokoll ist erst fertig, wenn es auch für Fehler, Abbrüche und Schweigen Regeln hat. Und wenn man es erweitern kann, ohne dass es auseinanderfällt.

## Das kann ich jetzt

- [ ] Ich kann Lücken und mehrdeutige Regeln finden. ([3.1](./01-fehlerfaelle))
- [ ] Ich kann Fehlermeldungen mit Nummer, Text und Folgezustand entwerfen. ([3.1](./01-fehlerfaelle))
- [ ] Ich kann einen Verbindungsabbruch im Protokoll berücksichtigen. ([3.1](./01-fehlerfaelle))
- [ ] Ich kann ein Protokoll in fünf Schritten erweitern. ([3.2](./02-neue-regeln))
- [ ] Ich kann erklären, warum Protokolle eine Fassungsnummer brauchen. ([3.2](./02-neue-regeln))

## Gemischte Aufgaben

Ein Parkhaus: Die Schranke ist ein Client und fragt den Server nach freien Plätzen. Das Protokoll wurde in Eile geschrieben.

<protokoll-pruefer id="netzwerke-erweitern-rueckblick-schranke" titel="Die Schranke" start="BEREIT" ende="AUS" nachrichten="EINFAHRT; DURCH; [Auto fährt weg]; AUSSCHALTEN" regeln="BEREIT | EINFAHRT | OEFFNEN | OFFEN ;; BEREIT | EINFAHRT | VOLL | BEREIT ;; OFFEN | DURCH | SCHLIESSEN | BEREIT ;; BEREIT | AUSSCHALTEN | TSCHUESS | AUS" tests="Zwei Autos: EINFAHRT > DURCH > EINFAHRT > DURCH ;; Umgekehrt: EINFAHRT > [Auto fährt weg] > EINFAHRT ;; Falsch gemeldet: DURCH"></protokoll-pruefer>

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Mehrdeutig**

a) Prüfe das Protokoll. Welche zwei Regeln widersprechen sich?

b) Wovon hängt es in Wirklichkeit ab, welche gilt?

c) Behebe das Problem, indem du aus dem Zustand `BEREIT` zwei Zustände machst: `FREI` und `BESETZT`. Schreibe die Regeln auf Papier. Ereignisse sind `[letzter Platz belegt]` und `[Platz wird frei]`.
:::

::::collapsible{title="Tipp zu c)"}

Im Zustand `FREI` führt `EINFAHRT` zu `OEFFNEN`, im Zustand `BESETZT` zu `VOLL`. Wechselt das Parkhaus zwischen beiden, muss der Client nichts erfahren: Die Antwort ist ein Strich.

::::

::::protect{password="netz-3-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Regel 1 und Regel 2: gleicher Zustand, gleiche Nachricht, verschiedene Antworten.

b) Davon, ob noch ein Platz frei ist.

c) Zum Beispiel:

```
FREI | EINFAHRT | OEFFNEN | OFFEN
BESETZT | EINFAHRT | VOLL | GLEICH
OFFEN | DURCH | SCHLIESSEN | FREI
FREI | [letzter Platz belegt] | - | BESETZT
BESETZT | [Platz wird frei] | - | FREI
```

Fährt das Auto auf den letzten Platz, gilt zuerst Regel 3 und dann sofort `[letzter Platz belegt]`.

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Umgekehrt**

Die Schranke ist offen, aber das Auto setzt zurück und fährt weg.

a) Was passiert nach dem Protokoll? Was wäre im Parkhaus die Folge?

b) Ergänze eine Regel. Entscheide, was mit dem Platz geschieht, den der Server vielleicht schon abgezogen hat.

c) Die Verbindung zwischen Schranke und Server fällt aus, während die Schranke geschlossen ist. Soll sie sich öffnen? Begründe aus Sicht der Betreiber **und** der Menschen im Parkhaus.
:::

::::protect{password="netz-3-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es gibt keine Regel. Der Zustand bleibt `OFFEN`, und die Schranke bleibt offen stehen.

b) `OFFEN | [Auto fährt weg] | SCHLIESSEN | BEREIT`. Hat der Server den Platz schon bei `EINFAHRT` abgezogen, muss er ihn jetzt zurückgeben. Einfacher ist es, erst bei `DURCH` abzuziehen.

c) Betreiber wollen nicht, dass Autos ohne Bezahlung durchkommen. An der **Einfahrt** ist Geschlossenbleiben vertretbar. An der **Ausfahrt** dürfen Menschen nicht eingesperrt werden, im Notfall muss sich die Schranke öffnen lassen. Das Verhalten im Fehlerfall ist also keine rein technische Entscheidung.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Zwei Schranken, ein Platz**

Das Parkhaus hat zwei Einfahrten. Es gibt noch **einen** freien Platz. An beiden Schranken steht ein Auto, und beide senden gleichzeitig `EINFAHRT`.

a) Wie kann es passieren, dass beide `OEFFNEN` bekommen?

b) Wo muss das Problem gelöst werden: im Protokoll oder im Server?
:::

::::protect{password="netz-3-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server prüft für beide Clients „Ist noch ein Platz frei?“, bevor er für einen von beiden den Platz abzieht. Zieht er außerdem erst bei `DURCH` ab, ist der Zeitraum sogar noch länger.

b) An beiden Stellen. Der Platz muss schon bei `EINFAHRT` **reserviert** werden, das ist eine Frage des Ablaufs. Außerdem darf der Server Prüfen und Reservieren nicht für zwei Clients durcheinander ausführen. Darum geht es im [nächsten Kapitel](../04-mehrere-clients).

::::

---

## Selbsttest

::::multievent{id="netzwerke-erweitern-rueckblick-quiz"}

**1. Der Prüfer meldet eine Lücke. Was heißt das?**

{r1{Zwei Regeln widersprechen sich.}}

{r1{!Zu einer Nachricht gibt es in einem Zustand keine Regel.}}

{r1{Eine Nachricht ist verloren gegangen.}}

{h{Es fehlt etwas in der Tabelle.}}
{H{Richtig.}}

**2. Was ist eine Sackgasse?**

{r2{!ein Zustand, aus dem keine Regel herausführt, obwohl er kein Endzustand ist}}

{r2{eine Nachricht ohne Antwort}}

{r2{ein Client ohne IP-Adresse}}

{h{Das Gespräch kommt nicht mehr weiter.}}
{H{Richtig.}}

**3. Der Prüfer findet nichts mehr. Was ist damit bewiesen?**

{r3{Das Protokoll ist gut.}}

{r3{Das Protokoll läuft auch bei Netzausfall.}}

{r3{!Zu den eingetragenen Nachrichten gibt es in jedem erreichbaren Zustand genau eine Regel.}}

{h{Der Prüfer versteht nicht, was die Antworten bedeuten.}}
{H{Richtig. Ob das Protokoll sinnvoll ist, beurteilst du.}}

**4. Nach FEHLER 3 bleibt der Zustand gleich. Warum ist das praktisch?**

{r4{Der Server spart Speicher.}}

{r4{!Der Client kann es mit einer richtigen Angabe noch einmal versuchen.}}

{r4{Der Gegner merkt nichts.}}

{h{Was möchte Ada nach einem Tippfehler tun?}}
{H{Richtig.}}

**5. Welche Angabe hilft, wenn alte und neue Clients denselben Server nutzen?**

{r5{die Uhrzeit}}

{r5{der Name der Person}}

{r5{!die Fassung des Protokolls}}

{h{Der Server muss wissen, welche Nachrichten der Client versteht.}}
{H{Richtig.}}

::::
