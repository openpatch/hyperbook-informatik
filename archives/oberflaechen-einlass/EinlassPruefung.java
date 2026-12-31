/** Prüft die Klasse Einlass ohne Fenster und ohne JUnit. */
int fehler = 0;
int meldungen = 0;

void main() {
    Einlass einlass = new Einlass(2);
    einlass.setBeobachter(() -> meldungen++);

    pruefe("leer: verlassen wird abgelehnt", !einlass.verlassen());
    pruefe("abgelehnt: keine Meldung", meldungen == 0);
    pruefe("erste Person darf hinein", einlass.betreten());
    pruefe("zweite Person darf hinein", einlass.betreten());
    pruefe("dritte Person wird abgelehnt", !einlass.betreten());
    pruefe("Anzahl bleibt 2", einlass.getAnzahl() == 2);
    pruefe("Raum ist voll", einlass.istVoll());
    pruefe("genau zwei Meldungen", meldungen == 2);
    pruefe("eine Person geht", einlass.verlassen());
    pruefe("ein Platz ist frei", einlass.getFreiePlaetze() == 1);
    pruefe("Maximum ist mindestens 1", new Einlass(-5).getMaximum() == 1);
    pruefe("ohne Beobachter geht es auch", new Einlass(3).betreten());

    IO.println(fehler == 0 ? "Alle Prüfungen bestanden." : fehler + " Prüfungen gescheitert.");
}

void pruefe(String pName, boolean pBestanden) {
    if (!pBestanden) {
        fehler++;
    }
    IO.println((pBestanden ? "ok      " : "FEHLER  ") + pName);
}
