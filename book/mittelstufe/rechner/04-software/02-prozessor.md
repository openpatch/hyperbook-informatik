---
title: Wie der Prozessor ein Programm ausführt
index: 2
permaid: rechner-prozessor
scripts:
  - /wc/prozessor-modell.js
  - /wc/mini-prozessor.js
  - /wc/programm-laden.js
---

# Wie der Prozessor ein Programm ausführt

Ein Programm ist für den Prozessor nichts als eine Folge von Bitmustern im Speicher. Wie wird aus diesen Bitmustern eine Rechnung? Das siehst du hier an einem stark vereinfachten Prozessor.

## Das Modell

Der **Akkumulator** ist ein kleiner Speicher direkt im Prozessor. Er hält eine Zahl für die nächste Rechnung bereit. Bei einer Addition zählt der Prozessor eine zweite Zahl dazu und ersetzt die bisherige Zahl im Akkumulator durch das Ergebnis.

Suche in der Grafik den Akkumulator. Dort steht zu Beginn die **5**. Wähle nacheinander **Holen**, **Dekodieren** und **Ausführen**. Folge dem roten Pfeil. Aus welcher Speicherzelle kommt die zweite Zahl? Was steht danach im Akkumulator?

<prozessor-modell></prozessor-modell>

### Welche Teile arbeiten zusammen?

Tippe in der Grafik auf die unterstrichenen Namen, um die Aufgaben der Bauteile zu erkunden.

In unserem Modell hat der :t[Prozessor]{#prozessor} zwei Teile. Das **Steuerwerk** liest Befehle und steuert den Ablauf. Das **Rechenwerk** führt Rechnungen aus. Für eine Addition nutzt es ein [Addierwerk](../03-schaltungen/03-addierer). Der **Speicher** liegt außerhalb des Prozessors. Über die Leitungen des **Busses** gelangen Befehle und Daten zum Prozessor und Ergebnisse zurück in den Speicher.

### Wie wird aus einem Bitmuster eine Addition?

Die Grafik zeigt den **zweiten Befehl**. Den ersten Befehl `LADE 3` hat der Prozessor bereits aus **Zelle 0** geholt. Dabei ist der Befehlszähler von 0 auf 1 gestiegen. Beim Ausführen hat der Prozessor die **5** aus **Zelle 3** in den Akkumulator übernommen.

Jetzt holt das Steuerwerk aus **Zelle 1** das Bitmuster `010 00100`. Der Dekodierer übersetzt es in `ADDIERE 4`. Die **4** ist die Adresse der zweiten Zahl. In **Zelle 4** steht die **3**. Das Rechenwerk addiert 5 und 3 und schreibt die **8** in den Akkumulator.

:::snippet{#merken}
**Holen**, **Dekodieren** und **Ausführen** bilden zusammen den **Befehlszyklus**. Danach beginnt der Zyklus mit dem nächsten Befehl von vorn, bis der Prozessor anhält.

Ein **Register** ist ein kleiner Speicher im Prozessor. Der **Befehlszähler** enthält die Adresse des nächsten Befehls, das **Befehlsregister** hält den aktuellen Befehl fest. Im **Akkumulator** steht das Ergebnis des Rechenwerks.
:::

### Warum muss das Programm in den RAM?

Im nächsten Beispiel beginnt das Programm mit `LADE 5`. Gehe die drei Schritte durch. Wann steht der erste Befehl im Arbeitsspeicher und wann im Befehlsregister?

<programm-laden></programm-laden>

Der Mini-Prozessor hat keinen Zugriff auf den Text im Editor. Sein Steuerwerk holt Befehle über den Bus aus dem **Arbeitsspeicher (RAM)**. Deshalb übersetzt ein **Assembler** den Quelltext zuerst in Bitmuster. Anschließend werden diese Bitmuster in den RAM kopiert.

### Woher weiß der Prozessor, wo er anfangen soll?

Jede Speicherzelle hat eine Nummer, ihre **Adresse**. Im **Befehlszähler** steht die Adresse, an der das Steuerwerk den nächsten Befehl holt. Beim Start setzen wir den Befehlszähler in unserem Modell auf **0**. Deshalb legen wir den ersten Befehl in **Zelle 0** ab. Die Startadresse 0 ist eine Festlegung unseres Modells. Andere Rechner können an einer anderen Adresse beginnen.

Beim Start holt der Prozessor den Befehl aus Zelle 0 ins Befehlsregister. Dabei steigt der Befehlszähler auf **1**. Er zeigt also schon auf den nächsten Befehl, obwohl der erste noch dekodiert und ausgeführt werden muss.

## Der Mini-Prozessor

Unser Mini-Prozessor kennt sieben Befehle. Jeder Befehl ist ein Bitmuster aus 8 Bit: Die ersten 3 Bit sagen, **was** zu tun ist, die letzten 5 Bit, **mit welcher Speicherzelle**.

| Befehl | Bits | Wirkung |
| --- | --- | --- |
| STOPP | 000 | Programm beenden |
| LADE n | 001 | Inhalt von Zelle n in den Akkumulator laden |
| ADDIERE n | 010 | Inhalt von Zelle n zum Akkumulator addieren |
| SUBTRAHIERE n | 011 | Inhalt von Zelle n vom Akkumulator abziehen |
| SPEICHERE n | 100 | Akkumulator in Zelle n schreiben |
| SPRINGE n | 101 | als Nächstes den Befehl in Zelle n ausführen |
| SPRINGE BEI NULL n | 110 | nur dann zu Zelle n springen, wenn im Akkumulator 0 steht |

### Das Programm im Simulator starten

Im Simulator fasst **„In RAM laden“** die beiden Schritte **Übersetzen** und **Laden** zusammen. Klicke darauf und schau dir den Speicher an, bevor du den Prozessor startest.

Vergleiche die erste Programmzeile mit Zelle 0. Aus `LADE 5` wird `001 00101`. Die ersten drei Bits bedeuten **LADE**, die übrigen fünf stehen für die Adresse **5**. Das Steuerwerk holt also den **Befehl aus Zelle 0**. Erst beim Ausführen liest es die **Zahl aus Zelle 5**.

Im **Speicherwerk** siehst du für jede Zelle das Bitmuster und den aktuellen Zahlenwert. Unter der Überschrift steht, welche Zelle der Prozessor gerade liest oder beschreibt. **Gelb** markiert den aktuellen Befehl im Programm. **▶** zeigt, wo der Prozessor den nächsten Befehl holen wird. Folge der roten Leitung am **Bus**, um zu sehen, woher ein Wert kommt und wohin er gelangt. Die Recheneinheit im Rechenwerk heißt kurz **ALU**.

:::snippet{#aufgabe}
Prüfe vor dem ersten Schritt, ob der Befehlszähler auf 0 steht und **▶** auf Zelle 0 zeigt. Die vier Befehle stehen in den Zellen 0 bis 3. Die Daten in den Zellen 5 und 6 bleiben erhalten. Zelle 7 ist für das Ergebnis vorgesehen.

1. **Sage voraus:** Welche Zahl steht nach dem Programm in Zelle 7? Prüfe deine Vermutung später in der Spalte „Zahl“.
2. Führe das Programm mit „Schritt“ aus. Beobachte, wie die 3 aus Zelle 5 in den Akkumulator gelangt. Wann zeigt der rote Pfeil zum Speicher?
3. Wie viele Klicks auf „Schritt“ brauchst du insgesamt? Erkläre die Anzahl.
:::

<mini-prozessor speicher="LADE 5; ADDIERE 6; SPEICHERE 7; STOPP; 0; 3; 4; 0"></mini-prozessor>

::textinput{id="rechner-prozessor-programm1" placeholder="1. … 2. … 3. …" height="100px"}

::::collapsible{title="Tipp zu 3"}

Jeder Befehl braucht drei Phasen. Wie viele Befehle werden ausgeführt – STOPP mitgezählt?

::::

:::protect{password="rechner-4-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. In Zelle 7 steht danach 3 + 4 = **7**.
2. Beim Holen gelangt der Befehl LADE 5 ins Befehlsregister. Erst beim Ausführen wandert die 3 über den Bus in den Akkumulator. Bei SPEICHERE 7 zeigt der Pfeil zurück zum Speicher. Das Ergebnis gelangt in Zelle 7.
3. Vier Befehle (LADE, ADDIERE, SPEICHERE, STOPP) mit je drei Phasen: **12 Klicks**.

:::

## Befehle und Daten sehen gleich aus

:::snippet{#aufgabe}
Klicke oben auf „Vorlage wiederherstellen“ und dann auf „In RAM laden“. Vergleiche die Spalten „Bitmuster“ und „Zahl“.

1. Zelle 4 enthält die Zahl 0. Welchen Befehl würde der Prozessor darin sehen?
2. Ersetze in Programmzeile 4 das Wort STOPP durch **160**. Lade das Programm erneut in den RAM und klicke auf „Start“. Beobachte den Befehlszähler und drücke nach einigen Durchläufen „Pause“. Was passiert und warum?
:::

::textinput{id="rechner-prozessor-daten" placeholder="1. … 2. …" height="100px"}

::::collapsible{title="Tipp zu 2"}

Rechne 160 ins Binärsystem um und teile das Bitmuster in 3 + 5 Bit auf.

::::

:::protect{password="rechner-4-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

1. 0 = 00000000 – der Prozessor würde darin **STOPP** sehen.
2. 160 = 101 00000 = **SPRINGE 0**. Statt anzuhalten springt der Prozessor zurück an den Anfang und führt das Programm immer wieder aus: Er rechnet erneut 3 + 4 und schreibt 7 in Zelle 7 – ohne Ende. Das ist eine **Endlosschleife**. Der Knopf „Schritt“ wird nie mehr grau.

Der Prozessor kann Befehle und Daten nicht unterscheiden. Was er als Befehl ausführt, entscheidet allein der Befehlszähler.

:::

:::snippet{#merken}
Weil Befehle und Daten im selben Speicher stehen und gleich aussehen, kann ein Computer **jedes beliebige Programm** ausführen – man lädt es einfach in den Speicher. Diese Idee geht auf den Mathematiker **John von Neumann** (1945) zurück. Fast alle heutigen Computer arbeiten nach ihr.
:::

## Selbst programmieren

Schreibe unter **Programm** pro Zeile einen Befehl oder eine Zahl. Die Zeilen beginnen bei 1, die Speicheradressen bei 0. Leere Zeilen und Kommentare nach einem Semikolon belegen keinen Speicher. Änderungen am Quelltext werden erst mit „In RAM laden“ übernommen. Probiere oben in Zeile 1 nacheinander `LADE 5` und `37` aus. Bleibt das Bitmuster in Zelle 0 gleich?

Mit **„+ Zeile hinzufügen“** oder der Eingabetaste fügst du eine Programmzeile ein. **×** löscht eine Zeile. Prüfe danach deine Adressen. Du kannst auch mehrere Zeilen auf einmal einfügen.

Die Größe des **Arbeitsspeichers** wählst du in **Byte**. Eine Speicherzelle fasst 8 Bit, also genau 1 Byte. Jeder Befehl und jede gespeicherte Zahl belegen hier 1 Byte. Bei 8 Byte RAM bleiben nach dem Laden von vier Befehlen noch 4 Byte für Daten. Mit fünf Adressbits kann der Rechner höchstens 32 Byte ansprechen (Adressen 0 bis 31).

Beim Verkleinern des RAM fallen die letzten Speicherzellen weg. Dein Programm bleibt im Editor erhalten. Mit „Rückgängig“ kannst du die letzte Änderung der Speichergröße oder der Zeilenzahl zurücknehmen.

**Daten eingeben.** Klicke im Speicherwerk unter „Zahl“ in ein umrandetes Feld. Gib eine Zahl von 0 bis 255 ein. Daneben siehst du sofort das Bitmuster. Klicke anschließend auf „In RAM laden“. Wenn das Programm schon gelaufen ist, wähle vor dem Bearbeiten „Zurücksetzen“. Die ersten Zellen sind für deine Befehle reserviert.

Mit „Ganzer Befehl“ führst du den aktuellen Befehl bis zum Ende aus. „Zurücksetzen“ stellt die Startwerte deines Programms wieder her. „Vorlage wiederherstellen“ verwirft auch deine Eingaben.

:::snippet{#aufgabe}
Berechne **Zelle 5 + Zelle 6 − Zelle 4** und speichere das Ergebnis in Zelle 7. In Zelle 4 steht schon die Zahl 2.

1. Ersetze die vier STOPP-Befehle durch deine Befehle. Lade das Programm in den RAM.
2. Führe es Befehl für Befehl aus. Warum hält der Prozessor an, obwohl du keinen STOPP-Befehl eingegeben hast?
3. Klicke auf „Zurücksetzen“. Ersetze unter „Zahl“ die 2 in Zelle 4 durch eine 1. Sage das neue Ergebnis voraus, lade das Programm erneut und überprüfe es.
:::

<mini-prozessor speicher="STOPP; STOPP; STOPP; STOPP; 2; 3; 4; 0"></mini-prozessor>

::::collapsible{title="Tipp"}

Lade zuerst die Zahl aus Zelle 5. Für das Anhalten kommt es nur auf die ersten drei Bits von Zelle 4 an.

Du kannst das Bitmuster eines Befehls auch von Hand als Dezimalzahl berechnen. Rechne Befehlsnummer · 32 + Adresse. Für LADE 5 ergibt das 1 · 32 + 5 = 37.

::::

:::protect{password="rechner-4-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Für fünf Befehle sind nur die Zellen 0 bis 3 frei. Zum Glück muss der STOPP-Befehl nicht eigens eingetragen werden: Wenn die Zelle 4 erreicht wird, steht dort 2 = 000 00010, also **STOPP**. Das Programm lautet:

| Zelle | Befehl | Zahl |
| ---: | --- | ---: |
| 0 | LADE 5 | 37 |
| 1 | ADDIERE 6 | 70 |
| 2 | SUBTRAHIERE 4 | 100 |
| 3 | SPEICHERE 7 | 135 |

Ergebnis in Zelle 7: 3 + 4 − 2 = **5**. Mit der 1 in Zelle 4 erhältst du **6**. Auch 1 beginnt als 8-Bit-Zahl mit 000. Dass ein Datenwert hier zufällig als STOPP passt, ist ein Trick – in echten Programmen trennt man Befehle und Daten sorgfältig.

:::

## Wahlaufgabe – Deine Kinokasse

:::snippet{#aufgabe}
Für den Kinoabend eurer Klasse soll der Mini-Prozessor an der Kasse rechnen. **Wähle eine der drei Stufen** und schreibe ein eigenes Programm mit den deutschen Befehlen. Dein Programm soll das Ergebnis in **Zelle 15** speichern und mit `STOPP` enden.

Der Rechner hat **16 Byte** Arbeitsspeicher. Für dein Programm sind die Adressen **0 bis 10** frei. Die letzten fünf Byte sind schon eingeplant.
:::

| Adresse | Bedeutung | Startwert |
| ---: | --- | ---: |
| 11 | Gezahlter Betrag in Euro | 20 |
| 12 | Preis einer Karte in Euro | 5 |
| 13 | Anzahl der Karten | 3 |
| 14 | Schrittweite für den Zähler | 1 |
| 15 | Ergebnis in Euro | 0 |

::::::tabs{id="rechner-kinokasse"}

:::::tab{title="1 · Leicht" id="rechner-kino-leicht"}

**Zwei Karten.** Zwei Freunde kaufen je eine Karte. Berechne den Gesamtpreis für genau zwei Karten. Lies den Preis aus Zelle 12.

**Teste dein Programm.** Bei 5 € pro Karte muss in Zelle 15 die Zahl **10** stehen. Ändere den Preis auf 7 €. Jetzt muss dein Programm **14** ergeben.

::::collapsible{title="Tipp für Stufe 1"}

Du darfst dieselbe Speicherzelle mehrmals lesen. Wie kannst du eine Zahl mit einer Addition verdoppeln?

::::

:::::

:::::tab{title="2 · Mittel" id="rechner-kino-mittel"}

**Rückgeld.** Ein Gast bezahlt drei Karten mit einem 20-Euro-Schein. Berechne das Rückgeld für genau drei Karten. Lies den gezahlten Betrag aus Zelle 11 und den Kartenpreis aus Zelle 12.

**Teste dein Programm.** Bei 5 € pro Karte bleiben **5 €** übrig. Ändere den gezahlten Betrag auf 50 € und den Kartenpreis auf 8 €. Jetzt müssen es **26 €** sein.

::::collapsible{title="Tipp für Stufe 2"}

Stell dir vor, du hast den gezahlten Betrag im Akkumulator. Ziehe für jede der drei Karten einmal den Preis ab. Was bleibt übrig?

::::

:::::

:::::tab{title="3 · Knifflig" id="rechner-kino-knifflig"}

**Eine ganze Gruppe.** Wie viel kosten alle Karten zusammen? Lies den Preis aus Zelle 12 und die Anzahl aus Zelle 13. Schreibe eine **Schleife**, die für jede Anzahl von 0 bis 10 funktioniert. Du darfst Zelle 13 als Zähler verändern.

**Teste dein Programm.** Bei 5 € pro Karte müssen 3 Karten **15 €**, 6 Karten **30 €** und 0 Karten **0 €** kosten. Ändere nur die Anzahl. Warum ist es wichtig, den Zähler vor der ersten Addition zu prüfen?

::::collapsible{title="Tipp für Stufe 3"}

1. Lade die Anzahl der noch zu berechnenden Karten. Mit `SPRINGE BEI NULL n` springst du zur Adresse deines STOPP-Befehls, wenn keine Karte mehr übrig ist.
2. Verringere den Zähler um den Inhalt von Zelle 14 und speichere ihn wieder in Zelle 13.
3. Erhöhe die bisherige Summe in Zelle 15 um einen Kartenpreis und speichere sie.
4. Springe zurück zum Anfang. Zähle für Sprungziele die Speicheradressen ab **0**.

::::

:::::

::::::

Ersetze das vorgegebene `STOPP` und füge mit der Eingabetaste weitere Zeilen ein. Klicke auf „In RAM laden“ und führe dein Programm aus. Für den nächsten Test klickst du auf „Zurücksetzen“, änderst die Startwerte unter „Zahl“ und lädst dein Programm erneut. Scrolle im Speicherwerk bis zu Zelle 15, um das Ergebnis zu sehen.

<mini-prozessor zellen="16" speicher="STOPP;0;0;0;0;0;0;0;0;0;0;20;5;3;1;0"></mini-prozessor>

Halte deine Stufe, deinen Programmcode und die Ergebnisse deiner Tests fest. Wie viel Byte belegen deine Befehle einschließlich `STOPP`?

::textinput{id="rechner-prozessor-kinokasse" placeholder="Meine Stufe, mein Programm, meine Tests und der Speicherbedarf …" height="200px"}

:::protect{password="rechner-4-2-4" description="Beispiellösungen. Erfrage das Passwort bei deiner Lehrkraft."}

**Stufe 1 · Zwei Karten · 4 Byte**

```text
LADE 12
ADDIERE 12
SPEICHERE 15
STOPP
```

**Stufe 2 · Rückgeld · 6 Byte**

```text
LADE 11
SUBTRAHIERE 12
SUBTRAHIERE 12
SUBTRAHIERE 12
SPEICHERE 15
STOPP
```

**Stufe 3 · Eine ganze Gruppe · 9 Byte**

```text
LADE 13
SPRINGE BEI NULL 8
SUBTRAHIERE 14
SPEICHERE 13
LADE 15
ADDIERE 12
SPEICHERE 15
SPRINGE 0
STOPP
```

Der neunte Befehl liegt an Adresse 8. Bei null Karten springt der Prozessor sofort dorthin. So bleibt das Ergebnis 0. Ohne die Prüfung würde der Zähler beim ersten Abziehen von 0 auf 255 springen, weil er nur 8 Bit hat.

:::

---

## Selbsttest

::::multievent

**1. Bringe die Phasen des Befehlszyklus in die richtige Reihenfolge.**

{S1{Holen}}

{S1{Dekodieren}}

{S1{Ausführen}}

{H{Richtig.}}

**2. Was speichert der Befehlszähler?**
{r2{!die Adresse des nächsten Befehls}}
{r2{wie viele Befehle schon ausgeführt wurden}}
{r2{das Ergebnis der letzten Rechnung}}
{H{Richtig.}}

**3. In welchem Teil des Prozessors sitzt das Addierwerk?**
{r3{!im Rechenwerk}}
{r3{im Steuerwerk}}
{H{Richtig.}}

**4. Woran erkennt der Prozessor, ob ein Bitmuster ein Befehl oder eine Zahl ist?**
{r4{!gar nicht – er führt aus, worauf der Befehlszähler zeigt}}
{r4{an einem besonderen Bit am Anfang}}
{H{Richtig.}}

**5. Welche Zahl hat im Mini-Prozessor der Befehl ADDIERE 3?**
{z{67}}
{h{Befehlsnummer · 32 + Adresse}}
{H{Richtig: 2 · 32 + 3.}}

::::
