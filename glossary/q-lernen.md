---
name: Q-Lernen
lang: de
---

# Q-Lernen

Q-Lernen ist ein Verfahren des :t[bestärkenden Lernens]{#bestaerkendes-lernen}. Der Agent führt eine Tabelle mit einer Zeile je Zustand und einer Spalte je Aktion. Jeder **Q-Wert** schätzt, wie viel Belohnung insgesamt noch kommt, wenn man in diesem Zustand diese Aktion wählt.

Nach jedem Schritt rückt ein Q-Wert ein Stück auf den Zielwert zu:

- **Zielwert** = Belohnung + Abzinsung · größter Q-Wert im neuen Zustand
- **Neuer Wert** = alter Wert + Lernrate · (Zielwert − alter Wert)

Ist die Episode zu Ende, zählt der größte Q-Wert danach als 0.
