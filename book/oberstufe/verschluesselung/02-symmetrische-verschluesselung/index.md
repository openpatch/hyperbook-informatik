---
name: Symmetrische Verschlüsselung
index: 2
lang: de
permaid: krypto-symmetrisch
scripts:
  - /wc/krypto-werkbank.js
---

# Symmetrische Verschlüsselung

## Worum geht es hier?

Caesar und Buchstabentausch scheitern, weil sie jeden Buchstaben immer gleich behandeln. In diesem Kapitel verbesserst du sie Schritt für Schritt, bis zu einem Verfahren, das nachweislich niemand knacken kann. Es hat nur einen Haken.

## Für dieses Kapitel musst du …

- Klartext, Schlüssel und Geheimtext unterscheiden ([Kapitel 1](../01-geheime-nachrichten))
- wissen, was ein Bit und ein Byte ist

## Hier lernst du …

- was ein symmetrisches Verfahren ausmacht
- wie Computer Bits mit XOR verschlüsseln
- wann ein Einmalschlüssel vollkommen sicher ist
- was moderne Verfahren wie AES leisten und wie lang ein Schlüssel sein muss

## Derselbe Schlüssel auf beiden Seiten

:::snippet{#definition}
Bei einer :t[symmetrischen Verschlüsselung]{#symmetrische-verschluesselung} benutzen beide Seiten **denselben geheimen Schlüssel** zum Verschlüsseln und zum Entschlüsseln.
:::

Das ist wie bei einer Haustür: Wer einen Schlüssel hat, kann abschließen und aufschließen.

## Ein Schlüsselwort statt einer Zahl

Das **Vigenère-Verfahren** nimmt ein Wort als Schlüssel. Jeder Buchstabe des Wortes steht für eine eigene Caesar-Verschiebung: A für 0, B für 1 und so weiter. Ist das Wort zu Ende, beginnt es von vorn.

:::snippet{#aufgabe}
**Erst vorhersagen:** Der Klartext besteht nur aus dem Buchstaben E, der Schlüssel ist `HUND`. Wie viele verschiedene Buchstaben kommen im Geheimtext vor? Prüfe es in der Werkbank.
:::

<krypto-werkbank id="krypto-symmetrisch-vigenere" verfahren="vigenere" text="EEEEEEEEEEEE" schluessel="HUND" titel="Werkbank: Vigenère"></krypto-werkbank>

:::snippet{#merken}
Dasselbe E wird nun zu L, Y, R oder H. Eine einfache Häufigkeitsanalyse geht deshalb ins Leere.

Trotzdem bleibt ein Muster: Der Schlüssel **wiederholt sich**. Wer die Länge des Schlüsselwortes herausfindet, hat wieder lauter einfache Caesar-Texte vor sich. Ein kurzes Schlüsselwort schützt also nicht.
:::

## Computer rechnen mit Bits

Bilder, Musik und Texte bestehen für einen Computer aus Bits. Zum Verschlüsseln eignet sich die Verknüpfung **XOR** (entweder … oder):

| Klartext-Bit | Schlüssel-Bit | Geheimtext-Bit |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Kurz gesagt: Ein Schlüssel-Bit 1 kippt das Klartext-Bit, eine 0 lässt es stehen.

:::snippet{#aufgabe}
**Basisaufgabe: XOR von Hand**

Das Zeichen H hat die Bits `01001000`. Der Schlüssel ist `01001111`.

a) Bestimme den Geheimtext.

b) Verknüpfe deinen Geheimtext noch einmal mit demselben Schlüssel. Was fällt dir auf?

c) Erkläre, warum das Verfahren symmetrisch ist.

Vergleiche a) danach mit der ersten Spalte in der Werkbank.
:::

::::collapsible{title="Tipp 1: Eine Stelle nach der anderen"}

Schreibe beide Bitfolgen untereinander. Sind die Bits gleich, notiere 0, sonst 1.

::::

::::collapsible{title="Tipp 2: Zweimal kippen"}

Was passiert mit einem Lichtschalter, den du zweimal betätigst?

::::

<krypto-werkbank id="krypto-symmetrisch-xor" verfahren="xor" text="Hallo Welt" schluessel="4F 0A" titel="Werkbank: XOR"></krypto-werkbank>

:::protect{password="krypto-2-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) `00000111`, hexadezimal 07.

b) Es entsteht wieder `01001000`, also H.

c) Zum Verschlüsseln und Entschlüsseln wird derselbe Schlüssel mit derselben Rechnung benutzt. Zweimal kippen hebt sich auf.

:::

## Der Einmalschlüssel

:::snippet{#definition}
Ein :t[Einmalschlüssel]{#einmalschluessel} (englisch *one-time pad*) ist

1. **mindestens so lang** wie die Nachricht,
2. **echt zufällig**,
3. geheim und
4. wird **nur ein einziges Mal** benutzt.

Unter diesen vier Bedingungen ist die Verschlüsselung mit XOR **beweisbar vollkommen vertraulich**.
:::

Der Grund ist verblüffend einfach: Zu jedem Geheimtext gibt es für **jeden** gleich langen Klartext einen passenden Schlüssel. Wer alles durchprobiert, erhält also auch alle denkbaren Nachrichten und weiß nicht, welche die echte ist.

:::snippet{#aufgabe}
**Standardaufgabe: Verändern, ohne zu lesen**

Eine Bank verschlüsselt `ZAHLE 100 EURO` mit einem Einmalschlüssel. Der Geheimtext lautet:

`14 06 60 D2 4B A6 68 80 5D 04 D2 4E 22 9A`

Eve kennt den Schlüssel nicht. Sie vermutet aber, dass das 7. Byte zur Ziffer 1 gehört.

a) Die Ziffer 1 hat die Bits `00110001`, die Ziffer 9 hat `00111001`. Welches Bit muss Eve kippen?

b) Berechne das neue 7. Byte. Ändere es in der Werkbank und lies den Klartext.

c) Welches Schutzziel der [Datensicherheit](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit/02-datensicherheit) ist verletzt, welches nicht?
:::

<krypto-werkbank id="krypto-symmetrisch-standard" verfahren="xor" richtung="entschluesseln" text="14 06 60 D2 4B A6 68 80 5D 04 D2 4E 22 9A" schluessel="4E 47 28 9E 0E 86 59 B0 6D 24 97 1B 70 D5" titel="Standardaufgabe: Was die Bank entschlüsselt"></krypto-werkbank>

::::collapsible{title="Tipp 1: Welches Byte?"}

Das 7. Byte ist `68`. In Bits ist das `01101000`.

::::

::::collapsible{title="Tipp 2: Das Kippen"}

1 und 9 unterscheiden sich nur in einem Bit mit dem Stellenwert 8. Kippst du dieses Bit im Geheimtext, kippt es auch im Klartext.

::::

:::protect{password="krypto-2-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Das Bit mit dem Stellenwert 8, also das vierte von rechts.

b) Aus `01101000` wird `01100000`, hexadezimal `60`. Die Bank liest nun `ZAHLE 900 EURO`.

c) Verletzt ist die **Integrität**: Die Nachricht wurde unbemerkt verändert. Die **Vertraulichkeit** ist gewahrt, denn Eve konnte die Nachricht nicht entschlüsseln.

:::

:::snippet{#merken}
**Verschlüsselt heißt nicht automatisch unverändert.** Moderne Verfahren hängen deshalb eine Prüfinformation an. Wurde der Geheimtext verändert, schlägt die Prüfung beim Entschlüsseln fehl. Das nennt man **authentifizierte Verschlüsselung**.
:::

Warum benutzt dann nicht jeder Einmalschlüssel? Für einen Film von 4 GB bräuchtest du einen Schlüssel von 4 GB, und den müsste die andere Seite vorher **sicher** bekommen haben. Dann hättest du auf demselben Weg gleich den Film übergeben können.

## Moderne Verfahren

Heute verbreitet ist **AES** (*Advanced Encryption Standard*). Der Schlüssel ist kurz, nur 128, 192 oder 256 Bit, und darf für sehr viele Daten benutzt werden.

:::snippet{#merken}
**Die Idee von AES:** Die Daten werden in Blöcke von 128 Bit zerlegt. Jeder Block durchläuft mehrere Runden. In jeder Runde werden Bytes ersetzt, vertauscht, vermischt und mit einem Teil des Schlüssels per XOR verknüpft.

Am Ende hängt **jedes Bit des Geheimtextblocks von jedem Bit des Klartextblocks und des Schlüssels ab**. Ändert sich ein einziges Bit im Klartext, sieht der Block völlig anders aus.
:::

Wie lang muss ein Schlüssel sein? Mit jedem Bit **verdoppelt** sich die Zahl der Möglichkeiten. Stell dir einen Angreifer vor, der eine Billion Schlüssel je Sekunde testet:

| Schlüssellänge | Zeit für alle Schlüssel |
| --- | --- |
| 56 Bit | etwa 20 Stunden |
| 128 Bit | etwa 11 Trillionen Jahre, fast 800 Millionen Mal das Alter des Universums |

:::alert{warn}
**Nicht selbst bauen.** Das Verfahren ist nur ein Teil der Sicherheit. Fehler passieren oft beim Erzeugen, Speichern oder Wiederverwenden von Schlüsseln. Nutze für echte Anwendungen geprüfte Bibliotheken. Ein Beispiel in Java findest du in [Lektion 5.1](../05-beides-kombiniert/01-hybride-verschluesselung).
:::

:::snippet{#challenge}
**Knobelaufgabe: Zweimal derselbe Einmalschlüssel**

Alice war bequem und hat zwei Nachrichten mit **demselben** Einmalschlüssel verschlüsselt. Eve hat beide Geheimtexte abgefangen. Außerdem hat sie die erste Nachricht erraten: `TREFFEN IM PARK`.

a) Überlege auf Papier: Was bleibt übrig, wenn Eve die beiden Geheimtexte miteinander verknüpft?

b) Vervollständige die Methode `verknuepfe` und finde die zweite Nachricht. Den Schlüssel darfst du auf dem Weg dorthin berechnen.

c) Was könnte Eve auch dann schon herausfinden, wenn sie keine der beiden Nachrichten kennt?
:::

:::codebude{id="krypto-symmetrisch-zweimal" height="560px" dock="Java: XOR"}

```java Main.java
void main() {
    int[] geheim1 = {45, 16, 248, 180, 103, 67, 190, 164, 62, 47, 208, 163, 138, 31, 61};
    int[] geheim2 = {50, 13, 240, 191, 100, 38, 181, 214, 36, 54, 208, 166, 134, 109, 79};
    XorVerfahren xor = new XorVerfahren();

    int[] klar1 = xor.alsZahlen("TREFFEN IM PARK");
    // Ergänze hier deine Rechnung.
}
```

```java XorVerfahren.java
/**
 * Verknüpft Zahlen von 0 bis 255 mit XOR. In Java heißt der Operator ^.
 */
public class XorVerfahren {

    /**
     * Verknüpft zwei gleich lange Felder Stelle für Stelle mit XOR.
     */
    public int[] verknuepfe(int[] pErstes, int[] pZweites) {
        return new int[pErstes.length]; // ersetze diese Zeile
    }

    public int[] alsZahlen(String pText) {
        int[] zahlen = new int[pText.length()];
        for (int i = 0; i < zahlen.length; i++) {
            zahlen[i] = pText.charAt(i);
        }
        return zahlen;
    }

    public String alsText(int[] pZahlen) {
        String text = "";
        for (int zahl : pZahlen) {
            text = text + (char) zahl;
        }
        return text;
    }
}
```

```java XorTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class XorTest {

    @Test
    void testVerknuepfen() {
        int[] ergebnis = new XorVerfahren().verknuepfe(new int[] {72, 97}, new int[] {79, 10});
        assertEquals(7, ergebnis[0], "72 XOR 79 ist 7.");
        assertEquals(107, ergebnis[1], "97 XOR 10 ist 107.");
    }

    @Test
    void testZweimalHebtSichAuf() {
        XorVerfahren xor = new XorVerfahren();
        int[] schluessel = {200, 3, 77};
        int[] geheim = xor.verknuepfe(xor.alsZahlen("ABC"), schluessel);
        assertEquals("ABC", xor.alsText(xor.verknuepfe(geheim, schluessel)), "Zweimal derselbe Schlüssel ergibt den Klartext.");
    }
}
```

:::

::::collapsible{title="Tipp: Den Schlüssel zurückrechnen"}

Klartext XOR Schlüssel ergibt den Geheimtext. Was ergibt dann Klartext XOR Geheimtext?

::::

:::protect{password="krypto-2-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Schlüssel kippt in beiden Texten dieselben Bits und hebt sich dadurch auf. Übrig bleibt Klartext 1 XOR Klartext 2, ganz ohne Schlüssel.

b)

```java
public int[] verknuepfe(int[] pErstes, int[] pZweites) {
    int[] ergebnis = new int[pErstes.length];
    for (int i = 0; i < ergebnis.length; i++) {
        ergebnis[i] = pErstes[i] ^ pZweites[i];
    }
    return ergebnis;
}
```

```java
int[] schluessel = xor.verknuepfe(geheim1, klar1);
IO.println(xor.alsText(xor.verknuepfe(geheim2, schluessel)));
```

Die zweite Nachricht lautet `KOMME ERST UM 9`.

c) Eve sieht sofort, an welchen Stellen beide Nachrichten dasselbe Zeichen haben: Dort ist das Ergebnis 0. Außerdem kann sie wahrscheinliche Wörter ausprobieren. Passt ein geratenes Wort im ersten Text, entsteht im zweiten an derselben Stelle lesbarer Text.

:::

---

## Selbsttest

::::multievent

**1. Was ist das Kennzeichen eines symmetrischen Verfahrens?**

{r1{Klartext und Geheimtext sind gleich lang.}}

{r1{!Zum Ver- und Entschlüsseln dient derselbe geheime Schlüssel.}}

{r1{Der Schlüssel darf öffentlich sein.}}

{h{Denk an den Haustürschlüssel.}}
{H{Richtig.}}

**2. Berechne 1010 XOR 0110.**

{r2{!1100}}

{r2{1110}}

{r2{0010}}

{h{Gleiche Bits ergeben 0, verschiedene 1.}}
{H{Richtig.}}

**3. Welche Bedingungen muss ein Einmalschlüssel erfüllen? Wähle alle zutreffenden aus.**

{c1{!mindestens so lang wie die Nachricht}}

{c1{!zufällig}}

{c1{!nur einmal benutzt}}

{c1{leicht zu merken}}

{h{Ein Schlüssel, den man sich leicht merkt, ist selten zufällig.}}
{H{Richtig. Außerdem muss er natürlich geheim bleiben.}}

**4. Warum werden Filme nicht mit Einmalschlüsseln verschickt?**

{r4{Weil XOR zu langsam ist.}}

{r4{!Weil ein ebenso langer Schlüssel vorher sicher übergeben werden müsste.}}

{r4{Weil das Verfahren unsicher ist.}}

{h{Wie groß wäre der Schlüssel?}}
{H{Richtig.}}

**5. Ein Schlüssel wird um ein Bit länger. Wie verändert sich die Zahl der möglichen Schlüssel?**

{r5{Sie wächst um 1.}}

{r5{!Sie verdoppelt sich.}}

{r5{Sie bleibt gleich.}}

{h{Jeder alte Schlüssel lässt sich mit 0 oder mit 1 fortsetzen.}}
{H{Richtig.}}

**6. Eine Nachricht ist verschlüsselt, wird aber unterwegs unbemerkt verändert. Welches Schutzziel ist verletzt?**

{r6{Vertraulichkeit}}

{r6{!Integrität}}

{r6{Verfügbarkeit}}

{h{Niemand hat mitgelesen, und die Nachricht kam an.}}
{H{Richtig. Dagegen hilft authentifizierte Verschlüsselung.}}

::::
