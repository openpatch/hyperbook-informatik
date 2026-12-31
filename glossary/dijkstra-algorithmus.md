---
name: Algorithmus von Dijkstra
lang: de
---

# Algorithmus von Dijkstra

Der **Algorithmus von Dijkstra** berechnet in einem gewichteten :t[Graphen]{#graph} die kürzesten Wege von einem Startknoten zu allen erreichbaren Knoten. „Kurz“ heißt: Die Summe der Gewichte ist möglichst klein.

1. Der Startknoten bekommt die Entfernung 0, alle anderen unendlich.
2. Wähle den offenen Knoten mit der kleinsten Entfernung. Er ist fertig.
3. Prüfe für seine offenen Nachbarn, ob der Weg über ihn kürzer ist. Dann trage die neue Entfernung und den Vorgänger ein.
4. Wiederhole ab Schritt 2, bis kein erreichbarer offener Knoten übrig ist.

**Voraussetzung:** Kein Gewicht ist negativ. Benannt ist das Verfahren nach dem niederländischen Informatiker Edsger W. Dijkstra.
