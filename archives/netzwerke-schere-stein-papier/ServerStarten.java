void main() {
    SspServer server = new SspServer(5555);
    if (server.isOpen()) {
        IO.println("Der Server läuft auf Port 5555. Beenden mit Strg+C.");
    } else {
        IO.println("Port 5555 ist belegt. Läuft der Server schon in einem anderen Fenster?");
    }
}
