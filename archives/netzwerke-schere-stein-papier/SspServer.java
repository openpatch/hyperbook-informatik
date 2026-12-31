import nrw.Queue;

/** Verbindet das Netzwerk (Klasse Server) mit den Regeln (Klasse Spielleitung). */
public class SspServer extends Server {

    private Spielleitung leitung = new Spielleitung();

    public SspServer(int pPort) {
        super(pPort);
    }

    @Override
    public synchronized void processNewConnection(String pClientIP, int pClientPort) {
        IO.println(pClientIP + ":" + pClientPort + " ist verbunden.");
    }

    // synchronized: Jeder Client hat seinen eigenen Thread. Nur einer darf
    // gleichzeitig mit der Spielleitung arbeiten.
    @Override
    public synchronized void processMessage(String pClientIP, int pClientPort, String pMessage) {
        IO.println(pClientIP + ":" + pClientPort + " > " + pMessage);
        verschicke(leitung.verarbeite(pClientIP + ":" + pClientPort, pMessage));
    }

    @Override
    public synchronized void processClosingConnection(String pClientIP, int pClientPort) {
        IO.println(pClientIP + ":" + pClientPort + " ist weg.");
        verschicke(leitung.trenne(pClientIP + ":" + pClientPort));
    }

    private void verschicke(Queue<Antwort> pAntworten) {
        while (!pAntworten.isEmpty()) {
            Antwort antwort = pAntworten.front();
            pAntworten.dequeue();

            // Die Adresse hat die Form ip:port. Der Port steht nach dem letzten Doppelpunkt.
            int stelle = antwort.getAdresse().lastIndexOf(":");
            String ip = antwort.getAdresse().substring(0, stelle);
            int port = Integer.parseInt(antwort.getAdresse().substring(stelle + 1));

            IO.println(antwort.getAdresse() + " < " + antwort.getText());
            send(ip, port, antwort.getText());
            if (antwort.getText().equals("TSCHUESS")) {
                closeConnection(ip, port);
            }
        }
    }
}
