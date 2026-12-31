---
title: Mach dein Ding
index: 6
permaid: java-ki-projekt
scripts:
  - /wc/prompt-baukasten.js
---

# Mach dein Ding

Welche kleine Sache nervt dich im Alltag oder macht dir Spaß? Bau dir dafür ein Werkzeug, mit KI-Hilfe oder ohne. Danach stellst du es **kritisch** vor: Was kann es, und was kann es nicht?

:::alert{info}
**Dieses Projekt ist freiwillig und wird nicht benotet.** Kein späteres Kapitel setzt es voraus. Du darfst abbrechen, umplanen oder nur die Vorlage verändern.

Du brauchst keinen Chatbot. Wenn du einen nutzen möchtest, kläre das mit deiner Lehrkraft und nimm **AIS.chat**.
:::

## Wie groß soll es werden?

| Größe | Zeit | Das machst du |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst mit eigenen Inhalten füllen und **eine** Methode ergänzen |
| **Mittel** | 2 bis 3 Stunden | ein eigenes Werkzeug mit zwei bis drei Methoden planen, bauen und testen |
| **Groß** | offen, auch zu zweit | eigene Klassen, mehrere Funktionen und eine vollständige Testklasse |

## Drei Ideen und eine freie

Jedes Startgerüst läuft sofort. Du findest dort Vorschläge, was du ergänzen kannst.

### Idee 1: Lernkarten-Trainer

Vokabeln, Formeln, Hauptstädte oder Fachbegriffe: Das Programm fragt dich ab.

:::codebude{id="java-ki-projekt-lernkarten" height="640px" dock="Java: Lernkarten-Trainer"}

```java Main.java
void main() {
    String[] fragen = {"Hund auf Englisch", "Hauptstadt von Italien", "7 mal 8"};
    String[] antworten = {"dog", "Rom", "56"};

    int richtige = 0;
    for (int i = 0; i < fragen.length; i++) {
        String eingabe = IO.readln(fragen[i] + "? ");
        if (istRichtig(eingabe, antworten[i])) {
            IO.println("Richtig!");
            richtige++;
        } else {
            IO.println("Leider nein. Richtig ist: " + antworten[i]);
        }
    }
    IO.println(richtige + " von " + fragen.length + " richtig");
}

/** Prüft, ob die Eingabe genau der Lösung entspricht. */
boolean istRichtig(String pEingabe, String pLoesung) {
    return pEingabe.equals(pLoesung);
}

// Ideen zum Ausbauen:
// - Groß- und Kleinschreibung ignorieren
// - falsche Karten am Ende noch einmal fragen
// - Karten in zufälliger Reihenfolge stellen
```

:::

### Idee 2: Trainingsplan

Für Sport, Instrument oder Zeichnen: Das Programm verteilt Übungen und Minuten auf die Woche.

:::codebude{id="java-ki-projekt-trainingsplan" height="640px" dock="Java: Trainingsplan"}

```java Main.java
void main() {
    String[] tage = {"Montag", "Mittwoch", "Freitag"};
    String[] uebungen = {"Tonleitern", "neues Stück", "Lieblingsstück"};
    int startMinuten = 15;

    for (int i = 0; i < tage.length; i++) {
        int minuten = minutenAmTag(startMinuten, i);
        IO.println(tage[i] + ": " + uebungen[i] + ", " + minuten + " Minuten");
    }
}

/** Steigert die Dauer mit jedem Übungstag um 5 Minuten. */
int minutenAmTag(int pStart, int pNummer) {
    return pStart + pNummer * 5;
}

// Ideen zum Ausbauen:
// - eine Obergrenze für die Minuten einführen
// - die Gesamtzeit der Woche berechnen
// - die Startzeit am Anfang abfragen
```

:::

### Idee 3: Zufallsgenerator

Was kochen wir? Welches Spiel? Welche verrückte Figur kommt in die Geschichte? Der Zufall entscheidet.

:::codebude{id="java-ki-projekt-zufall" height="640px" dock="Java: Zufallsgenerator"}

```java Main.java
import java.util.Random;

void main() {
    String[] figuren = {"Ein müder Drache", "Eine Roboterkatze", "Ein Pirat mit Höhenangst"};
    String[] orte = {"im Schwimmbad", "auf dem Mond", "in der Mensa"};
    String[] ziele = {"sucht einen Schlüssel", "gründet eine Band", "backt Waffeln"};

    for (int i = 1; i <= 3; i++) {
        IO.println(i + ". " + waehle(figuren) + " " + waehle(ziele) + " " + waehle(orte) + ".");
    }
}

/** Liefert einen zufälligen Eintrag. Das Feld hat mindestens ein Element. */
String waehle(String[] pAuswahl) {
    int index = new Random().nextInt(0, pAuswahl.length);
    return pAuswahl[index];
}

// Ideen zum Ausbauen:
// - keinen Eintrag zweimal ziehen
// - einzelne Einträge häufiger ziehen als andere
// - auf Wunsch weitere Vorschläge machen
```

:::

### Freie Idee

Du hast etwas Eigenes im Kopf? Umso besser: ein Punktezähler für euren Spieleabend, ein Umrechner für Rezepte, ein Rätsel für eine Freundin …

:::codebude{id="java-ki-projekt-frei" height="560px" dock="Java: Meine Idee" files="create,rename,delete"}

```java Main.java
void main() {
    IO.println("Mein Werkzeug heißt: ...");
}
```

:::

## Planen

Beantworte die Fragen **vor** dem Programmieren. Stichworte reichen.

**Für wen ist das Werkzeug, und wobei hilft es?**

::textinput{id="java-ki-projekt-fuer-wen" placeholder="Es ist für ... und hilft bei ..." height="90px"}

**Was soll es können? Nenne höchstens drei Dinge.**

::textinput{id="java-ki-projekt-koennen" placeholder="1. ... · 2. ... · 3. ..." height="110px"}

**Was lasse ich bewusst weg?**

::textinput{id="java-ki-projekt-weglassen" placeholder="Erst einmal nicht dabei: ..." height="90px"}

**Was mache ich selbst, und wobei soll mir eine KI helfen?**

::textinput{id="java-ki-projekt-aufteilung" placeholder="Selbst: ... · Mit KI-Hilfe: ..." height="110px"}

**Welche Eingaben könnten mein Programm aus dem Tritt bringen?**

::textinput{id="java-ki-projekt-grenzfaelle" placeholder="Leere Eingabe, ..." height="90px"}

## Bauen

Lass dir nicht das ganze Programm auf einmal erzeugen. Beschreibe **eine Methode nach der anderen**, prüfe sie und baue sie erst dann ein.

<prompt-baukasten id="java-ki-projekt-baukasten" aufgabe="Schreibe einen Prompt für genau eine Methode deines Werkzeugs."></prompt-baukasten>

Führe dabei dein Protokoll:

::textinput{id="java-ki-projekt-protokoll" placeholder="Methode: ... · System und Datum: ... · Prompt: ... · Übernommen: ... · Geprüft und geändert: ..." height="190px"}

## Checkliste

- [ ] Das Programm startet ohne Fehlermeldung.
- [ ] Ich kann jede Zeile erklären.
- [ ] Zu jeder wichtigen Methode habe ich einen Normalfall und einen Grenzfall geprüft.
- [ ] Es kommen keine Daten echter Personen vor.
- [ ] Quellen und KI-Hilfe sind angegeben.
- [ ] Eine andere Person hat das Programm ausprobiert.

## Rückmeldung holen

Lass eine andere Person dein Werkzeug benutzen, **ohne** es vorher zu erklären. Sieh zu und notiere:

| Frage an die Testperson | Darauf achte ich |
| --- | --- |
| Was glaubst du, wofür das Werkzeug ist? | Ist der Zweck erkennbar? |
| Was hat gut geklappt? | Das behalte ich. |
| Wo hast du gezögert? | Dort fehlt ein Hinweis. |
| Welche Eingabe habe ich nicht bedacht? | Daraus wird ein neuer Test. |
| Welche **eine** Sache würdest du ändern? | Das ist mein nächster Schritt. |

::textinput{id="java-ki-projekt-rueckmeldung" placeholder="Rückmeldung (ohne Namen): ..." height="160px"}

## Ausstellen: der ehrliche Produktstand

Baut im Kurs eine kleine Ausstellung auf. Auf jedem Bildschirm läuft ein Werkzeug, daneben liegt eine Karte mit vier Sätzen:

1. „Mein Werkzeug hilft bei …“
2. „Selbst gemacht habe ich …, KI-Hilfe hatte ich bei …“
3. „Diesen Fehler habe ich beim Testen gefunden: …“
4. „Das kann mein Werkzeug **nicht**: …“

Die Hälfte des Kurses geht herum und probiert aus, die andere erklärt. Danach wird getauscht. Wer mag, hängt eine Trophäe für den **schönsten gefundenen Fehler** auf.

:::snippet{#challenge}
Noch Lust? Tausche dein Werkzeug mit jemandem. Schreibt füreinander je drei Tests, die das Programm der anderen Person **zu Fall bringen** sollen. Wer findet den überraschendsten Grenzfall?
:::

:::alert{info}
Deine Arbeit bleibt in deinem Browser. Veröffentlicht wird nichts automatisch. Mit dem Pfeil-Symbol unten im Programmierbereich kannst du dein Programm herunterladen.
:::
