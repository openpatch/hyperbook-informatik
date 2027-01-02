---
name: Sprachmodelle und Berufe
index: 7
lang: de
permaid: maschinen-sprache
scripts:
  - /wc/ki-bigramm.js
---

# Sprachmodelle und Berufe

Ein Chatbot antwortet freundlich, schnell und in ganzen Sätzen. Und manchmal erfindet er dabei ein Buch, das es nie gab. Wie passt das zusammen?

## Hier lernst du …

- wie ein Sprachmodell den nächsten Textbaustein auswählt
- Antworten zu überprüfen
- Folgen für Berufe zu diskutieren

## Das nächste Wort

::::snippet{#definition}
Ein **Sprachmodell** hat aus sehr vielen Texten gelernt, welcher Textbaustein wahrscheinlich als **nächster** kommt. Ein solcher Baustein heißt :t[Token]{#token}. Es schreibt, was **gut passt**, und prüft nicht, ob es **stimmt**.
::::

::::snippet{#aufgabe}
**Basisaufgabe: Ein winziges Sprachmodell**

Dieses Modell kennt nur fünf Sätze über Busse und Bahnen. Es zählt, welches Wort auf welches folgt.

a) Welches Wort folgt auf „kommt“ am häufigsten? Wie oft?

b) Lass mehrere Sätze erzeugen. Finde einen Satz, der richtig klingt, aber **nicht** in den Trainingstexten steht.

c) Weiß das Modell, wann die Bahn fährt?
::::

<ki-bigramm id="maschinen-sprache-fahrplan" sauber korpus="Der Bus kommt um acht. Der Bus kommt zu spät. Der Zug kommt um neun. Der Zug fährt um acht. Die Bahn fährt zu spät." ansicht="tabelle,erzeugen"></ki-bigramm>

::::protect{password="maschine-7-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) „um“, zweimal. „zu“ folgt einmal.

b) Zum Beispiel „Die Bahn fährt um neun.“ Jedes Wortpaar kommt im Training vor, der ganze Satz nicht.

c) Nein. Es weiß nur, welche Wörter aufeinanderfolgen. Große Sprachmodelle beachten viel mehr Zusammenhang, aber auch sie erzeugen **wahrscheinliche** Texte. Falsche Aussagen, die überzeugend klingen, nennt man oft **Halluzinationen**.

::::

## Prüfen statt glauben

::::snippet{#merken}
**Fünf Prüffragen für Antworten eines Chatbots:**

1. Welche **Behauptungen** lassen sich überprüfen?
2. Bestätigt eine **unabhängige Quelle** das?
3. Gibt es die genannten **Quellen** wirklich, und steht es dort?
4. Ist die Antwort noch **aktuell**?
5. Was **fehlt**? Welche Sicht kommt nicht vor?
::::

::::snippet{#aufgabe}
**Standardaufgabe: Faktencheck**

Arbeite mit **AIS.chat**. Gib keine persönlichen Daten ein, weder von dir noch von anderen.

a) Stelle eine Frage zu einem Thema, bei dem du dich gut auskennst: dein Verein, deine Stadt, dein Hobby. Bitte um fünf Fakten **mit Quellen**.

b) Prüfe jede Behauptung. Trage ein: stimmt, falsch, nicht prüfbar.

c) Stelle dieselbe Frage noch einmal in einem neuen Chat. Was ist anders?

d) Formuliere eine Regel: Wofür würdest du den Chatbot benutzen, wofür nicht?
::::

::textinput{id="maschinen-sprache-faktencheck" placeholder="1. Behauptung: … geprüft mit: … Ergebnis: …" height="220px"}

::::protect{password="maschine-7-2" description="Hinweise. Erfrage das Passwort bei deiner Lehrkraft."}

Eine gute Prüfung nennt zu jeder Behauptung die **Quelle, mit der geprüft wurde**. Bei bekannten Themen stimmt oft viel. Bei kleinen, örtlichen Themen steigt die Zahl erfundener Angaben, denn dazu gab es wenig Trainingstext.

Sinnvoll: Ideen sammeln, Texte umformulieren, sich etwas anders erklären lassen, sich abfragen lassen. Weniger sinnvoll: Fakten ungeprüft übernehmen, medizinischer Rat, alles, was persönliche Daten braucht.

::::

## Und die Berufe?

::::snippet{#beispiel}
**Drei erfundene Stimmen**

- **Herr Novak, Übersetzer:** „Früher habe ich Gebrauchsanweisungen übersetzt. Heute korrigiere ich, was die Maschine übersetzt hat, für weniger Geld. Romane übersetze ich weiterhin selbst.“
- **Frau Demir, Radiologin:** „Das Programm markiert verdächtige Stellen. Zweimal hat es etwas gesehen, das ich fast übersehen hätte. Und einmal hat es eine Narbe für einen Tumor gehalten. Ich entscheide.“
- **Jonas, Auszubildender im Büro:** „Den ersten Entwurf schreibt die KI. Aber wie soll ich lernen, gute Briefe zu schreiben, wenn ich nie einen selbst schreibe?“
::::

::::snippet{#aufgabe}
**Standardaufgabe: Was ändert sich?**

a) Nenne zu jeder Stimme eine Chance und ein Problem.

b) Wähle einen Beruf, der dich interessiert. Zerlege ihn in sechs Tätigkeiten. Bei welchen hilft KI, welche bleiben beim Menschen? Begründe mit dem, was du über Trainingsdaten und Sprachmodelle weißt.

c) Diskutiert: „In zehn Jahren braucht man keine Fremdsprachen mehr zu lernen.“ Sammelt zuerst Argumente für beide Seiten und stimmt erst danach ab.
::::

::textinput{id="maschinen-sprache-beruf" placeholder="a) … b) Beruf: … Tätigkeiten: … c) …" height="240px"}

::::protect{password="maschine-7-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Herr Novak: Einfache Texte gehen schneller, aber die Bezahlung sinkt. Frau Demir: Weniger wird übersehen, aber falscher Alarm kann verunsichern. Jonas: Er spart Zeit, übt aber wichtige Fähigkeiten nicht mehr.

b) Beispiel Tierpflege: Futterlisten schreiben (KI hilft), ungewöhnliches Verhalten auf Video finden (KI hilft, Mensch prüft), Tiere beruhigen, Wunden versorgen, Entscheidungen über eine Behandlung, Führungen mit Kindern (Mensch).

c) Dafür: Übersetzungs-Apps sind überall und werden besser. Dagegen: Humor, Vertrauen und Zwischentöne gehen verloren, ohne eigene Kenntnisse bemerkt man Fehler nicht, und Lernen verändert auch das Denken.

::::

::::snippet{#challenge}
**Knobelaufgabe: Modell lernt von Modell**

Immer mehr Texte im Netz stammen von Sprachmodellen. Neue Modelle werden wieder mit Texten aus dem Netz trainiert.

a) Was könnte nach einigen Runden passieren? Benutze die Begriffe **Trainingsdaten** und **Bias**.

b) Probiere es im Kleinen: Lass das winzige Modell oben fünf Sätze erzeugen und stell dir vor, daraus würde ein neues trainiert. Welche Wörter könnten verschwinden?
::::

::::protect{password="maschine-7-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Seltene Wörter, Themen und Meinungen kommen immer weniger vor, Häufiges wird noch häufiger, und Fehler werden weitergegeben. Die Verzerrung wächst.

b) Wörter, die im Training nur einmal vorkommen, zum Beispiel „Bahn“ und „neun“. Werden sie in den fünf Sätzen nicht gewählt, kennt das nächste Modell sie nicht mehr.

::::

---

## Selbsttest

::::multievent

**1. Wonach wählt ein Sprachmodell den nächsten Baustein?**

{r1{!danach, was wahrscheinlich passt}}

{r1{danach, was am kürzesten ist}}

{r1{danach, was wahr ist}}

{H{Richtig.}}

**2. Was ist eine Halluzination bei einem Chatbot?**

{r2{eine sehr lange Antwort}}

{r2{!eine überzeugend klingende, aber falsche Aussage}}

{r2{ein Bildschirmfehler}}

{H{Richtig.}}

**3. Auf „fährt“ folgt im Training einmal „um“ und einmal „zu“. Wie viel Prozent beträgt die Wahrscheinlichkeit für „um“? {z{50}}**

{H{Richtig.}}

**4. Was gehört zum Faktencheck? (mehrere Antworten)**

{c4{den Chatbot fragen, ob er sicher ist}}

{c4{!prüfen, ob genannte Quellen existieren}}

{c4{!eine unabhängige Quelle suchen}}

{H{Richtig.}}

**5. Was solltest du nie in einen Chatbot eingeben?**

{r5{eine Frage zur Rechtschreibung}}

{r5{!persönliche Daten anderer}}

{H{Richtig.}}

::::
