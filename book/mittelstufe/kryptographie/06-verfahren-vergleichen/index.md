---
name: Verfahren vergleichen
index: 6
lang: de
permaid: geheim-vergleich
scripts:
  - /wc/sortier-karten.js
---

# Verfahren vergleichen

Skytale, Caesar, Vigenère: Du hast alle drei benutzt und alle drei angegriffen. Wenn eine Freundin dich fragt, welches Verfahren „gut“ ist, was antwortest du?

## Hier lernst du …

- Kriterien für die Sicherheit eines Verfahrens zu nennen
- Verfahren damit begründet zu beurteilen
- was heutige Verschlüsselung anders macht

## Drei Kriterien

::::snippet{#merken}
Diese Fragen helfen beim Beurteilen:

1. **Schlüsselzahl:** Wie viele Schlüssel müsste man ausprobieren?
2. **Muster:** Verrät der Geheimtext etwas über den Klartext, zum Beispiel durch Häufigkeiten?
3. **Schlüsselübergabe:** Wie kommt der Schlüssel sicher zur anderen Person?
::::

::::snippet{#aufgabe}
**Basisaufgabe: Welche Aussage gehört wohin?**

Ordne die Karten zu.
::::

<sortier-karten id="geheim-vergleich-aussagen" titel="Skytale, Caesar oder Vigenère?" kategorien="Skytale|Caesar|Vigenère" karten="Der Schlüssel ist der Umfang eines Stabs. => Skytale ;; Es gibt genau 25 brauchbare Schlüssel. => Caesar ;; Ein E kann zu verschiedenen Buchstaben werden. => Vigenère => Die Verschiebung wechselt mit dem Schlüsselwort. ;; Im Geheimtext stehen dieselben Buchstaben wie im Klartext. => Skytale => Es wird nur umgestellt. ;; Der häufigste Buchstabe verrät sofort die Verschiebung. => Caesar ;; Je länger der Schlüssel, desto schwerer der Angriff. => Vigenère => Jeder weitere Buchstabe macht die Zahl der Schlüssel 26-mal so groß."></sortier-karten>

## Wie viele Schlüssel sind viele?

Bei Vigenère gibt es für jeden Buchstaben des Schlüsselworts 26 Möglichkeiten. Bei zwei Buchstaben sind es 26 · 26 = 676.

::::snippet{#aufgabe}
**Standardaufgabe: Nachrechnen und urteilen**

Ein Computer probiert eine Million Schlüssel pro Sekunde.

a) Berechne die Zahl der Schlüssel für Schlüsselwörter mit 4 und mit 8 Buchstaben. Wie lange braucht der Computer höchstens?

b) Ergänze die Tabelle.

| | Skytale | Caesar | Vigenère |
| --- | --- | --- | --- |
| Zahl der Schlüssel | … | … | … |
| Muster im Geheimtext | … | … | … |
| Bekannter Angriff | … | … | … |

c) Beurteile: Welches der drei Verfahren würdest du für ein Geländespiel empfehlen, bei dem die Gegner zehn Minuten Zeit zum Knacken haben? Begründe mit mindestens zwei Kriterien.
::::

::textinput{id="geheim-vergleich-urteil" placeholder="a) … c) Ich empfehle …, weil …" height="180px"}

::::collapsible{title="Tipp zu a)"}

26 · 26 · 26 · 26 = 456 976. Für acht Buchstaben multiplizierst du dieses Ergebnis noch einmal mit sich selbst.

::::

::::protect{password="geheim-6-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 4 Buchstaben: 456 976 Schlüssel, weniger als eine halbe Sekunde. 8 Buchstaben: rund 209 Milliarden Schlüssel, etwa 58 Stunden, also gut zwei Tage.

b)

| | Skytale | Caesar | Vigenère |
| --- | --- | --- | --- |
| Zahl der Schlüssel | höchstens so viele wie Buchstaben | 25 | 26 · 26 · … je nach Wortlänge |
| Muster im Geheimtext | gleiche Buchstaben wie im Klartext | Häufigkeiten bleiben, nur verschoben | Häufigkeiten verwischt, Verschiebungen wiederholen sich im Takt des Schlüsselworts |
| Bekannter Angriff | Umfänge ausprobieren | ausprobieren oder zählen | Länge finden, dann mehrere Caesar-Rätsel |

c) Vigenère mit einem längeren Schlüsselwort: Von Hand lassen sich die vielen Schlüssel nicht durchprobieren, und kurze Nachrichten liefern kaum Häufigkeiten. Dafür dauert auch das Verschlüsseln länger. Wer sagt „Caesar reicht, weil es schnell geht“, muss die 25 Schlüssel bedenken: Zu zweit schafft man die in zehn Minuten.

::::

## Das Problem mit dem Schlüssel

Alle drei Verfahren haben etwas gemeinsam: **Beide Seiten brauchen denselben Schlüssel.** Man nennt sie deshalb :t[symmetrisch]{#symmetrische-verschluesselung}.

::::snippet{#challenge}
**Knobelaufgabe: Der Schlüssel reist mit**

Lina in Düsseldorf und Tarek in Dresden kennen sich nur aus dem Internet. Sie wollen verschlüsselt schreiben.

a) Warum hilft es nicht, das Schlüsselwort einfach in der ersten Nachricht zu schicken?

b) Sammle drei Wege, den Schlüssel trotzdem zu übergeben, und beurteile sie nach Sicherheit und Aufwand.

c) Ein bekannter Grundsatz sagt: „Ein Verfahren muss auch dann sicher sein, wenn alle wissen, wie es funktioniert. Nur der Schlüssel muss geheim bleiben.“ Warum ist das sinnvoller, als das Verfahren geheim zu halten?
::::

::::protect{password="geheim-6-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Wer die Leitung abhört, liest das Schlüsselwort mit und kann danach alles entschlüsseln.

b) Zum Beispiel: ein persönliches Treffen (sehr sicher, großer Aufwand), ein Anruf (anderer Weg, aber auch abhörbar), ein Brief (langsam, kann geöffnet werden), eine gemeinsame Bekannte (man muss ihr vertrauen).

c) Verfahren sprechen sich herum: Programme lassen sich untersuchen, und Menschen plaudern. Einen verratenen Schlüssel kann man schnell wechseln, ein ganzes Verfahren nicht.

::::

## Und heute?

::::alert{info}
Moderne Messenger und Webseiten benutzen keines dieser drei Verfahren. Ihre Schlüssel sind so lang, dass selbst alle Computer der Welt zusammen sie nicht durchprobieren könnten. Und sie haben eine Lösung für die Schlüsselübergabe: zwei verschiedene Schlüssel, einer davon darf öffentlich sein. Wie das geht, steht im Oberstufen-Lernpfad [Verschlüsselung](/oberstufe/verschluesselung).
::::

---

## Selbsttest

::::multievent

**1. Welche Frage gehört nicht zu den drei Kriterien?**

{r1{Wie viele Schlüssel gibt es?}}

{r1{!Wie alt ist das Verfahren?}}

{r1{Bleiben Muster erkennbar?}}

{H{Richtig.}}

**2. Wie viele Schlüsselwörter mit genau zwei Buchstaben gibt es? {z{676}}**

{h{26 mal 26}}

{H{Richtig.}}

**3. Was haben Skytale, Caesar und Vigenère gemeinsam?**

{r3{Sie ersetzen alle Buchstaben.}}

{r3{Sie sind heute noch sicher.}}

{r3{!Beide Seiten brauchen denselben Schlüssel.}}

{H{Richtig.}}

**4. Ein Verfahren hat sehr viele Schlüssel, aber die Häufigkeiten bleiben erhalten. Ist es sicher?**

{r4{!Nein, man kann es über die Häufigkeiten angreifen.}}

{r4{Ja, viele Schlüssel genügen immer.}}

{H{Richtig.}}

**5. Warum soll nur der Schlüssel geheim sein und nicht das Verfahren?**

{r5{!Ein verratener Schlüssel lässt sich leicht wechseln.}}

{r5{Verfahren sind langweilig.}}

{r5{Das Verfahren steht immer im Geheimtext.}}

{H{Richtig.}}

::::
