# Verbindliche Vorgaben: Deutsch-Lern-App «Wortschatz» (Anki-Ersatz)

<!-- project: path:/home/ubuntu/.openclaw/workspace -->
> Erfasst 17.10.2026 aus Renatos Anweisungen (msgIds 5186–5202). **Diese Datei ist die Wahrheit für alle künftigen Arbeiten an der App. Nichts davon darf wegfallen oder umgedeutet werden.**

---

## A. Produktkern

1. **Anki-Prinzip, aber ohne Anki-Aufwand.** Kein Download, keine Installation, keine 30 Einstellungen vorab. Browser öffnen → sofort starten.
2. **Ziel: Deutsch lernen.** Deutsch ist immer die Lernsprache. Andere Sprachen nur als Muttersprache/Übersetzung.
3. **Fortschritt wird per Login gespeichert** (geräteübergreifend).
4. **Muttersprachen** als Auswahl (gängige Sprachen, u.a. EN, ES, FR, IT, PT, TR, AR, RU, UK, PL, SQ, SR/HR/BS + weitere).
5. **Reihenfolge strikt nach Häufigkeit im Sprachgebrauch:** häufigstes Wort zuerst, dann zweithäufigstes usw.
6. **CEFR-Stufen** A1, A2, B1, B2, C1, C2 aus der Häufigkeit abgeleitet (Orientierung: A1 500–800, A2 1.000–1.500, B1 2.000–3.000, B2 3.000–5.000, C1 7.000+, C2 10.000+).

## B. Lern-Algorithmus (Kernstück)

7. **Gewusst → ein Level hoch.** A1-Wort sofort gewusst → nächstes Wort aus A2. A2 gewusst → B1. usw.
8. **Nicht gewusst → ein Level runter.** B2 nicht gewusst → nächstes Wort aus B1. B1 nicht gewusst → A2. Nie unter A1.
9. **Neue und fällige (Wiederholungs-)Karten werden randomisiert gemischt** — nicht blockweise.
10. **Spaced Repetition wie Anki, korrekt:** Intervalle wachsen mit jeder erfolgreichen Wiederholung; Fehler setzt zurück.
11. **Zwei Bewertungsmodi, umschaltbar:**
    - **Einfach:** nur «Richtig» / «Falsch».
    - **Erweitert:** «Nochmal (<10 Min)», «Schwer (<15 Min, dann steigend)», «Gut (1 Tag, dann steigend)», «Einfach (2 Tage, dann steigend)».
12. **Zeit pro Karte wird gemessen**, «fällig in …» wird angezeigt, Zähler oben (neu / fällig / gelernt).
13. **Umschalten der Modi jederzeit möglich — Fortschritt bleibt erhalten.**

## C. Inhaltsform

14. **Eintrag ist Wort ODER Phrase.** Kommt ein Wort in der Realität nie allein vor, wird die **Phrase** als Eintrag gewählt (z.B. «Bescheid geben», «Es geht mir gut»).
15. **Zwei Kartentypen pro Eintrag:**
    - **Karte A:** Wort/Phrase (Deutsch → Muttersprache)
    - **Karte B:** Beispielsatz mit geläufigem Satz, der genau diesen Eintrag verwendet
16. **Einstellung:** nur Wortkarten / nur Beispielsätze / beides.
17. **Bedeutungen werden wie eigene Einträge behandelt — strikt nach Häufigkeit.**
    Beispiel «Bank»: Bedeutung «Sitzbank» (häufiger) → A2; Bedeutung «Geldinstitut» (seltener) → B1. Zwei getrennte Karten, eigenes Level, eigene Tags, eigener Beispielsatz, eigener Fortschritt. **Nicht** alle Bedeutungen gebündelt auf einer Karte und nicht automatisch nacheinander.

## D. Tags / Lebensbereiche

18. **Jeder Eintrag bekommt Tags für Lebenswelt-Kategorien.**
    Lebensbereiche u.a.: Alltag, Behörden, Arbeit/Beruf, Gesundheit, Wohnen, Einkaufen, Reisen, Familie, Bildung, Freizeit, Telefon, Bank/Versicherung, Gastronomie, Handwerk, Technik, Pflege, Logistik, Bau, Büro, Recht.
    Zusätzlich **Branchen-/Berufswortschatz** (verschiedene Branchen separat).
19. **In den Einstellungen jederzeit an-/abwählbar**, welche Kategorien für Renato relevant sind — damit keine Zeit mit Fachbegriffen aus fremden Bereichen verloren geht.
20. **Basiswörter haben alle Tags** («ja», «nein», «bitte», «danke» → überall einsetzbar).

## E. Regionen, Slang, Vulgär

21. **Länderbezug:** Schweiz, Österreich, Deutschland — eigene Wörter und Varianten einbauen, mit Region-Tags (CH / AT / DE).
22. **Slang** aus CH / AT / DE einbauen.
23. **Slang und Vulgär sind getrennt an-/abwählbar** (auch je Region).
24. **Vulgär ist standardmässig AUS.** Erst nach Aktivierung sichtbar.

## F. Texteingabe

25. **Texteingabefeld** über «Antwort anzeigen»; Antwort tippen, dann Enter oder Button.
26. **Texteingabe ist ein Schalter in den Einstellungen** (an/aus), jederzeit.
27. **Die automatische Prüfung ist nur ein HINWEIS** (grün/rot). **Die Bewertung macht immer der Nutzer per Klick** (Richtig/Falsch bzw. Nochmal/Schwer/Gut/Einfach). Ohne Klick passiert nichts.
28. **Tippfehler-Toleranz:** Gross/klein, Umlaute und einzelne Buchstaben zählen als richtig.

## G. Qualitätsregeln für die Umsetzung

29. **Alles evidenzbasiert und belegt** — Wortlisten aus offiziellen Quellen (Goethe-Institut, Frequenzwörterbücher), keine erfundenen Wörter oder Übersetzungen.
30. **Vor jeder Präsentation selbst testen und gegen diese Liste prüfen.** Erst zeigen, wenn alle Punkte nachweislich umgesetzt sind.

---

## H. Neubau-Regel (Renato, 17.10.2026, 22:42)

31. **Nicht den alten EasyWords-/DailyPhrases-/daz-lernkarten-app-Code übernehmen** — weder Wörter noch Design. Neubau von Grund auf.
32. **Bestmögliche Häufigkeitsliste**, nicht «irgendwie sortiert»: Goethe-Institut-Wortlisten A1/A2/B1 als Grundgerüst, frequenzwörterbuch-basierte Rangfolge (Korpus), Abgleich beider Quellen. Wörter, die nicht plausibel in beiden liegen, fliegen raus oder rutschen.
33. **Design eigenständig**, auf Lesbarkeit gebaut: klare Karten, viel Weissraum, grosse Schrift, keine Ablenkung. Dark Mode + Light Mode.

## I. Lernrichtung — verbindliche Lösung (Renato, 17.10.2026, 23:00–23:11)

34. **Keine zwei separat getakteten Kartenstapel. «Adaptive Richtung» ist Standard.**
35. **Stufe 1 — Rezeptiv Wort:** Deutsch → Muttersprache. Jede neue Karte startet hier.
36. **Stufe 2 — Produktiv Wort:** Muttersprache → Deutsch. Wird freigeschaltet, sobald Stufe 1 **zweimal sicher** sass. Ab dann laufen beide Richtungen mit **getrennten Intervallen**, Produktion häufiger.
37. **Beispielsatz hängt an der Karte, nicht als eigene Stufe in einer Kette:** rezeptiv als Lückensatz (Wort fehlt, Lernende/r ergänzt), produktiv als freie Satzbildung. Der Satz kommt, sobald das Wort selbst sitzt.
38. **Begründung (Evidenz):** Produktion ist der Endpunkt, nicht die Belohnung. Rezeption «verdient» keine Produktion — die Produktion kommt, sobald sie möglich ist. Vier-Stufen-Kette erzeugt Rückstau und Demotivation und ist **nicht** belegt.
39. **Renatos Vier-Stufen-Kette (rezeptiv Wort → Produktion → rezeptiver Satz → produktiver Satz) ist NICHT umzusetzen** und **nicht als Option** in den Einstellungen anzubieten. Renato 23:11: «meine Ideen, die nicht wissenschaftlich gestützt sind, bitte nicht als Auswahl auflisten».
40. **Interleaving bleibt:** rezeptive und produktive Karten werden gemischt, nicht blockweise.

## J. Default-Werte nach Lernforschung (Renato, 17.10.2026, 23:11)

41. **Neue Karten/Tag: 10** (nicht Ankis 7) — kleine tägliche Mengen schlagen grosse Blöcke.
42. **Wiederholungen/Tag: 120** (nicht 70) — 70 erzeugt Rückstau.
43. **Lernschritte neuer Karten: 1 Min → 10 Min → 1 Tag** (Anki kennt den Tagesschritt nicht).
44. **Vergessen: 10 Min** (nicht 1 Min) — sofortige Wiederholung ist Verschwendung.
45. **Maximalintervall: 365 Tage** (nicht 36'500).
46. **Anzeigereihenfolge: gemischt** (Interleaving, nicht nach Fälligkeit gestapelt).
47. **Easy Bonus: 1,3** (moderat).
48. **Nicht als Default:** FSRS-Handoptimierung, Wochenlast-Schieber, Vergraben-Optionen, Start-Ease, Auto-Advance. Diese Regler existieren nur unter «Erweitert», mit kurzer Begründung daneben.
49. **Alle Werte unter «Erweitert» änderbar.**

## K. Monetarisierung (Renato, 17.10.2026, 23:11 — «zum Monetarisieren gedacht, Werbung, Paywall, maximal Geld»)

50. **Free (wirklich nutzbar):** A1 + A2 komplett, alle Kernfunktionen (SRS, Einfach/Erweitert, Texteingabe, Tags), 10 neue Karten/Tag, 120 Wiederholungen, eine Muttersprache. Werbung **nur zwischen Lern-Sessions**, nie in der Karte.
51. **Pro — CHF 4.90/Monat oder CHF 39/Jahr:** alle Stufen B1–C2, alle Muttersprachen, unbegrenzt Karten und Wiederholungen, keine Werbung, Beispielsatz-Karten, alle Regionen/Slang, Fortschritts-Export.
52. **Lifetime — CHF 89 einmalig:** alles dauerhaft.
53. **Zweiter Erlösstrom:** Berufsfeld-Wortpakete (Pflege, Bau, Gastronomie, Logistik, Büro) als Einmalkauf CHF 9 pro Paket.
54. **Bewusst NICHT:** Werbung mitten im Lernen, künstliche Verknappung, Streak-Strafen, Paywall nach drei Karten. Umsatz kommt über die B1-Schwelle (höchste Zahlungsbereitschaft).

## L. Arbeitsregel für alle Aufgaben (Renato, 17.10.2026, 22:36)

55. **Vor jeder Präsentation selbst testen und gegen die Vorgaben prüfen** — nicht nur bei dieser App, sondern grundsätzlich bei jeder Aufgabe. Erst zeigen, wenn das Ergebnis nachweislich stimmt.
56. **Diese Vorgaben stehen zusätzlich in `projekte/produkt-philosophie.md`, Abschnitt 3b.1** — beide Orte sind Referenz.

## M. Mehrsprachigkeit — Ausbaustufe (Renato, 17.10.2026, 23:26)

57. **Die App wird später nicht nur Deutsch lehren, sondern viele Sprachen.** Deutsch ist die erste Lernsprache, nicht die einzige.
58. **Pro Lernsprache eine eigene Häufigkeitsreihenfolge.** Wortfrequenz ist sprachspezifisch und lässt sich nicht aus dem Deutschen übertragen. Für jede Sprache: eigene Korpus-/Frequenzquellen, eigene CEFR-Zuordnung.
59. **Alles wird pro Sprache angepasst**, nicht nur die Wortliste: Phrasen, Beispielsätze, Redemittel, Slang und Regionen. Was im Deutschen «Bescheid geben» ist, hat in jeder Zielsprache ein eigenes Äquivalent — nicht eine wörtliche Übersetzung.
60. **Kulturelle Passung:** Phrasen und Beispielsätze müssen zur Kultur der Lernsprache passen.
61. **Kulturell neutral, wo möglich:** Phrasen und Sätze so wählen, dass sie international konfliktfrei sind — nicht politisch problematisch, nicht diskriminierend, keine religiösen oder ethnischen Stereotype, keine Geschlechterklischees.
62. **Wo Neutralität nicht möglich ist** (z.B. landesspezifische Realien, Höflichkeitsformen, Tabus): **erklären und hinweisen** — kurze Notiz an der Karte, warum die Formulierung so ist und in welchem Kontext sie gilt. Nicht einfach weglassen und nicht unkommentiert einbauen.
63. **Datenmodell von Anfang an sprachneutral bauen:** Sprache ist ein Feld, nicht im Code verdrahtet. Neue Lernsprache = neuer Datensatz, kein Umbau.

## N. Monetarisierung im Mehrsprach-Modell (Renato, 17.10.2026, 23:28)

64. **Preis- und Paketlogik pro Lernsprache**, nicht pro App. Jede Sprache ist ein eigener Markt mit eigener Zahlungsbereitschaft (Deutsch in der Schweiz/DACH und für Migranten weltweit; Spanisch, Englisch, Französisch deutlich grössere Märkte).
65. **Free-Stufen pro Sprache gleich aufgebaut:** A1 + A2 gratis (Rezeption + Produktion, volle SRS-Funktion). Das ist der Einstiegstrichter, nicht ein Demo.
66. **Pro-Abo gilt pro Sprache** (CHF 4.90/Monat, CHF 39/Jahr), nicht app-weit. Wer zwei Sprachen lernt, zahlt zwei Abos — oder wählt das Sprach-Bundle.
67. **Sprach-Bundle: alle Sprachen, CHF 89/Jahr** (Anker: drei Einzelabos kosten CHF 117).
68. **Lifetime pro Sprache CHF 89 / Lifetime alle Sprachen CHF 189.** Fängt Abo-Gegner, ohne den Abo-Umsatz zu kannibalisieren.
69. **Berufsfeld-Wortpakete CHF 9** pro Sprache und Branche (Pflege, Bau, Gastronomie, Logistik, Büro, Reinigung, Sicherheit). Höchste Kaufabsicht, weil konkret und sofort nutzbar.
70. **Regionale Varianten als Zusatzpaket:** Deutsch-CH / Deutsch-AT / Deutsch-DE sowie Slang-Pakete. Nur dort, wo echte Marktnachfrage belegt ist, nicht spekulativ.
71. **B2B-Kanal als grösster Hebel:** Firmentarife für Arbeitgeber (Integrationsbetriebe, Spitäler, Gastro-Ketten, Temporärfirmen) — Sitzlizenzen CHF 5/Benutzer/Monat ab 10 Sitzen, Jahresrechnung. Das ist der Umsatz, der skaliert; Privatkunden zahlen Einzelpreise mit hoher Streuung.
72. **Preis-Anker und Jahresvorteil sichtbar:** Jahresabo mit «2 Monate gratis» ausweisen, Monatspreis danebenstellen.
73. **Zahlungsmittel Schweiz:** TWINT, Kreditkarte, Apple/Google Pay, Rechnung für B2B. Keine Paywall ohne funktionierende Zahlung.
74. **Grenzen bleiben:** keine Werbung in der Lernkarte, keine Fake-Verknappung, keine Streak-Strafen, keine automatische Verlängerung ohne klare Ankündigung. Kurzfristige Tricks kosten langfristig Bewertungen und Kündigungen.
75. **Messgrössen von Tag 1 an:** Free→Pro-Konversion (Ziel 3–5 %), Abo-Kündigungsrate (<5 %/Monat), Anteil Jahresabos, B2B-Sitze, Erlös pro Nutzer. Ohne diese Zahlen ist jede Preisentscheidung geraten.

---

## O. Oberstes Credo — evidenzbasierte Lernforschung (Renato, 18.10.2026 — DAUERHAFT, gilt über allem)

**Vor JEDER Änderung und JEDER Präsentation prüfen:** Entspricht das dem aktuellen Stand der
lernpsychologischen und didaktischen Forschung? Ziel ist **maximaler Lerneffekt** und
**alltagstauglicher Sprachgebrauch** — nicht isoliertes Wortabfragen.

Konkret bedeutet das:
- **Aktives Abrufen** (retrieval practice) muss erzwungen werden — keine Lösung vor der Antwort,
  kein Audio als Hinweis vor dem Recall.
- **Spacing** nach forschungskonformen Intervallen; Fälligkeit nie dem Zufall überlassen.
- **Interleaving** dort, wo es Evidenz gibt — nicht nominal, sondern wirksam.
- **Desirable difficulties:** keine Erleichterung ohne belegten Nutzen. Leichtigkeit ist kein Ziel.
- **Chunks / Formelhaftes Sprechen:** Phrasen vor Einzelwörtern, wo das Wort im Alltag nie allein vorkommt.
- **Produktion** bis zum freien Satzbau und Sprechen, nicht nur Rezeption.
- **So einfach wie möglich** in der Bedienung: Lernende starten sofort, ohne Anleitung und ohne Setup.

**Verbindliche Regel:** Jede grössere Änderung wird gegen diesen Punkt geprüft und das Ergebnis
dokumentiert. Wenn eine Funktion nicht belegt ist, wird sie nicht als Standard gesetzt —
höchstens als Option, mit Begründung. Behauptungen immer mit Quelle (Autor + Jahr).

---

## P. Automatisches Feedback- und Selbstverbesserungssystem (Renato, 18.10.2026 — DAUERHAFT)

**Ziel:** Die App verbessert sich selbst. Renato soll möglichst wenig Aufwand haben, aber die
Sicherheit behalten, dass nichts kaputt oder schlechter wird.

**Zwei getrennte Wege — das ist entscheidend:**

1. **Kleine, eindeutige Fehler → automatisch beheben (ohne Renato).**
   Schreibfehler, Tippfehler, falsche Übersetzung, kaputter Beispielsatz, falscher Artikel,
   doppelter Eintrag. Ablauf: Nutzer meldet an der Karte → Meldung landet im Backlog →
   nächtlicher Cron prüft, ändert die Daten, baut, prüft (Typecheck + Build + Stichprobe),
   deployt und dokumentiert. Bei Zweifel: nicht anfassen, sondern als Vorschlag einreihen.

2. **Grössere Änderungen und Verbesserungsvorschläge → Renato entscheidet.**
   Cron sammelt und verdichtet zu einer Liste mit Aufwand/Nutzen, Renato gibt das Go,
   erst dann Umsetzung. Nie ungefragt grössere Umbauten.

**Sicherheitsnetz (verbindlich):**
- Vor jedem automatischen Deploy: Typecheck, Build, Stichprobe der geänderten Karten.
- Jede automatische Änderung wird protokolliert (was, warum, welche Karte) — nachvollziehbar.
- Rollback muss möglich sein: Der letzte funktionierende Stand bleibt erhalten.
- Grenze: maximal N automatische Änderungen pro Nacht, damit Fehler nicht massenhaft durchrutschen.

**Nutzer-Feedback in der App:**
- Melde-Knopf direkt an der Karte (Fehler, Schreibfehler, Vorschlag, Sonstiges).
- Ohne Backend wird lokal gespeichert und beim nächsten Verbinden übermittelt — nichts geht verloren.
- Offene Meldungen kann der Nutzer als Text kopieren.

---

## Q. Zugang, Lizenzen und Codes (Renato, 18.10.2026 — DAUERHAFT)

**Drei Kundengruppen, drei Mechaniken — technisch sauber getrennt:**

1. **Einzelpersonen (B2C):** Kauf von Pro/Lifetime pro Sprache über Standard-Zahlung
   (TWINT, Karte, Apple/Google Pay). Konto = E-Mail. Abo pro Sprache, Bundle wie in Punkt 66–68.

2. **Kurse / Sprachschule / Bewerbungskurs (Renato selbst):** **zeitlich begrenzte Gutschein-Codes.**
   - Ein Code = ein Platz, einlösbar genau einmal, mit Ablaufdatum.
   - Nach Ablauf (Kursende) verfällt der Zugang automatisch und der Nutzer landet in Free.
   - Renato erzeugt Codes selbst (Menge, Laufzeit, Sprache, Notiz «Kurs Oktober 2026»).
   - Kein Rückkanal nötig: Codes werden als Liste ausgegeben, Einlösung passiert in der App.
   - Optional: Code-Familie pro Kurs, damit Renato einen ganzen Kurs auf einmal verlängern kann.

3. **Firmen und Lehrpersonen (B2B):** **Kontingent-Lizenz statt Einzelcodes.**
   - Ein Vertrag = N Plätze (z.B. 50 Sitze), Jahresrechnung, ein Administrator-Zugang.
   - Der Administrator hat ein **eigenes Kontingent-Panel**: Restplätze sehen, Einladungen/Codes
     erzeugen, Sitze entziehen wenn jemand das Unternehmen verlässt.
   - Lehrpersonen: eigenes Kontingent (z.B. 30 Plätze pro Klasse), können weitergeben,
     aber nicht mehr als das Kontingent — keine unbegrenzte Weitergabe.
   - Preis pro Sitz/Monat ab 10 Sitzen, Jahresrechnung (Punkt 71).
   - Sitz wird frei, sobald entzogen oder nicht verlängert → automatisch Free.

**Technische Leitplanken:**
- Codes werden **serverseitig** geprüft (nicht im Browser erzeugt oder geprüft),
  sonst ist jede Lizenz in Minuten ausgehebelt.
- Jeder Code hat: ID, Typ (Gutschein/Sitz), Laufzeit, Sprache, Status, Einlösedatum, Kontobindung.
- Missbrauchsschutz: Rate-Limit beim Einlösen, Einlösung nur einmal pro Code, Bindung an Konto.
- Solange kein Backend existiert, ist eine echte Paywall nicht möglich — dann lieber ehrlich
  «kostenlos» als eine Scheinsperre, die man mit einem Klick umgeht.
