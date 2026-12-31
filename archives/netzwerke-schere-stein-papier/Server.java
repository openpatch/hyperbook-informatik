import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Eigene Umsetzung für dieses Hyperbook. Sie ist NICHT die offizielle Klasse,
 * hat aber dieselbe dokumentierte Schnittstelle wie die Klasse Server der
 * Materialien zum Zentralabitur Informatik in NRW.
 *
 * Objekte von Unterklassen der abstrakten Klasse Server bieten über TCP/IP
 * einen Dienst an. Nachrichten werden zeilenweise verschickt. Neue
 * Verbindungen, Nachrichten und Verbindungsenden werden nebenläufig in
 * mehreren Threads behandelt, die process-Methoden also nicht synchronisiert
 * aufgerufen.
 */
public abstract class Server {

    private ServerSocket serverSocket;
    private final List<Verbindung> verbindungen = new CopyOnWriteArrayList<>();

    /** Bietet auf dem Port einen Dienst an. Ist der Port belegt, bleibt der Server geschlossen. */
    public Server(int pPort) {
        try {
            serverSocket = new ServerSocket(pPort);
            new Thread(this::nimmAn).start();
        } catch (IOException | IllegalArgumentException e) {
            serverSocket = null;
        }
    }

    /** Liefert true, wenn der Server seinen Dienst anbietet. */
    public boolean isOpen() {
        return serverSocket != null && !serverSocket.isClosed();
    }

    /** Liefert true, wenn der Server mit dem angegebenen Client verbunden ist. */
    public boolean isConnectedTo(String pClientIP, int pClientPort) {
        return suche(pClientIP, pClientPort) != null;
    }

    /** Sendet eine Nachricht an einen Client. Schlägt das fehl, geschieht nichts. */
    public void send(String pClientIP, int pClientPort, String pMessage) {
        Verbindung v = suche(pClientIP, pClientPort);
        if (v != null) {
            v.sende(pMessage);
        }
    }

    /** Sendet eine Nachricht an alle verbundenen Clients. */
    public void sendToAll(String pMessage) {
        for (Verbindung v : verbindungen) {
            v.sende(pMessage);
        }
    }

    /** Trennt die Verbindung zu einem Client. Vorher wird processClosingConnection aufgerufen. */
    public void closeConnection(String pClientIP, int pClientPort) {
        Verbindung v = suche(pClientIP, pClientPort);
        if (v != null) {
            melde(v);
            v.schliesse();
        }
    }

    /** Trennt alle Verbindungen und beendet den Dienst. */
    public void close() {
        if (!isOpen()) {
            return;
        }
        try {
            serverSocket.close();
        } catch (IOException e) {
            // Mehr als schließen können wir hier nicht tun.
        }
        for (Verbindung v : verbindungen) {
            closeConnection(v.ip, v.port);
        }
    }

    /** Wird aufgerufen, wenn sich ein Client verbunden hat. */
    public abstract void processNewConnection(String pClientIP, int pClientPort);

    /** Wird aufgerufen, wenn eine Nachricht von einem Client angekommen ist. */
    public abstract void processMessage(String pClientIP, int pClientPort, String pMessage);

    /** Wird aufgerufen, wenn die Verbindung zu einem Client endet. */
    public abstract void processClosingConnection(String pClientIP, int pClientPort);

    // Wartet in einem eigenen Thread auf neue Clients.
    private void nimmAn() {
        while (isOpen()) {
            try {
                Verbindung v = new Verbindung(serverSocket.accept());
                verbindungen.add(v);
                processNewConnection(v.ip, v.port);
                Thread t = new Thread(v::lies);
                t.setDaemon(true);
                t.start();
            } catch (IOException e) {
                // Der Server wurde geschlossen oder ein Client war zu schnell wieder weg.
            }
        }
    }

    private Verbindung suche(String pClientIP, int pClientPort) {
        for (Verbindung v : verbindungen) {
            if (v.ip.equals(pClientIP) && v.port == pClientPort) {
                return v;
            }
        }
        return null;
    }

    // Meldet das Ende einer Verbindung genau einmal: Nur wer sie entfernt, meldet.
    private void melde(Verbindung pVerbindung) {
        if (verbindungen.contains(pVerbindung) && pVerbindung.beginneEnde()) {
            processClosingConnection(pVerbindung.ip, pVerbindung.port);
            verbindungen.remove(pVerbindung);
        }
    }

    /** Eine Verbindung zu einem Client. Sie liest in ihrem eigenen Thread. */
    private class Verbindung {

        private final Socket socket;
        private final String ip;
        private final int port;
        private final BufferedReader eingang;
        private final PrintWriter ausgang;
        private boolean endet;

        private Verbindung(Socket pSocket) throws IOException {
            socket = pSocket;
            ip = pSocket.getInetAddress().getHostAddress();
            port = pSocket.getPort();
            eingang = new BufferedReader(
                    new InputStreamReader(pSocket.getInputStream(), StandardCharsets.UTF_8));
            ausgang = new PrintWriter(pSocket.getOutputStream(), true, StandardCharsets.UTF_8);
        }

        private void lies() {
            try {
                String zeile = eingang.readLine();
                while (zeile != null) {
                    processMessage(ip, port, zeile);
                    zeile = eingang.readLine();
                }
            } catch (IOException e) {
                // Die Verbindung ist unterbrochen oder wurde geschlossen.
            } finally {
                schliesse();
                melde(this);
            }
        }

        private synchronized void sende(String pMessage) {
            ausgang.println(pMessage);
        }

        private synchronized boolean beginneEnde() {
            boolean erstes = !endet;
            endet = true;
            return erstes;
        }

        private void schliesse() {
            try {
                socket.close();
            } catch (IOException e) {
                // Mehr als schließen können wir hier nicht tun.
            }
        }
    }
}
