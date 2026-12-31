import javax.swing.SwingUtilities;

/** Startet die Swing-Oberfläche. */
void main() {
    Einlass einlass = new Einlass(5);
    // Swing verlangt, dass Fenster in seinem eigenen Thread entstehen.
    SwingUtilities.invokeLater(() -> new EinlassFenster(einlass).zeige());
}
