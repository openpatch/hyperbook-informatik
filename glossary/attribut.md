---
name: Attribut
lang: de
---

# Attribut

In der objektorientierten Programmierung sind **Attribute** (englisch *fields*, seltener *attributes*) spezielle :t[Variablen]{#variable}, die die Eigenschaften eines :t[Objekts]{#objekt} darstellen. Attribute werden innerhalb einer Klasse deklariert und meistens im :t[Konstruktor]{#konstruktor} initialisiert.

:::alert{warn}
Vorsicht bei der Rückübersetzung: Das englische *field* meint ein Attribut – **nicht** das deutsche :t[Feld]{#feld}, das für *array* steht.
:::

Attribute können mit einem :t[Zugriffsmodifikator]{#zugriffsmodifikator} deklariert werden. Damit kann eingeschränkt werden, welche anderen Objekte Zugriff auf die Eigenschaften der Objekte dieser Klasse haben sollen.

:::codebude{id="348934" dock="Java: Attribut"}

```java Beispiel.java
void main() {
    Hund bello = new Hund();
    bello.stelleDichVor();
}
```

```java Hund.java
public class Hund {

    // Deklaration der Attribute der Klasse Hund
    private String name;
    private int alter;

    public Hund() {
        // Initialisierung der Attribute
        this.name = "Bello";
        this.alter = 5;
    }

    public void stelleDichVor() {
        // Zugriff auf die Attribute
        IO.println(this.name + " ist " + this.alter + " Jahre alt.");
    }
}
```

:::