/**
 * Vereinfachter Nachbau von java.util.concurrent.Semaphore.
 */
public class Semaphore {

   private int frei;

   public Semaphore(int pFrei) {
      frei = pFrei;
   }

   /** Wartet, bis ein Platz frei ist, und belegt ihn. */
   public void acquire() {
      while (!nimm()) {
         Pause.fuer(1);
      }
   }

   /** Gibt den Platz wieder frei. */
   public synchronized void release() {
      frei = frei + 1;
   }

   private synchronized boolean nimm() {
      if (frei == 0) {
         return false;
      }
      frei = frei - 1;
      return true;
   }
}
