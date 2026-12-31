/** Was der Server über einen angemeldeten Client weiß. */
public class Spieler {

    private String adresse;
    private String name;
    private String zustand;
    private String wahl;

    public Spieler(String pAdresse, String pName) {
        adresse = pAdresse;
        name = pName;
        zustand = "WARTEND";
        wahl = "";
    }

    public String getAdresse() {
        return adresse;
    }

    public String getName() {
        return name;
    }

    /** Liefert WARTEND, AMZUG oder GEWAEHLT. */
    public String getZustand() {
        return zustand;
    }

    public void setZustand(String pZustand) {
        zustand = pZustand;
    }

    public String getWahl() {
        return wahl;
    }

    public void setWahl(String pWahl) {
        wahl = pWahl;
    }
}
