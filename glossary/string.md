---
name: String (Datentyp)
lang: de
---

# String (Datentyp)

Ein String ist ein grundlegender Datentyp in der Programmierung, der dazu verwendet wird, Text oder Zeichenketten darzustellen.

Hier sind einige wichtige Merkmale und Konzepte in Bezug auf Strings:

1. Textdarstellung: Ein String kann Text, Wörter, Sätze, Buchstaben, Zahlen und sogar Sonderzeichen wie Leerzeichen oder Satzzeichen enthalten. Zum Beispiel könnte ein String "Hallo, Welt!" oder "12345" sein.
1. Zeichenkettenlänge: Die Länge eines Strings bezieht sich auf die Anzahl der Zeichen, die er enthält. Zum Beispiel hat der String "Hallo" eine Länge von 5 Zeichen.
1. Unveränderlich: In den meisten Programmiersprachen sind Strings unveränderlich, das bedeutet, dass sie nach der Erstellung nicht mehr geändert werden können. Wenn du den Inhalt eines Strings ändern möchtest, erstellst du normalerweise einen neuen String mit den gewünschten Änderungen.
1. Verwendungszweck: Strings werden in Programmen für viele Zwecke verwendet, wie die Speicherung von Benutzereingaben, das Ausgeben von Text auf dem Bildschirm, das Lesen und Schreiben von Dateien und vieles mehr.

:::codebude{id="024625" dock="Java: String (Datentyp)"}

```java Beispiel.java

void main() {
    String wort1 = "Hallo";
    String wort2 = "Du";

    System.out.println(wort1 + " " + wort2);
}
```

:::