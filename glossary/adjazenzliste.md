---
name: Adjazenzliste
lang: de
---

# Adjazenzliste

Eine **Adjazenzliste** speichert zu jedem Knoten eines :t[Graphen]{#graph} die Liste seiner Nachbarn, bei gewichteten Graphen zusammen mit dem Gewicht.

- Sie braucht nur Platz für Knoten und vorhandene Kanten. Das lohnt sich bei Graphen mit wenigen Kanten.
- Alle Nachbarn eines Knotens stehen direkt beieinander.
- Um eine bestimmte Kante zu finden, muss man die Liste eines Knotens durchsuchen.

Das Gegenstück ist die :t[Adjazenzmatrix]{#adjazenzmatrix}.
