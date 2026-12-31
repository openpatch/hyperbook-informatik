---
title: Testen und verbessern
index: 2
permaid: netzwerke-protokoll-testen
scripts:
  - /wc/netz-simulator.js
  - /wc/protokoll-pruefer.js
---

# Testen und verbessern

Du kennst dein Protokoll in- und auswendig. Genau das ist das Problem: Du übersiehst, was nur in deinem Kopf steht. Ein gutes Protokoll versteht auch jemand, der dich nicht fragen kann.

## Vom Prüfer in den Simulator

Der Simulator kann Regeln aus einem Protokoll-Prüfer übernehmen und mit mehreren Clients abspielen. Dafür gibt es zwei Zusätze in der Spalte **Antwort**:

| Schreibweise | Wer bekommt die Nachricht? |
| --- | --- |
| `GEZAEHLT` | der Client, der gesendet hat |
| `andere: NEU name` | alle **anderen** verbundenen Clients |
| `alle: ERGEBNIS zahl` | alle verbundenen Clients |
| `OK + andere: NEU name` | mehrere Antworten nacheinander |

Das Wort `ich` in einer Antwort ersetzt der Simulator durch den Namen des Absenders.

Das Beispiel ist eine gemeinsame Einkaufsliste.

<protokoll-pruefer id="netzwerke-protokoll-testen-liste" titel="Gemeinsame Einkaufsliste" regeln="NEU | ANMELDEN name | WILLKOMMEN name + andere: INFO name kommt | DABEI ;; DABEI | KAUFE ware | OK + andere: NEU ware | GLEICH ;; DABEI | ERLEDIGT ware | OK + andere: WEG ware | GLEICH ;; * | ENDE | TSCHUESS | BEENDET ;; * | * | FEHLER 1 UNBEKANNT | GLEICH" tests="Ein Einkauf: ANMELDEN Ada > KAUFE Milch > ERLEDIGT Milch > ENDE"></protokoll-pruefer>

<netz-simulator id="netzwerke-protokoll-testen-spiel" protokoll="eigen" quelle="netzwerke-protokoll-testen-liste" clients="Ada, Ben, Cem" titel="Die Einkaufsliste mit drei Clients" aufgabe="Hast du oben Regeln geändert? Drücke auf „Regeln neu laden“."></netz-simulator>

:::snippet{#aufgabe}
a) Melde Ada und Ben an. Ada sendet `KAUFE Milch`. Wer bekommt welche Nachricht?

b) Jetzt kommt Cem dazu. Kennt er die Milch? Was fehlt im Protokoll?

c) Bekommt jemand Nachrichten, der noch gar nicht angemeldet ist? Verbinde dazu einen Client, ohne ihn anzumelden.
:::

::::collapsible{title="Auflösung"}

a) Ada bekommt `OK`, Ben bekommt `NEU Milch`.

b) Nein. Neue Clients müssen beim Anmelden die ganze Liste bekommen, zum Beispiel mit `LISTE waren...`.

c) Ja. `andere:` meint im Simulator alle **verbundenen** Clients. Das Protokoll müsste genauer sein: „an alle anderen im Zustand `DABEI`“. Der Simulator kann das nicht ausdrücken. In der Beschreibung solltest du es trotzdem festhalten.

::::

## Aufgaben

### Basisaufgabe: Selbst prüfen

:::snippet{#aufgabe}
Nimm dein Protokoll aus der [letzten Lektion](./01-entwickeln). Gehe die Liste durch und verbessere es.
:::

- [ ] Jede Nachricht hat ein festes Format, eine Bedeutung und einen Absender.
- [ ] Der Prüfer meldet keine Lücke und nichts Mehrdeutiges.
- [ ] Auf jede Nachricht eines Clients folgt eine Antwort.
- [ ] Es ist festgelegt, was bei einem Abbruch geschieht.
- [ ] Es gibt keinen Zustand, in dem alle nur noch warten.
- [ ] Der Server speichert nur, was er für den Zweck braucht.

::::collapsible{title="Tipp 1: Alle warten"}

Suche in deiner Tabelle einen Zustand, aus dem nur Ereignisse herausführen, zum Beispiel `WARTEND`. Tritt das Ereignis sicher irgendwann ein?

::::

::::collapsible{title="Tipp 2: Ein Ausweg"}

Oft hilft ein Ereignis wie `[Zeit abgelaufen]`, oder `ENDE` ist in jedem Zustand erlaubt.

::::

### Standardaufgabe: Protokolle tauschen

:::snippet{#aufgabe}
Arbeitet zu zweit. Tauscht nur die **Beschreibung** aus: die Nachrichten und die Regeln als Text. Erklärt nichts.

a) Spielt das Protokoll der anderen Person nach. Eine Person ist Server, die andere Client. Schreibt jede Nachricht auf einen Zettel oder nutzt den Simulator unten.

b) Notiert jede Stelle, an der ihr nachfragen wolltet. Jede Nachfrage ist ein Fehler in der Beschreibung.

c) Versucht, das Protokoll der anderen Person kaputt zu machen: Sendet Nachrichten in der falschen Reihenfolge, mit falschen Angaben oder gar nicht.

d) Überarbeitet euer eigenes Protokoll.
:::

<netz-simulator id="netzwerke-protokoll-testen-eigenes" protokoll="eigen" quelle="netzwerke-protokoll-entwickeln-eigenes" clients="Ada, Ben" titel="Mein Protokoll aus der letzten Lektion"></netz-simulator>

::textinput{id="netzwerke-protokoll-testen-rueckmeldung" placeholder="Hier musste ich nachfragen: ...&#10;Das ging kaputt, als ich ...&#10;Das ändere ich: ..." height="180px"}

::::collapsible{title="Tipp 1: Regeln weitergeben"}

Im Prüfer gibt es „Regeln als Text“. Kopiere den Text und gib ihn weiter. Die andere Person fügt ihn bei sich ein und drückt auf „Text übernehmen“.

::::

::::collapsible{title="Tipp 2: Kaputt machen mit System"}

Nimm jeden Zustand und sende nacheinander **jede** Nachricht des Protokolls. Danach eine erfundene, eine mit zu vielen Angaben und eine leere.

::::

### Knobelaufgabe: Eine KI als Gegenleserin

:::snippet{#challenge}
Lass dein Protokoll von AIS.chat prüfen. Schreibe nur das Protokoll hinein, keine Namen und keine persönlichen Angaben.

a) Formuliere einen genauen Prompt. Gib Nachrichten und Regeln an und frage gezielt nach **unklaren Fällen**.

b) Prüfe jeden Hinweis selbst: Ist er richtig? Trifft er auf dein Protokoll zu? Oder ist es ein allgemeiner Ratschlag? Lege eine Tabelle mit den Spalten *Hinweis*, *stimmt?* und *meine Entscheidung* an.

c) Hat die KI eine Lücke gefunden, die der Protokoll-Prüfer nicht kennt? Und umgekehrt? Erkläre den Unterschied.
:::

::::protect{password="netz-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein brauchbarer Prompt nennt Rolle, Material und Auftrag. Zum Beispiel: „Hier ist ein Protokoll nach dem Client-Server-Modell mit Nachrichten und Regeltabelle. Nenne höchstens fünf Situationen, für die das Protokoll nicht festlegt, was der Server tun soll. Gib zu jeder den Zustand und die Nachricht an. Schlage keine neuen Funktionen vor.“

b) Typisch ist eine Mischung: Einige Hinweise treffen echte Lücken, andere sind durch eine Regel mit Stern längst erledigt, wieder andere schlagen Funktionen vor, die du bewusst weggelassen hast. Prüfe einen Hinweis, indem du ihn als **Testablauf** einträgst.

c) Der Prüfer arbeitet nach festen Regeln. Er findet **jede** Lücke der Tabelle, versteht aber nicht, worum es geht. Eine KI kann auch inhaltliche Fragen aufwerfen, etwa „Was ist bei gleicher Stimmenzahl?“. Dafür kann sie Falsches behaupten oder etwas übersehen, ohne es zu merken.

::::

---

## Selbsttest

::::multievent{id="netzwerke-protokoll-testen-quiz"}

**1. Beim Tausch musst du dreimal nachfragen. Was heißt das?**

{r1{Die andere Person hat nicht aufgepasst.}}

{r1{!Die Beschreibung ist an drei Stellen nicht eindeutig oder unvollständig.}}

{r1{Das Protokoll ist zu kurz.}}

{h{Ein Programm kann gar nicht nachfragen.}}
{H{Richtig.}}

**2. Eine Antwort lautet: OK + andere: NEU ware. Wer bekommt NEU?**

{r2{nur der Absender}}

{r2{alle, auch der Absender}}

{r2{!alle verbundenen Clients außer dem Absender}}

{h{Lies den Zusatz vor dem Doppelpunkt.}}
{H{Richtig.}}

**3. Ein Client kommt später dazu. Was braucht er?**

{r3{!den vollständigen aktuellen Stand}}

{r3{nur die nächste Änderung}}

{r3{die Portnummern der anderen}}

{h{Er hat alle früheren Änderungen verpasst.}}
{H{Richtig.}}

**4. Die KI behauptet, in deinem Protokoll fehle eine Regel. Was tust du zuerst?**

{r4{Ich füge die vorgeschlagene Regel sofort ein.}}

{r4{!Ich prüfe die Behauptung mit einem Testablauf.}}

{r4{Ich ignoriere sie, weil KI immer falsch liegt.}}

{h{Eine Behauptung ist noch kein Beleg.}}
{H{Richtig.}}

**5. Was findet der Protokoll-Prüfer nicht?**

{r5{zwei widersprüchliche Regeln}}

{r5{einen Zustand ohne Ausweg}}

{r5{!eine Antwort, die inhaltlich Unsinn ist}}

{h{Er vergleicht nur Zustände und Nachrichten.}}
{H{Richtig.}}

::::
