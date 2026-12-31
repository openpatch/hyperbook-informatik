---
title: Sind die Daten sicher?
index: 2
permaid: ki-datensicherheit
---

# Sind die Daten sicher?

KI-Systeme brauchen Daten, zum Lernen und bei jeder Benutzung. Was kann mit diesen Daten schiefgehen? Mehr, als man zuerst denkt: Sie können in falsche Hände geraten, unbemerkt verändert werden oder im entscheidenden Moment fehlen.

## Drei Schutzziele

::::snippet{#definition}

| Schutzziel | Frage | Verletzt, wenn … |
| --- | --- | --- |
| **Vertraulichkeit** | Können nur Berechtigte die Daten lesen? | jemand Fremdes ein Zeugnis lesen kann |
| **Integrität** | Sind die Daten vollständig und unverändert? | jemand heimlich eine Note ändert |
| **Verfügbarkeit** | Sind Daten und Systeme da, wenn man sie braucht? | der Server am Tag der Abgabe ausfällt |

Zusammen beschreiben sie, was :t[Datensicherheit]{#datensicherheit} bedeutet.

::::

::::snippet{#merken}

**Merkhilfe:** Wird etwas **gelesen**, das geheim bleiben sollte? → Vertraulichkeit. Wird etwas **verändert**? → Integrität. **Fehlt** etwas im falschen Moment? → Verfügbarkeit.

::::

::::snippet{#aufgabe}

**Basisaufgabe: Welches Schutzziel?**

Nenne zu jedem Fall das verletzte Schutzziel und begründe in einem Satz.

a) Ein Angestellter kopiert die Kundenliste seiner Firma in einen öffentlichen Chatbot, um einen Serienbrief zu entwerfen.

b) Jemand schmuggelt falsch beschriftete Bilder in die Trainingsdaten einer Pilz-App.

c) Ein Krankenhaus nutzt ein KI-System über das Internet. Wegen eines Kabelschadens ist es zwei Stunden nicht erreichbar.

d) Ein Student lässt seinen Laptop mit unverschlüsselten Forschungsdaten im Zug liegen. Es gibt keine Kopie.

::::

:::::collapsible{title="Tipp 1"}

Benutze die Merkhilfe: gelesen, verändert oder nicht da?

:::::

:::::collapsible{title="Tipp 2: zu d)"}

Hier können mehrere Schutzziele zugleich betroffen sein.

:::::

::::protect{password="ki-7-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Vertraulichkeit.** Die Daten verlassen die Firma. Wer sie dort lesen oder weiterverwenden kann, hat die Firma nicht mehr in der Hand.

b) **Integrität.** Die Trainingsdaten sind verfälscht. Das Modell lernt Falsches, und bei Pilzen kann das lebensgefährlich sein.

c) **Verfügbarkeit.** Die Daten sind weder verraten noch verändert, aber niemand kommt an das System heran.

d) **Vertraulichkeit**, weil Fremde alles lesen können, und **Verfügbarkeit**, weil es keine Kopie gibt.

::::

## Fälle beurteilen

Ein Urteil ist mehr als „finde ich schlecht“. Geh in vier Schritten vor:

::::snippet{#merken}

1. **Beschreiben:** Welche Daten sind betroffen, und wer hat mit ihnen zu tun?
2. **Schutzziele prüfen:** Geh alle drei durch, auch wenn eines sofort auffällt.
3. **Gewichten:** Welcher Schaden wäre am schlimmsten? Wie wahrscheinlich ist er?
4. **Urteilen:** Ist das Vorgehen vertretbar? Unter welchen Bedingungen? Nenne eine passende Maßnahme.

::::

::::snippet{#beispiel}

**Beispiel:** Eine Theater-AG sammelt Textideen in einem Dokument, das alle mit dem Link bearbeiten können.

*Beschreiben:* Betroffen sind Textideen ohne Namen. *Prüfen:* Vertraulichkeit: Jeder mit dem Link kann mitlesen, bei Textideen ist das kaum schlimm. Integrität: Jeder kann Texte löschen oder verändern. Verfügbarkeit: Es gibt nur dieses eine Dokument. *Gewichten:* Am schlimmsten wäre, wenn kurz vor der Aufführung der Text gelöscht würde. *Urteil:* Vertretbar, wenn die AG regelmäßig eine Kopie speichert und das Dokument kurz vor der Aufführung nur noch lesbar macht.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Zwei Fälle beurteilen**

Beurteile beide Fälle in den vier Schritten.

**Fall 1: Der Lernhelfer.** Eine Schülerin richtet für ihre Klasse einen Chatbot ein. Damit er „besser helfen kann“, lädt sie die Notenliste hoch, die ihr jemand geschickt hat. Der Chatbot beantwortet Fragen von allen, die den Link haben.

**Fall 2: Die Gießanlage.** Ein Schulgarten wird von einem lernenden System bewässert. Es bekommt Messwerte von Sensoren über ein offenes WLAN ohne Passwort. Fällt das System aus, wird nicht gegossen.

::textinput{id="ki-datensicherheit-urteil" placeholder="Fall 1. Beschreiben: … Schutzziele: … Gewichten: … Urteil: …" height="220px"}

::::

:::::collapsible{title="Tipp zu Fall 1"}

Frage dich nicht nur, wer den Link hat, sondern auch, was jemand den Chatbot fragen könnte.

:::::

:::::collapsible{title="Tipp zu Fall 2"}

Was könnte jemand tun, der sich ins offene WLAN einwählt? Was passiert im Sommer nach drei Tagen ohne Strom?

:::::

::::protect{password="ki-7-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**Fall 1.** Betroffen sind Noten, also sehr persönliche Daten der ganzen Klasse. *Vertraulichkeit:* schwer verletzt. Jeder mit dem Link kann nach Noten fragen, und auch der Anbieter bekommt die Liste. *Integrität:* Der Chatbot kann falsche Noten nennen, die dann als echt gelten. *Verfügbarkeit:* unwichtig. *Urteil:* Nicht vertretbar, auch nicht mit Passwort. Die Schülerin hätte die Liste gar nicht verwenden dürfen. Sie muss gelöscht werden, und die Betroffenen und die Lehrkraft müssen davon erfahren. Zum Lernen genügt der Unterrichtsstoff ganz ohne Noten.

**Fall 2.** Betroffen sind Messwerte zur Bodenfeuchte. *Vertraulichkeit:* unkritisch. *Integrität:* gefährdet. Jemand könnte falsche Werte senden und die Beete austrocknen oder überschwemmen lassen. *Verfügbarkeit:* gefährdet, denn ohne System wird nicht gegossen. *Urteil:* Vertretbar, wenn das WLAN ein Passwort bekommt und es einen Ersatz gibt, zum Beispiel eine einfache Zeitschaltuhr und eine Person, die nachsieht.

::::

::::snippet{#merken}

Die Schutzziele können sich **gegenseitig im Weg** stehen: Viele Kopien verbessern die Verfügbarkeit, aber jede Kopie kann in falsche Hände geraten. Datensicherheit heißt abwägen.

::::

::::snippet{#challenge}

**Knobelaufgabe: Angriff und Verteidigung**

Entwirf zu zweit ein erfundenes KI-System, das ihr in der Schule nützlich fändet.

a) Person A ist Angreiferin und findet zu jedem Schutzziel einen möglichen Angriff oder Unfall. Person B schlägt jeweils eine Gegenmaßnahme vor.

b) Tauscht die Rollen: Findet A eine Maßnahme von B, die einem **anderen** Schutzziel schadet?

c) Welche Daten könntet ihr ganz weglassen? Warum ist das oft die beste Schutzmaßnahme?

::::

::::protect{password="ki-7-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Beispiel für ein System, das die Menge an Mensaessen vorhersagt:

a) Vertraulichkeit: Jemand liest, wer wann was isst. Maßnahme: nur Anzahlen speichern, keine Namen. Integrität: Jemand meldet aus Spaß 300 Essen an. Maßnahme: Anmeldung mit Schulkonto und Prüfung auffälliger Werte. Verfügbarkeit: Das System fällt morgens aus. Maßnahme: Durchschnittswerte ausdrucken.

b) Die Anmeldung mit Schulkonto schützt die Integrität, speichert aber wieder, wer gegessen hat. Das schwächt die Vertraulichkeit.

c) Namen, Klassen und Fotos sind für die Menge unwichtig. Was man nicht speichert, kann niemand stehlen.

::::

::::snippet{#brain}

Dürfen Daten überhaupt gesammelt werden? Das ist eine Frage des **Datenschutzes**. Er schützt Menschen, Datensicherheit schützt Daten. Mehr dazu im Kapitel [Datenschutz und Datensicherheit](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit), das du später in der Oberstufe bearbeitest.

::::

<!-- KLP EF: beurteilen Fallbeispiele auf Grundlage der Grundprinzipien der
     Datensicherheit (A). Schwerpunkt: Vertraulichkeit, Integrität, Verfügbarkeit -->

---

## Selbsttest

::::multievent

**1. Eine Datei mit Adressen ist für alle im Internet lesbar. Welches Schutzziel ist verletzt?**

{r1{Integrität}}

{r1{!Vertraulichkeit}}

{r1{Verfügbarkeit}}

{h{Wurde etwas gelesen, verändert oder fehlt etwas?}}

{H{Richtig.}}

**2. Jemand ändert unbemerkt Messwerte in den Trainingsdaten. Welches Schutzziel ist verletzt?**

{r2{!Integrität}}

{r2{Verfügbarkeit}}

{r2{Vertraulichkeit}}

{h{Die Daten sind da, aber stimmen sie noch?}}

{H{Richtig.}}

**3. Ein Lernportal ist in der Prüfungswoche nicht erreichbar. Welches Schutzziel ist verletzt?**

{r3{!Verfügbarkeit}}

{r3{Vertraulichkeit}}

{r3{Integrität}}

{h{Die Daten sind weder verraten noch verändert.}}

{H{Richtig.}}

**4. Was verbessert die Verfügbarkeit? (Mehrfachauswahl)**

{c4{ein besonders langer Dateiname}}

{c4{!eine aktuelle Sicherungskopie an einem anderen Ort}}

{c4{das Löschen aller Kopien}}

{c4{!ein Ersatzgerät}}

{h{Was hilft, wenn das Original ausfällt?}}

{H{Richtig.}}

**5. Was gehört zu einer guten Beurteilung eines Falls?**

{r5{nur das erste Schutzziel nennen, das einem einfällt}}

{r5{!alle drei Schutzziele prüfen, gewichten und ein begründetes Urteil fällen}}

{r5{nur sagen, dass man den Fall schlecht findet}}

{h{Es sind vier Schritte.}}

{H{Richtig.}}

**6. Warum ist es oft am sichersten, Daten gar nicht zu speichern?**

{r6{Weil Computer dann schneller lernen.}}

{r6{!Was nicht da ist, kann weder gestohlen noch verfälscht werden.}}

{r6{Weil Speicherplatz teuer ist.}}

{h{Denke an die Namen beim Mensaessen.}}

{H{Richtig.}}

::::
