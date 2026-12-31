---
title: Rückblick
index: 3
permaid: netzwerke-clients-rueckblick
---

# Rückblick

Threads lösen ein Problem und schaffen ein neues: Niemand muss mehr auf langsame Clients warten, aber alle greifen auf dieselben Daten zu. Ein guter Server braucht beides, Nebenläufigkeit **und** Schutz.

## Das kann ich jetzt

- [ ] Ich kann erläutern, warum ein Server mehrere Clients gleichzeitig bedienen kann. ([4.1](./01-viele-clients))
- [ ] Ich kann abschätzen, wie lange die Bedienung mit und ohne Threads dauert. ([4.1](./01-viele-clients))
- [ ] Ich kann an einem Beispiel zeigen, wie eine Wettlaufsituation auf dem Server entsteht. ([4.2](./02-gemeinsame-daten))
- [ ] Ich kann entscheiden, welche Daten geschützt werden müssen, und sie mit einem Semaphor oder mit `synchronized` schützen. ([4.2](./02-gemeinsame-daten))

## Gemischte Aufgaben

Ein Kino verkauft Karten über das Netz. Der Server arbeitet so:

```java
public class Kino {

    private boolean[] belegt = new boolean[200];

    public String bucheSitz(int pSitz) {
        if (belegt[pSitz]) {
            return "FEHLER 4 BELEGT";
        }
        belegt[pSitz] = true;
        return "GEBUCHT " + pSitz;
    }
}
```

:::snippet{#aufgabe}
**Aufgabe 1 (Basis): Doppelt gebucht**

a) Ada und Ben buchen fast gleichzeitig Sitz 17. Zeige mit einer Tabelle, wie beide `GEBUCHT 17` bekommen können. Spalten: Zeit, Thread für Ada, Thread für Ben, `belegt[17]`.

b) Wie behebst du den Fehler mit einem einzigen Wort?
:::

::::collapsible{title="Tipp zu a)"}

Lass zuerst **beide** Threads die Bedingung im `if` prüfen.

::::

::::protect{password="netz-4-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a)

| Zeit | Thread für Ada | Thread für Ben | `belegt[17]` |
| --- | --- | --- | --- |
| 1 | prüft: `false` | | `false` |
| 2 | | prüft: `false` | `false` |
| 3 | schreibt `true` | | `true` |
| 4 | | schreibt `true` | `true` |
| 5 | `GEBUCHT 17` | | `true` |
| 6 | | `GEBUCHT 17` | `true` |

b) `public synchronized String bucheSitz(int pSitz)`

::::

:::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der reservierte Sitz**

Das Kino soll Sitze für fünf Minuten reservieren, während jemand bezahlt.

a) Entwirf die Nachrichten und Zustände für **einen Sitz** auf dem Server als Regeltabelle.

b) Warum reicht es nicht, die Methode während des Bezahlens geschützt zu halten?

c) Was passiert, wenn der Client nach der Reservierung abstürzt?
:::

::::collapsible{title="Tipp zu a)"}

Drei Zustände reichen: `FREI`, `RESERVIERT` und `VERKAUFT`. Welches Ereignis bringt den Sitz zurück nach `FREI`?

::::

::::protect{password="netz-4-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zum Beispiel:

| Zustand | Nachricht oder Ereignis | Antwort | Folgezustand |
| --- | --- | --- | --- |
| `FREI` | `RESERVIERE sitz` | `RESERVIERT sitz` | `RESERVIERT` |
| `RESERVIERT` | `RESERVIERE sitz` von jemand anderem | `FEHLER 4 BELEGT` | `RESERVIERT` |
| `RESERVIERT` | `BEZAHLT sitz` von derselben Person | `GEBUCHT sitz` | `VERKAUFT` |
| `RESERVIERT` | `[5 Minuten vorbei]` | `ABGELAUFEN sitz` | `FREI` |
| `VERKAUFT` | `RESERVIERE sitz` | `FEHLER 4 BELEGT` | `VERKAUFT` |

b) Dann wäre der **ganze Server** blockiert, solange eine Person ihre Kartennummer sucht. Ein geschützter Abschnitt muss kurz sein. Die Reservierung hält den Sitz stattdessen über einen **Zustand** frei.

c) Nach fünf Minuten tritt `[5 Minuten vorbei]` ein, und der Sitz ist wieder frei. Ohne dieses Ereignis wäre er für immer blockiert.

::::

:::snippet{#challenge}
**Aufgabe 3 (Knobeln): Zwei Sitze nebeneinander**

Ada möchte die Sitze 17 **und** 18, oder gar keinen. Ben möchte 18 und 19.

a) Warum ist es keine gute Idee, zweimal hintereinander `bucheSitz` aufzurufen?

b) Entwirf eine Methode `bucheSitze(int[] pSitze)`, die entweder alle oder keinen bucht. Beschreibe sie in Worten oder schreibe sie in Java.
:::

::::protect{password="netz-4-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Zwischen den Aufrufen kann Ben Sitz 18 buchen. Ada hat dann Sitz 17 und bekommt 18 nicht. Sie müsste 17 wieder zurückgeben.

b) Erst **alle** prüfen, dann **alle** belegen, und beides in derselben geschützten Methode:

```java
public synchronized String bucheSitze(int[] pSitze) {
    for (int sitz : pSitze) {
        if (belegt[sitz]) {
            return "FEHLER 4 BELEGT";
        }
    }
    for (int sitz : pSitze) {
        belegt[sitz] = true;
    }
    return "GEBUCHT";
}
```

Auch `bucheSitz` muss `synchronized` sein, sonst kommt diese Methode dazwischen. „Ganz oder gar nicht“ kennst du vielleicht als Transaktion aus dem Kapitel [Datensicherheit](/oberstufe/datenbanken/08-datenschutz-und-datensicherheit/02-datensicherheit).

::::

---

## Selbsttest

::::multievent{id="netzwerke-clients-rueckblick-quiz"}

**1. Erläutere: Warum bekommt jeder Client einen eigenen Thread?**

{r1{damit die Nachrichten verschlüsselt sind}}

{r1{!damit das Warten auf einen Client die anderen nicht aufhält}}

{r1{damit jeder Client eigene Regeln hat}}

{h{Was geschieht beim blockierenden Lesen?}}
{H{Richtig.}}

**2. Welche Daten auf dem Server sind gefährdet?**

{r2{alle Texte, die ein Thread in eigenen Variablen zerlegt}}

{r2{Werte, die sich nie ändern}}

{r2{!Daten, die mehrere Threads benutzen und mindestens einer verändert}}

{h{Zwei Bedingungen müssen zusammenkommen.}}
{H{Richtig.}}

**3. Zwei Threads warten gegenseitig auf ihr Schloss. Wie heißt das?**

{r3{!Verklemmung}}

{r3{Wettlaufsituation}}

{r3{Blockade durch TCP}}

{h{Es geht für beide nicht mehr weiter.}}
{H{Richtig.}}

**4. Was sollte man in einer geschützten Methode nicht tun?**

{r4{eine Variable ändern}}

{r4{eine Bedingung prüfen}}

{r4{!auf die Eingabe eines Menschen warten}}

{h{Solange warten alle anderen Threads mit.}}
{H{Richtig. Geschützte Abschnitte müssen kurz sein.}}

**5. Ein Server hat eine Wettlaufsituation. Liegt der Fehler im Protokoll?**

{r5{Ja, immer.}}

{r5{!Meist nicht, denn der Server führt die richtigen Regeln falsch verzahnt aus.}}

{r5{Nein, der Client ist schuld.}}

{h{Auf dem Papier hat das Protokoll die dritte Person abgelehnt.}}
{H{Richtig. Das Protokoll sagt, was gelten soll. Der Server muss dafür sorgen, dass es auch bei Gleichzeitigkeit gilt.}}

::::
