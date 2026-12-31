/**
 * Wer diese Schnittstelle erfüllt, kann bei einem Einlass angemeldet werden
 * und erfährt dann davon, wenn sich die Zahl der Personen ändert.
 */
public interface EinlassBeobachter {

    /**
     * Wird nach jeder Änderung aufgerufen. Die neuen Werte fragt man beim
     * Einlass ab. Abgelehnte Versuche werden nicht gemeldet.
     */
    void einlassGeaendert();
}
