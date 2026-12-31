---
title: Referenz
index: 3
lang: de
permaid: automaten-referenz
keywords:
  - automaten
  - qphase
scripts:
  - /wc/automat-labor.js
  - /wc/grammatik-ableitung.js
  - /wc/regex-tester.js
---

# Referenz

Alle Festlegungen und Verfahren dieses Lernpfads auf einen Blick, dazu freie Labore für eigene Versuche.

## Festlegungen

| Zeichen | Bedeutung |
| --- | --- |
| Σ | Eingabealphabet, endlich und nicht leer |
| ε | das leere Wort |
| Σ\* | alle Wörter über Σ, auch ε |
| aⁿ | n-mal `a` hintereinander, a⁰ = ε |
| wᴿ | das Wort w rückwärts gelesen |
| L(A), L(G) | Sprache eines Automaten, einer Grammatik |
| ⇒ | ein Ableitungsschritt |
| ⊢ | ein Schritt eines Kellerautomaten |

### Endliche Automaten

| | DEA | NEA |
| --- | --- | --- |
| Tupel | (Z, Σ, δ, z₀, E) | (Z, Σ, δ, z₀, E) |
| Übergänge | δ: Z × Σ → Z, überall **genau ein** Folgezustand | δ: Z × Σ → P(Z), auch mehrere oder keiner |
| Startzustand | genau einer | genau einer |
| ε-Übergänge | nein | nein |
| akzeptiert | nach dem ganzen Wort in einem Endzustand | **mindestens ein** Weg liest das ganze Wort und endet in einem Endzustand |

### Grammatiken

G = (N, T, P, S). Links steht immer genau ein Nichtterminal.

| Form | erlaubte Produktionen |
| --- | --- |
| rechtsregulär | A → aB, A → a, A → ε |
| linksregulär | A → Ba, A → a, A → ε |
| regulär | rechtsregulär **oder** linksregulär, nie gemischt |
| kontextfrei | rechts ein beliebiges Wort aus Terminalen und Nichtterminalen |

ε-Produktionen sind bei jedem Nichtterminal erlaubt.

## Verfahren

**Endlicher Automat und rechtsreguläre Grammatik**

| Automat | Grammatik |
| --- | --- |
| Übergang von A mit a nach B | A → aB |
| Endzustand A | A → ε |
| Übergang von A mit a in einen zusätzlichen Endzustand | A → a |

**Begründen, dass eine Sprache nicht regulär ist**

1. Nimm einen DEA mit k Zuständen für die Sprache an.
2. Nenne k + 1 Wörter. Zwei verschiedene enden im selben Zustand.
3. Gib eine Fortsetzung an, die nur eines der beiden zu einem Wort der Sprache macht.
4. Der DEA antwortet aber bei beiden gleich. Widerspruch.

## Nur Leistungskurs

### Reguläre Ausdrücke

| Unterricht | Bedeutung | Java |
| --- | --- | --- |
| RS | R, dann S | ebenso |
| R\|S | R oder S | ebenso |
| R\* | beliebig oft, auch keinmal | ebenso |
| R+, R?, R{3}, R{2,4} | mindestens einmal, höchstens einmal, genau 3-mal, 2- bis 4-mal | ebenso |
| [abc], [0-9] | eines dieser Zeichen | ebenso, für Ziffern auch `\d` |
| ε | leeres Wort | eine leere Möglichkeit |
| `.` | ein Punkt | `\.`, denn `.` steht für ein beliebiges Zeichen |

Geprüft wird immer das **ganze** Wort.

### Kellerautomaten

- K = (Z, Σ, Γ, δ, z₀, #, E), nichtdeterministisch, am Anfang liegt nur `#` im Keller
- Beschriftung `a, X / YX`: `a` lesen, oben liegt X, ersetze X durch YX. Das **linke** Zeichen liegt danach oben.
- `ε` vor dem Komma: nichts lesen. `ε` hinter dem Schrägstrich: X nur wegnehmen.
- Akzeptiert wird, wenn das ganze Wort gelesen und ein **Endzustand** erreicht ist. Der Kellerinhalt ist egal.
- **Aus einer kontextfreien Grammatik:** Startsymbol ablegen, Produktionen mit ε-Übergängen anwenden, Terminale mit der Eingabe vergleichen, bei `#` in den Endzustand wechseln.

## Freie Labore

Hier baust du, was du willst. In den Laboren mit freiem Alphabet kannst du die Eingabezeichen selbst festlegen.

<automat-labor id="automaten-referenz-dea" typ="dea" frei titel="Freies Labor: DEA" alphabet="ab" zustaende=">z0"></automat-labor>

<automat-labor id="automaten-referenz-nea" typ="nea" frei titel="Freies Labor: NEA" alphabet="ab" zustaende=">z0"></automat-labor>

<grammatik-ableitung id="automaten-referenz-grammatik" aendern form-zeigen titel="Freies Labor: Grammatik" regeln="S → aS | b" woerter="6"></grammatik-ableitung>

**Leistungskurs:**

<regex-tester id="automaten-referenz-regex" wechsel titel="Freies Labor: regulärer Ausdruck" ausdruck="(a|b)*"></regex-tester>

<automat-labor id="automaten-referenz-ka" typ="ka" frei titel="Freies Labor: Kellerautomat" alphabet="ab" zustaende=">z0"></automat-labor>

## Weiterführend

- [Stapel](/oberstufe/oop/02-erweiterungen/04-lineare-datenstrukturen/stapel): die Datenstruktur hinter dem Kellerautomaten
- [Bäume](/oberstufe/oop/02-erweiterungen/05-nichtlineare-datenstrukturen): Ableitungsbäume sind Bäume, in denen ein Knoten mehr als zwei Nachfolger haben kann
