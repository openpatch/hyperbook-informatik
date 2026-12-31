---
name: Deterministischer endlicher Automat
lang: de
---

# Deterministischer endlicher Automat

Ein **deterministischer endlicher Automat** (DEA) liest ein Wort Zeichen für Zeichen und merkt sich dabei nur seinen aktuellen Zustand. Er ist ein 5-Tupel A = (Z, Σ, δ, z₀, E) aus Zuständen, Eingabealphabet, Übergangsfunktion, Startzustand und Endzuständen.

Für jeden Zustand und jedes Zeichen gibt es **genau einen** Folgezustand. Akzeptiert wird ein Wort, wenn der Automat nach dem letzten Zeichen in einem :t[Endzustand]{#endzustand} ist.

Dürfen es auch mehrere oder keine Folgezustände sein, heißt der Automat :t[nichtdeterministisch]{#nichtdeterministischer-endlicher-automat}.
