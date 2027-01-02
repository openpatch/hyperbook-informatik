---
name: Vom Automaten zum Programm
index: 5
lang: de
permaid: zustaende-programm
---

# Vom Automaten zum Programm

Ein Diagramm an der Wand öffnet noch keine Truhe. Wie wird aus deinem Plan ein Programm, das eine Maschine steuert?

## Für dieses Kapitel musst du …

- einen eigenen Automaten entwerfen können ([Kapitel 4](../04-automaten-entwickeln))

## Hier lernst du …

- einen Automaten in Regeln zu übersetzen
- wozu ein Programm eine Variable für den Zustand braucht

## Aus jedem Pfeil wird eine Regel

::::snippet{#merken}
Das Programm merkt sich den Zustand in einer **Variablen**. Aus jedem Übergang wird eine Regel:

**Falls** der Zustand … ist **und** die Eingabe … kommt, **dann** führe die Aktion aus **und** setze den Zustand auf …
::::

Für das Drehkreuz aus Kapitel 1 sieht das so aus:

::::snippet{#beispiel}
setze *Zustand* auf „gesperrt“

wiederhole für jede Eingabe:

- falls *Zustand* = gesperrt und Eingabe = Münze: entriegeln, setze *Zustand* auf „frei“
- sonst falls *Zustand* = gesperrt und Eingabe = Drücken: klemmen, *Zustand* bleibt „gesperrt“
- sonst falls *Zustand* = frei und Eingabe = Drücken: drehen, setze *Zustand* auf „gesperrt“
- sonst falls *Zustand* = frei und Eingabe = Münze: Münze behalten, *Zustand* bleibt „frei“
::::

::::snippet{#aufgabe}
**Basisaufgabe: Regeln ergänzen**

Der Lichtschalter hat zwei Zustände und eine Eingabe. Schreibe seine Regeln auf. Wie viele sind es?
::::

::textinput{id="zustaende-programm-regeln" placeholder="falls Zustand = … und Eingabe = …: …" height="120px"}

::::protect{password="zustand-5-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Zwei Regeln, für jeden Pfeil eine:

- falls *Zustand* = aus und Eingabe = Taster: Licht einschalten, setze *Zustand* auf „an“
- sonst falls *Zustand* = an und Eingabe = Taster: Licht ausschalten, setze *Zustand* auf „aus“

::::

::::snippet{#aufgabe}
**Standardaufgabe: Warum „sonst“?**

Lina lässt bei ihrem Lichtschalter das Wort „sonst“ weg. Sie schreibt zwei einzelne Falls-Regeln untereinander. Jetzt geht das Licht bei jedem Druck kurz an und sofort wieder aus.

a) Spiele das Programm mit der Eingabe „Taster“ durch. Was passiert nach der ersten Regel?

b) Erkläre, warum „sonst falls“ den Fehler behebt.
::::

::::protect{password="zustand-5-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Die erste Regel setzt den Zustand auf „an“. Danach prüft das Programm die zweite Regel. Der Zustand ist jetzt „an“, und die Eingabe ist immer noch „Taster“. Also wird das Licht gleich wieder ausgeschaltet.

b) Mit „sonst falls“ wird für jede Eingabe **höchstens eine** Regel ausgeführt.

::::

::::snippet{#challenge}
**Knobelaufgabe: Der Getränkeautomat in Python**

Das Programm steuert den Getränkeautomaten aus Kapitel 4. Zwei Regeln fehlen noch.

a) Finde die fehlenden Übergänge und ergänze sie.

b) Prüfe mit den Eingabefolgen aus Kapitel 4. Verändere dazu die Liste `eingaben`.
::::

:::codebude{id="zustaende-programm-python" height="520px"}

```python
eingaben = ["1", "Rückgabe", "1", "2"]

zustand = "0 Euro"

for eingabe in eingaben:
    aktion = "nichts"
    if zustand == "0 Euro" and eingabe == "1":
        zustand = "1 Euro"
    elif zustand == "0 Euro" and eingabe == "2":
        aktion = "Flasche"
    elif zustand == "1 Euro" and eingabe == "1":
        aktion = "Flasche"
        zustand = "0 Euro"
    # Hier fehlen zwei Regeln.

    print(eingabe, "->", aktion, "| Zustand:", zustand)
```

:::

::::collapsible{title="Tipp"}

In welchem Zustand sind noch zwei Eingaben offen?

::::

::::protect{password="zustand-5-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```python
    elif zustand == "1 Euro" and eingabe == "2":
        aktion = "Flasche + 1 Euro"
        zustand = "0 Euro"
    elif zustand == "1 Euro" and eingabe == "Rückgabe":
        aktion = "1 Euro zurück"
        zustand = "0 Euro"
```

Mit der Startliste entstehen: nichts, 1 Euro zurück, nichts, Flasche + 1 Euro.

::::

::::alert{info}
Willst du sehen, wie ein echter Automat fährt, blinkt und piept? Im Lernpfad [Helfer im Alltag](/mittelstufe/roboter/04-roboter-als-automat) steuerst du einen Roboter über Zustände.
::::

---

## Selbsttest

::::multievent

**1. Worin merkt sich ein Programm den Zustand?**

{r1{im Bildschirm}}

{r1{!in einer Variablen}}

{r1{in der Eingabe}}

{H{Richtig.}}

**2. Ein Automat hat 6 Übergänge. Wie viele Regeln hat das Programm höchstens? {z{6}}**

{H{Richtig.}}

**3. Warum schreibt man „sonst falls“ statt mehrerer einzelner „falls“?**

{r3{!Damit pro Eingabe höchstens eine Regel ausgeführt wird.}}

{r3{Weil „falls“ nur einmal erlaubt ist.}}

{r3{Damit das Programm kürzer aussieht.}}

{H{Richtig.}}

::::
