void main() {
    String ip = IO.readln("IP-Adresse des Servers (Enter für diesen Rechner): ");
    if (ip == null || ip.isBlank()) {
        ip = "127.0.0.1";
    }

    SspClient client = new SspClient(ip.trim(), 5555);
    if (!client.isConnected()) {
        IO.println("Keine Verbindung. Läuft der Server? Stimmt die Adresse?");
        return;
    }

    IO.println("Verbunden. Schreibe Nachrichten nach dem Protokoll, zum Beispiel: ANMELDEN Ada");
    while (client.isConnected()) {
        String zeile = IO.readln();
        if (zeile == null) {
            client.close();
        } else if (!zeile.isBlank()) {
            client.send(zeile.trim());
        }
    }
    IO.println("Die Verbindung ist getrennt.");
}
