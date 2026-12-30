import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class KarteTest {
   @Test
   void offenerRaum() {
      Karte k = new Karte(new String[] { "#####", "#...#", "#...#", "#####" });
      assertTrue(k.istErreichbar(2, 3), "Im offenen Raum ist das Ziel erreichbar.");
   }

   @Test
   void eingemauert() {
      Karte k = new Karte(new String[] { "#####", "#.#.#", "#####" });
      assertFalse(k.istErreichbar(1, 3), "Eine geschlossene Wand trennt das Ziel ab.");
   }

   @Test
   void startNebenMauer() {
      Karte k = new Karte(new String[] { "###", "#.#", "###" });
      assertTrue(k.istErreichbar(1, 1), "Das Startfeld selbst ist erreichbar.");
      assertFalse(k.istErreichbar(0, 1), "Eine Mauer ist kein erreichbares Ziel.");
   }

   @Test
   void ausserhalb() {
      Karte k = new Karte(new String[] { "...", "..." });
      assertFalse(k.istErreichbar(-1, 0), "Außerhalb gibt es keinen Zielplatz.");
   }
}
