---
title: Einsatzbereiche beurteilen
index: 2
lang: de
permaid: krypto-beurteilen
keywords:
  - qphase
  - lk
---

# Einsatzbereiche beurteilen

:::alert{info}
**Nur Leistungskurs.** Dieses Kapitel gehört zu den zusätzlichen Anforderungen des Leistungskurses. Im Grundkurs kannst du es überspringen.
:::

<!-- KLP QPh LK, Daten und ihre Strukturierung: beurteilen Einsatzbereiche der symmetrischen und der asymmetrischen Verschlüsselung (A) -->

Zwei Teams haben dieselbe Aufgabe verschieden gelöst. Beide Lösungen funktionieren. Welche ist besser? Dafür reicht es nicht, die Verfahren zu erklären. Du musst Maßstäbe festlegen und abwägen.

## Erläutern oder beurteilen?

:::snippet{#merken}
- **Erläutern:** Du machst verständlich, wie und warum etwas funktioniert.
- **Beurteilen:** Du kommst zu einem **eigenen Urteil** und stützt es auf **offengelegte Kriterien**.

Ein gutes Urteil nennt auch, was gegen die eigene Wahl spricht und unter welchen Bedingungen sie sich ändern würde.
:::

| Kriterium | Leitfrage |
| --- | --- |
| Schutzbedarf | Wie groß ist der Schaden, wenn Daten gelesen, verändert oder verloren werden? |
| Dauer | Wie lange müssen die Daten geheim bleiben? |
| Schlüsselverteilung | Wie kommen Schlüssel zu den richtigen Personen, und wie werden sie ersetzt? |
| Echtheit | Woher weiß man, wem ein Schlüssel gehört? |
| Aufwand | Wie viel Rechenzeit, Energie, Geld und Betreuung braucht die Lösung? |
| Verfügbarkeit | Was passiert, wenn ein Schlüssel verloren geht oder ein Dienst ausfällt? |
| Bedienung | Werden Menschen die Lösung richtig benutzen oder umgehen? |

:::snippet{#beispiel}
**Ein Urteil über zwei Lösungen**

*Fall:* Zwölf Wetterstationen auf Schuldächern senden jede Minute Messwerte an einen Server. Vorschlag A gibt jeder Station einen eigenen symmetrischen Schlüssel, der beim Aufbau von Hand eingetragen wird. Vorschlag B gibt jeder Station ein Zertifikat und nutzt TLS.

*Beurteilung:* Wetterdaten sind kaum vertraulich, wichtig ist ihre **Integrität**. Beide Vorschläge können sie sichern, wenn sie Veränderungen erkennen. A ist sparsam in Rechenzeit und bei zwölf Geräten leicht zu verwalten, weil ohnehin jemand jede Station aufbaut. B ist beim Einrichten aufwendiger, wächst aber besser mit und benutzt ein vielfach geprüftes Protokoll. Für zwölf Stationen halte ich A für vertretbar, **sofern** eine geprüfte Bibliothek verwendet wird. Bei mehreren hundert Stationen oder wechselnden Betreibern würde ich mich für B entscheiden, weil das Verteilen und Ersetzen der Schlüssel dann zum Hauptproblem wird.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Ein fertiges Urteil prüfen**

Ein Text lautet:

> „Unsere Schul-Cloud soll RSA statt AES benutzen. RSA ist moderner und hat viel längere Schlüssel, also ist es sicherer. Außerdem müssen wir uns dann um die Schlüssel keine Gedanken mehr machen.“

a) Finde drei fachliche Fehler oder Lücken.

b) Schreibe das Urteil in vier bis sechs Sätzen neu. Nenne mindestens zwei Kriterien aus der Tabelle.
:::

::::collapsible{title="Tipp 1: Satz für Satz"}

Prüfe einzeln: „moderner“, „längere Schlüssel, also sicherer“, „keine Gedanken mehr machen“.

::::

::::collapsible{title="Tipp 2: Was kann RSA nicht gut?"}

In der Cloud liegen ganze Ordner mit Videos und Bildern. Wie verarbeitet man große Datenmengen?

::::

:::protect{password="krypto-6-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

- „Moderner“ ist kein Argument und stimmt nicht einmal: RSA wurde in den 1970er-Jahren entwickelt, AES ist seit 2001 Standard.
- Schlüssellängen verschiedener Verfahren lassen sich nicht direkt vergleichen.
- RSA ist für große Datenmengen viel zu langsam. Beide Verfahren sind keine Gegensätze, sondern werden kombiniert.
- Auch asymmetrisch muss man sich um Schlüssel kümmern: private schützen, öffentliche auf Echtheit prüfen, verlorene ersetzen.

b) Zum Beispiel: „Die Dateien der Schul-Cloud sollten symmetrisch mit AES verschlüsselt werden, denn es sind große Datenmengen, und das Verfahren ist schnell. Asymmetrische Verfahren eignen sich, um die Schlüssel an berechtigte Personen weiterzugeben. Entscheidend ist die Schlüsselverwaltung: Liegen alle Schlüssel beim Betreiber, kann er mitlesen. Liegen sie nur bei den Nutzenden, sind Daten nach einem vergessenen Passwort verloren. Für eine Schule halte ich deshalb eine geregelte Wiederherstellung für nötig, auch wenn sie etwas Vertraulichkeit kostet.“

:::

:::snippet{#aufgabe}
**Standardaufgabe: Zwei Vorschläge für die Klinik**

> Ein Krankenhaus will Notfalldaten (Blutgruppe, Allergien, Medikamente) auf Tablets in den Rettungswagen verfügbar machen. Es gibt häufig Funklöcher.
>
> **Vorschlag A:** Alle Tablets enthalten eine verschlüsselte Kopie der gesamten Datenbank. Auf allen Tablets liegt derselbe symmetrische Schlüssel.
>
> **Vorschlag B:** Jedes Tablet hat ein eigenes Schlüsselpaar. Es lädt bei Bedarf nur die Daten der betroffenen Person über eine hybrid verschlüsselte Verbindung.

a) Beurteile beide Vorschläge nach mindestens vier Kriterien.

b) Ein Tablet wird gestohlen. Beschreibe für beide Vorschläge, was zu tun ist.

c) Entwickle Vorschlag C, der Stärken verbindet, und gib an, welche Schwäche du bewusst in Kauf nimmst.

d) Prüfe deinen Vorschlag mit den Grundprinzipien Datenminimierung und Zweckbindung.
:::

::textinput{id="krypto-beurteilen-klinik" placeholder="Kriterien, Vergleich, Urteil …" height="250px"}

::::collapsible{title="Tipp 1: Das strengste Kriterium"}

Bei einem Notfall kann eine fehlende Information Leben kosten. Welches Schutzziel gewinnt hier an Gewicht?

::::

::::collapsible{title="Tipp 2: Ein Mittelweg"}

Muss jedes Tablet die Daten **aller** Menschen enthalten? Für welche Menschen oder Angaben würde eine Kopie genügen?

::::

:::protect{password="krypto-6-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Kriterium | Vorschlag A | Vorschlag B |
| --- | --- | --- |
| Verfügbarkeit | sehr gut, auch im Funkloch | schlecht im Funkloch |
| Vertraulichkeit | schwach: ein Schlüssel öffnet alles, überall | gut: nur einzelne Datensätze je Gerät |
| Schlüsselverteilung | einfach, aber ein Wechsel betrifft alle Geräte | aufwendiger, dafür einzeln sperrbar |
| Echtheit | nicht erkennbar, welches Gerät zugreift | Gerät weist sich mit seinem Schlüssel aus |
| Aufwand | große Datenmengen müssen aktuell gehalten werden | Server und Schlüsselverwaltung nötig |

b) Bei A muss davon ausgegangen werden, dass alle Daten gefährdet sind, wenn der Schlüssel vom Gerät ausgelesen werden kann. Alle übrigen Tablets brauchen einen neuen Schlüssel und eine neu verschlüsselte Kopie. Die gestohlene Kopie bleibt aber beim Dieb. Bei B sperrt der Server das eine Schlüsselpaar. Betroffen sind höchstens Daten, die gerade auf dem Gerät lagen.

c) Ein möglicher Vorschlag: Abruf wie bei B, dazu ein kleiner, je Gerät eigens verschlüsselter Vorrat für Menschen, die dem ausdrücklich zugestimmt haben, etwa wegen schwerer Allergien. Der Schlüssel liegt in einem geschützten Baustein des Tablets und wird erst nach Anmeldung freigegeben. In Kauf genommen wird, dass im Funkloch nicht für alle Menschen Daten vorliegen. Dann gelten die üblichen Notfallregeln ohne Vorwissen.

d) **Datenminimierung:** erfüllt, weil nur Notfallangaben und nur für einen begrenzten Kreis gespeichert werden. **Zweckbindung:** Die Daten dürfen nur im Einsatz abgerufen werden. Ein Protokoll der Zugriffe macht Missbrauch erkennbar, muss aber selbst geschützt und begrenzt aufbewahrt werden.

Ein anderes Urteil ist möglich. Entscheidend ist, dass du die Gewichtung von Verfügbarkeit und Vertraulichkeit offenlegst und begründest.

:::

:::snippet{#challenge}
**Knobelaufgabe: Geheim bis 2060**

Ein Archiv übernimmt Tagebücher, die erst im Jahr 2060 geöffnet werden dürfen. Sie sollen digital und verschlüsselt lagern.

a) Welche Risiken entstehen allein durch die lange Dauer? Denke an Rechner, Verfahren, Dateiformate, Datenträger und Menschen.

b) Beurteile für diesen Zweck: AES mit 256 Bit, RSA und einen Einmalschlüssel.

c) Jemand schlägt vor, den Schlüssel in drei Teile zu zerlegen, von denen zwei genügen. Warum ist das besser, als ihn dreimal zu kopieren? Und warum besser, als ihn einfach in drei Stücke zu schneiden?
:::

::::collapsible{title="Tipp zu b)"}

Lies den Kasten zum Quantencomputer am Ende der [RSA-Lektion](../04-asymmetrische-verschluesselung/02-rsa-mit-kleinen-zahlen). Den Rest dieser freiwilligen Lektion brauchst du dafür nicht.

::::

:::protect{password="krypto-6-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Verfahren können gebrochen werden, Rechner werden schneller. Datenträger altern, Programme und Formate verschwinden. Personen, die den Schlüssel kennen, wechseln, sterben oder vergessen. Der Verlust des Schlüssels ist auf diese Dauer mindestens so wahrscheinlich wie ein Einbruch.

b)

- **AES mit 256 Bit:** gut geeignet. Es gibt nur einen Beteiligten, das Archiv, und nach heutigem Wissen bliebe auch gegenüber Quantencomputern eine große Reserve.
- **RSA:** weniger geeignet. Ein Schlüsselaustausch ist gar nicht nötig, und ausreichend große Quantencomputer könnten es brechen.
- **Einmalschlüssel:** vollkommen vertraulich, aber der Schlüssel ist so groß wie das Archiv und muss genauso lange geheim und lesbar bleiben. Das Problem wird nur verschoben.

Vernünftig ist AES mit der Regel, alle paar Jahre Verfahren, Format und Datenträger zu prüfen und bei Bedarf neu zu verschlüsseln.

c) Bei drei Kopien genügt ein einziger Diebstahl. Bei drei einfachen Stücken darf keines verloren gehen, und jedes Stück verrät bereits einen Teil des Schlüssels. Bei einem Verfahren **zwei aus drei** verrät ein einzelner Teil nichts, und ein Teil darf verloren gehen. Vertraulichkeit und Verfügbarkeit werden also gleichzeitig besser. Solche Verfahren gibt es wirklich, sie heißen Geheimnisteilung.

:::

---

## Selbsttest

::::multievent

**1. Was unterscheidet ein Urteil von einer Erläuterung?**

{r1{Es ist kürzer.}}

{r1{!Es kommt anhand offengelegter Kriterien zu einer begründeten Entscheidung.}}

{r1{Es zählt möglichst viele Fachbegriffe auf.}}

{h{Was muss am Ende dastehen?}}
{H{Richtig.}}

**2. Ein Schlüssel liegt auf 200 Geräten. Eines wird gestohlen. Was ist das Hauptproblem?**

{r2{Die Daten werden langsamer verschlüsselt.}}

{r2{!Der Schlüssel muss auf allen Geräten ersetzt werden, und alte Kopien bleiben gefährdet.}}

{r2{Es gibt kein Problem, die anderen Geräte sind ja noch da.}}

{h{Was öffnet der gestohlene Schlüssel alles?}}
{H{Richtig.}}

**3. Welche Kriterien sprechen bei großen Datenmengen für symmetrische Verfahren? Wähle alle zutreffenden aus.**

{c1{!geringer Rechenaufwand}}

{c1{!geringer Energieverbrauch}}

{c1{einfache Verteilung der Schlüssel}}

{h{Einer der drei Punkte ist gerade die Schwäche.}}
{H{Richtig.}}

**4. Daten sollen 40 Jahre geheim bleiben. Warum ist das für asymmetrische Verfahren wie RSA besonders heikel?**

{r4{Weil die Schlüssel nach zehn Jahren ablaufen.}}

{r4{!Weil künftige Quantencomputer sie brechen könnten und Daten heute schon aufgezeichnet werden können.}}

{r4{Weil der öffentliche Schlüssel irgendwann bekannt wird.}}

{h{Der öffentliche Schlüssel darf bekannt sein. Was könnte sich in 40 Jahren ändern?}}
{H{Richtig.}}

**5. Warum gehört die Bedienung zu den Kriterien?**

{r5{Weil eine schöne Oberfläche die Verschlüsselung stärker macht.}}

{r5{!Weil Menschen umständliche Schutzmaßnahmen umgehen und sie damit wirkungslos machen.}}

{h{Denk an weggeklickte Warnungen.}}
{H{Richtig.}}

::::
