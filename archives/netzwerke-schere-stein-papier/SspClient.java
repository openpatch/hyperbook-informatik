/** Zeigt jede Nachricht des Servers in der Konsole an. */
public class SspClient extends Client {

    public SspClient(String pServerIP, int pServerPort) {
        super(pServerIP, pServerPort);
    }

    @Override
    public void processMessage(String pMessage) {
        IO.println("Server: " + pMessage);
        if (pMessage.equals("TSCHUESS")) {
            IO.println("Das Spiel ist beendet. Drücke Enter.");
        }
    }
}
