import java.awt.BorderLayout;
import java.awt.Font;
import java.awt.GridLayout;
import javax.swing.BorderFactory;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JProgressBar;
import javax.swing.SwingConstants;

/** Die Oberfläche für den Einlass, gebaut mit Swing. */
public class EinlassFenster implements EinlassBeobachter {

    private Einlass einlass;
    private JFrame fenster;
    private JLabel anzeige;
    private JLabel hinweis;
    private JProgressBar balken;

    public EinlassFenster(Einlass pEinlass) {
        einlass = pEinlass;

        anzeige = new JLabel("", SwingConstants.CENTER);
        anzeige.setFont(new Font(Font.SANS_SERIF, Font.BOLD, 28));
        balken = new JProgressBar(0, einlass.getMaximum());
        hinweis = new JLabel(" ", SwingConstants.CENTER);

        JButton kommt = new JButton("kommt");
        kommt.addActionListener(ereignis -> this.kommtGedrueckt());
        JButton geht = new JButton("geht");
        geht.addActionListener(ereignis -> this.gehtGedrueckt());

        // Zwei Knöpfe nebeneinander, gleich breit, mit 20 Pixeln Abstand
        JPanel knoepfe = new JPanel(new GridLayout(1, 2, 20, 0));
        knoepfe.add(kommt);
        knoepfe.add(geht);

        // Drei Zeilen untereinander
        JPanel mitte = new JPanel(new GridLayout(3, 1, 0, 10));
        mitte.add(anzeige);
        mitte.add(balken);
        mitte.add(hinweis);

        JPanel flaeche = new JPanel(new BorderLayout(0, 10));
        flaeche.setBorder(BorderFactory.createEmptyBorder(20, 20, 20, 20));
        flaeche.add(mitte, BorderLayout.CENTER);
        flaeche.add(knoepfe, BorderLayout.SOUTH);

        fenster = new JFrame("Einlass");
        fenster.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        fenster.add(flaeche);
        fenster.setSize(480, 360);

        einlass.setBeobachter(this);
        this.einlassGeaendert();
    }

    /** Macht das Fenster sichtbar. */
    public void zeige() {
        fenster.setVisible(true);
    }

    @Override
    public void einlassGeaendert() {
        anzeige.setText("Aula: " + einlass.getAnzahl() + " von " + einlass.getMaximum());
        balken.setValue(einlass.getAnzahl());
        hinweis.setText(einlass.istVoll() ? "Der Raum ist voll." : " ");
    }

    private void kommtGedrueckt() {
        if (!einlass.betreten()) {
            hinweis.setText("Bitte warten. Der Raum ist voll.");
        }
    }

    private void gehtGedrueckt() {
        if (!einlass.verlassen()) {
            hinweis.setText("Es ist niemand mehr im Raum.");
        }
    }
}
