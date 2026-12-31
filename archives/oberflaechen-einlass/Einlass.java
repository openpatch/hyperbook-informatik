/**
 * Zählt, wie viele Personen gerade in einem Raum sind.
 *
 * Die Klasse kennt keine Fenster, keine Knöpfe und keine Farben. Deshalb
 * passt sie zu jeder Oberfläche.
 */
public class Einlass {

    private int maximum;
    private int anzahl;
    private EinlassBeobachter beobachter;

    /**
     * Erzeugt einen leeren Raum.
     *
     * @param pMaximum so viele Personen dürfen hinein, mindestens 1;
     *                 bei kleineren Werten gilt 1
     */
    public Einlass(int pMaximum) {
        maximum = Math.max(1, pMaximum);
        anzahl = 0;
    }

    /** Legt fest, wer von Änderungen erfährt. Mit null erfährt es niemand. */
    public void setBeobachter(EinlassBeobachter pBeobachter) {
        beobachter = pBeobachter;
    }

    /** Eine Person möchte hinein. Liefert false, wenn der Raum voll ist. */
    public boolean betreten() {
        if (this.istVoll()) {
            return false;
        }
        anzahl++;
        this.melde();
        return true;
    }

    /** Eine Person geht. Liefert false, wenn der Raum schon leer ist. */
    public boolean verlassen() {
        if (anzahl == 0) {
            return false;
        }
        anzahl--;
        this.melde();
        return true;
    }

    public int getAnzahl() {
        return anzahl;
    }

    public int getMaximum() {
        return maximum;
    }

    public int getFreiePlaetze() {
        return maximum - anzahl;
    }

    public boolean istVoll() {
        return anzahl == maximum;
    }

    private void melde() {
        if (beobachter != null) {
            beobachter.einlassGeaendert();
        }
    }
}
