---
title: Hybride Verschlüsselung
index: 1
lang: de
permaid: krypto-hybrid
scripts:
  - /wc/krypto-schluesseltausch.js
---

# Hybride Verschlüsselung

Du willst einem Freund ein Video schicken. Ein asymmetrisches Verfahren allein wäre dafür viel zu langsam und kann auf einmal nur kurze Daten verarbeiten. Ein symmetrisches wäre schnell, aber ihr habt keinen gemeinsamen Schlüssel. Was nun?

:::snippet{#aufgabe}
**Erst denken:** Wie könntest du beide Verfahren so verbinden, dass jedes nur das tut, was es gut kann? Notiere eine Idee und spiele danach den Ablauf durch.
:::

::textinput{id="krypto-hybrid-idee" placeholder="Das asymmetrische Verfahren könnte …" height="100px"}

<krypto-schluesseltausch id="krypto-hybrid-ablauf" szenario="hybrid" titel="Alice schickt Bob ein Video"></krypto-schluesseltausch>

:::snippet{#definition}
Bei der :t[hybriden Verschlüsselung]{#hybride-verschluesselung} verschlüsselt ein **zufälliger Sitzungsschlüssel** die eigentlichen Daten **symmetrisch**. Ein **asymmetrisches** Verfahren sorgt nur dafür, dass beide Seiten diesen Sitzungsschlüssel bekommen.
:::

Statt den Sitzungsschlüssel verschlüsselt zu verschicken, können ihn beide Seiten auch mit einem [Schlüsselaustausch](../03-schluesselaustausch) vereinbaren. So machen es heute die meisten Anwendungen.

:::snippet{#aufgabe}
**Basisaufgabe: Wer übernimmt was?**

Ordne die Schritte richtig zu.
:::

::::multievent{id="krypto-hybrid-zuordnung"}

Das große Video verschlüsseln: {S1{symmetrisches Verfahren}}

Den kurzen Sitzungsschlüssel für Bob verschlüsseln: {S1{asymmetrisches Verfahren}}

Einen neuen Sitzungsschlüssel erzeugen: {S1{Zufallsgenerator}}

{h{Was ist groß, was ist klein? Und woher kommt ein Schlüssel, den niemand erraten kann?}}
{H{Richtig. Jeder Baustein macht das, was er am besten kann.}}

::::

::::collapsible{title="Tipp: Schnell oder bequem?"}

Schnell ist das symmetrische Verfahren. Keinen gemeinsamen Schlüssel braucht das asymmetrische.

::::

## Beispiel 1: Eine Webseite

Steht vor einer Adresse `https`, dann sichert das Protokoll **TLS** die Verbindung. Vereinfacht läuft das in aktuellen Fassungen so ab:

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>S: Mein Teil für den Schlüsselaustausch
    S->>B: Mein Teil für den Schlüsselaustausch
    S->>B: Zertifikat und Signatur (Ich bin es wirklich)
    Note over B: prüft Zertifikat und Signatur
    Note over B,S: Beide berechnen dieselben Sitzungsschlüssel
    B->>S: Anfrage, symmetrisch verschlüsselt
    S->>B: Seite, symmetrisch verschlüsselt
```

Asymmetrische Verfahren stecken also nur im **Aufbau**: im Schlüsselaustausch und in der Signatur. Danach läuft alles symmetrisch.

## Beispiel 2: Ein Messenger

:::snippet{#definition}
- **Transportverschlüsselung** schützt den Weg zwischen deinem Gerät und dem Server. Der Server selbst kann die Daten lesen.
- **:t[Ende-zu-Ende-Verschlüsselung]{#ende-zu-ende-verschluesselung}** schützt den Inhalt vom Gerät des Absenders bis zum Gerät des Empfängers. Der Server leitet nur Geheimtext weiter.
:::

```mermaid
flowchart LR
    subgraph E["Ende-zu-Ende"]
        A2["Alice: Klartext"] -->|verschlüsselt| S2["Server: Geheimtext"] -->|verschlüsselt| B2["Bob: Klartext"]
    end
    subgraph T["Nur Transportverschlüsselung"]
        A1["Alice: Klartext"] -->|verschlüsselt| S1["Server: Klartext"] -->|verschlüsselt| B1["Bob: Klartext"]
    end
```

:::snippet{#merken}
Ende-zu-Ende-Verschlüsselung schützt den **Inhalt unterwegs**. Sie schützt nicht vor

- **Metadaten:** Wer wann mit wem schreibt, kann der Anbieter meist trotzdem sehen. Wie viel davon gespeichert wird, hängt vom Anbieter ab.
- **den Enden selbst:** Wer dein entsperrtes Handy in der Hand hat, liest mit. Dasselbe gilt für Schadsoftware.
- **Kopien:** Bildschirmfotos und ungeschützte Sicherungen in der Cloud liegen außerhalb des Schutzes.
:::

Moderne Messenger wechseln die Schlüssel außerdem laufend. Wird ein Schlüssel gestohlen, sind damit nicht gleich alle alten Nachrichten lesbar.

:::snippet{#aufgabe}
**Standardaufgabe: Wer kann was lesen?**

a) Übertrage die Tabelle und entscheide für jede Zeile, wer den Inhalt lesen kann: *jemand im selben WLAN*, *der Betreiber des Dienstes*, *die empfangende Person*.

| Fall | WLAN | Betreiber | Empfänger |
| --- | --- | --- | --- |
| 1. Kontaktformular auf einer Seite ohne `https` | | | |
| 2. Bestellung in einem Onlineshop mit `https` | | | *(der Shop selbst)* |
| 3. Nachricht mit Ende-zu-Ende-Verschlüsselung | | | |
| 4. Dieselbe Nachricht, die Bob unverschlüsselt in eine Cloud sichert | | | |

b) Eine App wirbt: „Deine Nachrichten werden verschlüsselt übertragen.“ Welche Rückfrage stellst du?

c) Warum ist Fall 2 trotzdem in Ordnung, Fall 3 ohne Ende-zu-Ende-Verschlüsselung dagegen bedenklich?
:::

::::collapsible{title="Tipp 1: Gehe den Weg entlang"}

Frage dich an jeder Station: Liegt dort Klartext oder Geheimtext?

::::

::::collapsible{title="Tipp 2: Zu Fall 4"}

Bei einer Sicherung kommt ein weiterer Betreiber dazu, nämlich der Anbieter der Cloud.

::::

:::protect{password="krypto-5-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Fall | WLAN | Betreiber | Empfänger |
| --- | --- | --- | --- |
| 1 | möglich | ja | ja |
| 2 | nein | ja, der Shop muss die Bestellung ja kennen | der Shop selbst |
| 3 | nein | nein | ja |
| 4 | nein, sofern die Übertragung zur Cloud verschlüsselt ist | der Messenger-Anbieter nicht, der Cloud-Anbieter schon | ja |

b) „Verschlüsselt von wo bis wo?“ Übertragen klingt nach Transportverschlüsselung. Entscheidend ist, ob der Anbieter die Nachrichten lesen kann.

c) Beim Shop ist der Betreiber selbst der Empfänger. Bei einer privaten Nachricht ist er nur Bote. Der Inhalt geht ihn nichts an.

:::

## So sieht das in echtem Java aus

Für echte Anwendungen rufst du ein geprüftes Verfahren auf. Hier verschlüsselt AES mit eingebauter Prüfung auf Veränderungen (GCM):

```java
import java.security.SecureRandom;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;

void main() throws Exception {
    // 1. Einen zufälligen Schlüssel mit 256 Bit erzeugen
    KeyGenerator erzeuger = KeyGenerator.getInstance("AES");
    erzeuger.init(256);
    SecretKey schluessel = erzeuger.generateKey();

    // 2. Für jede Nachricht neue Zufallswerte, nie zweimal dieselben
    byte[] startwert = new byte[12];
    new SecureRandom().nextBytes(startwert);
    GCMParameterSpec einstellung = new GCMParameterSpec(128, startwert);

    // 3. Verschlüsseln
    Cipher verfahren = Cipher.getInstance("AES/GCM/NoPadding");
    verfahren.init(Cipher.ENCRYPT_MODE, schluessel, einstellung);
    byte[] geheimtext = verfahren.doFinal("Treffen um acht".getBytes("UTF-8"));

    // 4. Entschlüsseln: Wurde der Geheimtext verändert, bricht doFinal mit einem Fehler ab.
    verfahren.init(Cipher.DECRYPT_MODE, schluessel, einstellung);
    IO.println(new String(verfahren.doFinal(geheimtext), "UTF-8"));
}
```

:::alert{info}
Dieses Programm läuft **nicht** im Browser, weil die Bibliothek `javax.crypto` dort fehlt. Du kannst es mit einem aktuellen Java auf deinem Rechner starten.
:::

:::snippet{#challenge}
**Knobelaufgabe: Der Gruppenchat**

Eine Gruppe hat 50 Mitglieder. Alice schickt ein Video von 20 MB.

a) Vergleiche zwei Wege: das Video für jedes Mitglied einzeln verschlüsseln oder hybrid vorgehen. Was muss Alice jeweils hochladen?

b) Bob verlässt die Gruppe. Was muss mit den Schlüsseln passieren, damit er neue Nachrichten nicht mehr lesen kann?

c) Carla kommt neu dazu. Soll sie alte Nachrichten lesen können? Nenne Gründe dafür und dagegen und beschreibe, was technisch dafür nötig wäre.
:::

:::protect{password="krypto-5-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Einzeln: 49 verschlüsselte Videos, also etwa 980 MB. Hybrid: das Video einmal mit einem Sitzungsschlüssel verschlüsselt (20 MB) und dazu 49-mal der kurze Sitzungsschlüssel, jeweils für ein Mitglied verschlüsselt. Das sind nur wenige Kilobyte zusätzlich.

b) Die Gruppe braucht neue Schlüssel, die Bob nicht mehr bekommt. Solange die alten weiterbenutzt werden, könnte er neue Geheimtexte entschlüsseln, falls er an sie herankommt. Was er bereits gelesen hat, bleibt ihm natürlich bekannt.

c) Dafür spricht, dass sie Absprachen nachlesen kann. Dagegen spricht, dass die anderen beim Schreiben nicht mit ihr als Leserin gerechnet haben. Technisch müsste ihr jemand die alten Schlüssel oder die alten Nachrichten neu verschlüsselt geben. Der Server kann das bei Ende-zu-Ende-Verschlüsselung nicht.

:::

---

## Selbsttest

::::multievent

**1. Warum verschlüsselt man große Daten nicht direkt asymmetrisch?**

{r1{Weil es unsicher wäre.}}

{r1{!Weil asymmetrische Verfahren viel langsamer sind.}}

{r1{Weil dann beide denselben Schlüssel bräuchten.}}

{h{Welchen Nachteil haben asymmetrische Verfahren?}}
{H{Richtig.}}

**2. Was ist ein Sitzungsschlüssel?**

{r2{der private Schlüssel des Servers}}

{r2{!ein zufälliger symmetrischer Schlüssel für eine Sitzung oder Nachricht}}

{r2{ein Passwort, das du dir merkst}}

{h{Er wird neu erzeugt und danach nicht mehr gebraucht.}}
{H{Richtig.}}

**3. Du bestellst in einem Shop mit https. Wer kann deine Bestellung lesen?**

{r3{alle im selben WLAN}}

{r3{niemand außer dir}}

{r3{!der Shop}}

{h{Wo endet die verschlüsselte Verbindung?}}
{H{Richtig. Der Server ist hier das Ziel der Verbindung.}}

**4. Was kann der Anbieter eines Messengers trotz Ende-zu-Ende-Verschlüsselung oft sehen?**

{r4{den Inhalt der Nachrichten}}

{r4{!wer wann mit wem schreibt}}

{r4{die privaten Schlüssel der Geräte}}

{h{Jemand muss die Nachricht ja zustellen.}}
{H{Richtig. Das sind Metadaten.}}

**5. Was schützt die Ende-zu-Ende-Verschlüsselung nicht? Wähle alle zutreffenden aus.**

{c1{!eine Nachricht, die auf einem entsperrten Handy liegt}}

{c1{!ein Bildschirmfoto der Nachricht}}

{c1{den Inhalt auf dem Weg über den Server}}

{h{Der Schutz gilt zwischen den Geräten, nicht auf ihnen.}}
{H{Richtig.}}

**6. Wobei werden bei einer https-Verbindung asymmetrische Verfahren eingesetzt?**

{r6{!beim Aufbau der Verbindung}}

{r6{bei der Übertragung jeder einzelnen Seite}}

{r6{überhaupt nicht}}

{h{Danach haben beide Seiten gemeinsame Sitzungsschlüssel.}}
{H{Richtig.}}

::::
