---
name: Probe final
index: 995
hide: true
---

# Probe: final und static, Schritt fuer Schritt

## A: nur Konstante

:::codebude{id="15447584a38c08057d29c7be24450a145b139d18666d7a2cb5e641e1835a6774" height="420px" dock="Java: A: nur Konstante"}

```java Main.java
void main() {
    IO.println("Tests im Reiter Testrunner.");
}
```

```java VorratA.java
public class VorratA {
    public static final int MAX = 5;
}
```

```java ATest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class ATest {
    @Test
    void testKonstante() {
        assertEquals(5, VorratA.MAX, "Konstante ueber den Klassennamen.");
    }
}
```

:::

## B: Konstante ueber ein Objekt

:::codebude{id="13698b121e454a32b8479f1a593f16f09feb4cb622c4808080fe8c5c26e7225c" height="420px" dock="Java: B: Konstante ueber ein Objekt"}

```java Main.java
void main() {
    IO.println("Tests im Reiter Testrunner.");
}
```

```java VorratB.java
public class VorratB {
    public static final int MAX = 5;
}
```

```java BTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class BTest {
    @Test
    void testUeberObjekt() {
        VorratB v = new VorratB();
        assertEquals(5, v.MAX, "Konstante ueber ein Objekt.");
    }
}
```

:::

## C: protected static

Die Testklasse erbt von `VorratC` und liest das geschützte Attribut als
Unterklasse. Damit braucht die Probe keinen Zugriff über ein gemeinsames Paket.

:::codebude{id="d06babb49d95bf5a87b9074918c98d620aeb7f8ef0a03518e727a35331cb34bd" height="420px" dock="Java: C: protected static"}

```java Main.java
void main() {
    IO.println("Tests im Reiter Testrunner.");
}
```

```java VorratC.java
public class VorratC {
    protected static int erzeugt = 0;

    public VorratC() {
        erzeugt = erzeugt + 1;
    }
}
```

```java CTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class CTest extends VorratC {
    @Test
    void testProtectedStatic() {
        int vorher = VorratC.erzeugt;
        new VorratC();
        assertEquals(vorher + 1, VorratC.erzeugt, "protected static zaehlt.");
    }
}
```

:::

## D: static final Feld

:::codebude{id="206f17501f14fd4c33c61ff73afb10f30c9c28a1f8d1303402e0fed67fe1aff8" height="480px" dock="Java: D: static final Feld"}

```java Main.java
void main() {
    IO.println("Tests im Reiter Testrunner.");
}
```

```java VorratD.java
public class VorratD {
    public static final int[] STUFEN = {1, 2, 3};

    public int erstes() {
        return STUFEN[0];
    }

    public void aendere() {
        STUFEN[0] = 99;
    }
}
```

```java DTest.java
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class DTest {
    @Test
    void testInhaltAenderbar() {
        VorratD v = new VorratD();
        assertEquals(1, v.erstes(), "Vorher 1.");
        v.aendere();
        assertEquals(99, v.erstes(), "final schuetzt nur die Referenz.");
    }
}
```

:::
