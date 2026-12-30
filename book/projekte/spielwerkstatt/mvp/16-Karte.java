public class Karte {
   private String[] plan;

   public Karte(String[] pPlan) {
      plan = pPlan;
   }

   public boolean istErreichbar(int z, int s) {
      boolean[][] besucht = new boolean[plan.length][];
      for (int i = 0; i < plan.length; i++) besucht[i] = new boolean[plan[i].length()];
      return this.suche(1, 1, z, s, besucht);
   }

   private boolean suche(int z, int s, int zielZ, int zielS, boolean[][] besucht) {
      if (z < 0 || z >= plan.length || s < 0 || s >= plan[z].length()) return false;
      if (plan[z].charAt(s) == '#' || besucht[z][s]) return false;
      besucht[z][s] = true;
      if (z == zielZ && s == zielS) return true;
      return (
         this.suche(z - 1, s, zielZ, zielS, besucht) ||
         this.suche(z + 1, s, zielZ, zielS, besucht) ||
         this.suche(z, s - 1, zielZ, zielS, besucht) ||
         this.suche(z, s + 1, zielZ, zielS, besucht)
      );
   }
}
