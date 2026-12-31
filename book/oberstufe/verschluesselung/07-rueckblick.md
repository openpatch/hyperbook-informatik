---
title: Rückblick
index: 7
lang: de
permaid: krypto-rueckblick
scripts:
  - /wc/krypto-werkbank.js
---

# Rückblick

Du hast Geheimtexte geknackt, einen Schlüssel vor aller Augen vereinbart und einen Mann in der Mitte entlarvt. Hier zeigt sich, ob alles zusammenpasst.

## Das kann ich jetzt

- [ ] Ich kann **Klartext, Schlüssel und Geheimtext** unterscheiden und zwei Angriffe beschreiben. ([Kapitel 1](./01-geheime-nachrichten))
- [ ] Ich kann erklären, was ein **symmetrisches** Verfahren ausmacht und wann ein Einmalschlüssel vollkommen sicher ist. ([Kapitel 2](./02-symmetrische-verschluesselung))
- [ ] Ich kann mit Farben erklären, wie ein **Schlüsselaustausch** funktioniert. ([Kapitel 3](./03-schluesselaustausch))
- [ ] Ich weiß, wann ich welchen Schlüssel eines **Schlüsselpaars** brauche. ([4.1](./04-asymmetrische-verschluesselung/01-oeffentlich-und-privat))
- [ ] Ich kann die **hybride Verschlüsselung** bei Webseiten und Messengern erläutern. ([5.1](./05-beides-kombiniert/01-hybride-verschluesselung))
- [ ] Ich kann erklären, warum ein öffentlicher Schlüssel **echt** sein muss und wie Zertifikate helfen. ([5.2](./05-beides-kombiniert/02-wem-gehoert-der-schluessel))
- [ ] Ich kann für einen Zweck ein **passendes Verfahren** auswählen und begründen. ([6.1](./06-einsatzbereiche/01-verfahren-vergleichen))
- [ ] *Nur Leistungskurs:* Ich kann Einsatzbereiche nach offengelegten Kriterien **beurteilen**. ([6.2](./06-einsatzbereiche/02-einsatzbereiche-beurteilen))

## Gemischte Aufgaben

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Vom Zettel zum Verfahren**

Eve fängt den Geheimtext `FHKZXG KXZGXM XL` ab.

a) Entschlüssele ihn. Du weißt, dass Caesar benutzt wurde.

b) Nenne zwei Gründe, warum Caesar unsicher ist.

c) Alice schlägt vor: „Dann nehmen wir Caesar zweimal hintereinander, erst mit 4 und dann mit 9.“ Ist das besser?
:::

<krypto-werkbank id="krypto-rueckblick-caesar" verfahren="caesar" richtung="entschluesseln" text="FHKZXG KXZGXM XL" schluessel="0" titel="Abgefangener Geheimtext"></krypto-werkbank>

::::collapsible{title="Tipp zu c)"}

Verschlüssele den Buchstaben A erst mit 4 und das Ergebnis mit 9. Mit welchem einzelnen Schlüssel geht das auch?

::::

:::protect{password="krypto-7-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Schlüssel 19, Klartext `MORGEN REGNET ES`.

b) Es gibt nur 25 sinnvolle Schlüssel, die sich durchprobieren lassen. Außerdem wird jeder Buchstabe immer gleich ersetzt, sodass die Häufigkeiten der Sprache erhalten bleiben.

c) Nein. Zweimal verschieben um 4 und 9 ist dasselbe wie einmal um 13. Es gibt keinen einzigen zusätzlichen Schlüssel.

:::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der neue Schul-Messenger**

> Eine Firma bietet Schulen einen Messenger an. Aus der Werbung: „Alle Nachrichten sind mit AES verschlüsselt. Der Schlüssel ist für alle Schulen gleich und fest in die App eingebaut, damit sich niemand darum kümmern muss. Unser Verfahren zur Schlüsselableitung halten wir aus Sicherheitsgründen geheim. Unsere Mitarbeitenden können verlorene Nachrichten jederzeit wiederherstellen.“

a) Begründe an drei Stellen des Textes, was gegen dieses Angebot spricht. Benutze Fachbegriffe.

b) Erläutere, wie der Messenger stattdessen symmetrische und asymmetrische Verfahren verbinden sollte.

c) Beurteile den Fall nach den drei Schutzzielen und nach **einem** Grundprinzip des Datenschutzes.

d) *Nur Leistungskurs:* Die Firma antwortet: „Mit Ende-zu-Ende-Verschlüsselung könnten wir bei Mobbing nicht helfen.“ Beurteile das Argument.
:::

::::collapsible{title="Tipp 1: AES ist gut. Und der Rest?"}

Ein gutes Verfahren nützt nichts, wenn der Schlüssel nicht geheim ist. Wer hat hier alles den Schlüssel?

::::

::::collapsible{title="Tipp 2: Drei Fachbegriffe"}

Schlage nach: Kerckhoffs-Prinzip, Ende-zu-Ende-Verschlüsselung, Sitzungsschlüssel.

::::

:::protect{password="krypto-7-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

- **Gleicher, fest eingebauter Schlüssel:** Wer die App untersucht, findet ihn und kann die Nachrichten aller Schulen lesen. Er lässt sich auch nicht einzeln austauschen.
- **Geheimes Verfahren:** verstößt gegen das Kerckhoffs-Prinzip. Fachleute können es nicht prüfen, und durch Untersuchen der App wird es trotzdem bekannt.
- **Wiederherstellung durch Mitarbeitende:** Der Anbieter kann alles lesen. Es gibt keine Ende-zu-Ende-Verschlüsselung.

b) Jedes Gerät erzeugt ein eigenes Schlüsselpaar und veröffentlicht den öffentlichen Schlüssel. Für die Nachrichten werden zufällige Sitzungsschlüssel erzeugt oder per Schlüsselaustausch vereinbart. Die Nachrichten selbst werden symmetrisch verschlüsselt, zum Beispiel mit AES. Eine Sicherheitsnummer erlaubt, die Echtheit der öffentlichen Schlüssel zu prüfen.

c) **Vertraulichkeit:** nicht gewährleistet. **Integrität:** ebenfalls gefährdet, denn wer den Schlüssel hat, kann auch gefälschte Nachrichten erzeugen. **Verfügbarkeit:** der einzige Pluspunkt, weil Nachrichten wiederherstellbar sind. Beim Datenschutz passt etwa die **Erforderlichkeit**: Für das Zustellen von Nachrichten muss die Firma den Inhalt nicht kennen. Oder die **Transparenz**: Dass Mitarbeitende mitlesen können, wird nur nebenbei und beschönigend erwähnt.

d) Das Anliegen ist berechtigt, das Argument trägt aber nur teilweise. Betroffene und Zeugen haben die Nachrichten auf ihrem eigenen Gerät und können sie melden. Dafür muss die Firma nicht alles lesen können. Dagegen steht ein ständiger Zugriff auf die private Kommunikation aller, auch der Unbeteiligten, der selbst missbraucht oder gestohlen werden kann. Nachvollziehbar ist: Eine Ende-zu-Ende-verschlüsselte App braucht eine gute Meldefunktion und Ansprechpersonen. Ein anderes Urteil ist möglich, wenn es die Abwägung offenlegt.

:::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Die vergessene Prüfung**

Alice und Bob vereinbaren einen Schlüssel nach Diffie und Hellman. Danach schickt Bob zur Sicherheit den verschlüsselten Satz „Ich bin wirklich Bob“.

a) Eve saß von Anfang an in der Mitte. Beschreibe Schritt für Schritt, warum der Satz nichts beweist.

b) Was könnte Bob stattdessen schicken, damit Alice den Angriff bemerkt? Welche Voraussetzung muss dafür erfüllt sein?

c) Übertrage deine Lösung auf eine Webseite mit `https`. Welche Rolle spielt das Zertifikat?
:::

::::collapsible{title="Tipp zu a)"}

Wie viele verschiedene Schlüssel gibt es, wenn Eve in der Mitte sitzt? Wer teilt welchen mit wem?

::::

:::protect{password="krypto-7-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Eve hat mit Alice einen Schlüssel K1 und mit Bob einen anderen Schlüssel K2 vereinbart. Bob verschlüsselt den Satz mit K2. Eve entschlüsselt ihn, verschlüsselt ihn neu mit K1 und schickt ihn an Alice. Alice kann ihn problemlos entschlüsseln und fühlt sich sicher.

b) Bob **signiert** die Teile des Schlüsselaustauschs, die er geschickt und bekommen hat, mit seinem privaten Schlüssel. Alice prüft die Signatur und vergleicht mit den Teilen, die bei ihr angekommen sind. Hat Eve etwas ausgetauscht, stimmen sie nicht überein, und eine passende Signatur kann Eve nicht erzeugen. Voraussetzung: Alice kennt Bobs **echten** öffentlichen Schlüssel schon.

c) Der Server signiert ebenfalls den Austausch. Alices Browser kennt den öffentlichen Schlüssel des Servers aber nicht vorher. Er steht im Zertifikat, und dessen Signatur stammt von einer Zertifizierungsstelle, deren öffentlicher Schlüssel im Browser oder Betriebssystem bereits vorhanden ist.

:::

---

## Selbsttest

::::multievent

**1. Alice und Bob haben bereits einen gemeinsamen geheimen Schlüssel. Welches Verfahren ist für große Dateien am sinnvollsten?**

{r1{!ein symmetrisches}}

{r1{ein asymmetrisches}}

{h{Was ist schnell und braucht genau diese Voraussetzung?}}
{H{Richtig.}}

**2. Ordne den Zweck zu. Der private Schlüssel dient zum …**

{r2{Verschlüsseln für andere und Prüfen von Signaturen}}

{r2{!Entschlüsseln und Signieren}}

{h{Beides darf nur die Person tun, der das Schlüsselpaar gehört.}}
{H{Richtig.}}

**3. Welche Angriffe kennst du aus Kapitel 1? Wähle alle zutreffenden aus.**

{c1{!vollständige Suche}}

{c1{!Häufigkeitsanalyse}}

{c1{Schlüsselaustausch}}

{h{Eines davon ist kein Angriff.}}
{H{Richtig.}}

**4. Der Schlüsselaustausch nach Diffie und Hellman schützt ohne weitere Prüfung …**

{r4{!gegen Mithören, aber nicht gegen Eingreifen}}

{r4{gegen Eingreifen, aber nicht gegen Mithören}}

{r4{gegen beides}}

{h{Woher weiß Alice, von wem die Mischung kommt?}}
{H{Richtig.}}

**5. Wer kann eine Ende-zu-Ende-verschlüsselte Nachricht lesen?**

{r5{alle Server, über die sie läuft}}

{r5{!nur die Geräte an den beiden Enden}}

{r5{nur der Anbieter}}

{h{Der Name sagt, von wo bis wo der Schutz reicht.}}
{H{Richtig. Wer Zugriff auf eines der Geräte hat, liest allerdings mit.}}

**6. Eine Seite hat ein gültiges Zertifikat. Was weißt du sicher?**

{r6{Der Betreiber ist vertrauenswürdig.}}

{r6{!Du bist mit der angezeigten Adresse verbunden.}}

{r6{Deine Daten werden dort verschlüsselt gespeichert.}}

{h{Auch Betrüger besitzen Internetadressen.}}
{H{Richtig.}}

**7. Warum baut man Verschlüsselung für echte Anwendungen nicht selbst?**

{r7{Weil es verboten ist.}}

{r7{!Weil kleine Fehler alles aufdecken können und geprüfte Bibliotheken bereitstehen.}}

{r7{Weil man dafür das Verfahren geheim halten müsste.}}

{h{Denk an den doppelt benutzten Einmalschlüssel.}}
{H{Richtig.}}

::::
