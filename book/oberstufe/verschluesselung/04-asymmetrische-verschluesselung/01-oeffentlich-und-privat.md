---
title: Öffentlich und privat
index: 1
lang: de
permaid: krypto-schluesselpaar
scripts:
  - /wc/krypto-schluesseltausch.js
---

# Öffentlich und privat

Bob verteilt offene Vorhängeschlösser an alle, die ihm schreiben wollen. Den einzigen Schlüssel dazu behält er. Wer Bob etwas schicken will, legt es in eine Kiste und lässt ein Schloss zuschnappen. Danach kommt nicht einmal der Absender wieder an den Inhalt.

:::snippet{#definition}
Bei einer :t[asymmetrischen Verschlüsselung]{#asymmetrische-verschluesselung} hat jede Person ein :t[Schlüsselpaar]{#schluesselpaar}:

- Der **öffentliche Schlüssel** dient zum **Verschlüsseln**. Alle dürfen ihn kennen.
- Der **private Schlüssel** dient zum **Entschlüsseln**. Er bleibt geheim.

Die beiden gehören mathematisch zusammen. Aus dem öffentlichen lässt sich der private aber praktisch nicht berechnen.
:::

:::snippet{#aufgabe}
Spiele den Ablauf durch. Achte darauf, welche Schlüssel über die Leitung gehen und welche nicht.
:::

<krypto-schluesseltausch id="krypto-schluesselpaar-ablauf" szenario="asymmetrisch" titel="Alice schreibt Bob"></krypto-schluesseltausch>

:::snippet{#merken}
**Verschlüsselt wird immer mit dem öffentlichen Schlüssel der Person, die lesen soll.**
:::

## Wessen Schlüssel?

:::snippet{#aufgabe}
**Basisaufgabe: Den richtigen Schlüssel wählen**

Wähle für jede Situation den passenden Schlüssel.
:::

::::multievent{id="krypto-schluesselpaar-zuordnung"}

Alice will Bob eine vertrauliche Nachricht schreiben. Sie verschlüsselt mit … {S1{Bobs öffentlichem Schlüssel}}

Bob will diese Nachricht lesen. Er entschlüsselt mit … {S1{Bobs privatem Schlüssel}}

Bob antwortet Alice vertraulich. Er verschlüsselt mit … {S1{Alices öffentlichem Schlüssel}}

Alice will die Antwort lesen. Sie entschlüsselt mit … {S1{Alices privatem Schlüssel}}

{h{Frage dich zuerst: Wer soll am Ende lesen können? Um dessen Schlüsselpaar geht es.}}
{H{Richtig. Jede Richtung braucht das Schlüsselpaar der Person, die liest.}}

::::

::::collapsible{title="Tipp 1: Das Schloss"}

Beim Verschlüsseln schnappt ein Schloss zu. Wessen Schloss muss es sein, damit nur die richtige Person es öffnen kann?

::::

::::collapsible{title="Tipp 2: Wer besitzt was?"}

Einen privaten Schlüssel besitzt nur eine einzige Person. Alice kann also nie mit Bobs privatem Schlüssel arbeiten.

::::

## Weniger Schlüssel

:::snippet{#aufgabe}
**Standardaufgabe: Der Kurs steigt um**

Ein Kurs mit 30 Personen will paarweise vertraulich schreiben, jetzt asymmetrisch.

a) Wie viele Schlüsselpaare sind nötig? Vergleiche mit den 435 symmetrischen Schlüsseln aus Kapitel 3.

b) Eine 31. Person kommt dazu. Was ist jeweils zu tun?

c) Eine Person veröffentlicht aus Versehen ihren **privaten** Schlüssel. Welche Nachrichten sind betroffen, welche nicht?

d) Begründe, warum das Schlüsselproblem damit fast, aber noch nicht ganz gelöst ist.
:::

::::collapsible{title="Tipp zu c)"}

Unterscheide Nachrichten **an** diese Person und Nachrichten **von** ihr.

::::

::::collapsible{title="Tipp zu d)"}

Du findest auf einer Liste den Eintrag „öffentlicher Schlüssel von Bob“. Was weißt du sicher, was nur vermutlich?

::::

:::protect{password="krypto-4-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 30 Schlüsselpaare, eines je Person.

b) Symmetrisch kommen 30 neue Schlüssel dazu, die alle einzeln und geheim übergeben werden müssen. Asymmetrisch erzeugt die neue Person **ein** Paar und veröffentlicht den öffentlichen Schlüssel.

c) Betroffen sind die Nachrichten **an** diese Person, die mit ihrem öffentlichen Schlüssel verschlüsselt wurden, auch ältere, die jemand aufgezeichnet hat. Nachrichten **von** ihr sind mit den Schlüsseln der anderen verschlüsselt und bleiben geschützt. Sie braucht sofort ein neues Paar.

d) Der öffentliche Schlüssel muss nicht geheim übertragen werden. Es muss aber klar sein, dass er **wirklich** zu Bob gehört. Sonst verschlüsselst du womöglich für Eve. Darum geht es in [Lektion 5.2](../05-beides-kombiniert/02-wem-gehoert-der-schluessel).

:::

## Umgekehrt: die Unterschrift

Mit einem Schlüsselpaar kann Bob noch etwas anderes: beweisen, dass eine Nachricht von ihm stammt.

:::snippet{#definition}
Eine :t[digitale Signatur]{#digitale-signatur} wird mit dem **privaten** Schlüssel erzeugt und mit dem **öffentlichen** geprüft.

Stimmt die Prüfung, dann stammt die Nachricht von der Person mit dem privaten Schlüssel **und** wurde seitdem nicht verändert.
:::

:::snippet{#merken}
| | Verschlüsseln | Signieren |
| --- | --- | --- |
| schützt | Vertraulichkeit | Echtheit und Integrität |
| Absender benutzt | öffentlichen Schlüssel des Empfängers | eigenen privaten Schlüssel |
| Empfänger benutzt | eigenen privaten Schlüssel | öffentlichen Schlüssel des Absenders |

Eine Signatur macht die Nachricht **nicht** geheim. Oft braucht man beides. In der Praxis verwendet man für beide Aufgaben getrennte Schlüsselpaare.
:::

:::snippet{#challenge}
**Knobelaufgabe: Der anonyme Briefkasten**

Eine Schülerzeitung möchte vertrauliche Hinweise bekommen, ohne die Absender zu kennen.

a) Entwirf ein Vorgehen mit einem Schlüsselpaar. Wer erzeugt was, wo wird was veröffentlicht?

b) Die Redaktion bekommt eine Nachricht mit der Unterschrift „die Schulleitung“. Was kann sie prüfen, was nicht? Was müsste die Schulleitung vorher getan haben?

c) Kann eine Nachricht zugleich anonym und signiert sein? Diskutiere.
:::

::textinput{id="krypto-schluesselpaar-briefkasten" placeholder="Mein Entwurf …" height="150px"}

:::protect{password="krypto-4-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die Redaktion erzeugt ein Schlüsselpaar und druckt den öffentlichen Schlüssel in die Zeitung. Wer einen Hinweis hat, verschlüsselt damit. Nur die Redaktion kann lesen. Die Verschlüsselung allein macht aber nicht anonym: Der Übertragungsweg, etwa eine E-Mail-Adresse, kann den Absender verraten.

b) Den Namen unter dem Text kann jeder schreiben. Prüfen lässt sich nur eine digitale Signatur. Dafür müsste die Schulleitung vorher auf vertrauenswürdigem Weg ihren öffentlichen Schlüssel bekannt gegeben haben.

c) Teilweise. Jemand kann ein Schlüsselpaar ohne Namen benutzen. Dann ist prüfbar, dass mehrere Hinweise **von derselben unbekannten Person** stammen, aber nicht, wer sie ist. Das nennt man ein Pseudonym. Vollständig anonym ist es nicht, weil sich die Nachrichten miteinander verknüpfen lassen.

:::

---

## Selbsttest

::::multievent

**1. Welcher Schlüssel darf auf einer Webseite stehen?**

{r1{!der öffentliche}}

{r1{der private}}

{r1{keiner von beiden}}

{h{Der Name verrät es.}}
{H{Richtig.}}

**2. Alice hat eine Nachricht mit Bobs öffentlichem Schlüssel verschlüsselt und den Klartext gelöscht. Kann sie ihn aus dem Geheimtext zurückholen?**

{r2{Ja, mit Bobs öffentlichem Schlüssel.}}

{r2{Ja, mit ihrem eigenen privaten Schlüssel.}}

{r2{!Nein, das kann nur Bob.}}

{h{Denk an die Kiste mit dem zugeschnappten Schloss.}}
{H{Richtig.}}

**3. Was ist der größte Vorteil asymmetrischer Verfahren?**

{r3{Sie sind schneller.}}

{r3{!Es muss kein geheimer Schlüssel übertragen werden.}}

{r3{Sie brauchen keine Schlüssel.}}

{h{Erinnere dich an das Problem aus Kapitel 3.}}
{H{Richtig.}}

**4. Womit prüft Alice eine digitale Signatur von Bob?**

{r4{mit Bobs privatem Schlüssel}}

{r4{!mit Bobs öffentlichem Schlüssel}}

{r4{mit ihrem eigenen privaten Schlüssel}}

{h{Bob hat mit dem Schlüssel unterschrieben, den nur er besitzt.}}
{H{Richtig. Deshalb können alle prüfen, aber nur Bob kann unterschreiben.}}

**5. Eine Nachricht ist signiert, aber nicht verschlüsselt. Welche Aussagen stimmen? Wähle alle zutreffenden aus.**

{c1{!Alle können sie lesen.}}

{c1{!Eine Veränderung fällt bei der Prüfung auf.}}

{c1{Nur der Empfänger kann sie lesen.}}

{h{Welche Schutzziele deckt eine Signatur ab?}}
{H{Richtig. Echtheit und Integrität ja, Vertraulichkeit nein.}}

**6. Zwanzig Personen wollen paarweise asymmetrisch verschlüsseln. Wie viele Schlüsselpaare sind nötig?**

{z{20}}

{h{Jede Person braucht genau ein Paar.}}
{H{Richtig. Symmetrisch wären es 190 Schlüssel.}}

::::
