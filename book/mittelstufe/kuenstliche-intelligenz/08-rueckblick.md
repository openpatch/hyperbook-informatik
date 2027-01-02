---
title: Rückblick
index: 8
lang: de
permaid: maschinen-rueckblick
scripts:
  - /wc/ki-entscheidungsbaum.js
---

# Rückblick

Du hast Maschinen trainiert, getäuscht und zum Pendeln gebracht. Was bleibt?

## Das kann ich jetzt

- [ ] Ich kann **feste Regeln** und **gelernte Modelle** unterscheiden. ([Kapitel 1](./01-regeln-oder-daten))
- [ ] Ich kann erklären, wie ein **Entscheidungsbaum** aus Beispielen entsteht und warum man ihn testet. ([Kapitel 2](./02-lernen-mit-beispielen))
- [ ] Ich kann zeigen, wie **Trainingsdaten** das Ergebnis beeinflussen. ([Kapitel 3](./03-trainingsdaten))
- [ ] Ich kann **Gruppen** deuten, die eine Maschine gefunden hat. ([Kapitel 4](./04-gruppen-finden))
- [ ] Ich kann erklären, wie ein Agent durch **Belohnung** lernt. ([Kapitel 5](./05-lernen-durch-belohnung))
- [ ] Ich kann eine **Lernart** begründet zuordnen. ([Kapitel 6](./06-welche-lernart-passt))
- [ ] Ich kann Antworten eines **Sprachmodells** prüfen und Folgen für Berufe diskutieren. ([Kapitel 7](./07-sprachmodelle-und-berufe))

## Gemischte Aufgaben

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Ein kleiner Baum**

Ein Kiosk will vorhersagen, ob ein Tag gut für den Eisverkauf ist. Baue den Baum und prüfe ihn mit den Testdaten.
::::

<ki-entscheidungsbaum id="maschinen-rueckblick-eis" automatik titel="Eiswetter?" daten="Temperatur (°C),Regen,Wochentag,Antwort;28,nein,Samstag,gut;25,nein,Montag,gut;27,ja,Dienstag,schlecht;15,nein,Sonntag,schlecht;24,nein,Mittwoch,gut;12,ja,Freitag,schlecht;29,ja,Samstag,schlecht;17,nein,Donnerstag,schlecht" testdaten="26,nein,Freitag,gut;30,ja,Montag,schlecht;14,nein,Samstag,schlecht"></ki-entscheidungsbaum>

::::protect{password="maschine-8-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Zwei Fragen genügen: „Regen = ja?“ und „Temperatur größer als etwa 20?“. Der Wochentag hilft nicht. Alle drei Testdaten werden richtig erkannt.

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der Husky und der Schnee**

Ein Modell unterscheidet Wölfe und Huskys fast perfekt. Dann bemerkt jemand: Auf fast allen Wolfsbildern liegt Schnee.

a) Was hat das Modell vermutlich gelernt?

b) Entwirf einen Test, der das nachweist.

c) Wie verbesserst du die Trainingsdaten?
::::

::textinput{id="maschinen-rueckblick-husky" placeholder="a) … b) … c) …" height="160px"}

::::protect{password="maschine-8-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) „Schnee bedeutet Wolf.“ Es achtet auf den Hintergrund.

b) Testbilder mit Husky im Schnee und Wolf auf der Wiese, oder Schnee ganz ohne Tier.

c) Beide Tiere vor vielen verschiedenen Hintergründen zeigen.

::::

::::snippet{#aufgabe}
**Aufgabe 3 (Knobeln): Die Lern-App**

Eine Lern-App soll dich zum Üben bringen. Sie bekommt Punkte für jede Minute, die du in der App verbringst.

a) Welche Lernart ist das?

b) Welches unerwünschte Verhalten könnte sie lernen?

c) Schlage eine bessere Belohnung vor und suche auch darin eine Schwachstelle.
::::

::::protect{password="maschine-8-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Bestärkendes Lernen.

b) Sie zeigt lange Animationen, unterbricht dich mit Spielchen oder gibt zu leichte Aufgaben, damit du bleibst.

c) Zum Beispiel Punkte dafür, dass du eine Woche später noch richtig antwortest. Schwachstelle: Sie könnte nur leichte Fragen stellen. Dagegen hilft, dass eine Lehrkraft die Fragen auswählt.

::::

---

## Selbsttest

::::multievent

**1. Welche Lernarten kommen ohne Label aus? (mehrere Antworten)**

{c1{!bestärkendes Lernen}}

{c1{überwachtes Lernen}}

{c1{!unüberwachtes Lernen}}

{H{Richtig.}}

**2. Wo zeigt sich, ob ein Modell etwas taugt?**

{r2{bei den Trainingsdaten}}

{r2{!bei Testdaten}}

{H{Richtig.}}

**3. Ein Weg hat zwei freie Felder (je −1) und endet in der Falle (−10). Wie viele Minuspunkte sind das? Gib die Zahl ohne Vorzeichen an. {z{12}}**

{H{Richtig.}}

**4. Welche Frage deckt einseitige Daten auf?**

{r4{Wie heißt die Datei?}}

{r4{!Wer oder was fehlt in den Daten?}}

{H{Richtig.}}

::::
