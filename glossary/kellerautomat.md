---
name: Kellerautomat
lang: de
---

# Kellerautomat

Ein **Kellerautomat** ist ein Automat mit einem zusätzlichen :t[Stapel]{#stapel}, dem Keller. In jedem Schritt sieht er das oberste Kellerzeichen und ersetzt es durch ein Kellerwort. Manche Schritte lesen dabei kein Zeichen der Eingabe.

Er ist im Allgemeinen nichtdeterministisch und akzeptiert ein Wort, wenn mindestens ein Weg das ganze Wort liest und in einem :t[Endzustand]{#endzustand} endet.

Kellerautomaten akzeptieren genau die Sprachen, die eine :t[kontextfreie Grammatik]{#kontextfreie-grammatik} erzeugt, zum Beispiel alle Wörter aⁿbⁿ. An aⁿbⁿcⁿ scheitern sie.
