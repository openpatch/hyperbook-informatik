---
title: Mach dein Ding
index: 9
lang: de
permaid: maschinen-projekt
scripts:
  - /wc/ki-bildtrainer.js
  - /wc/ki-entscheidungsbaum.js
---

# Mach dein Ding

Du bist jetzt Trainerin oder Trainer. Bring einer Maschine etwas bei, das ihr noch niemand beigebracht hat.

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | eine Vorlage verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Ein Ratgeber

Ein Entscheidungsbaum, der bei einer echten Entscheidung hilft: Welches Buch? Welches Hobby? Welches Spiel?

- **Klein:** Verändere die Tabelle unten und lass einen neuen Baum bauen.
- **Mittel:** Sammle mindestens 15 eigene Beispiele mit drei Merkmalen. Hebe fünf davon als Testdaten auf.
- **Groß:** Vergleiche die Bäume von zwei Personen, die dieselben Beispiele beurteilt haben. Wo unterscheiden sie sich, und warum?

<ki-entscheidungsbaum id="maschinen-projekt-ratgeber" eigene-daten automatik titel="Welches Spiel passt?" daten="Personen,Zeit (min),Stimmung,Antwort;2,20,ruhig,Kartenspiel;4,60,lustig,Brettspiel;8,30,lustig,Pantomime;2,90,ruhig,Schach;6,20,lustig,Pantomime;4,90,ruhig,Brettspiel;3,15,ruhig,Kartenspiel;2,60,ruhig,Schach"></ki-entscheidungsbaum>

## Idee 2: Ein Bilderkenner für erfundene Zeichen

- **Klein:** Erfinde zwei Symbole und zeichne je sechs Trainingsbilder.
- **Mittel:** Drei Symbole, viele Positionen. Eine andere Person zeichnet die Testbilder. Wie viele erkennt dein Modell?
- **Groß:** Ein Wettbewerb: Wer überlistet das Modell der anderen mit den wenigsten veränderten Kästchen? Danach verbessern alle ihre Daten.

<ki-bildtrainer id="maschinen-projekt-zeichen" eigene vorlage="leer" titel="Meine Zeichen" klassen="Zeichen A|Zeichen B|Zeichen C"></ki-bildtrainer>

## Idee 3: Faktencheck

- **Klein:** Prüfe eine Antwort von AIS.chat zu einem Thema, das du gut kennst. Markiere alles in drei Farben: stimmt, falsch, nicht prüfbar.
- **Mittel:** Stelle dieselbe Frage auf drei Arten und vergleiche. Welche Formulierung führt zu den wenigsten Fehlern?
- **Groß:** Gestalte ein Plakat oder ein kurzes Video: „So prüfst du eine KI-Antwort in fünf Minuten“.

## Planen

**Was soll meine Maschine können, und für wen?**

::textinput{id="maschinen-projekt-ziel" placeholder="Sie soll …, damit …" height="80px"}

**Welche Daten brauche ich? Wer oder was könnte darin fehlen?**

::textinput{id="maschinen-projekt-daten" placeholder="Daten: … Es fehlt vielleicht: …" height="120px"}

## Checkliste

- [ ] Meine Daten enthalten nichts Persönliches über echte Menschen.
- [ ] Ich habe mit Daten getestet, die beim Training nicht dabei waren.
- [ ] Ich kann einen Fehler meines Modells erklären.
- [ ] Eine andere Person hat es ausprobiert, und ich habe danach etwas verbessert.
- [ ] Quellen und die Nutzung von KI sind angegeben.
