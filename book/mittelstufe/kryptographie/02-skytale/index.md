---
name: Die Skytale
index: 2
lang: de
permaid: geheim-skytale
scripts:
  - /wc/krypto-skytale.js
---

# Die Skytale

Vor rund 2500 Jahren sollen die Spartaner geheime Befehle mit einem einfachen Holzstab verschickt haben. Der Bote trug nur einen schmalen Lederstreifen voller Buchstabensalat. Ohne den richtigen Stab ergab er keinen Sinn.

## Hier lernst du …

- was Klartext, Geheimtext und Schlüssel sind
- mit der Skytale zu verschlüsseln und zu entschlüsseln
- warum die Skytale leicht zu knacken ist

## So funktioniert der Stab

Wickle ein Band um einen Stab. Schreibe die Nachricht Zeile für Zeile **am Stab entlang**. Wickle das Band ab: Jetzt stehen die Buchstaben in einer anderen Reihenfolge.

::::snippet{#definition}
- Der :t[Klartext]{#klartext} ist die lesbare Nachricht.
- Der :t[Geheimtext]{#geheimtext} ist das, was der Bote trägt.
- Der :t[Schlüssel]{#schluessel-kryptologie} ist die Information, mit der man vom einen zum anderen kommt. Bei der Skytale ist das der **Umfang**: Wie viele Buchstaben passen einmal um den Stab?
::::

::::snippet{#aufgabe}
**Ausprobieren**

Fahre mit der Maus über einen Buchstaben auf dem Stab oder tippe ihn an. Wo steht er auf dem abgewickelten Band? Verändere dann den Umfang und beobachte, was mit dem Geheimtext passiert.
::::

<krypto-skytale id="geheim-skytale-stab" text="TREFFEN AM ALTEN TURM" umfang="4"></krypto-skytale>

## Aufgaben

::::snippet{#aufgabe}
**Basisaufgabe: Erst von Hand**

a) Schreibe den Klartext `WIR TREFFEN UNS MORGEN` ohne Leerzeichen in **vier Zeilen** mit je fünf Buchstaben. Fülle die letzte Lücke mit X.

b) Lies die Buchstaben spaltenweise von oben nach unten. Notiere den Geheimtext.

c) Prüfe dein Ergebnis oben am Stab mit Umfang 4.
::::

::textinput{id="geheim-skytale-basis" placeholder="Geheimtext: …" height="80px"}

::::collapsible{title="Tipp zu a): Der Anfang"}

Die erste Zeile lautet `W I R T R`, die zweite beginnt mit `E F F`.

::::

::::protect{password="geheim-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```
W I R T R
E F F E N
U N S M O
R G E N X
```

Spaltenweise gelesen: `WEUR IFNG RFSE TEMN RNOX`, zusammen `WEURIFNGRFSETEMNRNOX`.

::::

::::snippet{#aufgabe}
**Standardaufgabe: Der abgefangene Streifen**

Du fängst diesen Streifen ab: `DLLUEEEULNMNREITBTSSEELOCSGRUPHETDMF`. Du hast eine Kiste mit Stäben, weißt aber nicht, welcher passt.

a) Finde den Klartext, indem du den Umfang veränderst.

b) Wie viele Versuche hast du gebraucht? Wie viele wären es höchstens gewesen?

c) Erkläre, warum der Umfang ein schlechter Schlüssel ist.
::::

<krypto-skytale id="geheim-skytale-streifen" titel="Der abgefangene Streifen" richtung="entschluesseln" text="DLLUEEEULNMNREITBTSSEELOCSGRUPHETDMF" umfang="2"></krypto-skytale>

::::collapsible{title="Tipp zu a)"}

Ändere den Umfang Schritt für Schritt und lies jedes Mal nur die ersten Buchstaben des Ergebnisses.

::::

::::protect{password="geheim-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Umfang 6: `DERSCHLUESSELLIEGTUNTERDEMBLUMENTOPF`, also „Der Schlüssel liegt unter dem Blumentopf“.

b) Von Umfang 2 bis 6 sind es fünf Versuche. Mehr als 36 verschiedene Umfänge gibt es bei 36 Buchstaben nicht.

c) Es gibt viel zu wenige mögliche Schlüssel. Man kann sie alle ausprobieren.

::::

::::snippet{#challenge}
**Knobelaufgabe: Nur ein Blick auf die Länge**

Der Streifen aus der Standardaufgabe hat 36 Buchstaben. Angenommen, das Band war genau voll.

a) Welche Umfänge kommen dann überhaupt infrage?

b) Welche Länge zwischen 30 und 40 lässt dem Angreifer die meisten Möglichkeiten offen? Und warum hilft das trotzdem nicht viel?
::::

::::protect{password="geheim-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nur Teiler von 36: 1, 2, 3, 4, 6, 9, 12, 18 und 36. Umfang 1 und 36 verändern nichts, es bleiben sieben.

b) Die Länge 36 selbst, denn 36 hat hier die meisten Teiler. Bei 34 bleiben nur die Umfänge 2 und 17, bei 31 und 37 gar kein sinnvoller. Aber auch sieben Versuche sind schnell gemacht.

::::

::::snippet{#merken}
Die Skytale **stellt Buchstaben um**, ersetzt aber keinen. Solche Verfahren heißen :t[Transposition]{#transposition}. Im Geheimtext stehen genau dieselben Buchstaben wie im Klartext, nur an anderer Stelle.
::::

::::snippet{#brain}
Wie sicher ist die Geschichte selbst? Manche Forschende bezweifeln, dass die Skytale wirklich zum Verschlüsseln diente. Vielleicht war sie nur ein praktischer Weg, Nachrichten zu transportieren. Woran könnte man das heute noch prüfen?
::::

---

## Selbsttest

::::multievent

**1. Was ist bei der Skytale der Schlüssel?**

{r1{die Länge der Nachricht}}

{r1{die Farbe des Bandes}}

{r1{!der Umfang des Stabs}}

{H{Richtig.}}

**2. Was passiert mit den Buchstaben bei einer Transposition?**

{r2{!Sie bleiben gleich, wechseln aber den Platz.}}

{r2{Einige werden gelöscht.}}

{r2{Sie werden durch andere ersetzt.}}

{H{Richtig.}}

**3. Der Klartext enthält fünfmal E. Wie oft steht E im Skytale-Geheimtext? {z{5}}**

{H{Richtig. Es wird ja nur umgestellt.}}

**4. Wie heißt die lesbare Nachricht?**

{r4{!Klartext}}

{r4{Schlüssel}}

{r4{Geheimtext}}

{H{Richtig.}}

**5. Warum ist die Skytale unsicher?**

{r5{!Man kann alle sinnvollen Umfänge schnell ausprobieren.}}

{r5{Holz ist kein gutes Material.}}

{r5{Man sieht dem Band die Farbe an.}}

{H{Richtig.}}

::::
