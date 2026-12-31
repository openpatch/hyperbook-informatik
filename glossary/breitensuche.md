---
name: Breitensuche
lang: de
---

# Breitensuche

Die **Breitensuche** (englisch *breadth-first search*, BFS) durchläuft einen :t[Graphen]{#graph} von einem Startknoten aus **ringförmig**: zuerst alle Nachbarn, dann deren noch nicht besuchte Nachbarn und so weiter.

Die vorgemerkten Knoten warten in einer :t[Warteschlange]{#warteschlange}. Jeder Knoten wird markiert, sobald er eingereiht wird. So kommt er nur einmal dran.

Die Breitensuche findet Wege mit möglichst **wenigen Kanten**. Gewichte beachtet sie nicht, dafür gibt es den :t[Algorithmus von Dijkstra]{#dijkstra-algorithmus}.
