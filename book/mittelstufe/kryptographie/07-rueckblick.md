---
title: Rückblick
index: 7
lang: de
permaid: geheim-rueckblick
---

# Rückblick

Du hast verschlüsselt, geknackt und verglichen. Hier siehst du, ob alles zusammenpasst.

## Das kann ich jetzt

- [ ] Ich kann **Vertraulichkeit, Integrität und Verfügbarkeit** an Beispielen erläutern. ([Kapitel 1](./01-schutzziele))
- [ ] Ich kann mit der **Skytale** ver- und entschlüsseln. ([Kapitel 2](./02-skytale))
- [ ] Ich kann mit **Caesar** ver- und entschlüsseln und den Algorithmus als Ablaufplan darstellen. ([Kapitel 3](./03-caesar))
- [ ] Ich kann Caesar durch **Ausprobieren** und durch **Zählen** knacken. ([Kapitel 4](./04-caesar-knacken))
- [ ] Ich kann mit **Vigenère** arbeiten und erklären, warum es stärker ist. ([Kapitel 5](./05-vigenere))
- [ ] Ich kann Verfahren nach **Kriterien** beurteilen. ([Kapitel 6](./06-verfahren-vergleichen))

## Gemischte Aufgaben

::::snippet{#aufgabe}
**Aufgabe 1 (Basis): Drei Nachrichten, drei Verfahren**

Der Klartext heißt jedes Mal `KOMM ZUM SEE`. Ordne zu, welcher Geheimtext mit Skytale (Umfang 2), Caesar (Schlüssel 4) und Vigenère (Schlüsselwort EIS) entstanden ist. Begründe, ohne zu entschlüsseln.

- A: `OWEQ HMQ AWI`
- B: `KUOMMSMEZE`
- C: `OSQQ DYQ WII`
::::

::::collapsible{title="Tipp"}

Vergleiche zuerst, welche Buchstaben überhaupt vorkommen. Sieh dir dann an, was aus dem doppelten M geworden ist.

::::

::::protect{password="geheim-7-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

**B ist die Skytale:** Es kommen genau die Buchstaben des Klartextes vor. **C ist Caesar:** Aus MM wird QQ, und aus EE wird II, gleiche Buchstaben bleiben also gleich. **A ist Vigenère:** Aus MM wird EQ, das doppelte M ist nicht mehr zu erkennen.

::::

::::snippet{#aufgabe}
**Aufgabe 2 (Standard): Der Rat an die Theatergruppe**

Die Theatergruppe schickt den Namen des nächsten Stücks mit Caesar verschlüsselt im Gruppenchat herum. Den Schlüssel schreibt sie dahinter.

a) Nenne zwei Schwachstellen.

b) Schlage eine bessere Lösung vor. Beurteile sie nach den drei Kriterien aus Kapitel 6.

c) Schützt deine Lösung auch die Integrität? Erkläre.
::::

::textinput{id="geheim-rueckblick-theater" placeholder="a) … b) … c) …" height="180px"}

::::protect{password="geheim-7-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Der Schlüssel steht direkt dabei. Und selbst ohne ihn gibt es nur 25 Möglichkeiten.

b) Zum Beispiel Vigenère mit einem langen Schlüsselwort, das bei der Probe mündlich vereinbart wird. Viele Schlüssel, kaum Muster bei kurzen Nachrichten, Übergabe ohne Internet.

c) Nur zum Teil. Verändert jemand den Geheimtext, kommt beim Entschlüsseln Unsinn heraus, das fällt meist auf. Eine sichere Prüfung ist das aber nicht.

::::

::::snippet{#aufgabe}
**Aufgabe 3 (Knobeln): Doppelt hält besser?**

Jemand verschlüsselt erst mit Caesar (Schlüssel 5) und dann noch einmal mit Caesar (Schlüssel 9).

a) Ist das sicherer? Begründe.

b) Wie ist es, wenn auf Caesar eine Skytale folgt?
::::

::::protect{password="geheim-7-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nein. Zweimal verschieben ist dasselbe wie einmal um 5 + 9 = 14.

b) Etwas besser: Jetzt muss man Schlüssel und Umfang zusammen finden, also bis zu 25-mal so viele Möglichkeiten wie bei der Skytale allein. Der häufigste Buchstabe verrät die Caesar-Verschiebung aber immer noch, danach bleibt nur die Skytale übrig.

::::

---

## Selbsttest

::::multievent

**1. Welches Verfahren stellt Buchstaben um?**

{r1{!Skytale}}

{r1{Vigenère}}

{r1{Caesar}}

{H{Richtig.}}

**2. Welche Verfahren sind Substitutionen? (mehrere Antworten)**

{c2{!Vigenère}}

{c2{Skytale}}

{c2{!Caesar}}

{H{Richtig.}}

**3. Ein Server ist ausgefallen. Welches Schutzziel ist verletzt?**

{r3{!Verfügbarkeit}}

{r3{Integrität}}

{r3{Vertraulichkeit}}

{H{Richtig.}}

**4. Im Caesar-Geheimtext ist M am häufigsten. Welcher Schlüssel ist wahrscheinlich? {z{8}}**

{h{Zähle von E bis M.}}

{H{Richtig.}}

**5. Womit bricht man Vigenère, wenn man die Länge des Schlüsselworts kennt?**

{r5{Man wickelt den Text um einen Stab.}}

{r5{!Man zerlegt den Text in Gruppen und löst jede wie Caesar.}}

{r5{Man probiert 25 Schlüssel aus.}}

{H{Richtig.}}

::::
