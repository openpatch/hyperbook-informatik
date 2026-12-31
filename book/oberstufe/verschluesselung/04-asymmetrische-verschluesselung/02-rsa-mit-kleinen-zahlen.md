---
title: RSA mit kleinen Zahlen (freiwillig)
index: 2
lang: de
permaid: krypto-rsa
---

# RSA mit kleinen Zahlen

:::alert{info}
**Freiwillige Vertiefung.** Diese Lektion wird später nicht vorausgesetzt. Sie ist für dich, wenn du wissen willst, *wie* ein Schlüsselpaar überhaupt funktionieren kann.
:::

Wie kann ein Schlüssel nur zuschließen, aber nicht aufschließen? RSA, benannt nach Rivest, Shamir und Adleman, nutzt dafür Primzahlen: Zwei Primzahlen zu multiplizieren ist leicht. Das Ergebnis wieder zu zerlegen, ist bei sehr großen Zahlen nach heutigem Wissen praktisch unmöglich.

## Ein Schlüsselpaar bauen

:::snippet{#beispiel}
| Schritt | Rechnung |
| --- | --- |
| 1. Zwei Primzahlen geheim wählen | p = 3, q = 11 |
| 2. Multiplizieren | n = 3 · 11 = 33 |
| 3. Hilfszahl berechnen (geheim) | m = (3 − 1) · (11 − 1) = 20 |
| 4. Eine Zahl e wählen, die mit m keinen gemeinsamen Teiler außer 1 hat | e = 3 |
| 5. Eine Zahl d suchen, sodass e · d beim Teilen durch m den Rest 1 lässt | d = 7, denn 3 · 7 = 21 = 1 · 20 + 1 |

**Öffentlicher Schlüssel:** n = 33 und e = 3. **Privater Schlüssel:** n = 33 und d = 7.

Verschlüsselt werden Zahlen k, die kleiner als n sind:

- Verschlüsseln: g = k^e mod n. Aus 4 wird 4^3 mod 33 = 64 mod 33 = **31**.
- Entschlüsseln: k = g^d mod n. Aus 31 wird 31^7 mod 33 = **4**.
:::

:::codebude{id="krypto-rsa-rechnen" height="520px" dock="Java: RSA"}

```java Main.java
void main() {
    RsaSpielzeug rsa = new RsaSpielzeug();
    long geheim = rsa.potenzRest(4, 3, 33);
    IO.println("Geheimtext: " + geheim);
    IO.println("Klartext: " + rsa.potenzRest(geheim, 7, 33));
}
```

```java RsaSpielzeug.java
/**
 * RSA mit kleinen Zahlen. Nur zum Lernen, nicht sicher!
 */
public class RsaSpielzeug {

    /**
     * Berechnet pBasis hoch pExponent und davon den Rest beim Teilen durch pModul.
     */
    public long potenzRest(long pBasis, long pExponent, long pModul) {
        long ergebnis = 1;
        for (long i = 0; i < pExponent; i++) {
            ergebnis = ergebnis * pBasis % pModul;
        }
        return ergebnis;
    }

    /**
     * Sucht den privaten Exponenten d, sodass pE * d beim Teilen
     * durch (pP - 1) * (pQ - 1) den Rest 1 lässt.
     */
    public long findePrivaten(long pE, long pP, long pQ) {
        return 0; // ersetze diese Zeile
    }
}
```

```java RsaTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class RsaTest {

    @Test
    void testBeispiel() {
        assertEquals(7L, new RsaSpielzeug().findePrivaten(3, 3, 11), "Das Beispiel aus dem Text.");
    }

    @Test
    void testGroesser() {
        assertEquals(27L, new RsaSpielzeug().findePrivaten(3, 5, 11), "3 mal 27 ist 81, also 2 mal 40 plus 1.");
    }
}
```

:::

:::snippet{#aufgabe}
**Basisaufgabe: Mit dem Beispiel rechnen**

Benutze n = 33, e = 3 und d = 7.

a) Verschlüssele die Zahl 2 im Kopf.

b) Entschlüssele dein Ergebnis mit dem Programm.

c) Was passiert mit den Zahlen 0 und 1? Warum ist das ein Problem?
:::

::::collapsible{title="Tipp zu a)"}

2^3 = 8, und 8 ist schon kleiner als 33.

::::

:::protect{password="krypto-4-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 2^3 mod 33 = 8.

b) `rsa.potenzRest(8, 7, 33)` liefert 2.

c) 0 bleibt 0 und 1 bleibt 1. Manche Nachrichten werden also gar nicht verändert. Echte Verfahren ergänzen deshalb vor dem Verschlüsseln Zufallswerte.

:::

:::snippet{#aufgabe}
**Standardaufgabe: Ein eigenes Schlüsselpaar**

Wähle p = 5, q = 11 und e = 3.

a) Berechne n und die Hilfszahl m.

b) Vervollständige `findePrivaten`, sodass die Tests bestehen. Wie lautet d?

c) Verschlüssele die 9 und entschlüssele das Ergebnis wieder.
:::

::::collapsible{title="Tipp zu b)"}

Teste d = 1, 2, 3 und so weiter, bis `pE * d % m` den Wert 1 hat.

::::

:::protect{password="krypto-4-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) n = 55, m = 4 · 10 = 40.

b) d = 27.

```java
public long findePrivaten(long pE, long pP, long pQ) {
    long m = (pP - 1) * (pQ - 1);
    for (long d = 1; d < m; d++) {
        if (pE * d % m == 1) {
            return d;
        }
    }
    return -1; // e ist ungeeignet
}
```

c) 9^3 mod 55 = 729 mod 55 = 14. Zurück: 14^27 mod 55 = 9.

:::

:::snippet{#challenge}
**Knobelaufgabe: RSA angreifen**

Bobs öffentlicher Schlüssel ist n = 3233 und e = 17. Du fängst die Zahlen 3123, 2310 und 2159 ab. Jede ist der verschlüsselte Zeichencode eines Großbuchstabens (A = 65, B = 66 und so weiter).

a) Finde die Nachricht, indem du n in Primzahlen zerlegst.

b) Finde sie ein zweites Mal, **ohne** n zu zerlegen und ohne d zu berechnen.

c) Welche der beiden Schwächen verschwindet mit einem riesigen n, welche nicht?
:::

::::collapsible{title="Tipp zu b)"}

Den öffentlichen Schlüssel kennst du. Wie viele Großbuchstaben gibt es?

::::

:::protect{password="krypto-4-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 3233 = 53 · 61. Damit ist m = 52 · 60 = 3120 und d = 2753. Entschlüsselt ergeben sich 77, 85 und 84, also `MUT`.

b) Verschlüssele alle 26 Buchstaben mit dem öffentlichen Schlüssel und vergleiche die Ergebnisse mit den abgefangenen Zahlen:

```java
void main() {
    RsaSpielzeug rsa = new RsaSpielzeug();
    long[] geheim = {3123, 2310, 2159};
    for (long zahl : geheim) {
        for (char zeichen = 'A'; zeichen <= 'Z'; zeichen++) {
            if (rsa.potenzRest(zeichen, 17, 3233) == zahl) {
                IO.print(zeichen);
            }
        }
    }
    IO.println();
}
```

c) Mit einem sehr großen n lässt sich die Zahl nicht mehr zerlegen, Angriff a) scheitert. Angriff b) klappt weiterhin, solange nur wenige verschiedene Nachrichten möglich sind. Dagegen helfen Zufallswerte, die vor dem Verschlüsseln ergänzt werden. Genau solche Einzelheiten nehmen dir geprüfte Bibliotheken ab.

:::

:::snippet{#brain}
Ein ausreichend großer **Quantencomputer** könnte RSA und den Schlüsselaustausch nach Diffie und Hellman brechen. Solche Geräte gibt es bisher nicht. Trotzdem werden schon neue Verfahren eingeführt, die auch dagegen schützen sollen. Der Grund: Wer Daten heute aufzeichnet, könnte sie später entschlüsseln.
:::

---

## Selbsttest

::::multievent

**1. Worauf beruht die Sicherheit von RSA?**

{r1{Multiplizieren großer Zahlen ist schwer.}}

{r1{!Das Zerlegen sehr großer Zahlen in Primzahlen ist praktisch nicht machbar.}}

{r1{Niemand kennt das Verfahren.}}

{h{Welcher Weg ist leicht, welcher schwer?}}
{H{Richtig.}}

**2. Welche Zahlen gehören zum öffentlichen Schlüssel?**

{r2{p und q}}

{r2{n und d}}

{r2{!n und e}}

{h{Mit diesen Zahlen verschlüsseln die anderen.}}
{H{Richtig.}}

**3. Berechne 3^3 mod 33.**

{z{27}}

{h{3 mal 3 mal 3 ist kleiner als 33.}}
{H{Richtig.}}

**4. Es gilt p = 3 und q = 7. Wie groß ist die Hilfszahl m?**

{z{12}}

{h{Rechne 2 mal 6.}}
{H{Richtig.}}

**5. Warum ergänzen echte Verfahren Zufallswerte vor dem Verschlüsseln?**

{r5{Damit der Geheimtext kürzer wird.}}

{r5{!Damit Eve nicht einfach vermutete Nachrichten selbst verschlüsseln und vergleichen kann.}}

{r5{Damit der private Schlüssel nicht gebraucht wird.}}

{h{Denk an die zweite Lösung der Knobelaufgabe.}}
{H{Richtig.}}

::::
