/** Eine Nachricht des Servers und die Adresse des Clients, der sie bekommen soll. */
public class Antwort {

    private String adresse;
    private String text;

    public Antwort(String pAdresse, String pText) {
        adresse = pAdresse;
        text = pText;
    }

    public String getAdresse() {
        return adresse;
    }

    public String getText() {
        return text;
    }
}
