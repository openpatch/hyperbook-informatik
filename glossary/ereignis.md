---
name: Ereignis
lang: de
---

# Ereignis

Ein **Ereignis** (englisch *event*) geschieht zu einem Zeitpunkt, den das Programm nicht vorhersehen kann: ein Klick, ein Tastendruck, ein abgelaufener Timer.

Auf ein Ereignis reagiert eine **Ereignismethode**. Man schreibt sie selbst, ruft sie aber nicht selbst auf. Das übernimmt die :t[Klassenbibliothek]{#klassenbibliothek}, sobald das Ereignis eintritt.

```java
public class Klingel extends Button {
    public Klingel() {
        super("Klingeln");
    }

    public void whenPressed() {     // wird von der Bibliothek aufgerufen
        IO.println("Ding dong!");
    }
}
```
