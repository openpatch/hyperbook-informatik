---
title: NEA und DEA vergleichen
index: 2
lang: de
permaid: automaten-nea-dea
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
---

# NEA und DEA vergleichen

Ein NEA darf raten und mehrere Wege verfolgen. Kann er dadurch Sprachen erkennen, an denen jeder DEA scheitert?

<!-- KLP QPh, Formale Sprachen und Automaten: entwickeln endliche Automaten (M), bewerten endliche Automaten (A) -->

## Dieselbe Sprache, zwei Automaten

Beide Automaten akzeptieren genau die Wörter über {a, b}, die `abb` enthalten.

<automat-labor id="automaten-nea-dea-abb-nea" typ="nea" fest titel="Als NEA" alphabet="ab" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 ab z0; z0 a z1; z1 b z2; z2 b z3; z3 ab z3" nur="diagramm lauf" wort="aabb"></automat-labor>

<automat-labor id="automaten-nea-dea-abb-dea" typ="dea" fest titel="Als DEA" alphabet="ab" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 b z0; z0 a z1; z1 a z1; z1 b z2; z2 a z1; z2 b z3; z3 ab z3" nur="diagramm lauf" wort="aabb"></automat-labor>

:::snippet{#aufgabe}
Vergleiche die beiden Diagramme: Welche Pfeile hat der DEA zusätzlich? Welche Überlegung steckt in jedem dieser Pfeile? Beim NEA kann man sie sich sparen.
:::

::::collapsible{title="Auflösung"}

Der DEA hat zusätzlich die Schleife an z₁ mit `a` und den Pfeil von z₂ zurück zu z₁ mit `a`. Dahinter steckt die Frage: „Der Versuch ist gescheitert. Wie viel von `abb` passt trotzdem noch?“ Beim NEA beginnt bei jedem `a` automatisch ein neuer Versuch, während der alte einfach endet.
::::

:::snippet{#satz}
Zu jedem NEA gibt es einen DEA, der dieselbe Sprache akzeptiert. NEA und DEA akzeptieren also genau dieselben Sprachen, die **regulären** Sprachen.
:::

**Warum das stimmt:** Beim Lesen verfolgt das Labor die **Menge der möglichen Zustände**. Ein NEA mit n Zuständen hat nur 2ⁿ solche Mengen, also endlich viele. Nimmt man jede Menge als **einen** Zustand, erhält man einen DEA. Umgekehrt ist jeder DEA auch ein NEA, der zufällig nie eine Wahl hat.

:::snippet{#merken}
| | DEA | NEA |
| --- | --- | --- |
| Übergänge | genau einer je Zustand und Zeichen | beliebig viele, auch keiner |
| Entwickeln | oft schwieriger | oft leichter |
| Größe | manchmal viel größer | oft kleiner |
| Ausführen | ein Zustand, ein Schritt je Zeichen | alle möglichen Zustände mitführen |
| akzeptierte Sprachen | die regulären | die regulären |
:::

## Aufgaben

:::snippet{#aufgabe}
**Basisaufgabe: DEA oder NEA?**

Entscheide bei jeder Tabelle, ob sie einen DEA beschreiben kann oder nur einen NEA. Begründe mit einem Feld der Tabelle.

| Tabelle A | 0 | 1 |
| --- | --- | --- |
| z₀ | {z₁} | {z₀} |
| z₁ | {z₁} | {z₁} |

| Tabelle B | 0 | 1 |
| --- | --- | --- |
| z₀ | {z₀, z₁} | {z₀} |
| z₁ | {z₁} | {z₁} |

| Tabelle C | 0 | 1 |
| --- | --- | --- |
| z₀ | {z₁} | {z₁} |
| z₁ | ∅ | {z₀} |

Wie könntest du aus Tabelle C mit einem zusätzlichen Zustand einen DEA machen, der dieselbe Sprache akzeptiert?
:::

::::collapsible{title="Tipp"}

Ein leeres Feld lässt sich füllen, ohne dass ein neues Wort akzeptiert wird. Wohin muss der Übergang führen?
::::

:::protect{password="auto-3-2-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

- **A** beschreibt einen DEA: In jedem Feld steht genau ein Zustand.
- **B** beschreibt nur einen NEA: Im Feld z₀ mit `0` stehen zwei Zustände.
- **C** beschreibt nur einen NEA: Im Feld z₁ mit `0` steht die leere Menge.

Bei C ergänzt man einen **Fangzustand** z₂, der kein Endzustand ist: δ(z₁, 0) = z₂, dazu die Schleifen δ(z₂, 0) = δ(z₂, 1) = z₂.
:::

:::snippet{#aufgabe}
**Standardaufgabe: Entwickeln und bewerten**

Gesucht sind Automaten für alle Wörter über {a, b}, die auf `aa` **oder** auf `bb` enden.

a) Entwickle einen NEA.

b) Entwickle einen DEA.

c) Bewerte beide Lösungen: Welche würdest du jemandem erklären, welche würdest du als Java-Programm umsetzen? Begründe mit der Vergleichstabelle.
:::

<automat-labor id="automaten-nea-dea-doppel-nea" typ="nea" titel="a) Dein NEA" alphabet="ab" zustaende=">z0" tests="ε:nein; a:nein; aa:ja; bb:ja; ab:nein; abb:ja; aab:nein; baa:ja; aabb:ja; bba:nein; aaa:ja"></automat-labor>

<automat-labor id="automaten-nea-dea-doppel-dea" typ="dea" titel="b) Dein DEA" alphabet="ab" zustaende=">z0" tests="ε:nein; a:nein; aa:ja; bb:ja; ab:nein; abb:ja; aab:nein; baa:ja; aabb:ja; bba:nein; aaa:ja"></automat-labor>

::::collapsible{title="Tipp zu a)"}

Zwei Ketten von z₀ aus, eine für `aa` und eine für `bb`. Beide dürfen im selben Endzustand enden.
::::

::::collapsible{title="Tipp zu b)"}

Merke dir das letzte Zeichen **und** ob es doppelt war: Anfang, „ein a“, „zwei oder mehr a“, „ein b“, „zwei oder mehr b“.
::::

:::protect{password="auto-3-2-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

<automat-labor id="automaten-nea-dea-doppel-nea-loesung" typ="nea" fest titel="NEA mit 4 Zuständen" alphabet="ab" zustaende=">z0@0,0 z1@160,-70 z2@160,70 z3*@320,0" uebergaenge="z0 ab z0; z0 a z1; z1 a z3; z0 b z2; z2 b z3" nur="diagramm tabelle"></automat-labor>

b)

<automat-labor id="automaten-nea-dea-doppel-dea-loesung" typ="dea" fest titel="DEA mit 5 Zuständen" alphabet="ab" zustaende=">z0@0,0 a1@170,-80 a2*@380,-150 b1@170,80 b2*@380,150" uebergaenge="z0 a a1; z0 b b1; a1 a a2; a1 b b1; a2 a a2; a2 b b1; b1 b b2; b1 a a1; b2 b b2; b2 a a1" nur="diagramm tabelle"></automat-labor>

c) Der NEA hat weniger Zustände, viel weniger Pfeile und liest sich wie die Aufgabe selbst. Er eignet sich zum Entwickeln und Erklären. Der DEA hat nie eine Wahl. Er lässt sich direkt als Tabelle programmieren und merkt sich beim Lesen nur einen Zustand. Für Java würde ich den DEA nehmen.
:::

:::snippet{#challenge}
**Knobelaufgabe 1: Der Preis des Ratens**

a) Entwickle einen NEA für „das **drittletzte** Zeichen ist ein `a`“. Wie viele Zustände braucht er?

b) Begründe, dass jeder DEA dafür mindestens 8 Zustände braucht. Betrachte dazu alle acht Wörter der Länge 3 und zeige, dass je zwei von ihnen in verschiedenen Zuständen enden müssen.

c) Verallgemeinere: Wie viele Zustände brauchen NEA und DEA für das k-letzte Zeichen?
:::

<automat-labor id="automaten-nea-dea-drittletztes" typ="nea" titel="Das drittletzte Zeichen ist a" alphabet="ab" zustaende=">z0" max-zustaende="4" tests="ε:nein; aaa:ja; abb:ja; baa:nein; bab:nein; aabb:ja; abbb:nein; bbabab:nein; bbaab:ja; aa:nein"></automat-labor>

::::collapsible{title="Tipp zu b)"}

Zwei verschiedene Wörter der Länge 3 unterscheiden sich an mindestens einer Stelle. Dort steht einmal `a` und einmal `b`. Hänge so viele Zeichen an, dass genau diese Stelle die drittletzte wird.
::::

:::protect{password="auto-3-2-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Vier Zustände:

<automat-labor id="automaten-nea-dea-drittletztes-loesung" typ="nea" fest titel="NEA für das drittletzte Zeichen" alphabet="ab" max-zustaende="4" zustaende=">z0 z1 z2 z3*" uebergaenge="z0 ab z0; z0 a z1; z1 ab z2; z2 ab z3" nur="diagramm"></automat-labor>

b) Unterscheiden sich zwei Wörter der Länge 3 an Stelle i (1, 2 oder 3), hängt man i − 1 Zeichen an. Dann ist Stelle i die drittletzte. Das eine Wort gehört nun zur Sprache, das andere nicht. Also enden die acht Wörter in acht verschiedenen Zuständen.

c) Der NEA braucht k + 1 Zustände, jeder DEA mindestens 2ᵏ. Mit dem Verfahren von oben sieht man, dass 2ᵏ auch genügen: Man merkt sich die letzten k Zeichen und behandelt fehlende Zeichen am Anfang wie ein `b`.
:::

## Vertiefung: Vom NEA zum DEA

:::snippet{#brain}
**Das Verfahren mit Mengen** (Potenzmengenkonstruktion, im Grundkurs freiwillig)

1. Der Startzustand des DEA ist die Menge {z₀}.
2. Nimm eine Menge, die noch keine Tabellenzeile hat. Sammle für jedes Zeichen **alle** Zustände, die der NEA von einem ihrer Mitglieder aus erreicht. Diese Menge kommt ins Feld.
3. Wiederhole Schritt 2, bis keine neue Menge mehr auftaucht. Auch ∅ kann auftauchen. Das ist der Fangzustand.
4. Endzustände des DEA sind alle Mengen, die **mindestens einen** Endzustand des NEA enthalten.

Für den NEA „endet auf ab“ aus der [letzten Lektion](./01-mehrere-wege) ergibt sich:

| δ | a | b |
| --- | --- | --- |
| → {z₀} | {z₀, z₁} | {z₀} |
| {z₀, z₁} | {z₀, z₁} | {z₀, z₂} |
| {z₀, z₂} (Ende) | {z₀, z₁} | {z₀} |

Von den 2³ = 8 möglichen Mengen kommen nur drei vor.
:::

:::snippet{#challenge}
**Knobelaufgabe 2: Umwandeln und programmieren**

a) Wandle den NEA für „das vorletzte Zeichen ist `a`“ mit dem Verfahren in einen DEA um: z₀ mit `a` nach z₀ und z₁, z₀ mit `b` nach z₀, z₁ mit `a` und mit `b` nach z₂, Endzustand z₂.

b) Ein Programm braucht die Umwandlung gar nicht. Es kann die Menge der möglichen Zustände in einem Feld `boolean[] aktiv` mitführen. Vervollständige die Klasse `NEA`.
:::

:::codebude{id="automaten-nea-dea-nea" height="640px" dock="Java: Mehrere Zustände gleichzeitig"}


```java Main.java
void main() {
    // z0, z1, z2: das vorletzte Zeichen ist a
    NEA automat = new NEA("ab", 3);
    automat.neuerUebergang(0, 'a', 0);
    automat.neuerUebergang(0, 'b', 0);
    automat.neuerUebergang(0, 'a', 1);
    automat.neuerUebergang(1, 'a', 2);
    automat.neuerUebergang(1, 'b', 2);
    automat.setzeEndzustand(2);
    IO.println("bab: " + automat.akzeptiert("bab"));
    IO.println("aba: " + automat.akzeptiert("aba"));
}
```

```java NEA.java
/** Ein NEA mit Startzustand 0. Verfolgt alle möglichen Zustände gleichzeitig. */
public class NEA {

    private String alphabet;
    private boolean[][][] uebergang; // [von][Zeichen][nach]
    private boolean[] endzustand;

    public NEA(String pAlphabet, int pAnzahl) {
        alphabet = pAlphabet;
        uebergang = new boolean[pAnzahl][pAlphabet.length()][pAnzahl];
        endzustand = new boolean[pAnzahl];
    }

    public void neuerUebergang(int pVon, char pZeichen, int pNach) {
        uebergang[pVon][alphabet.indexOf(pZeichen)][pNach] = true;
    }

    public void setzeEndzustand(int pZustand) {
        endzustand[pZustand] = true;
    }

    /** Liefert alle Zustände, die von den aktiven aus mit dem Zeichen erreichbar sind. */
    private boolean[] schritt(boolean[] pAktiv, char pZeichen) {
        boolean[] neu = new boolean[pAktiv.length];
        // Deine Lösung.
        return neu;
    }

    public boolean akzeptiert(String pWort) {
        boolean[] aktiv = new boolean[endzustand.length];
        aktiv[0] = true;
        for (int i = 0; i < pWort.length(); i++) {
            aktiv = schritt(aktiv, pWort.charAt(i));
        }
        // Deine Lösung.
        return false;
    }
}
```

```java NEATest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class NEATest {

    private NEA vorletztesA() {
        NEA automat = new NEA("ab", 3);
        automat.neuerUebergang(0, 'a', 0);
        automat.neuerUebergang(0, 'b', 0);
        automat.neuerUebergang(0, 'a', 1);
        automat.neuerUebergang(1, 'a', 2);
        automat.neuerUebergang(1, 'b', 2);
        automat.setzeEndzustand(2);
        return automat;
    }

    @Test
    void testAkzeptiert() {
        assertTrue(vorletztesA().akzeptiert("ab"), "ab");
        assertTrue(vorletztesA().akzeptiert("bbaa"), "bbaa");
    }

    @Test
    void testAbgelehnt() {
        assertFalse(vorletztesA().akzeptiert(""), "leeres Wort");
        assertFalse(vorletztesA().akzeptiert("aba"), "aba");
        assertTrue(vorletztesA().akzeptiert("bab"), "bab muss akzeptiert werden.");
    }
}
```

:::

::::collapsible{title="Tipp zu b)"}

In `schritt` brauchst du zwei Schleifen: über alle Zustände `von`, die aktiv sind, und über alle Zustände `nach`. In `akzeptiert` suchst du am Ende einen Zustand, der aktiv **und** Endzustand ist.
::::

:::protect{password="auto-3-2-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| δ | a | b |
| --- | --- | --- |
| → {z₀} | {z₀, z₁} | {z₀} |
| {z₀, z₁} | {z₀, z₁, z₂} | {z₀, z₂} |
| {z₀, z₂} (Ende) | {z₀, z₁} | {z₀} |
| {z₀, z₁, z₂} (Ende) | {z₀, z₁, z₂} | {z₀, z₂} |

Das ist der DEA mit vier Zuständen aus dem Rückblick zu Kapitel 2, nur mit anderen Namen.

b)

```java
public class NEA {

    private String alphabet;
    private boolean[][][] uebergang; // [von][Zeichen][nach]
    private boolean[] endzustand;

    public NEA(String pAlphabet, int pAnzahl) {
        alphabet = pAlphabet;
        uebergang = new boolean[pAnzahl][pAlphabet.length()][pAnzahl];
        endzustand = new boolean[pAnzahl];
    }

    public void neuerUebergang(int pVon, char pZeichen, int pNach) {
        uebergang[pVon][alphabet.indexOf(pZeichen)][pNach] = true;
    }

    public void setzeEndzustand(int pZustand) {
        endzustand[pZustand] = true;
    }

    private boolean[] schritt(boolean[] pAktiv, char pZeichen) {
        boolean[] neu = new boolean[pAktiv.length];
        int spalte = alphabet.indexOf(pZeichen);
        for (int von = 0; von < neu.length; von++) {
            for (int nach = 0; nach < neu.length; nach++) {
                if (pAktiv[von] && uebergang[von][spalte][nach]) {
                    neu[nach] = true;
                }
            }
        }
        return neu;
    }

    public boolean akzeptiert(String pWort) {
        boolean[] aktiv = new boolean[endzustand.length];
        aktiv[0] = true;
        for (int i = 0; i < pWort.length(); i++) {
            aktiv = schritt(aktiv, pWort.charAt(i));
        }
        for (int z = 0; z < aktiv.length; z++) {
            if (aktiv[z] && endzustand[z]) {
                return true;
            }
        }
        return false;
    }
}
```
:::

---

## Selbsttest

::::multievent

**1. Welche Automaten akzeptieren mehr Sprachen?**

{r1{NEAs}}

{r1{DEAs}}

{r1{!Beide akzeptieren genau dieselben Sprachen.}}

{h{Man kann jeden NEA in einen DEA umwandeln.}}
{H{Richtig!}}

**2. Ein NEA hat 4 Zustände. Wie viele Mengen von Zuständen gibt es höchstens?**

Antwort: {z{16}}

{h{Jeder Zustand ist in der Menge oder nicht.}}
{H{Richtig!}}

**3. Welche Vorteile hat ein NEA oft gegenüber einem DEA?** (Mehrfachauswahl)

{c3{!Er kommt mit weniger Zuständen aus.}}

{c3{!Er ist leichter zu entwickeln.}}

{c3{Er erkennt auch nicht reguläre Sprachen.}}

{c3{Er ist als Tabelle einfacher auszuführen.}}

{h{Überlege, was beim Ausführen mitgeführt werden muss.}}
{H{Richtig!}}

**4. In einer NEA-Tabelle steht genau ein Feld mit der leeren Menge, alle anderen enthalten einen Zustand. Was genügt für einen DEA derselben Sprache?**

{r4{ein zusätzlicher Endzustand}}

{r4{!ein zusätzlicher Fangzustand}}

{r4{ein zweiter Startzustand}}

{h{Der Weg soll erfolglos bleiben.}}
{H{Richtig!}}

**5. Ein DEA mit 6 Zuständen soll als NEA betrachtet werden. Was muss man ändern?**

{r5{!nichts Wesentliches: Jedes Feld wird zur Menge mit einem Zustand}}

{r5{Man muss Zustände löschen.}}

{r5{Das geht nicht.}}

{h{Ein NEA darf eine Wahl haben, muss aber nicht.}}
{H{Richtig!}}

::::
