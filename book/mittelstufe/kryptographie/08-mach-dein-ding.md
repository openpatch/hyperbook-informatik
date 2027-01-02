---
title: Mach dein Ding
index: 8
lang: de
permaid: geheim-projekt
scripts:
  - /wc/krypto-skytale.js
  - /wc/krypto-werkbank.js
---

# Mach dein Ding

Jetzt bist du dran: Erschaffe etwas Geheimes, das andere zum Grübeln bringt.

| Größe | Zeit | Was du tust |
| --- | --- | --- |
| **Klein** | etwa 1 Stunde | eine Vorlage verändern |
| **Mittel** | 2 bis 3 Stunden | etwas Eigenes entwerfen |
| **Groß** | offen, gern zu zweit | mehrere Teile verbinden und mit anderen testen |

## Idee 1: Deine eigene Geheimschrift

Erfinde ein Verfahren, das es noch nicht gibt: mit Symbolen, Noten, Farben oder einem Gitter.

- **Klein:** Gib jedem Buchstaben ein eigenes Zeichen und schreibe eine Nachricht. Tausche mit anderen.
- **Mittel:** Entwirf ein Verfahren **mit Schlüssel**. Schreibe eine Anleitung, nach der andere ver- und entschlüsseln können.
- **Groß:** Veranstalte einen Wettkampf: Alle bekommen drei Geheimtexte und die Anleitung, aber nicht den Schlüssel. Welches Verfahren hält am längsten? Verbessere deines danach.

## Idee 2: Ein Escape-Spiel für die 6. Klasse

- **Klein:** Baue ein Rätsel mit einem Caesar-Geheimtext und einem versteckten Hinweis auf den Schlüssel.
- **Mittel:** Verbinde drei Rätsel so, dass die Lösung des einen der Schlüssel für das nächste ist.
- **Groß:** Erfinde eine Geschichte, baue echte Gegenstände (Stab, Scheibe, Schloss) und teste das Spiel mit einer Gruppe.

Mit der Werkbank erzeugst du deine Geheimtexte:

<krypto-werkbank id="geheim-projekt-werkbank" titel="Werkstatt für Geheimtexte" verfahren="caesar,vigenere,mono" text="DER NAECHSTE HINWEIS HAENGT AM SCHWARZEN BRETT"></krypto-werkbank>

<krypto-skytale id="geheim-projekt-stab" titel="Werkstatt für Streifen" text="SUCHE HINTER DER TAFEL" umfang="5"></krypto-skytale>

## Idee 3: Ein Programm, das Geheimnisse bewahrt

Für alle, die schon mit Python arbeiten. Dieses Programm verschlüsselt mit Caesar, lässt aber Leerzeichen aus.

- **Klein:** Lass Leerzeichen stehen, damit man die Wörter erkennt.
- **Mittel:** Ergänze eine Funktion, die einen Geheimtext mit allen 25 Schlüsseln entschlüsselt und ausgibt.
- **Groß:** Schreibe eine Funktion für Vigenère. Prüfe sie mit den Beispielen aus [Kapitel 5](./05-vigenere).

:::codebude{id="geheim-projekt-python" height="480px"}

```python
alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def verschluessele(text, schluessel):
    ergebnis = ""
    for zeichen in text.upper():
        if zeichen in alphabet:
            n = (alphabet.index(zeichen) + schluessel) % 26
            ergebnis = ergebnis + alphabet[n]
    return ergebnis

print(verschluessele("Treffen um acht", 3))
```

:::

## Eigene Idee

Ein Brettspiel, ein Krimi mit verschlüsselten Kapiteln, ein Vortrag über die Enigma? Nur zu!

## Planen

**Für wen ist es, und was soll es können?**

::textinput{id="geheim-projekt-ziel" placeholder="Für …, damit …" height="100px"}

**Was ist der erste kleine Schritt?**

::textinput{id="geheim-projekt-schritt" placeholder="Heute mache ich …" height="80px"}

## Checkliste

- [ ] Eine andere Person hat es ausprobiert, und ich habe danach etwas verbessert.
- [ ] Ich kann erklären, was der Schlüssel ist und wie man das Verfahren angreifen könnte.
- [ ] Es kommen keine echten Geheimnisse und keine Daten über andere Personen vor.
- [ ] Quellen und die Nutzung von KI sind angegeben.

## Rückmeldung holen

Bitte eine andere Person um drei Antworten: Was hat dir gefallen? Wo bist du hängen geblieben? Was wäre der nächste kleine Schritt?

::textinput{id="geheim-projekt-rueckmeldung" placeholder="Diese Rückmeldung habe ich bekommen, und das mache ich daraus: …" height="120px"}
