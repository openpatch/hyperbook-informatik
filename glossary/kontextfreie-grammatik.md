---
name: Kontextfreie Grammatik
lang: de
---

# Kontextfreie Grammatik

Eine :t[Grammatik]{#grammatik} ist **kontextfrei**, wenn links in jeder Produktion genau ein Nichtterminal steht. Rechts darf ein beliebiges Wort aus Terminalen und Nichtterminalen stehen.

Damit lassen sich Verschachtelungen beschreiben, etwa Klammern mit S → (S)S und S → ε. Jede :t[reguläre Grammatik]{#regulaere-grammatik} ist auch kontextfrei, aber nicht umgekehrt. Der passende Automat ist der :t[Kellerautomat]{#kellerautomat}.
