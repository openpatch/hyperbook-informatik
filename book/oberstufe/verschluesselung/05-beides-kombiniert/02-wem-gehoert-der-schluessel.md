---
title: Wem gehört der Schlüssel?
index: 2
lang: de
permaid: krypto-echtheit
scripts:
  - /wc/krypto-schluesseltausch.js
---

# Wem gehört der Schlüssel?

Du bekommst eine Datei mit dem Namen „Schlüssel von Bob“. Alles, was du damit verschlüsselst, kann nur eine Person lesen. Aber welche?

:::snippet{#aufgabe}
**Erst vermuten:** Eve kann jetzt Nachrichten abfangen und austauschen. Alice und Bob verschlüsseln asymmetrisch. Reicht das? Lege dich fest und spiele den Angriff dann durch.
:::

<krypto-schluesseltausch id="krypto-echtheit-angriff" szenario="mitte" titel="Eve sitzt in der Mitte"></krypto-schluesseltausch>

:::snippet{#definition}
Beim Angriff :t[Mann in der Mitte]{#mann-in-der-mitte} (englisch *man in the middle*) schaltet sich jemand unbemerkt zwischen zwei Seiten und gibt sich gegenüber beiden als die jeweils andere aus.
:::

:::snippet{#merken}
Die Verschlüsselung ist dabei **nicht gebrochen** worden. Alice hat fehlerfrei verschlüsselt, nur für die falsche Person. Ein öffentlicher Schlüssel muss nicht geheim sein, aber er muss **echt** sein.
:::

## Lösung 1: Selbst vergleichen

Viele Messenger zeigen für jeden Chat eine **Sicherheitsnummer** oder einen QR-Code. Sie wird aus den öffentlichen Schlüsseln beider Seiten berechnet.

- Vergleicht ihr die Nummern bei einem Treffen und sind sie **gleich**, dann sitzt niemand in der Mitte.
- Ändert sich die Nummer, hat jemand einen neuen Schlüssel. Meist steckt ein neues Handy oder eine Neuinstallation dahinter. Bei wichtigen Themen lohnt es sich nachzufragen.

Entscheidend ist der **zweite Weg**: Wer die Nummer im selben Chat vergleicht, fragt womöglich Eve.

## Lösung 2: Jemand bürgt

Den Schlüssel jeder Webseite selbst zu vergleichen, ist unmöglich. Deshalb gibt es **Zertifizierungsstellen**.

:::snippet{#definition}
Ein :t[Zertifikat]{#zertifikat} verbindet einen **öffentlichen Schlüssel** mit einem **Namen**, zum Beispiel einer Internetadresse. Eine Zertifizierungsstelle prüft die Angaben und **signiert** das Zertifikat.
:::

```mermaid
flowchart LR
    Z["Zertifizierungsstelle"] -->|signiert| C["Zertifikat: Adresse + öffentlicher Schlüssel"]
    C -->|wird vorgezeigt von| S["Webseite"]
    S --> B["Browser"]
    Z -->|ihr öffentlicher Schlüssel ist schon vorhanden in| B
```

Browser und Betriebssysteme bringen eine Liste von Stellen mit, denen sie vertrauen. Dein Browser prüft bei jeder Verbindung mit `https`:

1. Ist das Zertifikat von einer vertrauenswürdigen Stelle signiert?
2. Gehört es zu genau der Adresse, die du aufgerufen hast?
3. Ist es noch gültig?
4. Besitzt der Server den passenden privaten Schlüssel?

:::snippet{#merken}
**Eine verschlüsselte Verbindung heißt nicht, dass die Seite ehrlich ist.** Sie bedeutet: Du sprichst wirklich mit dieser Adresse, und niemand liest unterwegs mit. Auch Betrüger können für ihre eigene Adresse ein gültiges Zertifikat bekommen. Prüfe deshalb immer die Adresse selbst.
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: Vertrauen oder nicht?**

Entscheide für jeden Fall, ob du weitermachst, erst prüfst oder abbrichst. Begründe kurz.

a) Der Messenger meldet: „Die Sicherheitsnummer hat sich geändert.“ Du weißt, dass deine Freundin gestern ein neues Handy bekommen hat.

b) Im Hotel-WLAN warnt der Browser auf der Seite deiner Bank vor einem ungültigen Zertifikat.

c) Eine Seite mit der Adresse `meine-bank-sicherheit.example` hat ein gültiges Zertifikat und fragt nach deinem Passwort. Deine Bank heißt eigentlich `meine-bank.example`.
:::

::::collapsible{title="Tipp zu b)"}

Welche der vier Prüfungen könnte fehlgeschlagen sein? Wer kontrolliert das WLAN?

::::

::::collapsible{title="Tipp zu c)"}

Was genau bescheinigt das Zertifikat, und was bescheinigt es nicht?

::::

:::protect{password="krypto-5-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Erst prüfen.** Die Änderung ist mit dem neuen Handy gut erklärbar. Ob es wirklich daran liegt, klärt ein Vergleich der neuen Nummer beim nächsten Treffen oder in einem Anruf.

b) **Abbrechen.** Der Browser kann nicht bestätigen, dass er mit der Bank spricht. Es kann ein harmloser Fehler sein, aber genau so sähe auch ein Mann in der Mitte aus. Gib keine Zugangsdaten ein.

c) **Abbrechen.** Das Zertifikat bescheinigt nur, dass du mit `meine-bank-sicherheit.example` sprichst. Diese Adresse gehört nicht zu deiner Bank. Rufe die Seite über die bekannte Adresse auf.

:::

:::snippet{#aufgabe}
**Standardaufgabe: Der Fall Vereins-App**

> Ein Sportverein führt eine App ein. Trainerinnen und Trainer tragen dort Verletzungen und Medikamente der Kinder ein. Die App ist transportverschlüsselt. Beim ersten Start erschien auf mehreren Handys eine Zertifikatswarnung. Der Vorstand schrieb dazu in die Gruppe: „Einfach auf *Trotzdem fortfahren* tippen.“ Die Daten liegen unverschlüsselt auf einem gemieteten Server.

a) Beschreibe, was im schlimmsten Fall passiert ist, während alle „Trotzdem fortfahren“ antippten.

b) Beurteile den Fall nach den drei Schutzzielen Vertraulichkeit, Integrität und Verfügbarkeit. Wozu fehlen Angaben?

c) Prüfe zwei Grundprinzipien des [Datenschutzes](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit/01-grundprinzipien-des-datenschutzes), die hier besonders wichtig sind.

d) Formuliere drei konkrete Verbesserungen in der Reihenfolge ihrer Dringlichkeit.
:::

::::collapsible{title="Tipp zu c)"}

Es geht um Gesundheitsdaten von Kindern. Wer muss sie wirklich sehen? Haben die Eltern zugestimmt, und wissen sie, was gespeichert wird?

::::

:::protect{password="krypto-5-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein Mann in der Mitte könnte sich mit einem eigenen Schlüssel als Vereinsserver ausgegeben haben. Alle Daten wären dann bei ihm lesbar und veränderbar gewesen, obwohl die Verbindung „verschlüsselt“ war. Ob das wirklich geschehen ist, lässt sich aus dem Text nicht sagen. Die Warnung kann auch von einem abgelaufenen Zertifikat stammen.

b) **Vertraulichkeit:** stark gefährdet, unterwegs wegen der weggeklickten Warnung und auf dem Server, weil dort alles im Klartext liegt. **Integrität:** ebenfalls gefährdet; ein verfälschter Eintrag zu einem Medikament könnte gesundheitliche Folgen haben. **Verfügbarkeit:** Es fehlen Angaben, etwa zu Sicherungskopien oder dazu, was bei einem Notfall ohne Internet passiert.

c) Zum Beispiel:

- **Verbot mit Erlaubnisvorbehalt:** Gesundheitsdaten sind besonders geschützt. Es braucht eine tragfähige Grundlage, naheliegend ist eine ausdrückliche Einwilligung der Eltern.
- **Datenminimierung und Erforderlichkeit:** Für das Training genügt vielleicht der Hinweis „Bitte Trainerin ansprechen“. Medikamentennamen müssen nicht für alle sichtbar sein.

d) Ein Vorschlag: (1) App stoppen, Ursache der Warnung klären, Zugangsdaten ändern. (2) Umfang der Daten und Zugriffsrechte verkleinern und die Einwilligungen klären. (3) Daten auf dem Server verschlüsseln und getestete Sicherungen einrichten.

**Urteil:** In dieser Form ist der Einsatz nicht vertretbar. Der Zweck, Kinder bei einem Notfall richtig zu versorgen, ist wichtig, lässt sich aber mit weniger Daten und besserem Schutz erreichen.

:::

:::snippet{#challenge}
**Knobelaufgabe: Vertrauen ohne Zentrale**

Dein Kurs will öffentliche Schlüssel austauschen, ohne eine Zertifizierungsstelle zu benutzen.

a) Entwirf ein Verfahren, bei dem auch jemand geschützt ist, der am Tag des Austauschs krank war. Du darfst Signaturen verwenden.

b) Spiele die Rolle von Eve: Wo würdest du dein Verfahren angreifen?

c) Vergleiche mit den Zertifizierungsstellen: Was passiert jeweils, wenn eine Stelle oder eine Person, der alle vertrauen, unehrlich ist oder gehackt wird?
:::

::textinput{id="krypto-echtheit-verfahren" placeholder="Unser Verfahren …" height="150px"}

:::protect{password="krypto-5-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Ein möglicher Entwurf: Bei einem Treffen vergleichen alle die Prüfnummern ihrer öffentlichen Schlüssel. Danach signiert jede Person die Schlüssel derer, die sie geprüft hat. Wer krank war, trifft später nur eine vertraute Person und prüft deren Schlüssel. Über deren Signaturen kann er auch den anderen Schlüsseln vertrauen. Das nennt man **Netz des Vertrauens**.

b) Lohnende Ziele: Personen, die ungeprüft signieren. Eine gefälschte Liste, die vor dem Vergleich verteilt wird. Ein gestohlenes Gerät mit privatem Schlüssel.

c) Wird eine Zertifizierungsstelle übernommen, können falsche Zertifikate für beliebige Adressen entstehen. Der Schaden ist groß, dafür gibt es Kontrollen, und Browser können eine Stelle aus ihrer Liste entfernen. Im Netz des Vertrauens betrifft eine unehrliche Person nur die, die sich auf sie verlassen. Dafür ist es aufwendig und für den Alltag vieler Menschen kaum geeignet.

:::

---

## Selbsttest

::::multievent

**1. Was tut ein Mann in der Mitte?**

{r1{Er errät den privaten Schlüssel.}}

{r1{!Er schiebt beiden Seiten seinen eigenen Schlüssel unter.}}

{r1{Er schaltet die Verschlüsselung ab.}}

{h{Die Verschlüsselung selbst funktioniert dabei einwandfrei.}}
{H{Richtig.}}

**2. Wo vergleichst du eine Sicherheitsnummer am besten?**

{r2{im selben Chat}}

{r2{!bei einem Treffen}}

{r2{gar nicht, sie ist geheim}}

{h{Welchen Weg kontrolliert Eve vielleicht?}}
{H{Richtig. Wichtig ist ein zweiter Weg.}}

**3. Was bescheinigt ein Zertifikat für eine Webseite?**

{r3{dass der Betreiber ehrlich ist}}

{r3{!dass ein öffentlicher Schlüssel zu einer bestimmten Adresse gehört}}

{r3{dass die Seite keine Schadsoftware enthält}}

{h{Es verbindet einen Schlüssel mit einem Namen.}}
{H{Richtig.}}

**4. Woran erkennt der Browser, dass ein Zertifikat nicht gefälscht ist?**

{r4{am Namen der Datei}}

{r4{!an der Signatur einer Stelle, deren öffentlichen Schlüssel er schon kennt}}

{r4{an der Farbe des Schlosses}}

{h{Signaturen prüft man mit einem öffentlichen Schlüssel.}}
{H{Richtig.}}

**5. Welche Aussagen stimmen? Wähle alle zutreffenden aus.**

{c1{!Ein öffentlicher Schlüssel muss echt sein.}}

{c1{Ein öffentlicher Schlüssel muss geheim sein.}}

{c1{!Auch eine betrügerische Seite kann ein gültiges Zertifikat haben.}}

{h{Ein Zertifikat sagt etwas über die Adresse, nicht über die Absichten.}}
{H{Richtig.}}

**6. Die Sicherheitsnummer eines Kontakts hat sich geändert. Was ist am wahrscheinlichsten?**

{r6{Der Chat wird abgehört.}}

{r6{!Die Person hat ein neues Gerät oder die App neu installiert.}}

{r6{Die Verschlüsselung wurde abgeschaltet.}}

{h{Neue Installation bedeutet meist neues Schlüsselpaar.}}
{H{Richtig. Bei wichtigen Themen solltest du trotzdem nachfragen.}}

::::
