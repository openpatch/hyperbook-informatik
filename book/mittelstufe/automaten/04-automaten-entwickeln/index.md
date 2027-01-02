---
name: Automaten entwickeln
index: 4
lang: de
permaid: zustaende-entwickeln
scripts:
  - /wc/zustands-automat.js
---

# Automaten entwickeln

Bisher waren die Pläne schon da. Jetzt bekommst du nur noch eine Beschreibung und eine leere Tabelle.

## Für dieses Kapitel musst du …

- typische Fehler in Automaten kennen ([Kapitel 3](../03-fehler-finden))

## Hier lernst du …

- einen Automaten Schritt für Schritt zu entwerfen
- mit Tests zu prüfen, ob er die Aufgabe löst
- mit wenigen Zuständen auszukommen

::::snippet{#merken}
**So gehst du vor:**

1. **Eingaben** aufschreiben: Was kann von außen passieren?
2. **Aktionen** aufschreiben: Was kann das Gerät tun?
3. **Zustände** finden: Was muss es sich merken?
4. **Tabelle** füllen: jeder Zustand, jede Eingabe.
5. **Testen**, auch mit unsinnigen Eingaben.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Die Baustellenampel**

Eine Ampel für Autos an einer Baustelle schaltet nur mit der Zeit: grün, gelb, rot, rot-gelb, grün. Mit einem Schlüsselschalter schaltet das Personal sie jederzeit auf „aus“. Dreht man den Schlüssel noch einmal, beginnt sie aus Sicherheitsgründen mit **rot**.

Die Zustände stehen schon da. Ergänze alle Übergänge.
::::

<zustands-automat id="zustaende-entwickeln-baustelle" analyse titel="Die Baustellenampel" eingaben="Zeit; Schlüssel" zustaende=">grün@90,70; gelb@300,70; rot@510,70; rot-gelb@300,190; aus@300,360" uebergaenge="grün | Zeit | gelb" bild="grün=ampel:grün; gelb=ampel:gelb; rot=ampel:rot; rot-gelb=ampel:rot+gelb; aus=ampel:nichts" tests="Zeit, Zeit, Zeit, Zeit => grün ;; Zeit, Zeit => rot ;; Schlüssel => aus ;; Zeit, Zeit, Schlüssel => aus ;; Schlüssel, Schlüssel => rot ;; Schlüssel, Zeit => aus"></zustands-automat>

::::collapsible{title="Tipp 1: Eine Spalte nach der anderen"}

Fülle zuerst die Spalte „Zeit“. Das ist der normale Kreislauf.

::::

::::collapsible{title="Tipp 2: Die Zeile „aus“"}

Bei „aus“ vergeht auch Zeit. Was soll dann passieren?

::::

::::protect{password="zustand-4-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Zustand | Zeit | Schlüssel |
| --- | --- | --- |
| → grün | gelb | aus |
| gelb | rot | aus |
| rot | rot-gelb | aus |
| rot-gelb | grün | aus |
| aus | aus | rot |

::::

::::snippet{#aufgabe}
**Standardaufgabe: Der Getränkeautomat**

Eine Flasche kostet **2 Euro**. Der Automat nimmt 1-Euro- und 2-Euro-Münzen und hat eine Rückgabetaste.

- Sobald mindestens 2 Euro eingeworfen sind, gibt er die Flasche aus.
- Bei 3 Euro gibt er zusätzlich 1 Euro zurück.
- Die Rückgabetaste gibt das eingeworfene Geld zurück. Ist nichts eingeworfen, passiert nichts.

a) Überlege: Was muss sich der Automat merken? Wie viele Zustände brauchst du?

b) Baue ihn. Gib den Zuständen sprechende Namen.

c) Führe die Tests aus. Schreibe danach selbst einen Test auf, der hier noch fehlt.
::::

<zustands-automat id="zustaende-entwickeln-getraenke" analyse titel="Der Getränkeautomat" eingaben="1 €; 2 €; Rückgabe" aktionen="Flasche; Flasche + 1 €; 1 € zurück" zustaende=">Start@170,140" tests="1 €, 1 € => ! Flasche ;; 2 € => ! Flasche ;; 1 €, 2 € => ! Flasche + 1 € ;; 1 €, Rückgabe => ! 1 € zurück ;; Rückgabe => ! ;; 1 €, Rückgabe, 1 €, 1 € => ! 1 € zurück, Flasche ;; 2 €, 1 €, 1 € => ! Flasche, Flasche"></zustands-automat>

::::collapsible{title="Tipp 1: Was merken?"}

Der Automat muss wissen, wie viel Geld gerade im Schacht liegt. Welche Beträge sind möglich, **bevor** eine Flasche herauskommt?

::::

::::collapsible{title="Tipp 2: Gerüst"}

Zwei Zustände genügen: „0 €“ und „1 €“. Bei 2 Euro kommt sofort die Flasche, danach liegt wieder nichts im Schacht.

::::

::::protect{password="zustand-4-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Zustand | 1 € | 2 € | Rückgabe |
| --- | --- | --- | --- |
| → 0 € | 1 € | 0 € / Flasche | 0 € |
| 1 € | 0 € / Flasche | 0 € / Flasche + 1 € | 0 € / 1 € zurück |

Ein fehlender Test ist zum Beispiel „1 €, 1 €, Rückgabe“: Nach der Flasche darf die Taste kein Geld mehr geben.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Gegenseitig prüfen**

Tauscht eure Automaten zu zweit.

a) Lies das Diagramm der anderen Person, ohne die Beschreibung zu benutzen. Erkläre ihr, was ihr Gerät tut.

b) Führe zwei Eingabefolgen vor, die sie nicht getestet hat.

c) Gib **eine** Rückmeldung zu den Namen der Zustände: Versteht man sie sofort?
::::

::::snippet{#challenge}
**Knobelaufgabe: Das Zahlenschloss**

Eine Schatztruhe hat zwei Zifferntasten, **1** und **3**, und eine Taste „Zu“. Sie öffnet mit der Aktion „klack“, sobald die **letzten drei** gedrückten Tasten 3, 1, 3 waren. Vorher darf man beliebig oft falsch drücken. Ist sie offen, bleibt sie offen, bis jemand „Zu“ drückt. Danach beginnt alles von vorn.

Mehr als **vier Zustände** sind nicht erlaubt.
::::

<zustands-automat id="zustaende-entwickeln-schloss" analyse max-zustaende="4" titel="Das Zahlenschloss" eingaben="1; 3; Zu" aktionen="klack" zustaende=">nichts@110,140" tests="3, 1, 3 => ! klack ;; 1, 3, 1, 3 => ! klack ;; 3, 3, 1, 3 => ! klack ;; 3, 1, 1, 3 => ! ;; 3, 1, 1, 3, 1, 3 => ! klack ;; 3, 1, 3, Zu, 1, 3 => ! klack ;; 3, 1, 3, 1, 3 => ! klack ;; 3, 1, 3, Zu, 3, 1, 3 => ! klack, klack"></zustands-automat>

::::collapsible{title="Tipp: Was merken?"}

Es reicht zu wissen, **wie viel vom Code** am Ende der bisherigen Eingaben schon stimmt: nichts, „3“, „3 1“ oder alles.

::::

::::protect{password="zustand-4-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

| Zustand | 1 | 3 | Zu |
| --- | --- | --- | --- |
| → nichts | nichts | 3 | nichts |
| 3 | 3 1 | 3 | nichts |
| 3 1 | nichts | offen / klack | nichts |
| offen | offen | offen | nichts |

Knifflig ist der Zustand „3“: Kommt noch eine 3, bleibt man dort, denn die neue 3 kann der Anfang des Codes sein.

::::

---

## Selbsttest

::::multievent

**1. Womit beginnst du beim Entwerfen?**

{r1{!mit den möglichen Eingaben}}

{r1{mit den Farben}}

{r1{mit den Pfeilen}}

{H{Richtig.}}

**2. Ein Automat soll ab 3 Euro etwas ausgeben und nimmt nur 1-Euro-Münzen. Wie viele Zustände braucht er mindestens? {z{3}}**

{h{Welche Beträge muss er sich merken? 0, 1 und …}}

{H{Richtig: 0 Euro, 1 Euro und 2 Euro.}}

**3. Warum testet man auch unsinnige Eingaben?**

{r3{!Menschen drücken im echten Leben auch falsche Knöpfe.}}

{r3{Sonst ist die Tabelle zu kurz.}}

{H{Richtig.}}

**4. Zwei Zustände reagieren auf jede Eingabe genau gleich. Was bedeutet das?**

{r4{!Man kann sie zu einem Zustand zusammenfassen.}}

{r4{Der Automat ist falsch.}}

{r4{Es fehlt eine Eingabe.}}

{H{Richtig.}}

::::
