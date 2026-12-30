---
name: Double (Datentyp)
lang: de
---

# Double (Datentyp)

In der Informatik ist "double" ein numerischer Datentyp, der zur Darstellung von Dezimalzahlen (Zahlen mit Dezimalstellen) verwendet wird.

Der Name "double" stammt von "double-precision floating-point number", was auf Deutsch so viel bedeutet wie "Gleitkommazahl mit doppelter Genauigkeit". Das bedeutet, dass eine Variable vom Typ "double" mehr Speicherplatz für die Darstellung von Dezimalzahlen verwendet und daher eine höhere Genauigkeit bietet als der Datentyp "float", der nur einfache Genauigkeit bietet.

:::codebude{id="352948" dock="Java: Double (Datentyp)"}

```java Beispiel.java
void main() {
    double zahl = 5.5;
    double zweiteZahl = 10.303240214901243;

    System.out.println(zahl + zweiteZahl);
}
```

:::