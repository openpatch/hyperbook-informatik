---
title: Wort für Wort
index: 1
permaid: ki-wort-fuer-wort
scripts:
  - /wc/ki-bigramm.js
---

# Wort für Wort

„Es war einmal ein …“ Welches Wort kommt als Nächstes? Du hast sofort eine Vermutung, und die meisten anderen haben eine ähnliche. Mit genau dieser Art von Vermutung erzeugen Sprachmodelle ihre Texte.

## Zählen, was folgt

Unser kleines Sprachmodell liest nur diesen Trainingstext:

> Der Hund bellt. Der Hund schläft. Der Hund bellt laut. Die Katze schläft. Die Katze jagt den Hund.

::::snippet{#aufgabe}

**Basisaufgabe: Von Hand zählen**

Groß- und Kleinschreibung spielt keine Rolle, und der Punkt zählt wie ein eigenes Wort.

a) Suche alle Stellen mit dem Wort *Hund*. Welches Wort oder Zeichen folgt jeweils? Lege eine Strichliste an.

b) Mit welcher Wahrscheinlichkeit kommt nach *Hund* das Wort *bellt*? Und *schläft*?

c) Was folgt immer auf *der*?

::::

:::::collapsible{title="Tipp 1: zu a)"}

*Hund* kommt viermal vor, auch im letzten Satz.

:::::

:::::collapsible{title="Tipp 2: zu b)"}

Wahrscheinlichkeit = wie oft dieses Wort folgt, geteilt durch alle Stellen mit *Hund*.

:::::

::::protect{password="ki-6-1-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Nach *Hund*: *bellt* zweimal, *schläft* einmal, Punkt einmal.

b) *bellt*: 2 von 4, also 50 %. *schläft*: 1 von 4, also 25 %.

c) *Hund*, dreimal von dreimal, also 100 %. *Der Katze* kann dieses Modell nie sagen.

::::

::::snippet{#definition}

Ein **Sprachmodell** berechnet, welches Wort mit welcher **Wahrscheinlichkeit** als Nächstes kommt, und wählt danach eines aus. Das wiederholt es, bis der Text fertig ist.

Unser Modell schaut nur auf das **eine** Wort davor. Es heißt :t[Bigramm-Modell]{#bigramm}. Große Sprachmodelle berücksichtigen sehr viel mehr Text davor. Sie arbeiten mit Wortstücken, den :t[Tokens]{#token}, statt mit ganzen Wörtern.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Texte erzeugen**

Das Werkzeug nennt den Trainingstext *Korpus* und jedes Wort oder Satzzeichen ein *Token*.

a) Vergleiche deine Strichliste mit der Tabelle im Werkzeug. Klicke dazu links auf *hund*.

b) Stelle unter *Text erzeugen* als Start *die* ein und erzeuge zehn Tokens. Wiederhole das einige Male.

c) Ergänze den Trainingstext um den Satz *Der Hund jagt die Katze.* und erzeuge erneut Texte. Finde einen Satz, der **nicht** im Trainingstext steht, aber richtiges Deutsch ist.

d) Finde einen Satz, der **kein** richtiges Deutsch ist. Erkläre, wie er entstanden ist.

e) Schalte *zufällig nach Wahrscheinlichkeit* aus. Was ändert sich, wenn immer das häufigste Wort gewählt wird?

::::

<ki-bigramm id="ki-wort-fuer-wort-hund" sauber korpus="Der Hund bellt. Der Hund schläft. Der Hund bellt laut. Die Katze schläft. Die Katze jagt den Hund."></ki-bigramm>

:::::collapsible{title="Tipp zu d)"}

Achte darauf, wie es nach „die katze jagt den hund“ weitergeht. Woran erinnert sich das Modell in diesem Moment noch?

:::::

::::protect{password="ki-6-1-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

c) Jetzt kann zum Beispiel „der hund jagt den hund .“ oder „die katze jagt die katze .“ entstehen. Beide Sätze stehen nicht im Trainingstext. Das Modell hat sie neu zusammengesetzt.

d) Zum Beispiel „die katze jagt den hund bellt laut .“ Nach *hund* kennt das Modell nur noch dieses eine Wort. Dass der Satz mit *die katze jagt* begonnen hat, hat es vergessen. Auf *hund* folgt oft *bellt*, also schreibt es *bellt*.

e) Der Text wiederholt sich bald im Kreis, und jeder Versuch liefert dasselbe Ergebnis. Der Zufall sorgt für Abwechslung.

::::

## Klingt richtig, ist falsch

Jetzt bekommt das Modell nur **wahre** Sätze zu lesen:

> Berlin ist die Hauptstadt von Deutschland. Paris ist die Hauptstadt von Frankreich. Rom ist die Hauptstadt von Italien. Düsseldorf ist die Hauptstadt von Nordrhein-Westfalen.

::::snippet{#aufgabe}

**Vorhersage:** Kann ein Modell, das nur wahre Sätze gelesen hat, einen falschen Satz erzeugen? Notiere deine Vermutung. Erzeuge dann mehrmals Text mit dem Start *berlin*.

::textinput{id="ki-wort-fuer-wort-vorhersage" placeholder="Ich vermute …, weil … Ergebnis: …" height="100px"}

::::

<ki-bigramm id="ki-wort-fuer-wort-staedte" sauber ansicht="tabelle,erzeugen" korpus="Berlin ist die Hauptstadt von Deutschland. Paris ist die Hauptstadt von Frankreich. Rom ist die Hauptstadt von Italien. Düsseldorf ist die Hauptstadt von Nordrhein-Westfalen."></ki-bigramm>

:::::collapsible{title="Tipp: Wo entsteht der Fehler?"}

Klicke in der Tabelle auf das Wort *von*. Wie viele mögliche Nachfolger gibt es?

:::::

::::protect{password="ki-6-1-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

Ja. Nach *von* folgen vier Ländernamen, jeder mit 25 %. Das Modell weiß nicht mehr, dass der Satz mit *berlin* begann. Nur etwa jeder vierte Satz über Berlin ist deshalb wahr. In drei von vier Fällen behauptet es zum Beispiel „berlin ist die hauptstadt von italien“.

Der Satzbau stimmt immer. Nichts am Text verrät, dass der Inhalt falsch ist.

::::

::::snippet{#merken}

Ein Sprachmodell wählt, was **wahrscheinlich** klingt. Ob es **wahr** ist, prüft es dabei nicht. Eine überzeugend klingende, aber falsche Ausgabe nennt man :t[Halluzination]{#halluzination}.

Große Sprachmodelle machen viel seltener solche einfachen Fehler, weil sie mehr Zusammenhang berücksichtigen. Ausgeschlossen sind Fehler aber auch bei ihnen nicht.

::::

::::snippet{#challenge}

**Knobelaufgabe: Repariere das Modell**

a) Ergänze oder verändere den Trainingstext so, dass das Modell mit dem Start *berlin* **immer** etwas Wahres sagt. Der Satzbau darf sich ändern.

b) Warum hilft es nicht, denselben wahren Text zehnmal hineinzukopieren?

c) Wie müsste man das **Verfahren** ändern, damit der ursprüngliche Text ausreicht?

::::

::::protect{password="ki-6-1-4" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Jede Stadt braucht eine eigene Formulierung, zum Beispiel: „Berlin regiert Deutschland. Paris verwaltet Frankreich. Rom lenkt Italien.“ Jetzt hat jedes Wort nur einen passenden Nachfolger.

b) Alle Häufigkeiten verzehnfachen sich. Die Anteile bleiben gleich, also auch die 25 %.

c) Das Modell müsste mehr als ein Wort zurückschauen. Hier wären es fünf Wörter: *berlin ist die hauptstadt von*. Dafür braucht man aber viel mehr Trainingstext, weil jede längere Wortfolge seltener vorkommt.

::::

::::snippet{#brain}

Wie ein Bigramm-Modell programmiert wird und wie große Sprachmodelle aufgebaut sind, lernst du im Lernpfad der Qualifikationsphase: [Sprachmodelle](/oberstufe/ai/05-sprachmodelle).

::::

<!-- KLP EF: beschreiben vorgegebene Anwendungsbeispiele diskriminativer und generativer
     KI-Systeme (A); erläutern Möglichkeiten und Grenzen eines KI-Systems bei der Lösung
     von informatischen Problemstellungen (A) -->

---

## Selbsttest

::::multievent

**1. Wie erzeugt ein Sprachmodell einen Text?**

{r1{!Es wählt immer wieder ein wahrscheinliches nächstes Wort oder Wortstück.}}

{r1{Es sucht einen fertigen Text und kopiert ihn.}}

{r1{Es denkt sich zuerst den Inhalt aus und prüft ihn.}}

{h{Denke an „Es war einmal ein …“.}}

{H{Richtig.}}

**2. Auf ein Wort folgt im Trainingstext dreimal *geht* und einmal *steht*. Mit wie viel Prozent wählt das Bigramm-Modell *geht*? {z{75}} %**

{h{Drei von wie vielen?}}

{H{Richtig. 3 von 4 sind 75 Prozent.}}

**3. Warum schreibt unser Modell „die katze jagt den hund bellt“?**

{r3{Der Satz steht im Trainingstext.}}

{r3{Es kennt das Wort Katze nicht.}}

{r3{!Es schaut nur auf das letzte Wort.}}

{h{Was weiß das Modell bei *hund* noch vom Satzanfang?}}

{H{Richtig.}}

**4. Ein Modell hat nur wahre Sätze gelesen. Was gilt?**

{r4{Es erkennt falsche Sätze.}}

{r4{!Es kann sie trotzdem zu falschen Sätzen mischen.}}

{r4{Es kann nur wahre Sätze erzeugen.}}

{h{Denke an Berlin und Italien.}}

{H{Richtig.}}

**5. Eine überzeugende, aber falsche Ausgabe heißt {t{Halluzination}}.**

{h{So nennt man auch eine Sinnestäuschung.}}

{H{Richtig.}}

**6. Was unterscheidet große Sprachmodelle von unserem kleinen?**

{r6{Sie kommen ohne Trainingstexte aus.}}

{r6{Sie prüfen jede Aussage auf Wahrheit.}}

{r6{!Sie berücksichtigen viel mehr Text vor dem nächsten Wort.}}

{h{Es geht um den Zusammenhang.}}

{H{Richtig.}}

::::
