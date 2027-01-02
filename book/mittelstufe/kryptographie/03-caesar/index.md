---
name: Das Caesar-Verfahren
index: 3
lang: de
permaid: geheim-caesar
scripts:
  - /wc/krypto-scheibe.js
  - /wc/krypto-werkbank.js
---

# Das Caesar-Verfahren

Der römische Feldherr Julius Caesar soll seine Briefe so geschützt haben: Jeden Buchstaben ersetzte er durch den, der im Alphabet drei Plätze weiter steht. Für Boten, die kaum lesen konnten, war das ein echtes Rätsel.

## Für dieses Kapitel musst du …

- Klartext, Geheimtext und Schlüssel unterscheiden können ([Kapitel 2](../02-skytale))

## Hier lernst du …

- mit der Caesar-Scheibe zu ver- und entschlüsseln
- warum das Verfahren zu den Substitutionsverfahren gehört
- denselben Algorithmus als Text, als Ablaufplan und als Programm darzustellen

## Die Scheibe

Außen steht das Klartextalphabet, innen das Geheimtextalphabet. Beim Schlüssel 3 steht innen das D unter dem A.

::::snippet{#aufgabe}
**Erst vorhersagen**

Was wird beim Schlüssel 3 aus dem Buchstaben **Y**? Überlege zuerst, dann stelle die Scheibe ein und prüfe.
::::

<krypto-scheibe id="geheim-caesar-scheibe" schluessel="3"></krypto-scheibe>

::::collapsible{title="Auflösung"}

Aus Y wird **B**. Nach Z geht es wieder mit A weiter: Y → Z → A → B.

::::

::::snippet{#definition}
Bei einer :t[Substitution]{#substitution} wird jeder Buchstabe durch einen anderen **ersetzt**. Das :t[Caesar-Verfahren]{#caesar-verfahren} ist eine Substitution: Jeder Buchstabe rückt um dieselbe Zahl weiter. Diese Zahl ist der Schlüssel.
::::

## Aufgaben

::::snippet{#aufgabe}
**Basisaufgabe: Mit der Scheibe arbeiten**

a) Verschlüssele `HAUS` mit dem Schlüssel 5.

b) Verschlüssele `XYLOPHON` mit dem Schlüssel 4. Vorsicht bei X und Y.

c) Beschreibe, wie du die Scheibe zum **Entschlüsseln** benutzt.
::::

::textinput{id="geheim-caesar-basis" placeholder="a) … b) … c) …" height="120px"}

::::collapsible{title="Tipp zu c)"}

Beim Verschlüsseln gehst du von außen nach innen. Und wenn du den Geheimtext hast?

::::

::::protect{password="geheim-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `MFZX`

b) `BCPSTLSR`

c) Man stellt denselben Schlüssel ein, sucht den Geheimtextbuchstaben **innen** und liest den Klartextbuchstaben **außen** ab.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Post von Alina**

Alina schickt dir `MRN YAXKN OJNUUC QNDCN JDB`. Ihr habt den Schlüssel 9 vereinbart.

a) Entschlüssele die Nachricht in der Werkbank. Probiere die ersten drei Buchstaben vorher mit der Scheibe.

b) Antworte ihr mit einem eigenen Satz. Tauscht zu zweit eure Geheimtexte und entschlüsselt sie gegenseitig.

c) Alina hat den Schlüssel offen auf denselben Zettel geschrieben. Was hältst du davon?
::::

<krypto-werkbank id="geheim-caesar-werkbank" verfahren="caesar" richtung="entschluesseln" text="MRN YAXKN OJNUUC QNDCN JDB" schluessel="0" titel="Werkbank" werkzeuge=""></krypto-werkbank>

::::protect{password="geheim-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `DIE PROBE FAELLT HEUTE AUS`

c) Dann kann jede Person, die den Zettel findet, die Nachricht lesen. Der Schlüssel muss auf einem **anderen, sicheren Weg** übergeben werden. Darum geht es in Kapitel 6 noch einmal.

::::

## Ein Algorithmus, drei Darstellungen

Damit eine Maschine das Verfahren ausführen kann, muss es eindeutig beschrieben sein. Zuerst in Worten:

::::snippet{#beispiel}
1. Nimm den nächsten Buchstaben des Klartextes.
2. Bestimme seine Nummer im Alphabet (A = 0, B = 1, …, Z = 25).
3. Addiere den Schlüssel.
4. Ist das Ergebnis größer als 25, ziehe 26 ab.
5. Schreibe den Buchstaben mit dieser Nummer auf.
6. Wiederhole ab Schritt 1, bis der Klartext zu Ende ist.
::::

Derselbe Algorithmus als :t[Programmablaufplan]{#programmablaufplan}:

```mermaid
flowchart TD
    A([Start]) --> B{Noch ein Buchstabe da?}
    B -- nein --> Z([Ende])
    B -- ja --> C[n = Nummer des Buchstabens]
    C --> D[n = n + Schlüssel]
    D --> E{n größer als 25?}
    E -- ja --> F[n = n - 26]
    E -- nein --> G[Buchstaben mit der Nummer n ausgeben]
    F --> G
    G --> B
```

::::snippet{#aufgabe}
**Basisaufgabe: Den Ablaufplan durchspielen**

Spiele den Ablaufplan mit dem Klartext `ZOO` und dem Schlüssel 2 durch. Notiere nach jedem Schritt den Wert von n. An welcher Stelle nimmt der Buchstabe Z einen anderen Weg als O?
::::

::::protect{password="geheim-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Z: n = 25, dann 27, das ist größer als 25, also n = 1 → **B**. O: n = 14, dann 16 → **Q**. Noch einmal O → **Q**. Ergebnis `BQQ`. Nur bei Z führt der Weg über „ja“ bei der Frage „n größer als 25?“.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Den Rückweg darstellen**

Zeichne einen Ablaufplan zum **Entschlüsseln**. Prüfe ihn mit dem Geheimtext `BQQ` und dem Schlüssel 2.
::::

::::collapsible{title="Tipp"}

Zwei Kästen und eine Frage ändern sich. Was passiert, wenn n nach dem Abziehen kleiner als 0 ist?

::::

::::protect{password="geheim-3-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Aus „n = n + Schlüssel“ wird „n = n − Schlüssel“. Aus „n größer als 25?“ wird „n kleiner als 0?“. Aus „n = n − 26“ wird „n = n + 26“. Mit `BQQ`: B = 1, 1 − 2 = −1, −1 + 26 = 25 → Z. Q = 16, 14 → O. Ergebnis `ZOO`.

::::

::::snippet{#challenge}
**Knobelaufgabe: Als Programm lesen**

Hier ist derselbe Algorithmus in Python. Du musst Python dafür nicht können.

a) Ordne jede Zeile in der Schleife einem Kasten des Ablaufplans zu.

b) Das Zeichen `%` berechnet den Rest beim Teilen. Welchen Teil des Ablaufplans ersetzt `% 26`?

c) Verändere das Programm so, dass es entschlüsselt. Geht das, **ohne** eine Zeile in der Schleife zu ändern, nur mit einem anderen Schlüssel?
::::

:::codebude{id="geheim-caesar-python" height="420px"}

```python
klartext = "ZOO"
schluessel = 2

alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
geheimtext = ""

for buchstabe in klartext:
    n = alphabet.index(buchstabe)
    n = (n + schluessel) % 26
    geheimtext = geheimtext + alphabet[n]

print(geheimtext)
```

:::

::::protect{password="geheim-3-5" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `for` entspricht der Frage „Noch ein Buchstabe da?“, `alphabet.index` der Nummer, `n + schluessel` der Addition, die letzte Zeile der Schleife der Ausgabe des Buchstabens.

b) Die Frage „n größer als 25?“ zusammen mit „n = n − 26“.

c) Ja. Mit dem Schlüssel 26 − 2 = 24 entschlüsselt dasselbe Programm. Wer um 2 und dann um 24 weiterrückt, ist einmal ganz herum und wieder am Anfang.

::::

---

## Selbsttest

::::multievent

**1. Was wird beim Schlüssel 1 aus Z?**

{r1{!A}}

{r1{Z}}

{r1{Y}}

{H{Richtig.}}

**2. Was unterscheidet Caesar von der Skytale?**

{r2{!Caesar ersetzt Buchstaben, die Skytale stellt sie um.}}

{r2{Caesar stellt Buchstaben um, die Skytale ersetzt sie.}}

{r2{Caesar braucht keinen Schlüssel.}}

{H{Richtig.}}

**3. Der Klartext enthält fünfmal E, der Schlüssel ist 3. Welcher Buchstabe steht im Geheimtext fünfmal für E?**

{r3{!H}}

{r3{E}}

{r3{B}}

{H{Richtig.}}

**4. Eine Nachricht wurde mit dem Schlüssel 7 verschlüsselt. Mit welchem Schlüssel verschlüsselt man den Geheimtext noch einmal, um wieder den Klartext zu bekommen? {z{19}}**

{h{Einmal ganz herum sind 26 Schritte.}}

{H{Richtig, denn 7 + 19 = 26.}}

**5. Warum lohnt es sich, einen Algorithmus als Ablaufplan darzustellen?**

{r5{Nur Ablaufpläne sind eindeutig.}}

{r5{Der Computer kann nur Ablaufpläne lesen.}}

{r5{!Man sieht Wiederholungen und Entscheidungen auf einen Blick.}}

{H{Richtig.}}

::::
