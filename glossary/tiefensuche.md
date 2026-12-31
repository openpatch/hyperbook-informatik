---
name: Tiefensuche
lang: de
---

# Tiefensuche

Die **Tiefensuche** (englisch *depth-first search*, DFS) durchläuft einen :t[Graphen]{#graph}, indem sie einem Weg so weit wie möglich folgt. Geht es nicht weiter, kehrt sie zum letzten Knoten zurück und probiert den nächsten unbesuchten Nachbarn.

Man formuliert sie meist mit :t[Rekursion]{#rekursion}. Die offenen Aufrufe bilden dabei einen :t[Stapel]{#stapel}. Markierungen verhindern, dass die Suche im Kreis läuft.

Mit ihr prüft man zum Beispiel, ob ein Knoten erreichbar ist. Der gefundene Weg ist nicht unbedingt der kürzeste.
