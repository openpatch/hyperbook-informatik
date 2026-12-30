/** Lässt den aktuellen Thread kurz warten. */
public class Pause {

   public static void fuer(int pMillisekunden) {
      try {
         Thread.sleep(pMillisekunden);
      } catch (InterruptedException e) {
         Thread.currentThread().interrupt();
      }
   }
}
