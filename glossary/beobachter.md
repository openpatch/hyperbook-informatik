---
name: Beobachter
lang: de
---

# Beobachter

Ein **Beobachter** (englisch *observer*) meldet sich bei einem anderen :t[Objekt]{#objekt} an und wird benachrichtigt, wenn sich dessen Zustand ändert. Er muss nicht ständig nachfragen.

Das beobachtete Objekt kennt nur eine :t[Schnittstelle]{#schnittstelle}, nicht die genaue Klasse des Beobachters:

```java
public interface EinlassBeobachter {
    void einlassGeaendert();
}
```

So kann eine Klasse mit Daten und Regeln ihre Oberfläche über Änderungen informieren, ohne sie zu kennen. In Swing heißen solche Beobachter *Listener*, zum Beispiel `ActionListener`.
