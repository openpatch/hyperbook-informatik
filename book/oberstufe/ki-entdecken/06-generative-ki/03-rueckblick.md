---
title: Rückblick
index: 3
permaid: ki-generative-ki-rueckblick
---

# Rückblick

## Das kann ich jetzt

- [ ] Ich kann beschreiben, wie ein Sprachmodell Texte Wort für Wort erzeugt. ([Lektion 1](./01-wort-fuer-wort))
- [ ] Ich kann erklären, warum falsche Antworten überzeugend klingen können. ([Lektion 1](./01-wort-fuer-wort))
- [ ] Ich kann eine Antwort zerlegen und mit unabhängigen Quellen prüfen. ([Lektion 2](./02-antworten-pruefen))
- [ ] Ich kann begründen, wie ich generative KI überlegt nutze. ([Lektion 2](./02-antworten-pruefen))

## Gemischte Aufgaben

::::snippet{#aufgabe}

**Basisaufgabe: Ein Modell aus Papier**

Trainingstext: *Der Tee ist heiß. Der Kaffee ist heiß. Der Saft ist kalt. Der Tee ist gut.*

a) Welche Wörter folgen auf *der*, und mit welcher Wahrscheinlichkeit?

b) Welche Wörter folgen auf *ist*?

c) Mit welcher Wahrscheinlichkeit sagt das Modell nach *der saft ist* das Wort *heiß*?

::::

:::::collapsible{title="Tipp"}

Bei c) zählt für unser Modell nur das letzte Wort, also *ist*.

:::::

::::protect{password="ki-6-3-1" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) *tee* 2 von 4 (50 %), *kaffee* 1 von 4 (25 %), *saft* 1 von 4 (25 %).

b) *heiß* 2 von 4 (50 %), *kalt* 25 %, *gut* 25 %.

c) 50 %. Dass es um Saft geht, spielt keine Rolle mehr.

::::

::::snippet{#aufgabe}

**Standardaufgabe: Leserbrief**

In einem Leserbrief steht: „Chatbots lügen ständig. Schulen müssen sie verbieten.“ Ein anderer schreibt: „Chatbots wissen alles. Wir brauchen keine Bücher mehr.“

a) Prüfe bei beiden Briefen, was an der Behauptung fachlich nicht stimmt. Benutze die Wörter *wahrscheinlich* und *wahr*.

b) Schreibe eine eigene Antwort in höchstens acht Sätzen.

::::

:::::collapsible{title="Tipp zu a)"}

Kann ein System lügen, das nicht weiß, was wahr ist?

:::::

::::protect{password="ki-6-3-2" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) **Lügen** heißt, absichtlich etwas Falsches zu sagen. Ein Sprachmodell hat keine Absicht und keine Vorstellung von Wahrheit. Es erzeugt, was wahrscheinlich ist, und das ist manchmal falsch. **Wissen** hat es ebenso wenig: Es hat keine geprüfte Sammlung von Tatsachen, sondern Muster aus Texten.

b) Eine gute Antwort nennt einen Nutzen (Ideen, Erklärungen, Formulierungen), eine Grenze (falsche Aussagen, erfundene Quellen) und eine Bedingung (prüfen, angeben, nichts Persönliches eingeben).

::::

::::snippet{#challenge}

**Knobelaufgabe: Zufall einstellen**

Viele Textgeneratoren haben einen Regler dafür, wie oft auch **unwahrscheinliche** Wörter gewählt werden.

a) Welche Einstellung wählst du für eine Bedienungsanleitung, welche für ein Gedicht? Begründe.

b) Warum macht die Einstellung „immer das wahrscheinlichste Wort“ eine Antwort **nicht** automatisch wahr?

::::

::::protect{password="ki-6-3-3" description="Lösung. Erfrage das Passwort bei deiner Lehrkraft."}

a) Bedienungsanleitung: wenig Zufall, damit die Formulierungen üblich und gleichmäßig sind. Gedicht: mehr Zufall, damit Überraschendes entsteht.

b) Das Wahrscheinlichste ist nur das, was in den Trainingstexten am häufigsten in ähnlichem Zusammenhang stand. Ein weit verbreiteter Irrtum ist sehr wahrscheinlich und trotzdem falsch.

::::

---

## Selbsttest

::::multievent

**1. Was wählt ein Sprachmodell aus?**

{r1{!ein wahrscheinliches nächstes Wortstück}}

{r1{die wahre Antwort}}

{r1{den kürzesten Satz}}

{h{Wahrscheinlich ist nicht dasselbe wie wahr.}}

{H{Richtig.}}

**2. Ein Chatbot antwortet sehr überzeugend. Was folgt daraus?**

{r2{Die Antwort stimmt.}}

{r2{Die Antwort ist falsch.}}

{r2{!nichts über die Richtigkeit}}

{h{Wie klangen die Sätze über Berlin?}}

{H{Richtig.}}

**3. Welche Quelle taugt zum Prüfen einer Chatbot-Antwort?**

{r3{!ein Lexikonartikel mit Belegen}}

{r3{dieselbe Frage an denselben Chatbot}}

{r3{ein Beitrag, der den Chatbot zitiert}}

{h{Sie muss unabhängig sein.}}

{H{Richtig.}}

**4. Wobei kann generative KI sinnvoll helfen? (Mehrfachauswahl)**

{c4{einen fertigen Aufsatz als eigenen abgeben}}

{c4{!einen eigenen Text auf Verständlichkeit prüfen}}

{c4{!Ideen sammeln}}

{c4{private Konflikte anderer bewerten}}

{h{Wo bleibst du selbst verantwortlich und aktiv?}}

{H{Richtig.}}

**5. Ein Modell, das nur das eine Wort davor beachtet, heißt {t{Bigramm}}-Modell.**

{h{„Bi“ steht für zwei.}}

{H{Richtig.}}

::::
