import nrw.Queue;

/**
 * Die Regeln des Protokolls „Schere, Stein, Papier“, Fassung 1.
 * Die Klasse weiß nichts vom Netzwerk: Sie bekommt eine Nachricht und
 * liefert die Antworten, die verschickt werden sollen.
 */
public class Spielleitung {

    private Spieler erster;
    private Spieler zweiter;
    private Queue<Antwort> antworten;

    /** Verarbeitet eine Nachricht und liefert die Antworten in der richtigen Reihenfolge. */
    public Queue<Antwort> verarbeite(String pAdresse, String pNachricht) {
        antworten = new Queue<>();
        String[] teile = pNachricht.trim().split(" ");
        Spieler spieler = suche(pAdresse);

        if (teile[0].equals("ANMELDEN") && teile.length == 2 && spieler == null && !istVoll()) {
            meldeAn(new Spieler(pAdresse, teile[1]));
        } else if (teile[0].equals("WAHL") && teile.length == 2 && istGeste(teile[1])
                && spieler != null && spieler.getZustand().equals("AMZUG")) {
            waehle(spieler, teile[1]);
        } else if (teile[0].equals("ENDE") && teile.length == 1 && spieler != null) {
            antworte(spieler, "TSCHUESS");
            entferne(spieler);
        }
        // Fassung 1 sagt nichts zu allen anderen Nachrichten. Der Server schweigt.
        return antworten;
    }

    /** Wird aufgerufen, wenn eine Verbindung endet. Fassung 1 hat dafür keine Regel. */
    public Queue<Antwort> trenne(String pAdresse) {
        antworten = new Queue<>();
        return antworten;
    }

    private void meldeAn(Spieler pSpieler) {
        if (erster == null) {
            erster = pSpieler;
        } else {
            zweiter = pSpieler;
        }
        antworte(pSpieler, "WILLKOMMEN " + pSpieler.getName());

        if (istVoll()) {
            Spieler gegner = gegnerVon(pSpieler);
            pSpieler.setZustand("AMZUG");
            gegner.setZustand("AMZUG");
            antworte(pSpieler, "START " + gegner.getName());
            antworte(gegner, "START " + pSpieler.getName());
        }
    }

    private void waehle(Spieler pSpieler, String pGeste) {
        pSpieler.setWahl(pGeste);
        pSpieler.setZustand("GEWAEHLT");
        antworte(pSpieler, "ANGENOMMEN");

        Spieler gegner = gegnerVon(pSpieler);
        if (gegner.getZustand().equals("GEWAEHLT")) {
            antworte(pSpieler, "ERGEBNIS " + urteil(pGeste, gegner.getWahl()) + " " + gegner.getWahl());
            antworte(gegner, "ERGEBNIS " + urteil(gegner.getWahl(), pGeste) + " " + pGeste);
            pSpieler.setZustand("AMZUG");
            gegner.setZustand("AMZUG");
        }
    }

    private void entferne(Spieler pSpieler) {
        Spieler gegner = gegnerVon(pSpieler);
        erster = gegner;
        zweiter = null;
        if (gegner != null) {
            gegner.setZustand("WARTEND");
            antworte(gegner, "GEGNERWEG");
        }
    }

    /** Liefert GEWONNEN, VERLOREN oder UNENTSCHIEDEN aus Sicht der ersten Geste. */
    public String urteil(String pEigene, String pAndere) {
        if (pEigene.equals(pAndere)) {
            return "UNENTSCHIEDEN";
        }
        boolean gewonnen = pEigene.equals("SCHERE") && pAndere.equals("PAPIER")
                || pEigene.equals("STEIN") && pAndere.equals("SCHERE")
                || pEigene.equals("PAPIER") && pAndere.equals("STEIN");
        return gewonnen ? "GEWONNEN" : "VERLOREN";
    }

    private boolean istGeste(String pText) {
        return pText.equals("SCHERE") || pText.equals("STEIN") || pText.equals("PAPIER");
    }

    private boolean istVoll() {
        return erster != null && zweiter != null;
    }

    private Spieler suche(String pAdresse) {
        if (erster != null && erster.getAdresse().equals(pAdresse)) {
            return erster;
        }
        if (zweiter != null && zweiter.getAdresse().equals(pAdresse)) {
            return zweiter;
        }
        return null;
    }

    private Spieler gegnerVon(Spieler pSpieler) {
        return pSpieler == erster ? zweiter : erster;
    }

    private void antworte(Spieler pSpieler, String pText) {
        antworten.enqueue(new Antwort(pSpieler.getAdresse(), pText));
    }
}
