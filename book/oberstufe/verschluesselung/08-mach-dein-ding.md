---
title: Mach dein Ding
index: 8
lang: de
permaid: krypto-projekt
---

# Mach dein Ding

Jetzt bist du dran: Erschaffe etwas, das du zeigen, spielen oder verschenken kannst.

:::snippet{#merken}
**Diese Seite ist freiwillig und wird nicht benotet.** Kein anderes Kapitel setzt sie voraus. Du darfst allein oder zu zweit arbeiten und jederzeit aufhören.
:::

## Wie groß soll es werden?

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | ein Startgerüst nehmen und verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen und umsetzen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Deine eigene Geheimschrift

Erfinde ein Verfahren, und lass andere versuchen, es zu knacken.

- **Klein:** Verändere die Regel im Startgerüst.
- **Mittel:** Verbinde zwei eigene Regeln, zum Beispiel Verschieben und Umstellen. Schreibe eine Anleitung, mit der eine andere Person von Hand verschlüsseln kann.
- **Groß:** Veranstaltet einen Wettbewerb. Alle veröffentlichen nach Kerckhoffs ihr **Verfahren** und einen langen Geheimtext, aber nicht den Schlüssel. Wer knackt die meisten? Führt Protokoll über gelungene Angriffe.

:::codebude{id="krypto-projekt-geheimschrift" height="560px" dock="Java: Geheimschrift"}

```java Main.java
void main() {
    Geheimschrift schrift = new Geheimschrift(5);
    String geheimtext = schrift.verschluessele("WIR TREFFEN UNS AM KIOSK");
    IO.println(geheimtext);
    IO.println(schrift.entschluessele(geheimtext));
}
```

```java Geheimschrift.java
/**
 * Eine eigene Geheimschrift. Nur ein Spiel, kein Schutz für echte Daten!
 */
public class Geheimschrift {

    private int schluessel;

    public Geheimschrift(int pSchluessel) {
        schluessel = pSchluessel;
    }

    /**
     * Deine Regel: Um wie viel wird das Zeichen an dieser Stelle verschoben?
     * Im Moment wächst die Verschiebung mit jeder Stelle um 1.
     */
    private int verschiebung(int pStelle) {
        return schluessel + pStelle;
    }

    public String verschluessele(String pText) {
        return verschiebe(pText, 1);
    }

    public String entschluessele(String pText) {
        return verschiebe(pText, -1);
    }

    private String verschiebe(String pText, int pRichtung) {
        String ergebnis = "";
        for (int i = 0; i < pText.length(); i++) {
            char zeichen = pText.charAt(i);
            if (zeichen >= 'A' && zeichen <= 'Z') {
                int platz = zeichen - 'A' + pRichtung * verschiebung(i);
                zeichen = (char) ('A' + Math.floorMod(platz, 26));
            }
            ergebnis = ergebnis + zeichen;
        }
        return ergebnis;
    }
}
```

```java GeheimschriftTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class GeheimschriftTest {

    @Test
    void testHinUndZurueck() {
        String text = "DIESER TEXT MUSS WIEDER HERAUSKOMMEN";
        Geheimschrift schrift = new Geheimschrift(7);
        assertEquals(text, schrift.entschluessele(schrift.verschluessele(text)), "Entschlüsseln muss den Klartext liefern.");
    }

    @Test
    void testVeraendert() {
        String text = "GEHEIM";
        assertNotEquals(text, new Geheimschrift(7).verschluessele(text), "Der Geheimtext soll anders aussehen als der Klartext.");
    }
}
```

:::

## Idee 2: Schnitzeljagd oder Escape-Spiel

Jedes Rätsel führt zum nächsten. Der Trick im Startgerüst: Die Antwort steht **nicht** im Quelltext. Sie ist selbst der Schlüssel, mit dem der nächste Hinweis entschlüsselt wird.

- **Klein:** Ersetze Fragen und Hinweise durch eigene, passend zu deinem Verein, einer Serie oder deinem Schulhaus.
- **Mittel:** Baue mindestens fünf Stationen mit steigender Schwierigkeit und einer kleinen Geschichte.
- **Groß:** Verbinde das Programm mit echten Gegenständen, etwa Zetteln, einem Zahlenschloss oder einem Plakat mit Geheimtext. Teste es mit einer Gruppe, die es noch nicht kennt.

:::codebude{id="krypto-projekt-escape" height="600px" dock="Java: Escape-Spiel"}

```java Main.java
void main() {
    Station[] stationen = {
        new Station("Welches Gerät zeigt immer nach Norden?", "GSUIEJ KEQTT IE TESOWEJJOUMA"),
        new Station("Wie heißt die lesbare Nachricht vor dem Verschlüsseln?", "GPIKXV AXB NOUX HBK DCUYX MPM 1976")
    };

    IO.println("Willkommen! Antworte in einem Wort.");
    for (Station station : stationen) {
        String hinweis = "";
        while (hinweis.equals("")) {
            String antwort = IO.readln(station.gibFrage() + " ");
            hinweis = station.pruefe(antwort);
            if (hinweis.equals("")) {
                IO.println("Das passt noch nicht. Versuch es noch einmal.");
            }
        }
        IO.println(hinweis);
    }
    IO.println("Geschafft!");
}
```

```java Station.java
/**
 * Eine Station des Spiels. Die richtige Antwort entschlüsselt den Hinweis.
 */
public class Station {

    private String frage;
    private String geheimtext;

    public Station(String pFrage, String pGeheimtext) {
        frage = pFrage;
        geheimtext = pGeheimtext;
    }

    public String gibFrage() {
        return frage;
    }

    /**
     * Liefert den Hinweis oder einen leeren Text, wenn die Antwort falsch ist.
     * Richtige Hinweise beginnen immer mit dem Wort WEITER.
     */
    public String pruefe(String pAntwort) {
        String schluessel = pAntwort.trim().toUpperCase();
        if (schluessel.equals("")) {
            return "";
        }
        String text = verschiebe(geheimtext, schluessel, -1);
        if (text.startsWith("WEITER")) {
            return text;
        }
        return "";
    }

    /**
     * Vigenère-Verfahren: mit pRichtung 1 verschlüsseln, mit -1 entschlüsseln.
     */
    public static String verschiebe(String pText, String pSchluessel, int pRichtung) {
        String ergebnis = "";
        int anzahl = 0;
        for (int i = 0; i < pText.length(); i++) {
            char zeichen = pText.charAt(i);
            if (zeichen >= 'A' && zeichen <= 'Z') {
                int um = pSchluessel.charAt(anzahl % pSchluessel.length()) - 'A';
                zeichen = (char) ('A' + Math.floorMod(zeichen - 'A' + pRichtung * um, 26));
                anzahl++;
            }
            ergebnis = ergebnis + zeichen;
        }
        return ergebnis;
    }
}
```

:::

::::collapsible{title="So verschlüsselst du deine eigenen Hinweise"}

Schreibe vorübergehend diese Zeile an den Anfang von `main` und starte das Programm:

```java
IO.println(Station.verschiebe("WEITER SUCHE UNTER DER TREPPE", "KOMPASS", 1));
```

Der erste Text ist dein Hinweis, der zweite die Antwort auf das Rätsel. Benutze nur Großbuchstaben, in der Antwort außerdem keine Umlaute und keine Leerzeichen. Kopiere die Ausgabe in deine Station und lösche die Zeile wieder.

::::

## Idee 3: Plakat „Wie sicher ist mein Messenger?“

Erkläre deiner Familie oder deinem Verein auf einer Seite, was Verschlüsselung leistet und was nicht.

- **Klein:** Fülle die Vorlage mit eigenen, einfachen Sätzen.
- **Mittel:** Gestalte ein eigenes Plakat mit Zeichnung und einem Vergleich aus dem Alltag.
- **Groß:** Untersuche einen Messenger genauer. Lies seine Hilfeseiten: Was sagt der Anbieter zu Ende-zu-Ende-Verschlüsselung, Metadaten und Sicherungen? Gib an, auf welcher Seite und an welchem Tag du das gelesen hast.

:::codebude{id="krypto-projekt-plakat" height="560px" dock="Web: Plakat"}

```html file="index.html"
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Wie sicher ist mein Messenger?</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Wie sicher ist mein Messenger?</h1>
  <p class="kern">In einem Satz: …</p>
  <section>
    <h2>Das ist geschützt</h2>
    <ul>
      <li>Der Inhalt unterwegs, wenn …</li>
    </ul>
  </section>
  <section>
    <h2>Das ist nicht geschützt</h2>
    <ul>
      <li>Wer wann mit wem schreibt, denn …</li>
      <li>Alles auf einem entsperrten Handy, denn …</li>
    </ul>
  </section>
  <section>
    <h2>Drei Dinge, die du heute tun kannst</h2>
    <ol>
      <li>Displaysperre einrichten</li>
      <li>…</li>
      <li>…</li>
    </ol>
  </section>
  <footer>Quellen: …</footer>
</body>
</html>
```

```css file="style.css"
body {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
  line-height: 1.5;
  color: #1f2937;
  background-color: #ffffff;
}

h1 {
  color: #7a4c12;
}

.kern {
  padding: 16px;
  font-size: 1.3rem;
  background-color: #f5ead8;
}

section {
  margin: 16px 0;
  padding: 4px 16px;
  border: 2px solid #7a4c12;
}
```

:::

## Freie Idee

Du hast etwas Besseres im Kopf? Zum Beispiel ein Armband mit Geheimschrift, ein Kartenspiel zu Alice, Bob und Eve, ein Hörspiel über einen Mann in der Mitte oder ein Zaubertrick mit XOR. Nur zu!

## Planen

**Für wen ist es?** Wer soll es benutzen, spielen oder lesen?

::textinput{id="krypto-projekt-fuer-wen" placeholder="Für …, weil …" height="80px"}

**Was soll es können?** Nenne höchstens drei Dinge.

::textinput{id="krypto-projekt-ziel" placeholder="1. …" height="110px"}

**Was lässt du bewusst weg?**

::textinput{id="krypto-projekt-weglassen" placeholder="Darauf verzichte ich …" height="80px"}

**Was ist der allererste kleine Schritt?**

::textinput{id="krypto-projekt-schritt" placeholder="Heute mache ich …" height="80px"}

## Checkliste

- [ ] Eine andere Person hat es ausprobiert.
- [ ] Alles Fachliche stimmt: Klartext, Schlüssel, symmetrisch und asymmetrisch sind richtig verwendet.
- [ ] Es kommen **keine echten Namen, Nachrichten oder Bilder** anderer Personen vor.
- [ ] Ich verspreche keine Sicherheit, die es nicht gibt. Bei einer eigenen Geheimschrift steht dabei, dass sie nur ein Spiel ist.
- [ ] Quellen und die Nutzung von KI sind angegeben.

:::alert{info}
Deine Projekte bleiben in diesem Browser gespeichert. Veröffentlicht wird nichts automatisch. Lade dein Projekt herunter, wenn du es behalten oder zeigen möchtest.
:::

## Rückmeldung geben

Tausche dein Projekt mit einer anderen Person und beantworte für sie diese Fragen:

| Frage | Meine Rückmeldung |
| --- | --- |
| Was hat dich überrascht oder dir gefallen? | |
| An welcher Stelle bist du hängen geblieben? | |
| Was hast du dabei über Verschlüsselung gelernt? | |
| Welche **eine** Sache würdest du als Nächstes verbessern? | |

::textinput{id="krypto-projekt-rueckmeldung" placeholder="Diese Rückmeldung habe ich bekommen und das mache ich daraus …" height="110px"}

## Ausstellung im Kurs

Macht einen Rundgang: Die Hälfte des Kurses zeigt ihre Projekte, die andere Hälfte geht herum und probiert aus. Nach zehn Minuten wird getauscht. An jeder Geheimschrift liegt ein Zettel „Schon geknackt?“, auf dem gelungene Angriffe eingetragen werden. Ausstellen ist freiwillig.
