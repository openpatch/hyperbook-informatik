---
title: Rückblick
index: 3
permaid: netzwerke-entwickeln-rueckblick
scripts:
  - /wc/protokoll-pruefer.js
---

# Rückblick

Ein Protokoll zu entwickeln heißt, Entscheidungen zu treffen und sie so aufzuschreiben, dass niemand nachfragen muss.

## Das kann ich jetzt

- [ ] Ich kann ein Protokoll in sechs Schritten entwickeln. ([5.1](./01-entwickeln))
- [ ] Ich kann Nachrichtenformat, Ablauf und Fehlerfälle vollständig beschreiben. ([5.1](./01-entwickeln))
- [ ] Ich kann Testabläufe schreiben, die ein Protokoll wirklich auf die Probe stellen. ([5.2](./02-testen))
- [ ] Ich kann Rückmeldungen von Menschen und von einer KI beurteilen und umsetzen. ([5.2](./02-testen))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Vom Text zur Tabelle**

> Ein Getränkeautomat fragt einen Server nach dem Guthaben einer Chipkarte. Nach `KARTE nummer` antwortet der Server mit `GUTHABEN betrag`. Danach darf der Automat beliebig oft `KAUF preis` senden. Reicht das Geld, kommt `OK`, sonst `ZU_WENIG`. Mit `KARTE_WEG` endet das Gespräch. Der Server antwortet dann mit `TSCHUESS`.

a) Schreibe die Regeln als Tabelle und prüfe sie.

b) Warum brauchst du für `OK` und `ZU_WENIG` entweder eine Zusatzbedingung oder ein Ereignis?
:::

<protokoll-pruefer id="netzwerke-entwickeln-rueckblick-automat" titel="Der Getränkeautomat" nachrichten="KARTE nummer; KAUF preis; KARTE_WEG" tests="Zwei Getränke: KARTE 12 > KAUF 150 > KAUF 150 > KARTE_WEG ;; Ohne Karte: KAUF 150 ;; Karte zweimal: KARTE 12 > KARTE 13"></protokoll-pruefer>

::::collapsible{title="Tipp zu a)"}

Zwei Zustände und der Endzustand `BEENDET` reichen. Der Startzustand heißt `NEU`.

::::

::::protect{password="netz-5-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```
NEU | KARTE nummer | GUTHABEN betrag | KARTE_DA
KARTE_DA | KAUF preis | OK | GLEICH
KARTE_DA | KARTE_WEG | TSCHUESS | BEENDET
* | * | FEHLER 2 NICHT_ERLAUBT | GLEICH
```

Zusatzbedingung zu Regel 2: Ist das Guthaben kleiner als `preis`, lautet die Antwort `ZU_WENIG`.

b) Zustand und Nachricht sind in beiden Fällen gleich. Zwei Regeln wären mehrdeutig. Entscheidend ist der Betrag, den der Server gespeichert hat.

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Ein Quiz für den Kurs**

Entwickle ein Protokoll für ein Quiz: Die Lehrkraft startet eine Frage, alle antworten auf ihrem Handy, nach Ablauf der Zeit erfährt jede Person, ob sie richtig lag.

Gib an: Rollen, Nachrichten mit Format, ein Sequenzdiagramm für zwei Personen, die Regeltabelle für einen Client und drei Fehlerfälle.
:::

::::collapsible{title="Tipp: Zwei Arten von Clients"}

Die Lehrkraft sendet andere Nachrichten als die Lernenden. Sie braucht eine eigene Tabelle oder meldet sich mit einer besonderen Nachricht an.

::::

::::protect{password="netz-5-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Eine mögliche Lösung für die **Lernenden**:

```
NEU | ANMELDEN name | WILLKOMMEN name | WARTEND
WARTEND | [Frage startet] | FRAGE nummer antworten | OFFEN
OFFEN | ANTWORT nummer | GESPEICHERT | GEANTWORTET
OFFEN | [Zeit abgelaufen] | ZU_SPAET | WARTEND
GEANTWORTET | [Zeit abgelaufen] | LOESUNG urteil | WARTEND
* | ENDE | TSCHUESS | BEENDET
* | ANMELDEN name | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | ANTWORT nummer | FEHLER 2 NICHT_ERLAUBT | GLEICH
* | * | FEHLER 1 UNBEKANNT | GLEICH
```

Die **Lehrkraft** meldet sich mit `LEITUNG passwort` an und sendet `STARTE nummer`. Das löst bei allen anderen `[Frage startet]` aus.

Fehlerfälle: eine Antwort nach Ablauf der Zeit (`FEHLER 2`), eine Antwortnummer, die es nicht gibt (`FEHLER 3`), ein Abbruch der Verbindung zur Lehrkraft. Dann läuft die Zeit einfach ab, und alle warten auf die nächste Frage.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Zu viel verraten**

Ein Kurs schickt beim Quiz die richtige Lösung schon mit der Frage mit: `FRAGE 3 Lyon Paris Nizza LOESUNG 2`. Der Client zeigt sie erst nach Ablauf der Zeit an.

a) Warum ist das eine schlechte Idee, obwohl niemand die Lösung auf dem Bildschirm sieht?

b) Formuliere eine allgemeine Regel für Protokolle.
:::

::::protect{password="netz-5-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Lösung ist auf dem Gerät angekommen. Wer ein eigenes Client-Programm schreibt oder den Netzwerkverkehr mitliest, kennt sie sofort. Das Verstecken in der Anzeige schützt nicht.

b) **Schicke einem Client nur, was die Person in diesem Moment wissen darf.** Und umgekehrt: Vertraue als Server keiner Angabe, die ein Client fälschen könnte.

::::

---

## Selbsttest

::::multievent{id="netzwerke-entwickeln-rueckblick-quiz"}

**1. In welcher Reihenfolge gehst du vor?**

{r1{Regeltabelle, Zweck, Nachrichten}}

{r1{!Zweck, Beispielablauf, Nachrichten, Regeltabelle}}

{r1{Fehlerfälle, Nachrichten, Zweck}}

{h{Vom Groben zum Genauen.}}
{H{Richtig.}}

**2. Zwei Antworten sind möglich, je nach Guthaben. Wie schreibst du das auf?**

{r2{als zwei gleiche Regeln mit verschiedenen Antworten}}

{r2{gar nicht, das ist Sache des Clients}}

{r2{!als eine Regel mit Zusatzbedingung}}

{h{Zwei gleiche Regeln wären mehrdeutig.}}
{H{Richtig.}}

**3. Was darf ein Server einem Client schicken?**

{r3{!nur, was die Person in diesem Moment wissen darf}}

{r3{alles, solange der Client es nicht anzeigt}}

{r3{nur Zahlen}}

{h{Der Client ist auf einem fremden Gerät.}}
{H{Richtig.}}

**4. Welcher Testablauf ist am nützlichsten?**

{r4{noch einmal der Ablauf, der schon klappt}}

{r4{!eine erlaubte Nachricht zur falschen Zeit}}

{r4{ein Ablauf ohne Nachrichten}}

{h{Gute Tests suchen Fehler.}}
{H{Richtig.}}

**5. Was gehört immer zu einem Protokoll?**

{r5{eine grafische Oberfläche}}

{r5{mindestens zehn Nachrichten}}

{r5{!das Verhalten im Fehlerfall}}

{h{Erinnere dich an die drei Teile aus Kapitel 2.}}
{H{Richtig.}}

::::
