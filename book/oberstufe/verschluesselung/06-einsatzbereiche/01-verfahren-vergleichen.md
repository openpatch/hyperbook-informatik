---
title: Verfahren vergleichen
index: 1
lang: de
permaid: krypto-vergleich
---

# Verfahren vergleichen

„Nimm doch einfach das sicherste Verfahren!“ Klingt vernünftig. Trotzdem wäre es unsinnig, die eigene Festplatte mit dem öffentlichen Schlüssel einer anderen Person zu verschlüsseln. Es kommt auf den Zweck an.

:::snippet{#merken}
| | symmetrisch | asymmetrisch |
| --- | --- | --- |
| Schlüssel | ein gemeinsamer geheimer | ein Paar je Person |
| Tempo | schnell, auch bei großen Daten | langsam, nur für kurze Daten |
| Schwierigkeit | Wie kommt der Schlüssel zur anderen Seite? | Gehört der öffentliche Schlüssel zur richtigen Person? |
| typische Schlüssellänge | 128 bis 256 Bit | bei RSA mehrere tausend Bit, bei anderen Verfahren etwa 256 Bit |
| typischer Einsatz | Festplatten, Archive, Daten einer laufenden Verbindung | Schlüsselaustausch, Signaturen, Zertifikate |
:::

:::alert{info}
Die Schlüssellängen beider Arten lassen sich **nicht direkt vergleichen**. RSA braucht längere Schlüssel, weil Angreifer dort nicht alle Schlüssel durchprobieren, sondern geschickter rechnen können.
:::

## Vier Fragen zum passenden Verfahren

:::snippet{#merken}
1. **Was** soll geschützt werden: Vertraulichkeit, Integrität, Echtheit?
2. **Wer** soll lesen können: nur ich, eine bekannte Person, viele Fremde?
3. **Gibt es schon** ein gemeinsames Geheimnis oder einen sicheren Weg dafür?
4. **Wie viel** ist zu verschlüsseln, und wie schnell muss es gehen?
:::

:::snippet{#aufgabe}
**Basisaufgabe: Zuordnen**

Entscheide für jeden Einsatz, was am besten passt.
:::

::::multievent{id="krypto-vergleich-zuordnung"}

**Du verschlüsselst die Festplatte deines eigenen Laptops.**

{r1{!symmetrisch}} {r1{asymmetrisch}} {r1{hybrid}}

**Ein Messenger verschickt Fotos an Menschen, die sich nie getroffen haben.**

{r2{symmetrisch}} {r2{asymmetrisch}} {r2{!hybrid}}

**Eine Firma will beweisen, dass ein Update wirklich von ihr stammt.**

{r3{Verschlüsselung mit einem öffentlichen Schlüssel}} {r3{!digitale Signatur}} {r3{symmetrische Verschlüsselung}}

**Dein Browser lädt über https eine Seite mit vielen Bildern.**

{r4{symmetrisch}} {r4{asymmetrisch}} {r4{!hybrid}}

**Zwei Freunde treffen sich und verabreden ein langes Passwort für ein Archiv, das sie später per E-Mail schicken.**

{r5{!symmetrisch}} {r5{asymmetrisch}} {r5{hybrid}}

{h{Stelle dir bei jedem Fall die Frage: Müssen sich zwei Seiten erst noch auf einen Schlüssel einigen?}}
{H{Richtig. Wo es schon ein gemeinsames Geheimnis gibt, genügt ein symmetrisches Verfahren.}}

::::

::::collapsible{title="Tipp 1: Mit wem teilst du?"}

Bei deiner eigenen Festplatte musst du niemandem einen Schlüssel schicken.

::::

::::collapsible{title="Tipp 2: Geheim oder echt?"}

Ein Update darf jeder lesen. Es soll nur niemand ein gefälschtes unterschieben können.

::::

## Wo Verschlüsseln falsch wäre: Passwörter

Ein Onlinedienst muss prüfen können, ob dein Passwort stimmt. Er muss es dafür aber **nicht kennen**.

:::snippet{#merken}
Passwörter werden nicht verschlüsselt gespeichert, sondern mit einer **Hashfunktion** umgewandelt. Das ist eine Einwegfunktion ohne Schlüssel: Aus dem Ergebnis lässt sich das Passwort nicht zurückrechnen. Beim Anmelden wird deine Eingabe genauso umgewandelt und verglichen.

Damit gleiche Passwörter nicht gleich aussehen, kommt für jedes Konto ein Zufallswert dazu, das **Salz**. Dienste sollten dafür eigene, absichtlich langsame Verfahren benutzen, damit massenhaftes Raten teuer wird.
:::

Kann dir ein Dienst dein altes Passwort zuschicken, dann hat er es lesbar oder entschlüsselbar gespeichert. Das ist ein Warnzeichen.

## Fälle erläutern

:::snippet{#aufgabe}
**Standardaufgabe: Drei Einsatzbereiche**

Wähle **zwei** der drei Fälle. Erläutere mithilfe der vier Fragen, welche Art von Verschlüsselung passt. Nenne auch, welches Restrisiko bleibt.

a) **Fotofalle im Wald:** Eine Kamera schickt Tierbilder an eine Naturschutzgruppe. Die Kamera kann gestohlen werden.

b) **Krankenakte:** Eine Arztpraxis schickt einen Befund an ein Krankenhaus, mit dem sie noch nie Kontakt hatte.

c) **Tagebuch-App:** Einträge liegen auf dem Handy und als Sicherung in der Cloud.
:::

::textinput{id="krypto-vergleich-faelle" placeholder="Fall …: Geschützt werden soll … Deshalb passt …, weil …" height="220px"}

::::collapsible{title="Tipp 1: Satzanfänge"}

„Geschützt werden muss vor allem …“, „Lesen dürfen …“, „Ein gemeinsames Geheimnis gibt es …“, „Deshalb eignet sich …, weil …“, „Offen bleibt …“

::::

::::collapsible{title="Tipp 2: Zur Fotofalle"}

Welcher Schlüssel darf auf einem Gerät liegen, das gestohlen werden kann, ohne dass alle bisherigen Bilder lesbar werden?

::::

:::protect{password="krypto-6-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Es geht um die Vertraulichkeit der Standorte und der Bilder. Bilder sind groß, also **hybrid**: Die Kamera erzeugt für jedes Bild einen neuen Sitzungsschlüssel und verschlüsselt ihn mit dem **öffentlichen** Schlüssel der Gruppe. Den Sitzungsschlüssel löscht sie danach. Wird die Kamera gestohlen, findet die Diebin nur den öffentlichen Schlüssel. Restrisiko: Sie könnte falsche Bilder einsenden, denn der öffentliche Schlüssel beweist keine Echtheit.

b) Vertraulichkeit und Echtheit sind beide wichtig. Ein gemeinsames Geheimnis gibt es nicht, also **hybrid** mit dem öffentlichen Schlüssel des Krankenhauses, dazu eine **Signatur** der Praxis. Der öffentliche Schlüssel muss geprüft sein, etwa durch ein Zertifikat. Restrisiko: Nach dem Entschlüsseln liegt der Befund lesbar auf dem Rechner des Krankenhauses.

c) Nur eine Person soll lesen, also **symmetrisch**. Der Schlüssel wird aus einem Passwort abgeleitet oder im geschützten Speicher des Handys abgelegt. Die Einträge sollten schon **vor** dem Hochladen verschlüsselt werden, damit der Cloud-Anbieter sie nicht lesen kann. Restrisiko: Geht das Passwort verloren, sind auch die Einträge verloren. Die Vertraulichkeit steigt auf Kosten der Verfügbarkeit.

:::

:::snippet{#challenge}
**Knobelaufgabe: Dein eigener Einsatzfall**

Suche in deinem Alltag eine Situation, in der Daten geschützt sein sollten: beim Sport, beim Spielen, in der Familie oder im Nebenjob.

a) Beschreibe die Situation ohne Namen und ohne echte Daten. Wer könnte ein Interesse daran haben, mitzulesen oder etwas zu verändern?

b) Entwirf eine Lösung mit den vier Fragen.

c) Tauscht eure Entwürfe aus. Die andere Person spielt Eve und sucht die schwächste Stelle. Oft ist das nicht die Verschlüsselung.
:::

::textinput{id="krypto-vergleich-eigener-fall" placeholder="Situation, Angreifer, Lösung, schwächste Stelle …" height="180px"}

---

## Selbsttest

::::multievent

**1. Warum genügt für die eigene Festplatte ein symmetrisches Verfahren?**

{r1{Weil Festplatten unwichtig sind.}}

{r1{!Weil kein Schlüssel an eine andere Person übertragen werden muss.}}

{r1{Weil asymmetrische Verfahren unsicher sind.}}

{h{Wer verschlüsselt, und wer entschlüsselt?}}
{H{Richtig. Außerdem ist es schnell genug für große Datenmengen.}}

**2. Welche Aufgaben übernehmen asymmetrische Verfahren typischerweise? Wähle alle zutreffenden aus.**

{c1{!Schlüsselaustausch}}

{c1{!digitale Signaturen}}

{c1{Verschlüsseln ganzer Festplatten}}

{h{Asymmetrische Verfahren sind langsam, brauchen aber kein gemeinsames Geheimnis.}}
{H{Richtig.}}

**3. Ein RSA-Schlüssel mit 2048 Bit ist länger als ein AES-Schlüssel mit 256 Bit. Ist er deshalb sicherer?**

{r3{Ja, je länger, desto sicherer.}}

{r3{!Nein, die Längen verschiedener Verfahren lassen sich nicht direkt vergleichen.}}

{h{Müssen Angreifer bei RSA alle Schlüssel durchprobieren?}}
{H{Richtig.}}

**4. Wie sollte ein Dienst Passwörter speichern?**

{r4{im Klartext}}

{r4{verschlüsselt, damit er sie zuschicken kann}}

{r4{!mit einer langsamen Hashfunktion und Salz}}

{h{Der Dienst muss das Passwort prüfen, aber nicht kennen.}}
{H{Richtig.}}

**5. Ein Dokument darf jeder lesen, soll aber nachweislich unverändert sein. Was passt?**

{r5{symmetrische Verschlüsselung}}

{r5{!digitale Signatur}}

{r5{Einmalschlüssel}}

{h{Hier geht es nicht um Vertraulichkeit.}}
{H{Richtig.}}

**6. Du verlierst das Passwort zu deinem verschlüsselten Archiv. Welches Schutzziel ist verletzt?**

{r6{Vertraulichkeit}}

{r6{Integrität}}

{r6{!Verfügbarkeit}}

{h{Niemand anderes liest mit, aber du kommst auch nicht mehr heran.}}
{H{Richtig. Schutzziele können sich gegenseitig im Weg stehen.}}

::::
