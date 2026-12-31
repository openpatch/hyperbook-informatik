---
title: Auswirkungen vernetzter Systeme
index: 1
permaid: netzwerke-auswirkungen
scripts:
  - /wc/netz-simulator.js
---

# Auswirkungen vernetzter Systeme

Du spielst kostenlos eine Runde Schere, Stein, Papier im Netz. Was kann schon passieren? Es kommt darauf an, wer den Server betreibt und was er sich merkt.

## Was der Server weiß

:::snippet{#aufgabe}
Drei Personen chatten. Du betreibst den Server.

a) Lass im Simulator einen kurzen Chat laufen. Klappe dann „Verlauf als Text“ auf. Was davon hat der Server gesehen?

b) Der Server speichert zu jeder Nachricht zusätzlich Uhrzeit und IP-Adresse. Was lässt sich nach einem Monat über die drei Personen vermuten, **ohne** den Inhalt der Nachrichten zu lesen?
:::

<netz-simulator id="netzwerke-auswirkungen-chat" protokoll="chat" clients="Ada, Ben, Cem" stoerungen="keine" titel="Der Server sieht alles"></netz-simulator>

::::collapsible{title="Auflösung"}

a) Alles. Jede Nachricht läuft über den Server, auch wenn sie nur für eine Person gedacht ist.

b) Wer mit wem Kontakt hat, wann jemand schläft, in die Schule geht oder Urlaub macht, wer zu einer Gruppe gehört. Solche Daten **über** eine Kommunikation heißen **Metadaten**. Sie verraten oft mehr als einzelne Sätze.

::::

:::snippet{#merken}
Das Client-Server-Modell verteilt Macht **ungleich**:

| Eigenschaft | Nutzen | Kehrseite |
| --- | --- | --- |
| Gemeinsame Daten liegen an **einer** Stelle. | Alle haben denselben Stand. | Der Betreiber sieht alles. Ein Einbruch trifft alle. |
| Der Server entscheidet. | Niemand kann schummeln. | Der Betreiber kann Regeln ändern und Personen ausschließen. |
| Clients brauchen den Server. | Clients bleiben einfach und billig. | Fällt er aus oder wird er abgeschaltet, geht nichts mehr. |
:::

Unsere Nachrichten gehen als **lesbarer Text** durch das Netz. Wer an einer passenden Stelle mitliest, sieht sie ebenfalls. Gegen Mitlesen unterwegs hilft Verschlüsselung. Gegen einen neugierigen Betreiber hilft sie nur, wenn der Server selbst den Schlüssel **nicht** hat.

## KI auf dem Server

Viele Anwendungen schicken Eingaben an einen Server, auf dem ein KI-Modell läuft. Für den Client ist das ein gewöhnlicher Dienst: Frage hin, Antwort zurück. Drei Dinge sind aber anders als bei unserem Spiel:

:::snippet{#merken}
- **Die Regeln sind nicht nachlesbar.** Bei der `Spielleitung` lässt sich jede Entscheidung begründen. Bei einem trainierten Modell geht das oft nicht.
- **Fehler sind normal.** Ein Modell liegt in einem Teil der Fälle falsch. Es kommt darauf an, was dann geschieht.
- **Eingaben sind wertvoll.** Sie könnten zum Trainieren verwendet werden. Ob das geschieht, steht in den Bedingungen des Dienstes und nicht im Protokoll.
:::

## So kommst du zu einem Urteil

:::snippet{#beispiel}
**Schema für ein begründetes Urteil**

1. **Datenfluss:** Welche Daten gehen von welchem Client an welchen Server? Wer betreibt ihn?
2. **Betroffene:** Wer nutzt das System? Wer ist betroffen, ohne es zu nutzen?
3. **Nutzen:** Was wird besser, und für wen?
4. **Risiken:** Datenschutz, Abhängigkeit, Fehler, Missbrauch
5. **Alternative:** Ginge es mit weniger Daten, ohne Server oder mit einem anderen Betreiber?
6. **Urteil:** Abwägung mit klarer Aussage und mindestens einer Bedingung
:::

## Aufgaben

### Basisaufgabe: Ein Ausfall

:::snippet{#aufgabe}
Eine Schule nutzt eine Lernplattform. Aufgaben, Materialien und Abgaben liegen auf **einem** Server. Am Tag vor einer wichtigen Abgabe fällt er aus.

a) Nenne drei betroffene Gruppen und je eine Folge.

b) Schlage eine technische und eine organisatorische Maßnahme vor, die den Schaden verkleinert.
:::

::::collapsible{title="Tipp 1: Betroffene"}

Denke auch an Menschen, die die Plattform gerade nicht selbst benutzen, zum Beispiel Eltern oder die Personen, die den Server betreuen.

::::

::::collapsible{title="Tipp 2: Organisatorisch"}

Was könnte die Schule **vorher** festlegen, damit niemand für den Ausfall bestraft wird?

::::

::::protect{password="netz-7-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel: **Lernende** können nicht abgeben und haben Angst vor Folgen. **Lehrkräfte** kommen nicht an Material und Abgaben. **Die Betreuung der Plattform** steht unter Druck. **Eltern** erreichen niemanden.

b) Technisch: ein zweiter Server, der übernimmt, oder Material, das auch ohne Verbindung auf dem Gerät liegt. Organisatorisch: eine Regel, dass sich Fristen bei einem Ausfall automatisch verschieben, und ein zweiter Weg für Mitteilungen.

::::

### Standardaufgabe: Die Schummel-KI

:::snippet{#aufgabe}
Ein Online-Spiel wertet auf dem Server alle Züge und Reaktionszeiten aus. Ein KI-Modell erkennt „verdächtiges Verhalten“ und sperrt Konten **automatisch**. Die Begründung lautet immer: „Verstoß gegen die Regeln.“

Bewerte den Einsatz mit dem Schema in sechs Schritten.
:::

::textinput{id="netzwerke-auswirkungen-urteil" placeholder="1. Datenfluss ... 2. Betroffene ... 3. Nutzen ... 4. Risiken ... 5. Alternative ... 6. Urteil ..." height="260px"}

::::collapsible{title="Tipp 1: Zwei Arten von Fehlern"}

Was geschieht, wenn das Modell jemanden zu Unrecht sperrt? Was, wenn es einen Betrug übersieht? Welcher Fehler wiegt für wen schwerer?

::::

::::collapsible{title="Tipp 2: Wer fällt auf?"}

Wer könnte ungewöhnliche Reaktionszeiten haben, ohne zu betrügen?

::::

::::collapsible{title="Tipp 3: Satzanfang für das Urteil"}

„Der Einsatz ist vertretbar, **wenn** …“ oder „Der Einsatz ist nicht vertretbar, **solange** …“

::::

::::protect{password="netz-7-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

So kann ein Urteil aussehen. Andere Ergebnisse sind möglich, wenn sie begründet sind.

1. **Datenfluss:** Jeder Client sendet Züge und Zeitpunkte. Der Betreiber des Spiels speichert und wertet sie aus.
2. **Betroffene:** alle, die spielen, auch die, die nie betrügen.
3. **Nutzen:** Faire Spiele für die meisten, und das bei sehr vielen Spielen gleichzeitig. Von Hand wäre das kaum möglich.
4. **Risiken:** Wer zu Unrecht gesperrt wird, verliert vielleicht gekaufte Inhalte und Kontakte. Die Meldung hilft nicht, sich zu wehren. Menschen mit Behinderung, die besondere Eingabegeräte nutzen, oder Personen mit schlechter Verbindung können auffallen, ohne zu betrügen. Aus Reaktionszeiten lassen sich außerdem Rückschlüsse auf Müdigkeit oder Krankheit ziehen.
5. **Alternative:** Das Modell **markiert** nur. Ein Mensch entscheidet. Oder: Auffällige spielen zunächst nur gegeneinander.
6. **Urteil:** Die Erkennung ist vertretbar, die automatische Sperre nicht, **solange** es keine nachvollziehbare Begründung und keinen Einspruch bei einem Menschen gibt. Die Zeitdaten müssen nach kurzer Frist gelöscht werden.

::::

### Knobelaufgabe: Ohne Zentrale

:::snippet{#challenge}
Manche Dienste kommen ohne zentralen Server aus. Bei E-Mail zum Beispiel gibt es viele Server verschiedener Betreiber, die dasselbe Protokoll sprechen.

a) Vergleiche drei Möglichkeiten für einen Messenger: **ein** Betreiber, **viele** Betreiber mit gemeinsamem Protokoll, **kein** Server (Geräte sprechen direkt miteinander). Kriterien: Ausfall, Datenschutz, neue Funktionen, Schutz vor Missbrauch.

b) Welche Rolle spielt ein **offenes** Protokoll, das alle lesen dürfen?

c) Welche Möglichkeit würdest du für eure Schule wählen? Begründe.
:::

::::protect{password="netz-7-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| | ein Betreiber | viele Betreiber | kein Server |
| --- | --- | --- | --- |
| Ausfall | trifft alle | trifft nur einen Teil | trifft nur einzelne Geräte, aber beide müssen gleichzeitig erreichbar sein |
| Datenschutz | eine Stelle sieht alle Metadaten | auf mehrere Stellen verteilt, man kann wählen | keine zentrale Stelle, aber die Geräte erfahren die IP-Adressen voneinander |
| Neue Funktionen | schnell, weil einer entscheidet | langsam, weil sich viele einigen müssen | langsam |
| Schutz vor Missbrauch | einheitliche Regeln, aber auch viel Macht | jeder Betreiber regelt es selbst | sehr schwierig |

b) Jeder darf ein passendes Programm schreiben. Man kann den Anbieter wechseln, ohne seine Kontakte zu verlieren. Fachleute können prüfen, ob das Protokoll Schwächen hat.

c) Entscheidend ist die Begründung. Für eine Schule spricht viel für einen Server, dessen Betreiber sie kennt und vertraglich bindet, mit einem offenen Protokoll.

::::

---

## Selbsttest

::::multievent{id="netzwerke-auswirkungen-quiz"}

**1. Was sind Metadaten?**

{r1{der verschlüsselte Inhalt einer Nachricht}}

{r1{!Daten über eine Kommunikation, zum Beispiel wer wann mit wem}}

{r1{Fehlermeldungen des Servers}}

{h{Der Inhalt gehört gerade nicht dazu.}}
{H{Richtig.}}

**2. Welche Folgen hat ein einzelner zentraler Server?** (Mehrfachauswahl)

{c1{!Alle haben denselben Stand.}}

{c1{!Ein Ausfall trifft alle.}}

{c1{!Der Betreiber kann einzelne Personen ausschließen.}}

{c1{Niemand kann die Daten sehen.}}

{h{Es gibt Vorteile und Nachteile, aber eine Aussage ist falsch.}}
{H{Richtig.}}

**3. Verschlüsselung zwischen Client und Server ist eingeschaltet. Wer kann die Nachrichten trotzdem lesen?**

{r2{jeder im selben WLAN}}

{r2{!der Server}}

{r2{niemand}}

{h{Der Server muss die Nachricht verarbeiten.}}
{H{Richtig. Dagegen hilft nur eine Verschlüsselung, deren Schlüssel der Server nicht kennt.}}

**4. Was unterscheidet ein KI-Modell auf dem Server von unserer Spielleitung?**

{r3{Das Modell braucht kein Netzwerkprotokoll.}}

{r3{Das Modell macht nie Fehler.}}

{r3{!Seine Entscheidungen lassen sich oft nicht Regel für Regel begründen.}}

{h{Die Spielleitung folgt einer Tabelle.}}
{H{Richtig.}}

**5. Was gehört zu einem begründeten Urteil?**

{r4{nur die eigene Meinung}}

{r4{eine möglichst lange Liste von Nachteilen}}

{r4{!eine Abwägung mit klarer Aussage und Bedingung}}

{h{Schau dir Schritt 6 des Schemas an.}}
{H{Richtig.}}

::::
