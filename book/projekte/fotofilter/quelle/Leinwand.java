import org.openpatch.scratch.Color;
import org.openpatch.scratch.Pen;
import org.openpatch.scratch.Stage;
import org.openpatch.scratch.Window;

public class Leinwand {

    /* Diese Klasse gehoert zum Werkzeug, nicht zum Lernstoff. Sie nimmt
       Gitter entgegen und zeichnet sie nebeneinander - mehr nicht. Du musst
       sie nicht verstehen, um das Projekt zu bearbeiten, aber du darfst
       hineinsehen. */

    private static final int ZELLE_BREITE = 280;
    private static final int ZELLE_HOEHE = 210;
    private static final int RAND = 10;

    private int spalten;
    private int naechste;
    private Stage buehne;
    private Pen stift;

    /** Legt eine Buehne an, auf der pAnzahl Bilder Platz haben. */
    public Leinwand(int pAnzahl) {
        // Mehr als drei Bilder nebeneinander passen nicht in den Ausgabe-
        // bereich. Ab vieren werden sie deshalb auf zwei Reihen verteilt.
        spalten = pAnzahl;
        if (pAnzahl > 3) {
            spalten = (pAnzahl + 1) / 2;
        }
        int reihen = (pAnzahl + spalten - 1) / spalten;

        Window fenster = new Window(
            spalten * (ZELLE_BREITE + RAND) + RAND,
            reihen * (ZELLE_HOEHE + RAND) + RAND);
        buehne = new Stage();
        // Heller Hintergrund: sonst ist ein schwarzer Bildrand, wie ihn jeder
        // Nachbarschaftsfilter hinterlaesst, vom Rand der Buehne nicht zu
        // unterscheiden.
        buehne.setColor(new Color("#eeeeee"));
        stift = new Pen();
        stift.setSize(1);
        buehne.add(stift);
        fenster.setStage(buehne);
        naechste = 0;
    }

    /** Zeigt ein Graustufengitter an der naechsten freien Stelle. */
    public void zeige(int[][] pGrau) {
        zeige(pGrau, pGrau, pGrau);
    }

    /** Zeigt ein Farbbild aus drei Kanaelen an der naechsten freien Stelle. */
    public void zeige(int[][] pRot, int[][] pGruen, int[][] pBlau) {
        int hoehe = pRot.length;
        int breite = pRot[0].length;

        // Das Bild fuellt die Zelle, behaelt aber sein Seitenverhaeltnis -
        // ein hochkant gedrehtes Bild wird sonst in die Breite gezerrt.
        int zeigeBreite = ZELLE_BREITE;
        int zeigeHoehe = hoehe * ZELLE_BREITE / breite;
        if (zeigeHoehe > ZELLE_HOEHE) {
            zeigeHoehe = ZELLE_HOEHE;
            zeigeBreite = breite * ZELLE_HOEHE / hoehe;
        }

        int zelleLinks = RAND + (naechste % spalten) * (ZELLE_BREITE + RAND);
        int zelleOben = RAND + (naechste / spalten) * (ZELLE_HOEHE + RAND);
        int links = zelleLinks + (ZELLE_BREITE - zeigeBreite) / 2;
        int oben = zelleOben + (ZELLE_HOEHE - zeigeHoehe) / 2;

        for (int zeile = 0; zeile < hoehe; zeile++) {
            for (int spalte = 0; spalte < breite; spalte++) {
                stift.setColor(
                    begrenzt(pRot[zeile][spalte]),
                    begrenzt(pGruen[zeile][spalte]),
                    begrenzt(pBlau[zeile][spalte]));
                kaestchen(
                    links + spalte * zeigeBreite / breite,
                    links + (spalte + 1) * zeigeBreite / breite - 1,
                    oben + zeile * zeigeHoehe / hoehe,
                    oben + (zeile + 1) * zeigeHoehe / hoehe - 1);
            }
        }
        naechste = naechste + 1;
    }

    /**
     * Fuellt ein Kaestchen mit der Farbe des Stifts, eine waagerechte Linie
     * unter der anderen. Gezaehlt wird von oben links, die Buehne zaehlt aber
     * von der Mitte aus und nach oben: Deshalb wird hier umgerechnet.
     */
    private void kaestchen(int pLinks, int pRechts, int pOben, int pUnten) {
        double mitteX = buehne.getWidth() / 2.0;
        double mitteY = buehne.getHeight() / 2.0;
        for (int y = pOben; y <= pUnten; y++) {
            stift.setPosition(pLinks + 0.5 - mitteX, mitteY - y - 0.5);
            stift.down();
            stift.setPosition(pRechts + 0.5 - mitteX, mitteY - y - 0.5);
            stift.up();
        }
    }

    /**
     * Haelt einen Wert zwischen 0 und 255. Filter rechnen leicht darueber
     * hinaus - dann wird hier abgeschnitten, statt eine Farbe zu erfinden.
     */
    private int begrenzt(int pWert) {
        if (pWert < 0) {
            return 0;
        }
        if (pWert > 255) {
            return 255;
        }
        return pWert;
    }
}
