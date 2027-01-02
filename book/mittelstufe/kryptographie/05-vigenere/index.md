---
name: Das Vigenère-Verfahren
index: 5
lang: de
permaid: geheim-vigenere
scripts:
  - /wc/krypto-scheibe.js
  - /wc/krypto-werkbank.js
---

# Das Vigenère-Verfahren

Caesar scheitert, weil jedes E zum selben Buchstaben wird. Was wäre, wenn man die Scheibe **nach jedem Buchstaben weiterdreht**? Diese Idee galt etwa 300 Jahre lang als unknackbar.

## Für dieses Kapitel musst du …

- wissen, wie die Häufigkeitsanalyse funktioniert ([Kapitel 4](../04-caesar-knacken))

## Hier lernst du …

- mit einem Schlüsselwort zu ver- und entschlüsseln
- warum die Häufigkeitsanalyse nicht mehr direkt hilft
- wo trotzdem eine Schwachstelle bleibt

## Ein Wort als Schlüssel

Jeder Buchstabe des Schlüsselworts ist ein eigener Caesar-Schlüssel: A bedeutet 0, B bedeutet 1, C bedeutet 2 und so weiter. Ist das Wort zu Ende, beginnt es von vorn.

::::snippet{#aufgabe}
**Beobachten**

Klicke auf „weiter“ und verfolge, wie sich die Scheibe dreht. Der Klartext besteht nur aus E. Was fällt dir am Geheimtext auf?
::::

<krypto-scheibe id="geheim-vigenere-scheibe" wort="HUND" text="EEEEEE" titel="Sechsmal E, Schlüsselwort HUND"></krypto-scheibe>

::::collapsible{title="Auflösung"}

Aus `EEEEEE` wird `LYRHLY`. Dasselbe E wird zu L, Y, R und H. Nach vier Buchstaben wiederholt sich das Muster, weil HUND vier Buchstaben hat.

::::

::::snippet{#definition}
Das :t[Vigenère-Verfahren]{#vigenere-verfahren} ist eine Substitution mit **mehreren** Caesar-Schlüsseln, die sich abwechseln. Sie stehen im **Schlüsselwort**.
::::

## Aufgaben

::::snippet{#aufgabe}
**Basisaufgabe: Buchstabe für Buchstabe**

a) Verschlüssele `SCHATZ` mit dem Schlüsselwort `ROT`. Schreibe das Schlüsselwort dafür wiederholt unter den Klartext.

b) Prüfe mit der Scheibe oben, indem du Text und Schlüsselwort änderst.
::::

::::collapsible{title="Tipp zu a): Tabelle"}

| Klartext | S | C | H | A | T | Z |
| --- | --- | --- | --- | --- | --- | --- |
| Schlüsselwort | R | O | T | R | O | T |
| Verschiebung | 17 | 14 | 19 | 17 | 14 | 19 |

::::

::::protect{password="geheim-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

`JQARHS`

::::

::::snippet{#aufgabe}
**Standardaufgabe: Post vom Orchester**

Du bekommst `WOF DCASSEM PRZWAGH HF OPAH`. Das Schlüsselwort lautet `TON`.

a) Entschlüssele die Nachricht mit der Werkbank.

b) Verschlüssele danach denselben Klartext einmal mit Caesar und einmal mit Vigenère. Vergleiche jeweils die „Häufigkeiten im Geheimtext“. Was ist anders?

c) Erkläre, warum die Häufigkeitsanalyse aus Kapitel 4 hier nicht direkt funktioniert.
::::

<krypto-werkbank id="geheim-vigenere-werkbank" verfahren="vigenere,caesar" richtung="entschluesseln" text="WOF DCASSEM PRZWAGH HF OPAH" schluessel="A" titel="Post vom Orchester" werkzeuge="haeufigkeiten"></krypto-werkbank>

::::protect{password="geheim-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `DAS KONZERT BEGINNT UM ACHT`

b) Bei Caesar bleiben die Balken gleich hoch und rutschen nur weiter. Bei Vigenère verteilen sie sich gleichmäßiger.

c) Ein E im Klartext wird je nach Stelle zu verschiedenen Buchstaben. Der häufigste Buchstabe im Geheimtext muss deshalb nicht für E stehen.

::::

::::snippet{#challenge}
**Knobelaufgabe: Vigenère brechen**

Du kennst den Geheimtext unten und weißt, dass das Schlüsselwort **drei** Buchstaben hat. Dann wurden die Buchstaben 1, 4, 7, … alle mit **demselben** Caesar-Schlüssel verschlüsselt. Genauso die Buchstaben 2, 5, 8, … und die Buchstaben 3, 6, 9, …

Hier ist der Geheimtext schon in drei Gruppen zerlegt. Finde zu jeder Gruppe mit den Häufigkeiten den Caesar-Schlüssel. Wie heißt das Schlüsselwort?
::::

<krypto-werkbank id="geheim-vigenere-gruppe-eins" verfahren="caesar" richtung="entschluesseln" schluessel="0" werkzeuge="haeufigkeiten" titel="Gruppe 1: 1., 4., 7., … Buchstabe" text="VMDGQCQLSSHZDHCMTFSDDRCDTDCCEMHMCURKMCMGSGCCJRFDRVBHDDRFDMS"></krypto-werkbank>

<krypto-werkbank id="geheim-vigenere-gruppe-zwei" verfahren="caesar" richtung="entschluesseln" schluessel="0" werkzeuge="haeufigkeiten" titel="Gruppe 2: 2., 5., 8., … Buchstabe" text="YXFLCYUVLNHFFMYBNCYCVIYMHDYUYYAYYINFOXUYMYYCFMYCUYBXXVNYMC"></krypto-werkbank>

<krypto-werkbank id="geheim-vigenere-gruppe-drei" verfahren="caesar" richtung="entschluesseln" schluessel="0" werkzeuge="haeufigkeiten" titel="Gruppe 3: 3., 6., 9., … Buchstabe" text="TOKKTTAKOYJRKKTKKHYTKTXZJKXXOKKOKXKKTGITIOZKGKSTSRKKOKKCKY"></krypto-werkbank>

::::collapsible{title="Tipp 1: Eine Gruppe nach der anderen"}

Suche in jeder Gruppe den häufigsten Buchstaben und nimm an, dass er für E steht. Zähle dann von E aus weiter. Nach Z geht es mit A weiter.

::::

::::collapsible{title="Tipp 2: Von der Zahl zum Buchstaben"}

Die Verschiebung 0 gehört zu A, 1 zu B, …, 25 zu Z.

::::

Den vollständigen Geheimtext kannst du hier mit deinem Schlüsselwort entschlüsseln:

<krypto-werkbank id="geheim-vigenere-ganz" verfahren="vigenere" richtung="entschluesseln" schluessel="A" werkzeuge="" titel="Der vollständige Geheimtext" text="VYTMXODFKGLKQCTCYTQUALVKSLOSNYHHJZFRDFKHMKCYTMBKTNKFCHSYYDCTDVKRITCYXDMZTHJDDKCYXCUXEYOMYKHAKMYOCYKUIXRNKKFKMOTCXGMUIGYTSMIGYOCYZCCKJFGRMKFYSDCTRUSVYRBBKHXKDXODVKRNKFYCDMKMCYS"></krypto-werkbank>

::::protect{password="geheim-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Am häufigsten sind D (Gruppe 1), Y (Gruppe 2) und K (Gruppe 3). Von E aus sind das 25, 20 und 6 Plätze, also Z, U und G. Das Schlüsselwort ist **ZUG**.

Der Klartext beginnt mit „Wenn die Lehrerin den Raum betritt, sind alle leise …“.

::::

::::snippet{#merken}
Vigenère ist deutlich stärker als Caesar. Wer aber die **Länge des Schlüsselworts** kennt oder errät, zerlegt den Text in mehrere Caesar-Rätsel. Kurze Schlüsselwörter und lange Texte sind deshalb gefährlich.
::::

---

## Selbsttest

::::multievent

**1. Welche Verschiebung bedeutet der Buchstabe D im Schlüsselwort? {z{3}}**

{h{A bedeutet 0.}}

{H{Richtig.}}

**2. Was wird aus dem Klartext EE beim Schlüsselwort AB?**

{r2{EE}}

{r2{!EF}}

{r2{FG}}

{H{Richtig. A verschiebt um 0, B um 1.}}

**3. Das Schlüsselwort ist KATZE. Welche Buchstaben des Textes werden mit derselben Verschiebung verschlüsselt wie der erste?**

{r3{!der 6., 11., 16., …}}

{r3{der 5., 10., 15., …}}

{r3{der 2., 3., 4., …}}

{H{Richtig.}}

**4. Warum scheitert die einfache Häufigkeitsanalyse?**

{r4{!Ein Klartextbuchstabe wird zu verschiedenen Geheimtextbuchstaben.}}

{r4{Der Geheimtext enthält kein E mehr.}}

{r4{Der Geheimtext ist länger als der Klartext.}}

{H{Richtig.}}

**5. Welches Schlüsselwort ergibt dasselbe wie Caesar mit dem Schlüssel 3?**

{r5{ABC}}

{r5{CAESAR}}

{r5{!DDD}}

{H{Richtig.}}

::::
