---
name: Geheime Nachrichten
index: 1
lang: de
permaid: krypto-geheime-nachrichten
scripts:
  - /wc/krypto-werkbank.js
---

# Geheime Nachrichten

## Worum geht es hier?

Auf dem Tisch liegt ein Zettel: `WUHIIHQ XP DFKW`. Er war für jemand anderen bestimmt. Kannst du ihn trotzdem lesen?

In diesem Kapitel wechselst du die Seiten: Erst verschlüsselst du, dann greifst du an.

## Hier lernst du …

- was Klartext, Schlüssel und Geheimtext sind
- wie das Caesar-Verfahren und der Buchstabentausch arbeiten
- zwei Angriffe: alle Schlüssel durchprobieren und Häufigkeiten zählen
- warum ein Verfahren nie allein deshalb sicher ist, weil es geheim gehalten wird

## Vom Klartext zum Geheimtext

:::snippet{#definition}
- Der :t[Klartext]{#klartext} ist die lesbare Nachricht.
- **Verschlüsseln** macht daraus mit einem :t[Schlüssel]{#schluessel-kryptologie} einen :t[Geheimtext]{#geheimtext}.
- **Entschlüsseln** macht aus dem Geheimtext mit dem passenden Schlüssel wieder den Klartext.
- Ein **Angriff** versucht, den Klartext oder den Schlüssel ohne Erlaubnis herauszufinden.
:::

Beim **Caesar-Verfahren** ist der Schlüssel eine Zahl. Jeder Buchstabe rückt um diese Zahl im Alphabet weiter. Nach Z geht es wieder bei A los.

:::snippet{#aufgabe}
**Erst vorhersagen:** Was wird mit dem Schlüssel 3 aus dem Wort `ZEBRA`? Prüfe deine Vermutung danach in der Werkbank.
:::

<krypto-werkbank id="krypto-geheime-nachrichten-caesar" verfahren="caesar" text="TREFFEN UM ACHT" schluessel="3" titel="Werkbank: Caesar" werkzeuge=""></krypto-werkbank>

## Angriff 1: alle Schlüssel durchprobieren

:::snippet{#aufgabe}
**Basisaufgabe: Den Zettel knacken**

Du fängst diesen Geheimtext ab. Du weißt nur, dass er mit Caesar verschlüsselt wurde.

a) Wie viele Schlüssel musst du höchstens ausprobieren, wenn der Schlüssel 0 nichts verändert?

b) Finde den Klartext und den Schlüssel.

c) Woran hast du erkannt, dass du den richtigen Schlüssel hast?
:::

<krypto-werkbank id="krypto-geheime-nachrichten-basis" verfahren="caesar" richtung="entschluesseln" text="OPC DNSLEK WTPRE FYEPC OPC LWEPY PTNSP" schluessel="0" titel="Basisaufgabe: abgefangener Geheimtext" werkzeuge="durchprobieren"></krypto-werkbank>

::::collapsible{title="Tipp 1: Wo fange ich an?"}

Öffne unter der Werkbank „Alle Schlüssel durchprobieren“. Überfliege die Zeilen, statt jede genau zu lesen.

::::

::::collapsible{title="Tipp 2: Worauf achte ich?"}

Das erste Wort hat drei Buchstaben und kommt zweimal vor. In welcher Zeile steht dort ein bekanntes deutsches Wort?

::::

:::protect{password="krypto-1-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) 25 Schlüssel, denn eine Verschiebung um 26 ist wieder dasselbe wie 0.

b) Der Schlüssel ist 11, der Klartext lautet `DER SCHATZ LIEGT UNTER DER ALTEN EICHE`.

c) Nur eine Zeile ergibt sinnvolle deutsche Wörter. Bei einem Text dieser Länge ist es praktisch ausgeschlossen, dass ein falscher Schlüssel zufällig ebenfalls einen sinnvollen Satz liefert.

:::

:::snippet{#definition}
Alle möglichen Schlüssel der Reihe nach zu testen, heißt **vollständige Suche** (englisch *brute force*). Dagegen hilft nur eine sehr große Zahl möglicher Schlüssel.
:::

## Mehr Schlüssel, mehr Sicherheit?

Beim **Buchstabentausch** wird das Alphabet nicht verschoben, sondern beliebig durcheinandergewürfelt. Für A gibt es 26 mögliche Partner, für B noch 25 und so weiter. Das ergibt rund 400 Quadrillionen Schlüssel, eine Zahl mit 27 Stellen. Durchprobieren kannst du vergessen.

:::snippet{#aufgabe}
**Erst vermuten:** Ist der Buchstabentausch damit sicher? Überlege, was in einem deutschen Text auffällt und beim Tauschen **nicht** verschwindet. Notiere deine Vermutung.
:::

::textinput{id="krypto-geheime-nachrichten-vermutung" placeholder="Auffällig bleibt …" height="100px"}

## Angriff 2: Häufigkeiten zählen

:::snippet{#merken}
Im Deutschen ist **E** mit Abstand der häufigste Buchstabe, etwa jeder sechste. Danach folgen **N**, **I**, **S**, **R**, **A** und **T**.

Wird jedes E durch denselben anderen Buchstaben ersetzt, ist dieser im Geheimtext genauso häufig. Diese Untersuchung heißt :t[Häufigkeitsanalyse]{#haeufigkeitsanalyse}.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Den Buchstabentausch knacken**

Der folgende deutsche Text wurde mit einem Buchstabentausch verschlüsselt.

a) Öffne „Häufigkeiten im Geheimtext“. Welche Buchstaben stehen vermutlich für E und N? Trage sie in die Tabelle ein.

b) Suche kurze Wörter und ergänze weitere Buchstaben, bis du den Text lesen kannst.

c) Warum hat die riesige Zahl an Schlüsseln hier nichts genützt?
:::

<krypto-werkbank id="krypto-geheime-nachrichten-standard" verfahren="mono" richtung="entschluesseln" text="NYB FBRBYSMGRAYOE MCR CLO NBK BAMEBK WHYGJ MBRA MYGRBA CLM. KYBSCKN JCKK CHHB MGRHLBMMBH NLAGRZATWYBABK, NBKK NCXTK FYWE BM XYBH PL XYBHB. EATEPNBS YME NBA EBVE KCGR JLAPBA PBYE FBHBMBK. BYKYFB WLGRMECWBK JTSSBK KCBSHYGR YK DBNBS NBLEMGRBK EBVE WBMTKNBAM TOE XTA. QBA NYBMB WLGRMECWBK OYKNBE, RCE MGRTK NBK CKOCKF. NCKCGR RBHOBK JLAPB QTBAEBA QBYEBA. CS BKNB BAFBWBK MYGR NYB HBEPEBK WLGRMECWBK OCME XTK MBHWME." titel="Standardaufgabe: Buchstabentausch"></krypto-werkbank>

::::collapsible{title="Tipp 1: Die häufigsten zwei"}

Der häufigste Buchstabe im Geheimtext ist B, der zweithäufigste K. Das passt gut zu E und N.

::::

::::collapsible{title="Tipp 2: Kurze Wörter"}

Der Text beginnt mit `NYB`, also mit einem Wort aus drei Buchstaben, das auf E endet. Später steht `NBK`, also ? E N. Welche kurzen Wörter beginnen mit demselben Buchstaben und passen zu beiden Mustern?

::::

::::collapsible{title="Tipp 3: Ein Gerüst"}

Aus `NYB` = DIE und `NBK` = DEN folgen N → D und Y → I. Danach verrät `NBA` (D E ?) das R. Jetzt lohnt sich `BYKYFB` am Satzanfang.

::::

:::protect{password="krypto-1-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) B steht für E (62-mal, 18 %), K für N (32-mal, 9 %).

b) Der Klartext:

> DIE GEHEIMSCHRIFT SAH AUF DEN ERSTEN BLICK SEHR SICHER AUS. NIEMAND KANN ALLE SCHLUESSEL DURCHPROBIEREN, DENN DAVON GIBT ES VIEL ZU VIELE. TROTZDEM IST DER TEXT NACH KURZER ZEIT GELESEN. EINIGE BUCHSTABEN KOMMEN NAEMLICH IN JEDEM DEUTSCHEN TEXT BESONDERS OFT VOR. WER DIESE BUCHSTABEN FINDET, HAT SCHON DEN ANFANG. DANACH HELFEN KURZE WOERTER WEITER. AM ENDE ERGEBEN SICH DIE LETZTEN BUCHSTABEN FAST VON SELBST.

c) Der Angriff probiert gar keine Schlüssel aus. Er nutzt aus, dass gleiche Buchstaben immer gleich verschlüsselt werden und das Muster der Sprache dadurch erhalten bleibt. **Viele mögliche Schlüssel sind nötig, aber nicht genug.**

:::

## Darf der Angreifer das Verfahren kennen?

Du könntest hoffen, dass niemand errät, *wie* du verschlüsselst. Darauf verlässt sich in der Praxis niemand mehr: Programme lassen sich untersuchen, Geräte zerlegen, und Menschen plaudern.

:::snippet{#merken}
**Das :t[Kerckhoffs-Prinzip]{#kerckhoffs-prinzip}:** Ein Verfahren muss auch dann sicher sein, wenn alles darüber bekannt ist außer dem Schlüssel.

Gute Verfahren sind deshalb **öffentlich beschrieben**. So können viele Fachleute nach Schwächen suchen, bevor Angreifer sie finden.
:::

:::snippet{#challenge}
**Knobelaufgabe: Der automatische Knacker**

Schreibe eine Methode, die den Schlüssel eines Caesar-Geheimtextes **ohne Durchprobieren** findet. Nimm an, dass E der häufigste Buchstabe im Klartext ist.

Erfinde danach einen sinnvollen deutschen Satz, bei dem deine Methode scheitert. Warum passiert das bei kurzen Texten öfter?
:::

:::codebude{id="krypto-geheime-nachrichten-knacker" height="560px" dock="Java: Knacker"}

```java Main.java
void main() {
    CaesarKnacker knacker = new CaesarKnacker();
    String geheimtext = "OPC DNSLEK WTPRE FYEPC OPC LWEPY PTNSP";
    int schluessel = knacker.findeSchluessel(geheimtext);
    IO.println("Schlüssel: " + schluessel);
    IO.println(knacker.entschluessele(geheimtext, schluessel));
}
```

```java CaesarKnacker.java
/**
 * Knackt Caesar-Geheimtexte mit einer Häufigkeitsanalyse.
 */
public class CaesarKnacker {

    /**
     * Liefert den Schlüssel, bei dem der häufigste Buchstabe für E steht.
     */
    public int findeSchluessel(String pGeheimtext) {
        return 0; // ersetze diese Zeile
    }

    /**
     * Entschlüsselt einen Text aus Großbuchstaben. Andere Zeichen bleiben stehen.
     */
    public String entschluessele(String pGeheimtext, int pSchluessel) {
        String klartext = "";
        for (int i = 0; i < pGeheimtext.length(); i++) {
            char zeichen = pGeheimtext.charAt(i);
            if (zeichen >= 'A' && zeichen <= 'Z') {
                int platz = (zeichen - 'A' - pSchluessel + 26) % 26;
                zeichen = (char) ('A' + platz);
            }
            klartext = klartext + zeichen;
        }
        return klartext;
    }
}
```

```java KnackerTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class KnackerTest {

    @Test
    void testSchatz() {
        assertEquals(11, new CaesarKnacker().findeSchluessel("OPC DNSLEK WTPRE FYEPC OPC LWEPY PTNSP"), "Der Schatz hat den Schlüssel 11.");
    }

    @Test
    void testUeberlauf() {
        assertEquals(24, new CaesarKnacker().findeSchluessel("CCC"), "C ist E, um 24 verschoben.");
    }
}
```

:::

::::collapsible{title="Tipp 1: Zählen"}

Lege ein Feld mit 26 Zahlen an. Der Ausdruck `zeichen - 'A'` liefert für A die 0, für B die 1 und so weiter.

::::

::::collapsible{title="Tipp 2: Vom Buchstaben zum Schlüssel"}

E hat den Platz 4. Steht der häufigste Buchstabe auf dem Platz `p`, dann wurde um `p - 4` verschoben. Was tust du, wenn das negativ ist?

::::

:::protect{password="krypto-1-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

```java
public int findeSchluessel(String pGeheimtext) {
    int[] anzahl = new int[26];
    for (int i = 0; i < pGeheimtext.length(); i++) {
        char zeichen = pGeheimtext.charAt(i);
        if (zeichen >= 'A' && zeichen <= 'Z') {
            anzahl[zeichen - 'A']++;
        }
    }
    int haeufigster = 0;
    for (int i = 1; i < anzahl.length; i++) {
        if (anzahl[i] > anzahl[haeufigster]) {
            haeufigster = i;
        }
    }
    return (haeufigster - 4 + 26) % 26;
}
```

Die Methode scheitert zum Beispiel bei `ANNA KAM NACH KANADA`: Dort ist A der häufigste Buchstabe. Je kürzer ein Text ist, desto stärker weicht er zufällig von der typischen Verteilung ab. Du könntest nachbessern, indem du nicht nur E, sondern die gesamte Verteilung vergleichst.

:::

---

## Selbsttest

::::multievent

**1. Wie heißt die lesbare Nachricht vor dem Verschlüsseln?**

{r1{Geheimtext}}

{r1{!Klartext}}

{r1{Schlüssel}}

{h{Sie ist für alle klar lesbar.}}
{H{Richtig.}}

**2. Der Schlüssel beim Caesar-Verfahren ist 2. Was wird aus dem Wort YAK?**

{r2{!ACM}}

{r2{WYI}}

{r2{ZBL}}

{h{Nach Z geht es wieder bei A los.}}
{H{Richtig. Aus Y wird A, aus A wird C, aus K wird M.}}

**3. Wie viele Caesar-Schlüssel verändern den Text?**

{z{25}}

{h{Es gibt 26 Verschiebungen. Eine davon bewirkt nichts.}}
{H{Richtig.}}

**4. Warum lässt sich der Buchstabentausch trotz riesiger Schlüsselzahl knacken?**

{r4{Weil Computer alle Schlüssel in Sekunden durchprobieren.}}

{r4{!Weil gleiche Buchstaben immer gleich ersetzt werden und die Häufigkeiten erhalten bleiben.}}

{r4{Weil der Schlüssel im Geheimtext steht.}}

{h{Denk an den häufigsten Buchstaben im Geheimtext.}}
{H{Richtig.}}

**5. Was besagt das Kerckhoffs-Prinzip?**

{r5{Das Verfahren muss geheim bleiben.}}

{r5{!Nur der Schlüssel muss geheim bleiben, nicht das Verfahren.}}

{r5{Der Schlüssel darf veröffentlicht werden.}}

{h{Was darf ein Angreifer wissen, ohne dass die Nachricht in Gefahr ist?}}
{H{Richtig. Gute Verfahren sind öffentlich beschrieben.}}

**6. Welche Aussagen stimmen? Wähle alle zutreffenden aus.**

{c1{!Ein Verfahren mit wenigen Schlüsseln ist immer unsicher.}}

{c1{Ein Verfahren mit sehr vielen Schlüsseln ist immer sicher.}}

{c1{!Eine Häufigkeitsanalyse gelingt bei langen Texten leichter als bei kurzen.}}

{h{Vergleiche Caesar und Buchstabentausch.}}
{H{Richtig. Viele Schlüssel sind nötig, aber sie genügen nicht.}}

::::
