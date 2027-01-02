---
name: Was soll geschützt werden?
index: 1
lang: de
permaid: geheim-schutzziele
scripts:
  - /wc/sortier-karten.js
---

# Was soll geschützt werden?

Montagmorgen in der erfundenen Birkenschule: Jemand hat die Notenliste kopiert. Im Vertretungsplan steht bei der 9c „frei“, obwohl Unterricht ist. Und der Schulserver antwortet gar nicht mehr. Drei Vorfälle, drei ganz verschiedene Probleme.

## Hier lernst du …

- die drei Schutzziele der Datensicherheit zu unterscheiden
- Vorfälle den Schutzzielen zuzuordnen
- passende Schutzmaßnahmen vorzuschlagen

## Drei Schutzziele

::::snippet{#definition}
:t[Datensicherheit]{#datensicherheit} bedeutet, dass drei Dinge gelten:

- **Vertraulichkeit:** Nur Berechtigte können die Daten **lesen**.
- **Integrität:** Niemand kann die Daten **unbemerkt verändern**.
- **Verfügbarkeit:** Berechtigte kommen an die Daten **heran, wenn sie sie brauchen**.
::::

::::snippet{#aufgabe}
**Vermutung**

Welches Schutzziel ist bei der Notenliste verletzt, welches beim Vertretungsplan, welches beim Server? Notiere deine Vermutung.
::::

::textinput{id="geheim-schutzziele-vermutung" placeholder="Notenliste: … Vertretungsplan: … Server: …" height="100px"}

::::collapsible{title="Auflösung"}

Die kopierte Notenliste verletzt die **Vertraulichkeit**, der falsche Vertretungsplan die **Integrität** und der ausgefallene Server die **Verfügbarkeit**.

::::

## Aufgaben

::::snippet{#aufgabe}
**Basisaufgabe: Vorfälle sortieren**

Ordne die Vorfälle dem Schutzziel zu, das am stärksten verletzt ist. Prüfe danach. Zu jeder richtigen Karte erscheint eine Begründung.
::::

<sortier-karten id="geheim-schutzziele-vorfaelle" titel="Was ist hier passiert?" kategorien="Vertraulichkeit|Integrität|Verfügbarkeit" karten="Eine Mitschülerin liest über deine Schulter dein Passwort mit. => Vertraulichkeit => Jemand Unberechtigtes kennt jetzt etwas Geheimes. ;; Nach einem Wasserschaden ist die einzige Festplatte mit den Schulfotos kaputt. => Verfügbarkeit => Niemand kommt mehr an die Fotos heran. ;; In einer weitergeleiteten Nachricht wurde aus „15 Uhr“ heimlich „16 Uhr“. => Integrität => Der Inhalt wurde unbemerkt verändert. ;; Eine E-Mail mit Adressen aller Mitglieder geht an den falschen Verteiler. => Vertraulichkeit => Fremde können die Adressen lesen. ;; Das Buchungssystem der Bücherei ist wegen Überlastung stundenlang nicht erreichbar. => Verfügbarkeit => Die Daten sind da, aber niemand kann sie nutzen. ;; Jemand trägt in der gemeinsamen Tabelle bei einer anderen Gruppe weniger Punkte ein. => Integrität => Die Daten stimmen nicht mehr. ;; Ein Schadprogramm verschlüsselt alle Dateien und verlangt Lösegeld. => Verfügbarkeit => Die Dateien sind noch da, aber nicht mehr lesbar für ihre Besitzer."></sortier-karten>

::::collapsible{title="Tipp: Drei Prüffragen"}

Frage bei jedem Fall: Hat jemand etwas **gelesen**, das nicht für ihn bestimmt war? Hat jemand etwas **verändert**? Oder kommt jemand **nicht heran**?

::::

::::snippet{#aufgabe}
**Standardaufgabe: Schutz für die Schülerzeitung**

Die Redaktion der Schülerzeitung speichert Artikel, Fotos und die Adressen der Abonnenten auf einem einzigen Laptop. Er steht offen im Redaktionsraum.

a) Beschreibe zu jedem Schutzziel einen Vorfall, der hier passieren könnte.

b) Schlage zu jedem Schutzziel **eine** Maßnahme vor.

c) Welche deiner drei Maßnahmen würdest du zuerst umsetzen? Begründe.
::::

::textinput{id="geheim-schutzziele-redaktion" placeholder="a) … b) … c) …" height="180px"}

::::collapsible{title="Tipp zu b)"}

Denke an Sperrbildschirm, Verschlüsselung, Sicherungskopien, getrennte Benutzerkonten und an die Frage, wer was ändern darf.

::::

::::protect{password="geheim-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel: Jemand liest die Adressen (Vertraulichkeit). Jemand ändert vor dem Druck einen Artikel (Integrität). Der Laptop fällt herunter, und alles ist weg (Verfügbarkeit).

b) Zum Beispiel: Laptop sperren und die Adressdatei verschlüsseln. Eigene Konten und ein Verlauf der Änderungen. Jede Woche eine Sicherungskopie an einem anderen Ort.

c) Hier gibt es keine einzige richtige Antwort. Gut ist deine Begründung, wenn sie **Schaden** und **Wahrscheinlichkeit** vergleicht. Beispiel: „Zuerst die Sicherungskopie, denn sie kostet wenig, und ohne sie wäre bei einem Defekt die Arbeit eines Jahres verloren.“

::::

::::snippet{#challenge}
**Knobelaufgabe: Ziele, die sich streiten**

Eine Ärztin will im Notfall sofort an jede Patientenakte kommen. Der Datenschutzbeauftragte möchte, dass jeder Zugriff einzeln freigegeben wird.

a) Welche zwei Schutzziele stehen hier gegeneinander?

b) Entwirf eine Regelung, die beiden so weit wie möglich gerecht wird.
::::

::::protect{password="geheim-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Verfügbarkeit** (schnell herankommen) und **Vertraulichkeit** (nur Berechtigte können die Daten lesen).

b) Zum Beispiel ein Notfallzugriff: Die Ärztin kommt sofort an die Akte, muss aber einen Grund angeben. Jeder solche Zugriff wird gespeichert und später überprüft. Krankenhäuser arbeiten mit ähnlichen Regelungen.

::::

::::snippet{#merken}
**Verschlüsselung** hilft vor allem bei der **Vertraulichkeit**. Gegen einen kaputten Laptop hilft sie nicht. Datensicherheit braucht immer mehrere Maßnahmen.
::::

---

## Selbsttest

::::multievent

**1. Jemand ändert heimlich eine Kontonummer auf einer Rechnung. Welches Schutzziel ist verletzt?**

{r1{Vertraulichkeit}}

{r1{!Integrität}}

{r1{Verfügbarkeit}}

{H{Richtig.}}

**2. Welche Maßnahme sichert die Verfügbarkeit am besten?**

{r2{ein längeres Passwort}}

{r2{eine Geheimschrift}}

{r2{!eine Sicherungskopie an einem anderen Ort}}

{H{Richtig. Geht das Original verloren, gibt es noch die Kopie.}}

**3. Was bedeutet Vertraulichkeit?**

{r3{Die Daten sind immer erreichbar.}}

{r3{Die Daten sind fehlerfrei.}}

{r3{!Nur Berechtigte können die Daten lesen.}}

{H{Richtig.}}

**4. Bei welchem Schutzziel hilft Verschlüsselung vor allem?**

{r4{!Vertraulichkeit}}

{r4{Verfügbarkeit}}

{H{Richtig.}}

**5. Der Schulserver ist nach einem Stromausfall zwei Tage aus. Kein Fremder hat etwas gelesen oder geändert. Ist die Datensicherheit verletzt?**

{r5{Nein, es ist ja nichts gestohlen worden.}}

{r5{!Ja, die Verfügbarkeit fehlt.}}

{H{Richtig. Zur Datensicherheit gehört auch, dass man an die Daten herankommt.}}

::::
