---
title: Rollen und Nachrichten
index: 1
permaid: netzwerke-rollen
scripts:
  - /wc/netz-simulator.js
---

# Rollen und Nachrichten

Du tippst auf dem Handy eine Zahl ein, und ein Computer am anderen Ende der Welt antwortet „zu klein“. Zwei Programme haben miteinander gesprochen. Wer hat angefangen? Und wer kennt die Geheimzahl?

## Zuerst beobachten

:::snippet{#aufgabe}
Im Simulator rät ein Client eine Zahl zwischen 1 und 100.

a) Sage voraus: Wer sendet die erste Nachricht, der Client oder der Server?

b) Verbinde Ada, sende `START` und finde die Zahl mit möglichst wenigen Tipps.

c) Notiere: Welche Nachrichten kommen nur vom Client, welche nur vom Server?
:::

<netz-simulator id="netzwerke-rollen-raten" protokoll="raten" clients="Ada" geheim="67" stoerungen="keine" titel="Zahlenraten über das Netz" aufgabe="Bei TIPP landet die Nachricht zuerst im Textfeld. Ändere dort die Zahl und drücke auf Senden."></netz-simulator>

::textinput{id="netzwerke-rollen-notiz" placeholder="Nur vom Client: ... Nur vom Server: ..." height="120px"}

::::collapsible{title="Auflösung"}

a) Der Client. Der Server wartet, bis sich jemand meldet.

b) Mit der Halbierungsmethode brauchst du höchstens 7 Tipps.

c) Vom Client kommen `START`, `TIPP` und `ENDE`. Vom Server kommen `BEREIT`, `ZU_KLEIN`, `ZU_GROSS`, `TREFFER` und `TSCHUESS`. Schickt der Client einen unpassenden Tipp, antwortet der Server mit `FEHLER`.

::::

:::snippet{#definition}
Im :t[Client-Server-Modell]{#client-server-modell} bietet ein Programm einen Dienst an, und andere Programme nutzen ihn.

- Der **Server** läuft dauerhaft, wartet auf Verbindungen und verwaltet die gemeinsamen Daten.
- Ein **Client** baut die Verbindung auf und nutzt den Dienst.

**Client und Server sind Rollen von Programmen, nicht Bauarten von Computern.** Auf einem Laptop können beide zugleich laufen.
:::

## Wie findet der Client den Server?

:::snippet{#merken}
Ein Client braucht zwei Angaben:

- Die :t[IP-Adresse]{#ip-adresse} bestimmt den Rechner, zum Beispiel `192.168.178.20`. Die Adresse `127.0.0.1` meint immer den **eigenen** Rechner.
- Der :t[Port]{#port} bestimmt das Programm auf diesem Rechner, zum Beispiel `5555`. Er ist eine Zahl von 0 bis 65535.

Auch der Client hat eine IP-Adresse und einen Port. Der Server unterscheidet seine Clients an diesem **Paar**. Zwei Clients auf demselben Rechner haben dieselbe IP-Adresse, aber verschiedene Ports.
:::

Ein Vergleich: Die IP-Adresse ist die Anschrift eines Hauses, der Port die Nummer der Wohnung. Der Vergleich hat eine Grenze: Der Port des Clients wird meist erst beim Verbinden vergeben und ist beim nächsten Mal ein anderer.

## Aufgaben

### Basisaufgabe: Wer macht was?

:::snippet{#aufgabe}
Wer übernimmt die Aufgabe in unserem Netzwerkspiel, der Client oder der Server?
:::

::::multievent{id="netzwerke-rollen-zuordnung"}

baut die Verbindung auf:   {r1{!Client}}   {r1{Server}}

wartet auf Verbindungen:   {r2{Client}}   {r2{!Server}}

vergleicht die Wahl beider Personen:   {r3{Client}}   {r3{!Server}}

zeigt der Person das Ergebnis an:   {r4{!Client}}   {r4{Server}}

verwaltet den gemeinsamen Spielstand:   {r5{Client}}   {r5{!Server}}

schickt eine Wahl ab:   {r6{!Client}}   {r6{Server}}

{h{Frage dich: Braucht man dafür die Daten beider Personen? Dann ist es der Server.}}
{H{Richtig. Alles Gemeinsame liegt beim Server.}}

::::

::::collapsible{title="Tipp 1: Wer beginnt?"}

Der Server wartet. Alles, womit ein Gespräch anfängt, kommt vom Client.

::::

::::collapsible{title="Tipp 2: Wer hat die Daten?"}

Ein Client kennt nur die eigene Wahl. Wer beide Wahlen vergleichen will, muss beide kennen.

::::

### Standardaufgabe: Wenn der Server von sich aus spricht

Beim Zahlenraten ist jede Nachricht des Servers eine Antwort auf eine Frage desselben Clients. Im Chat ist das anders.

:::snippet{#aufgabe}
a) Verbinde beide Clients und melde beide an. Ada sendet eine Nachricht. Welche Nachrichten verschickt der Server?

b) Welche Nachrichten hat Ben bekommen, ohne vorher danach gefragt zu haben?

c) Warum ist das für das Programm von Ben schwieriger als beim Zahlenraten?
:::

<netz-simulator id="netzwerke-rollen-chat" protokoll="chat" clients="Ada, Ben" stoerungen="keine" titel="Ein kleiner Chat"></netz-simulator>

::::collapsible{title="Tipp 1: Auf die Pfeile achten"}

Suche im Diagramm einen Pfeil vom Server zu Ben, vor dem kein Pfeil von Ben zum Server steht.

::::

::::collapsible{title="Tipp 2: Zu c)"}

Beim Zahlenraten sendet das Programm einen Tipp und wartet dann auf genau eine Antwort. Wann weiß das Chatprogramm von Ben, dass eine Nachricht kommt?

::::

::::protect{password="netz-1-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Server schickt `NACHRICHT Ada …` an **beide**. Auch Ada sieht ihre Nachricht erst, wenn der Server sie verteilt hat.

b) Meldet sich Ben zuerst an, bekommt er `INFO Ada kommt`. Danach bekommt er `NACHRICHT Ada …`. Beides hat Ada ausgelöst, nicht Ben.

c) Bens Programm weiß nicht, **wann** eine Nachricht kommt. Es muss ständig zuhören und zugleich bedienbar bleiben. Zwei Dinge laufen also nebeneinander. Darum geht es in [Kapitel 4](../04-mehrere-clients).

::::

### Knobelaufgabe: Geht es ohne Server?

:::snippet{#challenge}
Zwei Personen wollen Schere, Stein, Papier **ohne** Server spielen. Ihre Programme schicken sich die Wahl direkt.

a) Beschreibe, wie eine Person betrügen kann.

b) Wie verhindert der Server diesen Betrug? Wem müssen dafür beide vertrauen?

c) Erfinde einen Ablauf, der auch ohne Server fair ist. Tipp aus dem Alltag: Man kann etwas in einen verschlossenen Umschlag legen.
:::

::::protect{password="netz-1-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Wer als zweite Person sendet, sieht vorher die Wahl der anderen Person und wählt passend.

b) Der Server nimmt beide Wahlen an und verrät keine, bevor beide da sind. Beide müssen dem **Betreiber des Servers** vertrauen.

c) Beide schicken zuerst einen „Umschlag“: etwas, das ihre Wahl festlegt, aber nicht verrät. Erst wenn beide Umschläge da sind, öffnen beide ihren Umschlag, und jede Person prüft den der anderen. In der Praxis nimmt man dafür eine Rechenvorschrift, die sich leicht ausführen, aber praktisch nicht umkehren lässt, und mischt eine lange Zufallszahl in die Wahl. Ohne Zufallszahl könnte man einfach alle drei Gesten durchprobieren.

::::

---

## Selbsttest

::::multievent{id="netzwerke-rollen-quiz"}

**1. Wer baut im Client-Server-Modell die Verbindung auf?**

{r1{der Server}}

{r1{!der Client}}

{r1{immer beide gleichzeitig}}

{h{Einer von beiden wartet nur.}}
{H{Richtig. Der Server wartet, der Client meldet sich.}}

**2. Was ist ein Server in diesem Modell?**

{r2{immer ein besonders großer Computer}}

{r2{ein Kabel zwischen zwei Rechnern}}

{r2{!ein Programm, das einen Dienst anbietet}}

{h{Es geht um eine Rolle.}}
{H{Richtig. Auch auf deinem Laptop kann ein Server laufen.}}

**3. Welche Adresse meint immer den eigenen Rechner?**

{r3{!127.0.0.1}}

{r3{192.168.178.20}}

{r3{5555}}

{h{Eine der Angaben ist gar keine IP-Adresse, sondern ein Port.}}
{H{Richtig. Damit testest du Client und Server auf einem Gerät.}}

**4. Zwei Clients laufen auf demselben Rechner. Woran unterscheidet der Server sie?**

{r4{an der IP-Adresse}}

{r4{am Namen der Person}}

{r4{!am Port des Clients}}

{h{Die IP-Adresse ist bei beiden gleich.}}
{H{Richtig. Erst IP-Adresse und Port zusammen sind eindeutig.}}

**5. Welche Aussagen stimmen?** (Mehrfachauswahl)

{c1{!Ein Server kann einem Client auch ungefragt etwas schicken.}}

{c1{!Der Server verwaltet die gemeinsamen Daten.}}

{c1{Clients kennen automatisch alle Daten des Servers.}}

{c1{Ein Server kann nur einen Client bedienen.}}

{h{Denke an den Chat: Ben bekam Nachrichten, die Ada ausgelöst hatte.}}
{H{Richtig. Was der Server nicht schickt, weiß der Client nicht.}}

::::
