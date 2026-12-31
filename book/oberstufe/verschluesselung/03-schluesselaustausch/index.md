---
name: Schlüsselaustausch
index: 3
lang: de
permaid: krypto-schluesselaustausch
scripts:
  - /wc/krypto-schluesseltausch.js
---

# Schlüsselaustausch

## Worum geht es hier?

Alice in Düsseldorf und Bob in Brasilien wollen sich verschlüsselt schreiben. Sie sind sich nie begegnet. Woher bekommt Bob den Schlüssel, wenn Eve jede Leitung zwischen den beiden abhört?

## Für dieses Kapitel musst du …

- wissen, was eine symmetrische Verschlüsselung ist ([Kapitel 2](../02-symmetrische-verschluesselung))

## Hier lernst du …

- warum das Verteilen der Schlüssel das eigentliche Problem ist
- wie zwei Menschen vor aller Augen ein gemeinsames Geheimnis vereinbaren
- wovor das schützt und wovor nicht

## Das Schlüsselproblem

:::snippet{#aufgabe}
Spiele den naheliegenden Weg durch. Sage bei jeder Frage zuerst voraus, was Eve sieht.
:::

<krypto-schluesseltausch id="krypto-schluesselaustausch-problem" szenario="symmetrisch" titel="Alice schickt den Schlüssel einfach mit"></krypto-schluesseltausch>

Es gibt noch ein zweites Problem. Wenn alle mit allen vertraulich schreiben wollen, braucht jedes **Paar** einen eigenen Schlüssel.

:::snippet{#aufgabe}
**Basisaufgabe: Schlüssel zählen**

a) Vier Personen A, B, C und D wollen paarweise vertraulich schreiben. Zeichne die vier als Punkte und verbinde jedes Paar. Wie viele Schlüssel sind nötig?

b) Wie viele Schlüssel braucht ein Kurs mit 30 Personen?

c) Der Kurs schlägt vor: „Wir nehmen einfach alle denselben Schlüssel.“ Was spricht dagegen?
:::

::::collapsible{title="Tipp 1: Von einer Person aus gedacht"}

Bei 30 Personen braucht jede Person einen Schlüssel für jede andere. Wie viele sind das je Person?

::::

::::collapsible{title="Tipp 2: Doppelt gezählt"}

Der Schlüssel zwischen A und B ist derselbe wie der zwischen B und A. Was musst du deshalb am Ende tun?

::::

:::protect{password="krypto-3-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 6 Schlüssel: AB, AC, AD, BC, BD, CD.

b) Jede der 30 Personen braucht 29 Schlüssel. Jeder Schlüssel wird dabei doppelt gezählt: 30 · 29 : 2 = **435**.

c) Dann kann jede Person alles mitlesen, auch Nachrichten zwischen zwei anderen. Und wenn eine einzige Person den Schlüssel verliert, sind alle Nachrichten betroffen.

:::

## Ein Geheimnis vor aller Augen

1976 veröffentlichten Whitfield Diffie und Martin Hellman eine Lösung. Beide Seiten schicken sich etwas zu, das Eve ruhig sehen darf. Am Ende haben trotzdem nur Alice und Bob denselben Schlüssel.

Das Farbmodell zeigt die Idee. Es nimmt an, dass sich Farben leicht mischen, aber nicht wieder trennen lassen.

<krypto-schluesseltausch id="krypto-schluesselaustausch-farben" szenario="farben" titel="Der Austausch mit Farben"></krypto-schluesseltausch>

:::snippet{#definition}
Beim :t[Schlüsselaustausch]{#schluesselaustausch} nach **Diffie und Hellman** vereinbaren zwei Seiten über eine abgehörte Leitung einen gemeinsamen geheimen Schlüssel. Der Schlüssel selbst wird dabei **nie verschickt**.

Möglich macht das eine **Einwegfunktion**: Der Hinweg ist leicht zu berechnen, der Rückweg praktisch nicht.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Den Austausch erklären**

a) Übertrage die Tabelle in dein Heft und fülle sie aus: Wer kennt am Ende was?

| | Gelb | Alices Farbe | Bobs Farbe | die beiden Mischungen | gemeinsame Farbe |
| --- | --- | --- | --- | --- | --- |
| Alice | | | | | |
| Bob | | | | | |
| Eve | | | | | |

b) Erkläre einer Person ohne Informatikkurs in höchstens fünf Sätzen, warum Eve den Schlüssel nicht bekommt.

c) Eve hört nicht nur zu, sondern kann Nachrichten **austauschen**. Funktioniert das Verfahren dann noch? Formuliere eine Vermutung.
:::

::textinput{id="krypto-schluesselaustausch-erklaerung" placeholder="Stell dir vor, du mischst Farben …" height="150px"}

::::collapsible{title="Tipp zu a)"}

Bekommt Bob jemals Alices reine Farbe zu sehen? Gehe die Schritte noch einmal durch und achte darauf, was über die Leitung geht.

::::

::::collapsible{title="Tipp zu c)"}

Woher weiß Alice, dass die Mischung, die bei ihr ankommt, wirklich von Bob ist?

::::

:::protect{password="krypto-3-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| | Gelb | Alices Farbe | Bobs Farbe | die beiden Mischungen | gemeinsame Farbe |
| --- | --- | --- | --- | --- | --- |
| Alice | ja | ja | nein | ja | ja |
| Bob | ja | nein | ja | ja | ja |
| Eve | ja | nein | nein | ja | nein |

b) Zum Beispiel: „Alice und Bob mischen beide eine öffentliche Farbe mit ihrer eigenen geheimen Farbe. Diese Mischungen tauschen sie aus, und Eve sieht sie auch. Jeder gibt dann seine geheime Farbe zur Mischung des anderen. Beide haben jetzt dieselben drei Farben im Topf. Eve kann eine Mischung nicht wieder trennen und kommt deshalb nicht an die geheimen Farben.“

c) Nein. Eve könnte Alices Mischung abfangen und stattdessen eine eigene schicken. Sie hätte dann mit Alice einen gemeinsamen Schlüssel und mit Bob einen anderen. Der Austausch schützt gegen **Mithören**, aber nicht gegen **Eingreifen**. Die Lösung dafür kommt in [Lektion 5.2](../05-beides-kombiniert/02-wem-gehoert-der-schluessel).

:::

## Mit Zahlen statt Farben

Dieser Abschnitt ist eine **Vertiefung**. Computer mischen keine Farben, sie rechnen mit Potenzen und Resten. `mod` liefert den Rest beim Teilen: 16 mod 11 = 5.

<krypto-schluesseltausch id="krypto-schluesselaustausch-zahlen" szenario="zahlen" titel="Der Austausch mit kleinen Zahlen"></krypto-schluesseltausch>

| Farbmodell | Rechnung |
| --- | --- |
| öffentliches Gelb | öffentliche Zahlen g und p |
| geheime Farben | geheime Zahlen a und b |
| Mischungen | A = g^a mod p und B = g^b mod p |
| gemeinsame Farbe | B^a mod p = A^b mod p |

:::snippet{#challenge}
**Knobelaufgabe: Eves Rechner**

Eve hat p = 467, g = 2, A = 224 und B = 394 abgehört.

a) Vervollständige `findeGeheimzahl`. Die Methode soll alle Exponenten der Reihe nach testen.

b) Berechne damit den gemeinsamen Schlüssel von Alice und Bob.

c) Ein echtes p hat zum Beispiel 2048 Bit. Warum hilft Eve dann auch ein viel schnellerer Rechner nicht?

d) Ohne Programm: Auch zu **dritt** lässt sich ein gemeinsamer Schlüssel vereinbaren. Entwirf mit dem Farbmodell einen Ablauf für Alice, Bob und Carla.
:::

:::codebude{id="krypto-schluesselaustausch-eve" height="560px" dock="Java: Eve"}

```java Main.java
void main() {
    Eve eve = new Eve();
    int a = eve.findeGeheimzahl(2, 467, 224);
    IO.println("Alices geheime Zahl: " + a);
    // Berechne hier den gemeinsamen Schlüssel.
}
```

```java Eve.java
public class Eve {

    /**
     * Berechnet pBasis hoch pExponent und davon den Rest beim Teilen durch pModul.
     */
    public int potenzRest(int pBasis, int pExponent, int pModul) {
        int ergebnis = 1;
        for (int i = 0; i < pExponent; i++) {
            ergebnis = ergebnis * pBasis % pModul;
        }
        return ergebnis;
    }

    /**
     * Sucht den kleinsten Exponenten ab 1, mit dem pErgebnis entsteht.
     * Liefert -1, wenn es keinen gibt.
     */
    public int findeGeheimzahl(int pBasis, int pModul, int pErgebnis) {
        return -1; // ersetze diese Zeile
    }
}
```

```java EveTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class EveTest {

    @Test
    void testKleineZahlen() {
        assertEquals(6, new Eve().findeGeheimzahl(5, 23, 8), "5 hoch 6 mod 23 ist 8.");
    }

    @Test
    void testAliceKnacken() {
        assertEquals(153, new Eve().findeGeheimzahl(2, 467, 224), "Alices Zahl ist 153.");
    }

    @Test
    void testKeineLoesung() {
        assertEquals(-1, new Eve().findeGeheimzahl(4, 7, 3), "Mit der Basis 4 kommt der Rest 3 nie vor.");
    }
}
```

:::

::::collapsible{title="Tipp zu a)"}

Spätestens nach `pModul - 1` Schritten wiederholen sich die Ergebnisse. Weiter musst du nicht suchen.

::::

::::collapsible{title="Tipp zu d)"}

Eine Mischung darf auch zweimal weitergereicht werden. Am Ende müssen in jedem Topf Gelb und alle drei geheimen Farben sein. Die letzte geheime Farbe gibt jede Person selbst dazu.

::::

:::protect{password="krypto-3-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

```java
public int findeGeheimzahl(int pBasis, int pModul, int pErgebnis) {
    for (int i = 1; i < pModul; i++) {
        if (potenzRest(pBasis, i, pModul) == pErgebnis) {
            return i;
        }
    }
    return -1;
}
```

b) `eve.potenzRest(394, a, 467)` liefert mit a = 153 den Schlüssel **137**.

c) Es gibt dann ungefähr 2^2048 mögliche Exponenten. Ein tausendmal schnellerer Rechner spart davon nur etwa 10 Bit. Auch geschicktere Verfahren als das Durchprobieren sind bei passend gewählten Zahlen dieser Größe nach heutigem Wissen nicht praktikabel.

d) Alle starten mit Gelb. Jede Person mischt ihre Farbe dazu und reicht den Topf weiter (Alice an Bob, Bob an Carla, Carla an Alice). Jede mischt in den erhaltenen Topf wieder die eigene Farbe und reicht ihn noch einmal weiter. Nun enthält jeder Topf Gelb und die zwei Farben der anderen. Zum Schluss gibt jede Person ihre eigene Farbe dazu und schickt nichts mehr weg.

:::

---

## Selbsttest

::::multievent

**1. Warum darf Alice den symmetrischen Schlüssel nicht einfach mitschicken?**

{r1{Weil Bob ihn dann nicht benutzen kann.}}

{r1{!Weil Eve ihn mitliest und dann alles entschlüsseln kann.}}

{r1{Weil Schlüssel zu groß für eine Nachricht sind.}}

{h{Wer hört auf der Leitung mit?}}
{H{Richtig.}}

**2. Zehn Personen wollen paarweise vertraulich schreiben. Wie viele symmetrische Schlüssel brauchen sie insgesamt?**

{z{45}}

{h{Rechne 10 mal 9 und bedenke, dass jeder Schlüssel doppelt gezählt wurde.}}
{H{Richtig.}}

**3. Was geht beim Schlüsselaustausch nach Diffie und Hellman nie über die Leitung?**

{r3{die öffentliche Farbe}}

{r3{die Mischungen}}

{r3{!der gemeinsame Schlüssel}}

{h{Er entsteht erst am Ende, auf beiden Seiten getrennt.}}
{H{Richtig.}}

**4. Was ist eine Einwegfunktion?**

{r4{!Der Hinweg ist leicht zu berechnen, der Rückweg praktisch nicht.}}

{r4{Eine Funktion, die nur einmal aufgerufen werden darf.}}

{r4{Eine Nachricht, auf die man nicht antworten kann.}}

{h{Denk an das Mischen und Trennen von Farben.}}
{H{Richtig.}}

**5. Wovor schützt der Schlüsselaustausch allein nicht?**

{r5{vor einer Person, die alles mithört}}

{r5{!vor einer Person, die Nachrichten abfängt und austauscht}}

{h{Alice weiß nicht, von wem die Mischung wirklich stammt.}}
{H{Richtig. Dafür muss zusätzlich die Echtheit geprüft werden.}}

::::
