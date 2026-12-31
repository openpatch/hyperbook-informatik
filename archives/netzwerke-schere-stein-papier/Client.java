import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

/**
 * Eigene Umsetzung für dieses Hyperbook. Sie ist NICHT die offizielle Klasse,
 * hat aber dieselbe dokumentierte Schnittstelle wie die Klasse Client der
 * Materialien zum Zentralabitur Informatik in NRW.
 *
 * Objekte von Unterklassen der abstrakten Klasse Client verbinden sich über
 * TCP/IP mit einem Server. Nachrichten werden zeilenweise verschickt. Der
 * Empfang läuft nebenläufig in einem eigenen Thread.
 */
public abstract class Client {

    private Socket socket;
    private PrintWriter ausgang;
    private volatile boolean verbunden;

    /** Baut eine Verbindung zum Server auf. Gelingt das nicht, bleibt der Client unverbunden. */
    public Client(String pServerIP, int pServerPort) {
        try {
            socket = new Socket();
            socket.connect(new InetSocketAddress(pServerIP, pServerPort), 5000);
            ausgang = new PrintWriter(socket.getOutputStream(), true, StandardCharsets.UTF_8);
            BufferedReader eingang = new BufferedReader(
                    new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8));
            verbunden = true;
            Thread empfang = new Thread(() -> empfange(eingang));
            empfang.setDaemon(true);
            empfang.start();
        } catch (IOException | IllegalArgumentException e) {
            schliesseSocket();
        }
    }

    /** Liefert true, wenn der Client gerade mit dem Server verbunden ist. */
    public boolean isConnected() {
        return verbunden;
    }

    /** Sendet eine Nachricht an den Server. Schlägt das fehl, geschieht nichts. */
    public void send(String pMessage) {
        if (verbunden && pMessage != null) {
            synchronized (ausgang) {
                ausgang.println(pMessage);
            }
        }
    }

    /** Trennt die Verbindung zum Server. */
    public void close() {
        schliesseSocket();
    }

    /** Wird aufgerufen, wenn eine Nachricht vom Server angekommen ist. */
    public abstract void processMessage(String pMessage);

    private void empfange(BufferedReader pEingang) {
        try {
            String zeile = pEingang.readLine();
            while (zeile != null) {
                processMessage(zeile);
                zeile = pEingang.readLine();
            }
        } catch (IOException e) {
            // Die Verbindung ist unterbrochen oder wurde geschlossen.
        } finally {
            schliesseSocket();
        }
    }

    private void schliesseSocket() {
        verbunden = false;
        try {
            socket.close();
        } catch (IOException e) {
            // Mehr als schließen können wir hier nicht tun.
        }
    }
}
