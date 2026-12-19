# PROJECT_CONTEXT — Das Geheimnis der letzten Weihnachtsminute

**Version:** 0.6 | **Stand:** 14.12.2026 | **Deadline:** 24.12.2026

Diese Datei ist die zentrale, von ChatGPT und dem Projektinhaber gepflegte Projektgrundlage. Cursor liest sie als Kontext und ändert sie nicht ohne ausdrücklichen Auftrag. Verbindliche Agent-Regeln stehen zusätzlich in `.cursor/rules/winterheim.mdc`.

## 1. Ziel und Prioritäten

Ein persönliches Weihnachtsgeschenk für die Freundin des Entwicklers: ein eigenständiges, deutschsprachiges Mystery-Adventure mit Point-&-Click-, Detektiv- und Escape-Room-Mechaniken. Eine Spielerin, keine kommerzielle Veröffentlichung. Das Spiel ist ein echtes Rätselspiel, kein Beziehungsquiz. Die Geschichte ist spannend und geheimnisvoll; die vertrauten Charaktere sorgen für liebevollen Humor; das Finale ist emotional.

- Mobile Web-App, Hochformat als primäres Layout, bequem per Touch spielbar; Einstieg idealerweise über einen QR-Code auf einer echten verschlossenen Truhe.
- Zielumfang: fünf Kapitel, etwa 2–3 Stunden Spielzeit, ca. 12–20 Rätsel als Richtwert. Nicht garantiert; Qualität und Fertigstellung gehen vor Umfang.
- Keine künstliche Spielzeitstreckung, keine unnötigen Wartezeiten, kein Grind, keine Bestrafung für falsche Lösungsversuche. Optionales Hinweissystem bis zur Lösung.
- Keine komplexen Animationen, keine laufenden Spielerfiguren, kein 3D, keine eigene Zeichenarbeit erforderlich.
- Die echte Truhe wird mit einem Zahlencode geöffnet, der erst im Finale enthüllt wird. Der dreistellige Code ist **259** (als String konfiguriert; Anspielung auf Weihnachten und 23:59). Truheninhalt und physische Schlossprüfung bleiben offen; keine zusätzlichen Zwischenbelohnungen beschlossen.

## 2. Zeitbudget und Produktionsplan

Montag bis Donnerstag jeweils ca. 5 Stunden. 55 geplante Stunden, plus 5 Stunden Notfallpuffer am 24.12.

| Zeitraum | Budget | Ziel |
|---|---:|---|
| 07.–10.12. | 20 h | Konzept abschließen, Kapitel 1 ausarbeiten, Grafikstil und Engine etablieren, Kapitel 1 auf dem Handy spielbar |
| 14.–17.12. | 20 h | Kapitel 2–5 und vollständigen Handlungsbogen spielbar machen; falls nötig Umfang reduzieren |
| 21.–23.12. | 15 h | Gesamtdurchlauf, mobile Fehler beheben, Feinschliff, Finale, Hosting und QR-Code |
| 24.12. | 5 h | Ausschließlich Notfallpuffer |

**Priorität:** Bis 17.12. ein vollständiges Spiel mit Anfang und Ende anstreben. Zusätzliche Orte, Rätsel und Animationen erst nach vollständigem Kernspiel. Wenn Zeit knapp wird, zuerst optionale Inhalte streichen, nicht die Auflösung oder die mobile Bedienbarkeit.

**Aktueller Stand (14.12.):** Alle fünf Kapitel einschließlich Finale und Truhencode sind laut Projektinhaber funktional fertig und die Hauptpakete E1.1–E7/E7a akzeptiert. Kapitel 5 siehe Abschnitt 13 und `CHAPTER_05.md` v1.0 (ursprüngliche Spezifikation; aktuelle Entscheidungen in diesem Kontext haben Vorrang). Der Entwicklungsstand liegt vor dem ursprünglichen Plan. E8 wird ausdrücklich nicht mehr als separates Vorab-Testpaket durchgeführt: Die funktionale Abnahme wird mit dem kapitelweisen grafischen Polishing und einem fortlaufenden regulären Playtest ab neuem Spielstand kombiniert (Abschnitt 14). Reale Handyprüfung, vollständige Regression, finale persönliche Inhalte, physische Schlossprüfung und Auslieferung bleiben offen. Budgets sind ursprüngliche Planwerte, keine Ist-Stunden; Deadline und Notfallpuffer unverändert. Nächster Schritt: neuer Chat für die grafische Entwicklungsphase, zuerst eine vollständige kapitelweise Polishing-Liste erstellen und abstimmen, noch keine Umsetzung auf Vorrat.

## 3. Kanonische Spielwelt und Geschichte (Spoiler)

**Arbeitstitel:** Das Geheimnis der letzten Weihnachtsminute. **Dorfname:** Winterheim (Arbeitsname).

Magisches, verschneites Weihnachtsdorf, gemütlich und geheimnisvoll. Die zentrale Weihnachtsuhr steht bei 23:59 Uhr. Nur der Übergang zum nächsten Tag ist eingefroren; Menschen können sich weiterhin bewegen, essen, schlafen und sprechen. Kein echter Countdown und kein Zeitdruck. Die Dorfgrenzen lassen sich zunächst nicht überwinden.

### Vorgeschichte (Wahrheit aus Entwicklersicht)

1. Der Freund der Hauptfigur entdeckt eine magische Schneekugel, die aus persönlichen Erinnerungen, Gedanken und Wünschen eine kleine Welt erschaffen kann. Er erschafft Winterheim als Weihnachtsüberraschung, inspiriert vom gemeinsamen Leben. Einige vertraute Personen helfen ihm, andere wissen nichts davon.
2. Die magische Weihnachtsuhr besitzt fünf Fassungen. Vier enthalten Erinnerungsstücke, die Familie, Freundschaft, gemeinsame Erlebnisse und Liebe repräsentieren. Das fünfte Element ist zunächst rätselhaft; es steht für die Zukunft. Der Freund versucht, die Welt vor ihrer Ankunft vollständig zu machen.
3. Während er im Glockenturm ist, betätigt sein bester Freund von außen versehentlich den Mechanismus, weil er helfen und es selbst hinbekommen möchte. Lichtblitz, Uhr stoppt bei 23:59, Turm verschließt sich, vier Erinnerungsstücke werden durch die Magie im Dorf verstreut. Der Freund bleibt im Turm eingeschlossen.
4. Die Eingeweihten versuchen, das Problem zu lösen, ohne die Überraschung zu verraten. Der beste Freund vermutet seine eigene Beteiligung, ist aber nicht sicher, welche Folgen sein Fehler hatte. Er verschweigt sie und gründet nach dem Unfall seine Meisterdetektei, um den Fall aufzuklären und zu helfen.
5. Die Hauptfigur erwacht in der verschlossenen Starthütte. Ein Brief ihres Freundes liegt bereit, ursprünglich vor dem Unfall als Teil der Überraschung geschrieben. Der Brief darf keine Kenntnisse über erst danach geschehene Ereignisse voraussetzen. Rätsel führen sie ins Dorf, zur Suche nach ihrem Freund und zur Untersuchung der Uhr.
6. Erste Enthüllung: Einige Dorfbewohner haben heimlich zusammengearbeitet – für sie, nicht gegen sie. Die Welt wurde für sie erschaffen. Zweite Enthüllung: Der Meisterdetektiv ist unabsichtlich für den Unfall verantwortlich. Sie konfrontiert ihn mit mehreren unabhängigen Beweisen; er gesteht und hilft ihr weiter. Kein Bösewicht, keine böswillige Sabotage, kein Wächter.
7. Im Glockenturm findet sie ihren Freund. Trotz repariertem Mechanismus und vier Erinnerungsstücken bleibt die Uhr stehen. Die Zukunft ist keine vergangene Erinnerung und kann nicht als Gegenstand gefunden werden. Die fünfte Fassung bleibt bewusst leer. Sie synchronisiert das Taktwerk und stellt den Hebel der fünften Fassung auf Freilauf. Nach dem emotionalen Erkenntnisdialog bringt sie die Uhr bewusst zum Laufen: 00:00 Uhr, Glocken und Weihnachtslichter (ohne Ton), gemeinsamer Abschied aller Charaktere im Turm und Rückkehr durch die Schneekugel in die Realität. Das nächste gemeinsame Erlebnis wartet außerhalb der Schneekugel; sie erhält den Code für die echte Truhe.

**Leitmotiv:** Schöne Erinnerungen sind wertvoll, aber die Zeit muss weiterlaufen, damit neue entstehen können. Humor kommt aus den vertrauten Figuren, nicht aus einer lächerlich gemachten Hauptgeschichte.

### Kapitel und Enthüllungen

| Kapitel | Inhalt | Spielzeit-Ziel |
|---|---|---:|
| 1 – Eine fremde Welt | Escape Room in der Hütte, Einführung, Dorfplatz, Mama, Uhr, erste offene Fragen | 10–15 min (nach erstem Playtest angepasst) |
| 2 – Der Fall der verschwundenen Teile | Freiere Erkundung, Hund und verschwundene Gegenstände, erste Beweise und Erinnerungsstücke | 30–40 min |
| 3 – Jeder hat ein Geheimnis | Widersprüche, geheime Nachrichten, versteckter Vorbereitungsraum, Überraschung enthüllt | 30–45 min |
| 4 – Die Wahrheit hinter der letzten Minute | Freie Unfallermittlung, zwei Rekonstruktionen, Beweisvergleiche, Konfrontationen, Holzherz, Notentriegelung | 35–60 min (Schätzung, nicht gemessen) |
| 5 – Was noch vor uns liegt | Glockenturm, fünftes Element, Wiedersehen, finale Belohnung | 15–25 min |

Die Kapitel sind weitgehend fortlaufend, innerhalb der Kapitel werden mehrere Orte und Aufgaben frei erkundbar. Bereits bekannte Orte werden mit neuen Dialogen, Hinweisen und Interaktionen wiederverwendet. Konkrete Rätselketten, Texte und Freischaltbedingungen werden vor Implementierung des jeweiligen Kapitels ausgearbeitet.

## 4. Charaktere und persönliche Tonalität

Rollen und Grundzüge sind die bisherige Arbeitsgrundlage. Namen, Fotos, konkrete Dialoge und weitere Insider liefert der Projektinhaber später. Keine privaten Details erfinden. Macken liebevoll darstellen, reale Konflikte nicht ausschlachten. Insbesondere keine Eifersucht als Motiv des Unfalls.

| Figur | Rolle / Ort | Charakter und mögliche Anspielungen | Kennt Überraschung? |
|---|---|---|---|
| Hauptfigur (Freundin) | Spielt sich selbst | Herzlich, humorvoll, bei Vertrauten schlagfertig; gemeinsames Kochen/Fitness; mag Ordnung, Wäsche nervt; „Meeeen“, „Maaaaamaaaaaa!“ | Nein |
| Ihre Mama | Bäckerin, Ratgeberin | Liebevoll, immer guter Rat, Kristallweizen; mögliche natürliche Stimme des Hinweissystems | Ja |
| Ihr Papa | Uhrmacher, Archivar | Selbstständig, sehr ordentlich, intelligent, druckt alles aus, lustig, für einen Drink zu haben; viele Ordner | Ja |
| Ihre Schwester | Postmeisterin | Dramatisiert gern, gesellig, gemeinsame Mario-Party-Abende; übertriebene Theorien | Ja |
| Ihr Bruder | Winter-Fitnessstudio | Sportlich, liebevoll, sehr random, selten ernst, absurde Sprüche und kurzer Furz-Gag möglich | Nein |
| Bester Freund des Entwicklers / Freund ihrer Schwester | Selbsternannter Meisterdetektiv | Diva, schnell beleidigt, macht sich gern zum Trottel, sehr fürsorglich; will alleine trainieren, geht aber kaum; unabsichtlicher Unfallverursacher | Teilweise |
| Entwickler / Freund der Hauptfigur | Verschwundener Erschaffer | Albern, liebevoll; vor Finale nur Briefe, Spuren und Erzählungen, persönlicher Auftritt erst im Finale | Ja |
| Seine Mama | Köchin, Kräuterkundige im Gasthaus | Heilpraktikerin, kocht gern für alle, liebevoll, lustig; fiktive magische Tränke, keine echte medizinische Beratung | Ja |
| Sein Papa | Wirt im Gasthaus | Lustige Sprüche, besonders beim gemeinsamen Trinken | Ja |
| Hund seiner Eltern | Chaotischer kleiner Dieb | Bellt, rennt, springt alle an, sammelt Gegenstände; wiederkehrender Gag, kein Hauptverursacher des Unfalls | – |
| Ihre beste Freundin | Gerüchtekönigin im Café | Witzig, schlagfertig, „Queen“, gemeinsames Lästern; findet Widersprüche in Aussagen | Nein |

Die beiden Elternpaare sind beste Freunde. Die Schwester und der Meisterdetektiv sind ein Paar. Die beiden Elternpaare können sich im Gasthaus treffen. Optionale Figuren (seine Eltern, Hund, beste Freundin) sollen nach Möglichkeit vorkommen; kein eigener großer Queststrang je Figur erforderlich. Nur der Meisterdetektiv vermutet anfangs den Auslöser des Unfalls; die anderen kennen ihn nicht sicher.

## 5. Schauplätze

Ein Hintergrundbild pro Hauptschauplatz als Standard. Detailansichten und separate transparente Gegenstände statt vielfach neu generierter Raumvarianten. Dorfplatz als Hub, Karte nach Verlassen der Hütte verfügbar; Glockenturm früh sichtbar, erst im Finale betretbar. Alle zwölf Hauptschauplätze sind implementiert; der äußere Wartungskasten ist am Dorfplatz erreichbar, die Turmtür nach D7.1 entriegelt. Der Turminnenraum ist nach dem bestätigten Übergang zu Kapitel 5 betretbar.

| Ort | Zweck |
|---|---|
| Starthütte | Escape-Room-Tutorial, Brief, erste Inventargegenstände, verschlossene Tür |
| Dorfplatz | Hub, Weihnachtsbaum, Brunnen, schwarzes Brett, sichtbarer Glockenturm, Hund |
| Weihnachtsbäckerei | Ihre Mama, Ratschläge, Zutaten/Bestellungen |
| Uhrmacherwerkstatt | Ihr Papa, Akten, Uhrregeln, Baupläne |
| Weihnachtspostamt | Ihre Schwester, Briefe, Pakete, geheime Kommunikation |
| Winter-Fitnessstudio | Ihr Bruder, Gewichte, Beobachtungen, Beweisstücke |
| Meisterdetektei | Bester Freund, Ermittlungswand, falsche Fährten |
| Holzlager | Hundeversteck, Paket W-17, Familienfoto, alter Schlüssel; nach Routenrätsel erreichbar |
| Gasthaus zum letzten Schluck | Seine Eltern, Treffen, Glasbildplatte, Erinnerung II, Symbolschloss und geheimer Zugang |
| Weihnachtscafé | Beste Freundin, Gerüchte und Hinweis auf den Bücherregalmechanismus |
| Geheimer Vorbereitungsraum | Nur über Gasthaus erreichbar, Bildbetrachter, Erinnerung III, persönlicher Brief |
| Glockenturm | Kapitel 5, Uhrmechanismus, Finale |

Winterwald vorerst gestrichen; nur bei ausreichendem Zeitbudget optional. Bestehende Freischaltungen siehe Abschnitte 9–10; der Vorbereitungsraum ist keine öffentliche Kartenmarkierung. Der Turminnenraum ist nach dem ersten Besuch auch über die Karte erreichbar; der äußere Turm-Hotspot am Dorfplatz bleibt erhalten. Nach Mitternacht sind reguläre Ortswechsel gesperrt. Miniaturdorf, normale Navigationskarte und Ermittlungsplan sind unterschiedliche Darstellungen mit unterschiedlichen Funktionen.

## 6. Gameplay und Rätseldesign

- Szenen: anklickbare Bereiche direkt auf Illustrationen, Detailansichten, Inspektionstexte, Gegenstände aufnehmen/benutzen; Kombinationen nur soweit tatsächlich benötigt.
- Dialoge: separate Charakter-Sprites, vergrößerte Darstellung im Dialog, auswählbare Gesprächsthemen und sequenzielle Storydialoge; humorvolle Antwortoptionen möglich, keine teuren verzweigten Storypfade erforderlich. Eine gemeinsame Dialogoberfläche für alle Auslöser (siehe Abschnitt 7).
- Inventar: Gegenstände mit Name, Bild, Beschreibung; horizontale Schnellleiste und vollständige Inventaransicht. Per Antippen auswählen und auf Ziel anwenden; Kombination über das generische Inventarsystem, kein Drag-and-drop-Zwang. Verständliches Feedback bei falscher Verwendung; keine dauerhaften Softlocks.
- Karte: nur freigeschaltete Orte betretbar, schneller Ortswechsel.
- Ermittlungsbuch: wichtige Hinweise, Aussagen, offene Fragen und Aufgaben automatisch sammeln; keine später nötige Information unwiederbringlich verlieren.
- Rätsel: möglichst wenige wiederverwendbare Typen (Code-/Symbolschloss, Gegenstandsverwendung, Reihenfolge/Zuordnung, Beweise/Deduktion). Neue individuelle Mechaniken nur wenn spielerisch nötig.
- Optionales Hinweissystem: 1. Denkanstoß, 2. konkreter Hinweis, 3. Lösung bzw. nächste exakte Aktion. Keine Strafe. Jeder Pflichtpfad muss abschließbar bleiben.
- Rätsel logisch aus der Spielwelt ableitbar, faire Hinweise, keine Kenntnis privater Fakten als zwingende Voraussetzung ohne Hinweis im Spiel. Lösungen und Abhängigkeiten vor Umsetzung festhalten.
- Finale darf nicht durch blindes Ausprobieren des fünften Elements oder eine unklare UI blockieren. Das leere Feld als bewusste Entscheidung erkennbar machen; umgesetzt durch Taktwerk, Aufzeichnungen und bestätigten Freilauf (Abschnitt 13).

### Verbindliche Designentscheidungen aus Kapitel 2

- Freiheit bei der Lösungsfindung, aber keine wesentlich einfacheren Abkürzungen an zentralen Rätseln vorbei. Beweisführung (Wer?) und Routenrekonstruktion (Wo?) sind beide Pflicht. Mehrere logisch gleichwertige Beweisketten, alternative Hinweisquellen und Gegenstandsverwendungen sind erwünscht.
- Anspruchsvolle Rätsel sollen echte Denkarbeit verlangen. Kapitel 1 bleibt bewusst einfach; Kapitel 2 steigert die Schwierigkeit. Keine bloßen Klickfolgen oder künstliche Verlängerung durch Laufwege.
- Gesammelte, relevante Hinweise direkt in komplexen Rätseloberflächen nachlesbar machen. Nur entdeckte Hinweise mit Quellen anzeigen, keine unentdeckten Platzhalter, keine automatischen Schlussfolgerungen. Eingaben bleiben beim Schließen und Wiederöffnen erhalten.
- Keine sofortige Korrektheitsanzeige für einzelne Teilentscheidungen bei komplexen Logikrätseln. Vollständige Lösung bewusst abschicken, falsche Versuche ohne Verlust, kontextbezogenes Feedback und optionale gestaffelte Hinweise.
- Natürliche Inventarinteraktionen: Lupe, Magnet usw. über das normale Auswählen und Antippen eines Ziels benutzen, keine Spezialbuttons pro Werkzeug. Gegenstände früh sammeln und später wiederverwenden. Verbrauch nur bei dafür vorgesehenem erfolgreichem Einsatz, keine Kapazitätsgrenze oder Wegwerfmechanik. Kombinationen nicht von Auswahlreihenfolge abhängig machen.
- Hinweise und Gegenstände möglichst früh auffindbar machen, wenn das keine Story-Enthüllung vorwegnimmt. Alle notwendigen Informationen bleiben erneut einsehbar. Fortschrittsbedingungen nicht unnötig an das formelle Einsammeln aller Hinweise knüpfen, wenn eine richtige Lösung bereits eingegeben wurde.

### Verbindliche Designentscheidungen aus Kapitel 4
- Freie Ermittlungen gegen alle acht menschlichen NPCs; gleiche Verdächtigenoberfläche, keine Vorauswahl, keine Täterindikatoren. Falsche Fährten und Beschuldigungen freiwillig, keine Strafe. Keine automatische Schlussfolgerung aus einzelnen Beweisen.
- Eigenständige bildschirmfüllende Fallakte (D5.1a) über eine Einstiegskarte in Notizen. Vier Bereiche: Beweismaterial, zeitliche/technische Rekonstruktion, Verdächtige. Normale fünfteilige Navigation unverändert. Eine primäre vertikale Scrollfläche je Ansicht; Dokumente/Beweisauswahl als eigene Unteransichten, Rücknavigation erhält Eingaben, ausgeklappte Listen und Scrollposition soweit sinnvoll. Kontrast und Touch-Flächen prüfen.
- Bei kleinen Multiple-Choice-Rätseln nicht bloß Kombinationen erraten lassen: D4.2a verlangt zusätzlich begründende mechanische Anzeigen pro Schlussfolgerung. Keine Teilbewertung, kein Versuchslimit oder Cooldown. Freiwillige Hinweise bis zur Lösung.
- Beweise mit tatsächlicher Quelle persistieren, Rohdaten und abgeleitete Beweise trennen, zusammengesetzte Beweise unabhängig von Entdeckungsreihenfolge freischalten. Nur entdeckte Karten anzeigen. Jede Theorie separat gespeichert; keine automatische Vorprüfung; Konfrontation nur beim entsprechenden NPC.
- IV · Liebe ist das zusammengesetzte Holzherz; alle vier Erinnerungen werden bis Kapitel 5 behalten. Fünftes Element Zukunft bleibt bewusst leer; die finale Umsetzung ist in Abschnitt 13 dokumentiert.

## 7. Technik, Grafik und Hosting (bestehende Grundlage)

- React + TypeScript + Vite, CSS, statisch hostbare Web-App. Kein Unity, kein Backend, keine Datenbank, keine Accounts. Keine zusätzliche Game Engine. Abweichungen nur bei begründetem Bedarf und nach Freigabe.
- Datengetriebene Szenen, Dialoge, Rätseldefinitionen und Fortschrittsbedingungen (JSON bzw. einfache typisierte Daten). Spielinhalt von generischen Mechaniken trennen. Keine universelle Engine, kein grafischer Editor, keine unnötigen Abstraktionen.
- Zentraler überschaubarer Spielzustand: Ort, Kapitel, Flags, Inventar, Hinweise, gelöste Rätsel, Dialogfortschritt. Automatisch in LocalStorage speichern und nach Reload wiederherstellen. Versionskennung und sicherer Umgang mit ungültigem Spielstand; Neustart nur mit Bestätigung. Browserwechsel/Löschen von Browserdaten kann Spielstand entfernen.
- Mobile-first, Hochformat; untere Navigation: Szene, Karte, Inventar, Notizen, Hilfe. Sichtbare 23:59-Uhr als wiederkehrendes Motiv. Texte gut lesbar, Bedienelemente ausreichend groß, Safe Areas berücksichtigen. Kein horizontaler Seiten-Scroll (horizontale Inventar-Schnellleiste ist beabsichtigt), kein Hover-Zwang, keine verdeckten Dialoge. Hotspots relativ zur tatsächlich dargestellten Bildfläche positionieren, unabhängig von Skalierung/Letterboxing.
- Grafikstil: gemütliche handgezeichnete Mystery-Illustrationen, warmes Licht, verschneite Umgebung, einheitliche Farbpalette; freigegebene malerische, semi-realistische Hintergründe im Hochformat 2:3 (kein ausgeprägter Pixel-Art-Stil). Charaktere als separate PNG-Sprites mit transparentem Hintergrund, nicht fest im Raum eingezeichnet. ChatGPT erstellt benötigte Szenenhintergründe und Charakter-Sprites; Cursor integriert. UI in CSS, Inventar-Icons, lesbare Rätseldokumente, Detailansichten und einfache Rätsel in SVG/HTML/CSS durch Cursor. KI-Inventar- oder Rätselgrafiken vor Polishing nur bei tatsächlichem funktionalem Bedarf; bereits freigegebene Glasbildplatte behalten. Bei Zustandsänderungen dieselbe Hintergrundgrafik beibehalten, separate Overlay-Assets einsetzen.
- Grober Asset-Richtwert (ursprünglich, inzwischen um Holzlager ergänzt): 11–12 Hauptszenen, 1 Karte, bis zu 11 Porträts (inkl. Hund/Hauptfigur nach Bedarf), 20–30 Gegenstände, 10–15 Detailansichten, Titelbild und wenige Finalbilder. Nur benötigte Assets produzieren. Platzhalter im Prototyp erlaubt, vor Auslieferung entfernen.
- **Kein Ton:** Das gesamte Spiel bleibt bewusst ohne Musik und Soundeffekte, auch im Polishing. Glockenläuten ist ein erzählerisches/visuelles Ereignis. Keine Audio-Assets, Audiowiedergabe oder neuen Soundeinstellungen hinzufügen. Gezielte visuelle Cutscenes und Animationen sind für die Polishing-Phase erlaubt, sofern sie mobil gut funktionieren.
- Hosting: GitHub Pages unter `https://fvogt.github.io/winterheim/`, Repository `FVogt/winterheim` (öffentlich), GitHub Actions mit Vite-Base-Pfad für statischen Build/Deployment. H1/H1.1 umgesetzt, CI-Fehler zu Node-Typen und veralteter Actions-Runtime behoben. Der endgültige Handytest steht aus; derzeit manuelle Prüfung u. a. im Chrome-Gerätemodus (z. B. 390 × 844).
- Datenschutz: Original-Referenzfotos, private Notizen, Projektkontext, Kapitel-/Spoiler-Dokumente und private Daten niemals ins öffentliche Repository übernehmen. Freigegebene generierte Spielgrafiken sind für die Veröffentlichung vorgesehen. `.gitignore` für private Inhalte beachten. Ein nicht beworbener Link ist kein Zugriffsschutz; ausgelieferte Assets und Lösungsdaten sind technisch einsehbar. Echter Truhencode ist bei statischer Auslieferung kein technisch gesichertes Geheimnis. Kein Tracking, keine externen Dienste ohne Freigabe.

### Verbindliche UI- und Asset-Standards

- Hotspots und Sprite-Positionen auf die tatsächlich gerenderte Bildfläche beziehen, nicht auf den umgebenden Container. Bei Letterboxing darf nichts verrutschen oder abgeschnitten werden. Debug-Hotspots dürfen keine realen Interaktionen abfangen.
- Menschliche Charaktere in der normalen Szene ungefähr 55–62 % der tatsächlichen Bildhöhe als Ausgangspunkt; Position individuell nach Grafik und Perspektive. Im Dialog die bestehende vergrößerte Charakterdarstellung verwenden. Seitenverhältnis erhalten; transparente Flächen dürfen keine fremden Hotspots blockieren. Hund individuell skalieren, nicht wie Menschen behandeln.
- Ein gemeinsamer Dialog-Presentation-Pfad für normale Gespräche, Gegenstands-/Storydialoge und Debug-Replays. Kein zweites Storydialog-Layout, keine duplizierten Sprecherüberschriften, keine großen ungewollten Leerflächen. NPC bleibt auch bei Spielertext oder Erzählerpassage sichtbar. NPC-Sprechername gold, Spielerin mit „Du“ in dezentem Hellblau; beide mit normaler gut lesbarer Textfarbe. Erzähler ohne Sprecherüberschrift, kursiv in neutraler warmer Farbe. Der Sprecher muss textlich erkennbar sein, nicht nur durch Farbe. B7.4 wurde manuell als passend bestätigt.
- Sequenzielle Storydialoge nutzen die bestehende Dialogoberfläche mit „Weiter“ statt Themenauswahl; Debug-Replay muss exakt dieselbe Darstellung verwenden, aber ohne Fortschritts-, Inventar-, Notiz- oder Save-Effekte. Einmalige Storydialoge künftig für die entwicklerseitige Wiedergabe registrieren.
- C0 (laut Projektinhaber abgeschlossen): normale Spieloberfläche vollständig von Debug-Buttons, Labels und Test-Controls bereinigen; Platz für Inventarleiste zurückgewinnen. Nützliche Funktionen nur lokal im Entwicklerpanel (vorgesehen Strg+Shift+D; H für Hotspots lokal erhalten), standardmäßig geschlossen/deaktiviert. Keine Debug-Controls oder Debug-Shortcuts in Production-Builds. Reset nur mit Bestätigung; reguläre Spieler-Neustartfunktion nicht entfernen. Tatsächliche Shortcut-Implementierung bei Bedarf im Code prüfen; Ausschluss aller Debug-Funktionen aus dem ausgelieferten Build im Gesamtcheck prüfen.
- Alle regulären Gesprächsthemen und Erstgespräche verwenden seit C1.3 die gemeinsame sequenzielle Darstellung mit aktivem „Du“, ohne erzwungenen Wechsel nach jeder Zeile. Nach Topic-Abschluss zurück zur aktualisierten Themenauswahl; einmalige Fortschrittseffekte nur am Abschluss, Debug-Replay ohne Effekte. Details siehe Abschnitt 10.2.
- Seit Kapitel 4: Bei komplexen Oberflächen Platz und Navigation früh prüfen; verschachtelte Scrollflächen vermeiden. Bei SVG-Icons funktionierenden Asset-Pfad vergleichen; gemeinsame Geometrie für komplementäre Bruchkanten/Herzhälften, identische Materialien wo passend, ausreichender viewBox-Rand, längere Texte außerhalb SVG. Keine unnötigen grafischen Perfektionsschleifen.
- Statische Hintergrundobjekte dürfen nach dem Einsammeln vorerst sichtbar bleiben, aber nicht erneut sammelbar sein. Keine groben deckenden Patches; spätere saubere Zustands-Assets. Grafiken nur nach Freigabe ändern. Neue personalisierte Fotos nicht erfinden.

## 8. Zusammenarbeit und verbindliche Cursor-Regeln

Die operativen Regeln stehen zusätzlich in `.cursor/rules/winterheim.mdc` (englisch). Die folgenden, im Entwicklungsverlauf festgelegten Anforderungen gelten für neue Prompts; veraltete Regeln in älteren Dokumenten sind entsprechend zu übergehen. Die separate Rules-Datei wurde mit diesem Kontextupdate nicht bearbeitet.

1. `PROJECT_CONTEXT.md`, Projektregeln und weitere Dokumentation nur lesen; nicht selbst ändern, anlegen oder aktualisieren ohne ausdrücklichen Auftrag. ChatGPT/Projektinhaber entscheidet über Kontext- und Storyänderungen. Älteres `CHAPTER_01.md` ist eine Konzept-/Textgrundlage, kein aktueller Implementierungsstand.
2. Kleine, klar abgegrenzte Arbeitspakete; bestehende Funktionalität erhalten; keine ungefragten Refactorings, Features, Abhängigkeiten oder Architekturwechsel. KISS, funktionierendes Spiel vor technischer Perfektion.
3. Standardvalidierung für Cursor: `npm run typecheck` und `npm run build`. Keine neuen automatisierten Tests ohne ausdrücklichen Auftrag. Vorhandene Tests nicht löschen oder abschwächen, um Fehler zu verstecken.
4. Cursor startet keinen Dev-Server, öffnet keinen Browser, ruft keine App-URLs auf und führt keine browserbasierte Prüfung durch. Der Projektinhaber übernimmt sämtliche manuellen/visuellen Tests (auch Mobilansicht, Touch, Reload). Cursor liefert konkrete manuelle Testschritte mit Sollverhalten und behauptet keine nicht durchgeführte Prüfung.
5. Fehler evidence-first: exakten fehlerhaften Ausführungspfad im Code verfolgen, mit nächstem funktionierenden Pfad vergleichen, Abweichung und Ursache belegen, erst dann kleinsten Fix umsetzen. Keine spekulativen CSS- oder Logikreparaturen; funktionierende Komponenten statt paralleler Nachbauten wiederverwenden. Screenshots sind Hinweise, keine Beweise für Codeursachen.
6. Keine privaten Informationen, Storytexte, Lösungen oder Grafiken eigenmächtig erfinden oder ändern. Fehlende Assets als klar markierte Platzhalter; keine externen Downloads/Uploads ohne Freigabe. Hotspots nur auf dargestellten Objekten bzw. über natürliche bestehende Inspektionen/Dialoge, nicht als willkürliche unsichtbare Bereiche.
7. Kurzer Abschlussbericht je Paket: Umsetzung, relevante Dateien, ausgeführte Checks und Ergebnis, konkrete manuelle Testschritte mit Sollverhalten, offene Punkte; bei Bugfixes bestätigte Ursache. Keine Git-Operationen und **keine Commit-Vorschläge** von Cursor. Git übernimmt der Projektinhaber selbst.
8. ChatGPT verfasst kleine englische Cursor-Prompts, plant Story/Rätsel und erstellt Grafiken. Cursor implementiert. Projektinhaber entscheidet, liefert persönliche Inhalte, prüft das Spiel und committet. Neuer Agent nach sinnvollen abgeschlossenen Paketen (z. B. Kapitelwechsel), nicht bei jeder Kleinigkeit. Alle Spieltexte deutsch.
9. Save-Kompatibilität bewahren, Fortschritt idempotent speichern, keine unerwünschten Gegenstandsverluste oder Softlocks. Bei einmaligen Storyereignissen Debug-Replays ohne Spielzustandsänderungen vorsehen. Keine Story-Enthüllung in Debug-Controls für normale Spieler.
10. Asset-Produktion vor vollständigem Kernspiel: nur notwendige Szenen und Charaktere per KI generieren (ChatGPT); gewöhnliche Inventar-Icons und Rätselansichten einfach per SVG/HTML/CSS umsetzen (Cursor). Keine unaufgeforderten externen Assets oder grafischen Perfektionsschleifen. Finales Inventar-Artwork im Polishing kapitelweise und stilistisch einheitlich bearbeiten. Bereits freigegebene Assets nicht ohne konkrete Abstimmung ersetzen.
11. Freie Lösungsreihenfolge und nachvollziehbare Hinweise erhalten. Richtige Code-/Symbolkombinationen nicht durch formelle Hinweis- oder Inventarbesitz-Gates blockieren. Story- und Beweisanforderungen nur dort, wo sie zum eigentlichen Rätsel gehören. Persistente Zustände von vorübergehender UI-Auswahl trennen; keine Doppelfunde nach späterem Item-Verbrauch.

## 9. Implementierungsstand: Kapitel 1 und 2

**Statusbasis:** Implementierungsaufträge, Screenshots und manuelle Rückmeldungen des Projektinhabers bis 09.12.2026. Kein direkter Zugriff auf den aktuellen Repository-Code bei Erstellung dieser Fassung. Exakte technische IDs, Pfade (außer dokumentierten Assets), Save-Schema und Detailimplementierung bei Bedarf im Code nachsehen. Die nachfolgenden Regeln sind die freigegebenen Spezifikationen, nicht eine unabhängige Codeprüfung. Kapitel 1/2 sind spielbar; der vollständige gemeinsame Regressionstest und reale Handytest sind offen.

### 9.1 Pakete und Fortschritt

| Paket | Inhalt | Stand |
|---|---|---|
| A1–A5.5 | Grundsystem, Hütte, Rätsel, Dorfplatz, Karte, Notizen, Mama, Übergang Kapitel 2, Sprite-/Hotspot-Fixes | Implementiert; Kapitel 1 durchgespielt |
| A6 | Kapitel-1-Grafikpolish | Verschoben bis zum Ende |
| H1/H1.1 | GitHub Pages, CI, Build-Fixes | Implementiert |
| B1 | Erweitertes Inventar, Kombinationen | Implementiert |
| B2/B2.1–4 | Werkstatt, Zahnradbestellung, Assets und Hotspots, natürliche Magnetinteraktion | Implementiert |
| B3/B3.1–2 | Postamt, Zuordnungsrätsel, Assets, Klarstellung tatsächliche Abholer | Implementiert |
| B4/B4.1–2 | Detektei und Fitnessstudio, Beweissammlung, NPC-Grafik | Manuell abgenommen |
| B5.1 | Beweisführung: Wer? | Manuell als funktionierend bestätigt |
| B5.2/B5.2a–b | Routenrekonstruktion: Wo?; gesammelte Hinweise, fehlender Teilhinweis | Rätsel gelöst; vollständige separate Hinweisabnahme nicht eigens dokumentiert |
| B6/B6.1–4 | Holzlager, drei Ablenkungswege, Fundstücke, Hundeposition | Implementiert; Leinenweg und späterer Kapitelabschluss bestätigt; separate Abnahme aller Alternativen nicht dokumentiert |
| B7/B7.1–4 | Zahnradübergabe, Gravur, Foto, Storydialoge, Replay, Kapitelabschluss | Dialogdarstellung und regulärer Übergang zu Kapitel 3 bestätigt |
| C0 | Debug-Buttons aus Spielansicht entfernen; lokales Entwicklerpanel | Laut späterer Rückmeldung abgeschlossen; siehe Kapitel 3 |

### 9.2 Kapitel 1 – Eine fremde Welt

- Titel/Intro → Brief in Hütte → Messingschlüssel in Winterjacke → Schreibtischschublade → Symbolschloss der Truhe → Kurbel und Wegkarte → Miniaturdorf → Türcode → Dorfplatz → Bäckerei → Kapitel 2.
- Symbolschloss: Tanne – Stern – Kerze – Glocke. Miniaturdorf: Hütte=1, Bäckerei=4, Postamt=7, Glockenturm=2; Start in Hütte, dann Norden, Osten, Süden; Türcode **472** (nicht der echte Truhencode). Richtige Codes sollen auch ohne formal gesammelte Hinweise funktionieren.
- Karte und Ermittlungsbuch nach Verlassen der Hütte verfügbar. Mama berichtet vom Lichtblitz, verschlossenen Turm, stehender Uhr und vermisstem Freund. Die beiden relevanten Gesprächsthemen (Uhr, Freund) und Beenden des Gesprächs führen zum Kapitelwechsel. Nächste Aufgabe: Papa in der Werkstatt besuchen.
- Playtest Kapitel 1: vom Entwickler in ungefähr/maximal 10 Minuten gespielt; Rätsel leicht (als Tutorial akzeptabel), Bedienung gut, Atmosphäre passend, keine Bugs gemeldet. Karte und Rätselgrafiken einfach, Dialogpolish später. Die Spielzeit der Freundin ist nicht gemessen.

### 9.3 Kapitel 2 – Der Fall der verschwundenen Teile

Freie Erkundung: Werkstatt, Postamt, Meisterdetektei und Fitnessstudio ab Kapitelbeginn erreichbar. Frühere Orte bleiben zugänglich. Werkstatt- und Postamträtsel in beliebiger Reihenfolge lösbar. Beweise und Gegenstände können früher gesammelt werden. Das Gespräch über das verschwundene Paket in der Detektei setzt beide Rätsel voraus; danach Beweisführung, dann Routenrätsel, dann Holzlager, dann Abschluss. Kein direkter Alternativweg am Beweis- oder Routenrätsel vorbei.

#### B1 – Inventar

Schnellleiste horizontal scrollbar, vollständige Inventaransicht, Auswahl und generische Anwendung auf Hotspots/Charaktere, Kombinationen datengetrieben. Kein Wegwerfen oder Kapazitätslimit. Magnet + Schnur (beliebige Reihenfolge) → Magnet an Schnur; beide Einzelteile werden verbraucht, Kombination behält Materialtest-Funktion. Keine erneute Aufnahme verbrauchter Fundstücke. Test-Inventar ist eine Entwicklerfunktion, kein Spielerinhalt.

#### B2 – Zahnrad-Rätsel (Papa)

Gesuchte Bestellung: **W-17**, 24 Zähne, Vierkantaufnahme, Messing, nicht storniert. Eingangszahnrad 12 Zähne → 24 Zähne auf Zwischenwelle; starr gekoppelt daran ein 18-Zähne-Zahnrad auf zweiter Ebene → gesuchtes Rad. 8 Eingangsumdrehungen ergeben 4 Zwischenwellenumdrehungen, 72 bewegte Zähne, bei 3 Umdrehungen des Zielrads also 24 Zähne. Material ist nicht magnetisch; kein direktes Verraten des Messing-Ergebnisses im Notizbuch.

| Bestellung | Zähne | Aufnahme | Material / Status |
|---|---:|---|---|
| W-08 | 24 | Rund | Messing |
| W-12 | 18 | Vierkant | Messing |
| W-17 | 24 | Vierkant | Messing |
| W-23 | 24 | Vierkant | Stahl |
| W-31 | 24 | Vierkant | Messing, storniert |
| W-36 | 36 | Vierkant | Messing |
| W-42 | 24 | Sechskant | Messing |
| W-49 | 12 | Vierkant | Messing |
| W-53 | 32 | Vierkant | Messing |
| W-61 | 48 | Vierkant | Messing |

Magnet und Schraubendreher unabhängig sammelbar. Magnet (auch an Schnur) über Inventar auf separate Messing-/Stahlproben anwenden; Beobachtungen in normalem Inspektionsbereich und Notizen. Kein eigener Testbutton. Richtige Bestellung ohne vorher formell gesammelte Hinweise akzeptieren. W-17 ist die Bestellnummer, das eigentliche Zahnrad erhält man erst im Holzlager. Werkstattgrafik mit Kristallweizen.

#### B3 – Paketzuordnung (Schwester)

Sechs tatsächliche **Abholer**, nicht Empfänger. Positionen 1–6: P-43, P-16, P-82, W-17, P-59, P-27. Personen: Mama, Bruder, Meisterdetektiv, Wirt, Köchin, Cafébesitzerin.

Hinweise: Mama unmittelbar vor Bruder; Wirt vor Meisterdetektiv mit exakt zwei Personen dazwischen; Köchin und Wirt nicht nebeneinander; Cafébesitzerin nach Köchin, nicht an Position 2.

Lösung: **Wirt – Mama – Bruder – Meisterdetektiv – Köchin – Cafébesitzerin**. Meisterdetektiv holte W-17 ab. Diese Zuordnung ist für die dokumentierten Regeln eindeutig (09.12. rechnerisch erneut überprüft). Optionales 6×6-Notizraster; keine Korrektheitsanzeige pro Zelle, Eingaben bleiben erhalten. Versandinfo: W-17 mit rot-weiß gestreiftem Band verschlossen. Schnur und erste Briefhälfte unabhängig sammelbar; Briefhälfte für später.

#### B4 – Ermittlungsorte und Beweise

Meisterdetektei: Ermittlungsbrett mit Schuh-/Pfotenabdrücken, Verpackungsrest, Lupe, schwarze Feder, Notizbuch mit absurden Theorien, Karte auf Schreibtisch, Diplom, verschlossener Aktenschrank (spätere Nutzung offen). Nach Lösung von B2 und B3 erklärt der Detektiv, dass er W-17 abgeholt und auf der Bank am Dorfplatz abgestellt hat; Paket verschwand, während er weg war. Vermutet eine organisierte Diebesbande. Sein späterer Unfallbezug bleibt verborgen.

Fitnessstudio: Schuh mit Sohlenmuster, Taschenspiegel, Hundeleine, Trainingsplan, Geräte, Pokal usw. Bruder sah Meisterdetektiv mit Paket und den Hund mit rot-weißem Band. Schuhsohle und Schuhspur visuell vergleichbar; Beweis ist Anwesenheit, kein Nachweis des Diebstahls. Lupe über generisches Inventar auf Verpackungspapier verwenden, um Bissspuren zu entdecken.

#### B5.1 – Beweisführung (Wer?)

Beweis-IDs hier als **logische Kurzbezeichnungen**, keine behaupteten Code-IDs:

| ID | Beweis / Quelle |
|---|---|
| A | Verpackungsrest W-17, Detektei |
| B | Bissspuren am Verpackungspapier, Lupe |
| C | Pfotenspuren führen vom Verpackungspapier weg, Dorfplatz |
| D | Vergleichsabdrücke dem Hund zugeordnet, Bäckerei/Mama |
| E | Bruder sah Hund mit rot-weißem Band |
| F | W-17 war mit rot-weißem Band verschlossen, Postamt |
| G | Menschlicher Schuhabdruck am Tatort, Detektei |
| H | Sohlenprofil des Bruders, Fitnessstudio |
| I | Schwarze Feder, Detektei |
| J | Theorie organisierter Diebesbande, Detektiv (Spekulation) |

Einstieg über „Ich habe eine Theorie.“ beim Detektiv nach Paketgespräch. Verdächtiger: Bruder, Hund, Vogel oder Diebesbande. 3–4 unterschiedliche tatsächlich entdeckte Beweise wählen. Korrekt: Hund und vollständige Kette **A+C+D** oder **A+E+F**, optional ein weiterer relevanter Hinweis aus A–F. Kein G/H/I/J in gültiger Beschuldigung. Bissspuren können unterstützen, sind nicht zwingend. Falsche oder unzureichende Theorie wird hinterfragt, keine exakten fehlenden Beweis-IDs verraten; gestaffelte Hilfe. Keine Strafen, Auswahl bleibt erhalten. Der Detektiv akzeptiert den Hund als wahrscheinlichsten Täter, kennt das Versteck jedoch nicht. Nächste Aufgabe: herausfinden, wohin das Paket gebracht wurde. Noch kein Holzlager-Zugang.

#### B5.2 – Routenrekonstruktion (Wo?)

Einstieg über Dorfkarte auf dem Schreibtisch in der Detektei nach erfolgreicher Beweisführung. Interaktive SVG-Karte mit eindeutigen Beschriftungen, verbundenen Knoten und hervorgehobener Route; Karte beim Bearbeiten sichtbar. Unter/bei der Karte aufklappbare „Gesammelte Hinweise“ (nur entdeckte, Originaltexte/Quellen, R3a und R3b getrennt). Route bleibt beim Verlassen erhalten. Start S, kein Knoten doppelt, Ziel beendet Route. Nur vollständige Route prüfen, kein Feedback pro Schritt; gesperrten Durchgang hypothetisch weiterhin zeichnen lassen. Schritt zurück, Reset, gestaffelte Hinweise.

```text
      L                   N
      |                   |
      F ------- G ------- H
      |         |         |
M --- C ------- D ------- E --- O
      |         |         |
      A ------- S ------- B
```

S Bank, A Marktecke, B Laternengasse, C Bäckerei, D Postkreuzung, E Fitnessstudio, F Holzweg, G Brunnen, H Turmgasse. Ziele L Holzlager, M Alter Marktstand, N Geräteschuppen, O Alte Brücke. Ungerichtete Kanten: SA, SB, SD, AC, BE, CD, DE, CF, DG, EH, FG, GH, FL, CM, HN, EO.

| Hinweis | Quelle und Inhalt |
|---|---|
| R1 | Ermittlungsbrett: Hund lief an der Postkreuzung direkt Richtung Brunnen (D→G). |
| R2 | Lieferhinweis im Postamt, alternativ Mama: direkter Weg Bäckerei–Holzweg gesperrt (kein C–F). |
| R3a | Bruder: am Fitnessstudio noch langes rot-weißes Band im Maul. |
| R3b | Ermittlungsaufzeichnungen: am Brunnen wurde abgerissenes Ende desselben Bandes gefunden. Zusammen mit R3a: E vor G. |
| R4 | Fundstück Holzweg in Detektei mit Lupe: Verpackung gehört zu W-17, Pfotenabdrücke entsprechen denen an der Bank (F muss besucht sein). |

Lösung: **S→B→E→D→G→F→L** (Bank → Laternengasse → Fitnessstudio → Postkreuzung → Brunnen → Holzweg → Holzlager). Aus 36 vollständigen einfachen Routen genau eine gültig; jede der vier Bedingungen ist notwendig (ohne R1/R2/R3/R4 jeweils 4/2/3/2 mögliche Routen; rechnerisch anhand des dokumentierten Graphen am 09.12. bestätigt). R3 umfasst zwei getrennte Beobachtungen; insgesamt fünf Hinweistexte. Spieler darf auch ohne formal entdeckte Hinweise eine richtige Route einreichen. Nach erfolgreicher Lösung Ziel Holzlager freischalten. B5.2b wurde wegen fehlendem R3b beauftragt; Rätsel danach erfolgreich gelöst, alle fünf Texte noch im Gesamtplaytest prüfen.

#### B6 – Holzlager

Hund bewacht W-17 und weitere Fundstücke. Drei gleichwertige Lösungen über ausgewählten Inventargegenstand und Antippen des Hundes:

- Hundeleckerli von Mama nach Entdeckung des Verstecks: bei Erfolg verbrauchen.
- Lieblingsspielzeug am Dorfplatz (natürliche Inspektion, genauer Hotspot bei Bedarf im Code prüfen): bleibt beim Hund, aus Inventar entfernen.
- Bereits im Fitnessstudio sammelbare Hundeleine: bleibt im Inventar; Hund freut sich auf Gassi. Dieser Weg wurde manuell getestet.

Hund bleibt nach Ablenkung sichtbar; letzte gewünschte Position ist mittig unten auf freiem Boden, als warte er erwartungsvoll auf den Spaziergang (B6.4; endgültige Platzierung nicht separat per Screenshot abgenommen). Anfangs auf der Decke vor Paket, proportionierte getrennte Sprite-Größe ca. 30–35 % Bildhöhe als ursprünglicher Zielwert; zuletzt abgelenkte Größe angehoben. Schatten und Hitbox folgen Position. Keine Fundstücke blockieren; Hund nicht auf der Kiste platzieren. Keine weiteren Items verbrauchen, wenn bereits abgelenkt.

Paket, Bilderrahmen und alter Schlüssel erst nach Ablenkung sammelbar, dann unabhängig und einmalig: **Zahnrad W-17, Familienfoto, alter Schlüssel**. Socken/Hausschuhe/Brennholz/Regal/Pfotenabdrücke für humorvolle bzw. atmosphärische Inspektionen. Hund als tatsächlicher Paketdieb bestätigt; nicht Unfallverursacher. Gegenstände, Ablenkzustand und Fortschritt persistent. Bild enthält bisher Landschaft im Rahmen und statische Fundstücke; spätere optische Anpassung offen.

#### B7 – Mehr als ein kaputtes Uhrwerk / Kapitelabschluss

1. Zahnrad aus Inventar auf Papa anwenden, wird bei Übergabe verbraucht. Er prüft es in der Werkstatt (24 Zähne, Vierkant, Messing passen); Erkenntnis: Stillstand lässt sich nicht durch das fehlende Zahnrad allein erklären. Turm bleibt verschlossen, Uhr 23:59. Übergabe darf auch vor restlichen Fundstücken erfolgen.
2. Familienfoto/Bilderrahmen genauer untersuchen, Lupe auf Gravur anwenden. Text: „Nicht alles, was verschwunden ist, ging verloren.“ / „I · Familie“. Foto und Lupe behalten, Gravur in Notizen und wieder einsehbar.
3. Nach Zahnradübergabe und Gravur Foto Papa zeigen. Er erkennt es, sagt, es sollte nicht dort sein, bittet es gut aufzuheben und rät, mit Schwester zu sprechen, diesmal nicht nach Paketen. Foto als erstes Erinnerungsstück Familie anerkannt (nicht doppelt vergeben).
4. Erst mit allen drei Fundstücken, Zahnradübergabe, Gravur und abgeschlossenem Foto-Gespräch Kapitelabschluss zeigen: „KAPITEL II ABGESCHLOSSEN“, „Der Fall der verschwundenen Teile“, „Erinnerungsstück gefunden – Familie“, „KAPITEL III – Jeder hat ein Geheimnis“, „Warum wissen alle mehr, als sie dir erzählen?“. Weiter bestätigt Übergang. Pending-Transition und Abschluss persistent, nicht mehrfach auslösen.
5. Kapitel 3 aktiv, neue Aufgabe: „Sprich mit deiner Schwester über das geheimnisvolle Foto.“ Alle bisherigen Orte und Restgegenstände bleiben erhalten. Uhr unverändert. Keine Vorwegnahme der späteren Enthüllungen.

B7.1–4 haben die separate/abweichende Storydialog-Darstellung korrigiert (gemeinsame NPC-Oberfläche, keine doppelte Überschrift, „Du“ als eigene Sprecherkennung, Erzähler kursiv ohne Sprecher). Debug-Wiedergabe für Zahnrad- und Foto-Gespräch eingeführt. Sie zeigt **bewusst keinen Kapitelabschluss** und verändert nichts am Spielstand. Der reguläre Kapitelabschluss wurde vom Projektinhaber bestätigt.

### 9.4 Bestehende Assets (dokumentierte Pfade)

| Szene | Hintergrund | Charakter |
|---|---|---|
| Starthütte | `public/scenes/start-cabin.png` | – |
| Dorfplatz | `public/scenes/village-square.png` | – |
| Bäckerei | `public/scenes/bakery.png` | `public/characters/mama.png` |
| Uhrmacherwerkstatt | `public/scenes/clockmaker-workshop.png` | `public/characters/papa.png` |
| Postamt | `public/scenes/post-office.png` | `public/characters/Schwester.png` |
| Meisterdetektei | `public/scenes/detective-office.png` | `public/characters/Bester_Freund.png` |
| Fitnessstudio | `public/scenes/gym.png` | `public/characters/Bruder.png` |
| Holzlager | `public/scenes/wood-storage.png` | `public/characters/Hund.png` |
| Gasthaus zum letzten Schluck | `public/scenes/tavern.png` | `public/characters/Wirt.png`, `public/characters/Köchin.png` |
| Weihnachtscafé | `public/scenes/cafe.png` | `public/characters/Beste_Freundin.png` |
| Geheimer Vorbereitungsraum | `public/scenes/preparation-room.png` | – |

Groß-/Kleinschreibung und Umlaut in `Köchin.png` beachten (GitHub Pages). Freigegebene KI-Inventargrafik: `public/items/glass-slide.png`. Wirt und Köchin sind funktional integriert, sollen auf ausdrücklichen Wunsch des Projektinhabers später neu generiert werden. Beste Freundin, Café, Gasthaus und Vorbereitungsraum sind akzeptiert. Neue freigegebene Assets nach Bedarf ergänzen. Die Tabelle dokumentiert die in den Arbeitspaketen verwendeten Pfade; keine Prüfung gegen aktuelles Repository erfolgt.

## 10. Implementierungsstand: Kapitel 3 – Jeder hat ein Geheimnis

**Status (10.12.2026):** C0 bis C7 sind nach den Implementierungsaufträgen und Rückmeldungen des Projektinhabers abgeschlossen/akzeptiert. Der Kontaktplatten-Playtest wurde ausdrücklich bestätigt (unter 5 Minuten, verständliche Regeln, eher einfach, gute Bedienung). C7 wurde mit „Okay passt“ abgenommen. Es liegt kein aktueller Repository-Checkout vor; die folgenden Angaben dokumentieren die freigegebenen Spezifikationen, sichtbaren Ergebnisse und Benutzerabnahmen, keine unabhängige Codeprüfung. Technische IDs aus Prompts sind Vorschläge, bis im Code bestätigt. Nicht jede alternative Reihenfolge, Migration, Replay- oder Reload-Variante wurde separat dokumentiert. Keine Wiederholung bereits abgeschlossener Pakete ohne konkreten Fehler.

### 10.1 Paketübersicht

| Paket | Inhalt | Stand |
|---|---|---|
| C0 | Debug-Bereinigung; lokale Entwicklerfunktionen | Abgeschlossen laut Rückmeldung; Production-Ausschluss im Gesamtcheck prüfen |
| C1.1 | Foto zeigen, Briefhälfte, alter Schlüssel, Messingschablone | Abgenommen; Schlüssel-Icon korrigiert |
| C1.2 | Brief kombinieren und spiegelverkehrten Teil entschlüsseln | Abgenommen |
| C1.3a–c | Dialogaudit, gemeinsame Sequenz-/Completion-Infrastruktur, Migration aller bisherigen Gesprächsthemen | Implementiert; separate vollständige Dialogregression offen |
| C2.1–b | Gasthaus, Wirt/Köchin, Charakter- und Hotspotkorrekturen | Abgenommen |
| C2.2 | Gespräche zu Treffen, Lichtblitz, Bauplan und Lieferzettel | Abgenommen |
| C2.3 | Glasbildplatte aus Bodenspalte bergen | Abgenommen |
| C2.4 | Erinnerungsstück II – Freundschaft | Abgenommen |
| C3.1–2 | Weihnachtscafé, beste Freundin, Hinweise auf Bücherregal | Abgenommen |
| C4.1 | Lieferzettel aus Bäckerei | Abgenommen |
| C4.2 | Bauplan aus Werkstatt | Abgenommen; Beschriftung/Kompass in C4.3 korrigiert |
| C4.3 | Drehbare Messingschablone | Visuell Nord-/Ostausrichtung korrekt; weitere Varianten im Gesamtcheck |
| C5.1–2 | Versteckter Mechanismus und funktionales Symbolschloss | Geöffneter Zustand und falscher Code visuell geprüft; als abgeschlossen behandelt |
| C6.1–a | Vorbereitungsraum, Zugang, Glasbildplatte einsetzen, Hotspotkorrektur | Abgenommen |
| C6.2–a | Kontaktplattenrätsel und Korrektur abgeschnittener Symbole | Funktional und visuell abgenommen, echter Kurz-Playtest |
| C7 | Persönlicher Brief, Erinnerungsstück III, Kapitelwechsel | Vom Projektinhaber akzeptiert; genaue Übergangs-/Reload-Varianten im Gesamtcheck |

### 10.2 C1 – Geheime Nachricht und Dialogstandard

- Kapitelstart: Familienfoto der Schwester zeigen (Inventaranwendung oder Gesprächsthema). Sie weiß von geheimen Vorbereitungen, enthüllt aber noch nicht deren Zweck. Neue Aufgabe/Hinweise führen zu zerrissener Nachricht und Meisterdetektei. Die erste Briefhälfte aus dem Postamt ist bereits ab Kapitel 2 optional sammelbar. Der Meisterdetektiv liefert einen Hinweis auf die zerrissene Nachricht; mit altem Schlüssel das verschlossene Fach in der Detektei öffnen. Zweite Briefhälfte und Messingschablone getrennt sammelbar; Schlüssel bleibt erhalten. Das Fach ist in Kapitel 3 auch ohne vorherige Gespräche zugänglich. Genaue Fund-/Topic-IDs im Code prüfen.
- Beide Briefhälften in beliebiger Reihenfolge kombinieren: „Zusammengesetzter Brief“. Die Fragmente werden nicht erneut sammelbar. Erster Teil normal lesbar, zweiter Teil tatsächlich horizontal gespiegelt (nicht lediglich rückwärts geschriebene Zeichen). Taschenspiegel aus Fitnessstudio über normales Inventarsystem auf Brief anwenden; Brief und Spiegel behalten; entschlüsselter Zustand bleibt erneut einsehbar. Keine automatische Entschlüsselung durch bloße Inspektion.
- Brieftext (maßgeblich für C4/C5):

  > An alle Beteiligten
  >
  > Unser nächstes Treffen findet wie gewohnt im Gasthaus statt.
  >
  > Bitte achtet darauf, dass niemand den Zugang zu unserem Besprechungsraum entdeckt.
  >
  > Falls jemand die Reihenfolge vergessen hat: Der Bauplan, die Schablone und die Lieferkennzeichen sind alles, was ihr braucht.
  >
  > Die Spitze weist dorthin, wo der Kompass nach Norden zeigt.
  >
  > Lest die Öffnungen in dieser Reihenfolge: D – B – E – A – C
  >
  > Und bitte lasst diesmal nichts herumliegen!

  Die zwei Absätze von „Die Spitze“ bis zur Buchstabenfolge sind der spiegelverkehrte Teil. Notizen dokumentieren entdeckte Informationen. Keine vorzeitige Enthüllung der Überraschung.
- C1.3: Alle normalen NPC-Gespräche auf sequenzielle Dialoge mit aktiver Beteiligung der Spielerin („Du“) umgestellt. Mehrere Zeilen desselben Sprechers hintereinander sind erlaubt; keine erzwungene künstliche Abwechslung. Audit: 25 alte NPC-Antwort-Themen, 7 bereits sequenzielle Storysequenzen, 5 Erstgespräche; zunächst 5 Erstgespräche und 7 Mama-Themen, anschließend 18 übrige Themen migriert. Daten u. a. `src/data/storySequences.ts`, `src/data/dialogues.ts`. Legacy-Stubs vorerst bewusst erhalten; nicht ungefragt entfernen.
- Gemeinsamer Herkunftskontext für Topic-Sequenzen (`returnToNpcId`, `sourceTopicId`), generischer Abschluss (`applySourceTopicCompletion`): Erst bei erfolgreichem Abschluss Flags, Belohnungen, Notizen und besprochene Themen setzen. Nach normalem Topic zurück zur aktualisierten Themenauswahl des NPCs; Inventar-/Storysequenzen folgen bestehendem Rückkehr-/Kapitelpfad. Einmalige Belohnungsthemen nach Erhalt nicht erneut anbieten, wiederholbare Gespräche ohne doppelte Effekte. Debug-Replay nur Präsentation, keine Effekte, kein automatisches Wiederöffnen des Gesprächs und kein Kapitelabschluss. Kapitel 1 weiterhin erst nach beiden relevanten Mama-Themen und bewusstem Gesprächsende abschließen. Bei Abweichungen tatsächliche Implementierung prüfen, nicht neue parallele Systeme schaffen.

### 10.3 C2 – Gasthaus zum letzten Schluck

Gasthaus in Kapitel 3 freigeschaltet, sobald Familienfoto der Schwester gezeigt **oder** zusammengesetzter Brief inspiziert wurde (geplante Flags `photoShownToSchwester` / `assembledLetterInspected`; tatsächliche Namen im Code prüfen). Spiegelentschlüsselung nicht nötig. Bestehende Saves müssen qualifizieren. Wirt = Papa des Entwicklers, Köchin = Mama des Entwicklers; beide eingeweiht, kennen Unfallverursacher nicht. Atmosphäre, persönliche Gespräche, kein zusätzlicher Charakterzwang.

- Wirt: Erstgespräch, „Das Gasthaus“, „Die geheimen Treffen“ (Papa hat etwas umgebaut, Bauplan in Werkstatt), „Der Lichtblitz“ (war im Gasthaus, Uhr 23:59), „Ein merkwürdiger Fund“ (einmalige Belohnung).
- Köchin: Erstgespräch, „Was gibt es zu essen?“, „Die geheimen Treffen“ (Mamas besondere Lieferungen und Lieferzettel), „Der Lichtblitz“ (Freund wollte kurz etwas erledigen und wiederkommen), „Die Kräuter und Tränke“ (fiktive Kräuter, Sofa-/Abendessen-Gag, keine Medizinmechanik). Die zwei Treffen-Hinweise werden nach Dialogabschluss persistent in Notizen erfasst; andere Themen sind Atmosphäre. Keine dieser Gespräche ist zwingende Voraussetzung für die Dokumente oder Rätsel.
- Hotspots: Bücherregal, Fensterbank, Kaminablage, Tresen, Türablage (kleiner Tisch links vom Küchenzugang), Fässer, Bodenspalte, Sitzbank, Küchenbereich. Charakterpositionen nach Korrektur akzeptiert: Wirt rechts vorne, Köchin links im Mittelgrund; individuell skalieren, Bodenperspektive und Interaktionsflächen bewahren. Keine neue Grafik allein für Hotspotkorrekturen.
- Bodenspalte: Glasbildplatte mit Stahlrahmen. Magnet zieht an, reicht aber nicht tief genug; Schnur allein kann nicht greifen; Schraubendreher würde Glas gefährden, keine Beschädigung. Magnet an Schnur auf Bodenspalte anwenden → einmalige „Glasbildplatte“ (`glass-slide`, `public/items/glass-slide.png`); Werkzeug behalten, Spalte dauerhaft leer, Notiz. Kein vorheriges Gespräch/Inspektion nötig. Eigener Retrieval-Zustand bleibt auch nach späterem Verbrauch bestehen.
- Wirt über „Ein merkwürdiger Fund“ ansprechen → am Ende des Gesprächs einmalig „Zwei kleine Weizengläser“ auf gemeinsamem Sockel (`friendship-memory`, geplantes SVG `public/items/friendship-memory.svg`). Nach Lichtblitz gefunden. Lupe über normales Inventarsystem anwenden: „Manche der schönsten Abende beginnen mit nur einem Glas.“ / **II · Freundschaft**. Erkennung und Notiz persistent, Gravur wieder einsehbar, beide Items behalten. Kein weiterer NPC zur Bestätigung nötig.

### 10.4 C3 – Weihnachtscafé

Identische Freischaltbedingung wie Gasthaus; beide Orte in beliebiger Reihenfolge besuchen. Beste Freundin betreibt das Café, ist nicht in die Überraschung eingeweiht und kennt Unfallursache nicht. Schlagfertige Verbündete („Queen“), keine Eifersuchtshandlung. Erstgespräch beginnt mit „QUEEN! Endlich!“; normales Thema „Das Weihnachtscafé“. Weitere Themen: „Was ist hier eigentlich los?“, „Die geheimen Treffen“, „Hast du meinen Freund gesehen?“, „Der Meisterdetektiv“ (Meisterpsychologin/Kaffee-Gag). Nur Treffen-Gespräch liefert neuen Fortschrittshinweis: Sie sah den Wirt eine kleine Messingverzierung an der Seitenwand des Bücherregals drehen, worauf eine Abdeckung und ein merkwürdiger Mechanismus sichtbar wurden. Persistente Notiz, aber kein zwingendes Gate für Entdeckung. Sie hat den Freund heute nicht gesehen und bietet Unterstützung.

Hotspots: Speisekarte, Kaffeemaschine, Kuchentheke, Pinnwand, Fenster, Sitzgruppe. Pinnwand noch rein atmosphärisch; möglicher späterer Ermittlungsansatz, keine zugesagte Quest. Beste Freundin zentral auf freiem Boden; grafisch akzeptiert. Szenentext in C3.2 verkürzt: „Es duftet nach frisch gebrühtem Kaffee und süßem Gebäck. Hinter den großen Fenstern liegt das verschneite Winterheim.“

### 10.5 C4 – Vier Dokumente, ein Symbolcode (verbindliche Rätseldaten)

Vier unabhängige Komponenten: entschlüsselter Brief (Ausrichtung und Lesereihenfolge), Messingschablone (Öffnungen), Bauplan (räumliche Positionen), Lieferzettel (Symbolzuordnung). Kein Dokument zeigt die Lösung allein. Keine künstliche Pflicht, alle Hinweise einzusammeln, wenn der Spieler den Code selbst ermittelt hat.

**C4.1:** Mama, „Lieferungen für das Gasthaus“, sobald Gasthaus zugänglich ist. Einmaliger „Lieferzettel“ (`tavern-delivery-list`, geplantes SVG `public/items/tavern-delivery-list.svg`), als vollständiges Dokument im Inventar lesbar, Notiz. Kein Treffen-Gespräch als Gate. Gebäckauftrag am Ende ist nur ein Witz. Dokumentreihenfolge und Symbolmapping exakt:

| Symbol | Ablageort | Lieferung |
|---|---|---|
| ☾ | Kaminablage | Zimtgebäck |
| ♥ | Küchenbereich | Brot |
| ★ | Fensterbank | Vanillekipferl |
| ♠ | Bücherregal | Lebkuchen |
| ♧ | Türablage | Butterplätzchen |
| ☀ | Sitzbank | Apfelkuchen |
| ✿ | Fässer | Nussecken |
| ◇ | Tresen | Christstollen |

Monochrome, eindeutig erkennbare Symbole (Kreuz/Club nicht Pik/Spade; Sonne nicht Stern). Gemeinsame stabile Symbol-IDs/Grafiken im Lieferzettel, Schloss und anderen passenden Rätseln wiederverwenden. Keine Unicode-Glyphen als Validierungslogik, sofern semantische IDs vorhanden.

**C4.2:** Papa, „Der Umbau des Gasthauses“, sobald Gasthaus zugänglich. Einmalig „Bauplan des Gasthauses“ (`tavern-floor-plan`, geplantes SVG `public/items/tavern-floor-plan.svg`), unabhängig vom Wirt-Hinweis und anderen Dokumenten. Schematischer Grundriss, keine geheime Tür oder Liefersymbole. Kompass N oben, O rechts, S unten, W links, außerhalb des quadratischen Puzzlebereichs. Festes 3×3-Layout, unsichtbares technisches Raster, Zellzentren x/y jeweils 1/6, 1/2, 5/6.

| | Links | Mitte | Rechts |
|---|---|---|---|
| Oben | Bücherregal | Fensterbank | Küchenbereich |
| Mitte | Kaminablage | leer | Türablage |
| Unten | Sitzbank | Fässer | Tresen |

**C4.3:** Schablone auf Bauplan oder Bauplan auf Schablone anwenden → gemeinsame interaktive Dokumentansicht. Keine Items verbrauchen, kein kombiniertes Item erzeugen. Undurchsichtige Messingplatte mit fünf Öffnungen, Buchstaben und sichtbarer dreieckiger Spitze. Echter Ausschnitt aus demselben Bauplanrenderer, keine duplizierten Labels. Initial Spitze nach Osten, danach letzte Rotation persistent. Links/rechts je 90°, Öffnungspositionen/Buchstaben/Spitze gemeinsam drehen; Bauplan und Kompass fest. Keine richtige/falsche Ausrichtungsanzeige. Nach erstmaliger Kombination lokaler Shortcut „Schablone auflegen“ / „Schablone abnehmen“. Notiz nur zur Passform. C4.3 korrigierte Küchenbereich-Beschriftung und abgeschnittenes S des Kompasses. Geöffnete Schablone im Screenshot visuell abgenommen.

| Öffnung | Position bei Norden | Ort bei Norden | Ort bei Osten |
|---|---|---|---|
| A | oben Mitte | Fensterbank | Türablage |
| B | unten rechts | Tresen | Sitzbank |
| C | unten links | Sitzbank | Bücherregal |
| D | Mitte rechts | Türablage | Fässer |
| E | Mitte links | Kaminablage | Fensterbank |

**Interne Lösung:** Spitze nach Norden → D – B – E – A – C → Türablage – Tresen – Kaminablage – Fensterbank – Sitzbank → **♧ ◇ ☾ ★ ☀**. Diese Auswertung niemals automatisch im Spiel zeigen. Alle Dokumente erneut lesbar. Keine zusätzliche Fortschrittsbedingung für richtige Rotation.

### 10.6 C5 – Verstecktes Symbolschloss

- Bücherregal im Gasthaus untersuchen → „Seitenwand genauer untersuchen“ → Messingverzierung antippen oder „Messingverzierung drehen“. Holzabdeckung öffnet sich, Schloss sichtbar, eigene persistente Entdeckung und Notiz. Kein Werkzeug oder Gesprächsgate, auch ohne Café-Hinweis möglich. Anschließend „Symbolschloss untersuchen“, direkt geöffnete Detailansicht.
- Fünf Räder horizontal, je acht Symbole, zyklische Reihenfolge Stern, Mondsichel, Sonne, Raute, Herz, Pik, Kreuz, Blume. Anfang Herz – Blume – Pik – Sonne – Raute. Pfeil oben = nächstes, unten = vorheriges, Symbol antippen = nächstes. Alle unabhängig; Konfiguration persistent über Dokumentwechsel/Reload. Bestätigen prüft alle fünf in exakter Reihenfolge. **Kreuz – Raute – Mondsichel – Stern – Sonne** ist die alleinige Lösung. 8⁵ = 32.768 Kombinationen. Keine Gate-Flags zur Dokumentbeschaffung, keine automatische Bestätigung, keine Rückmeldung je Rad, keine Strafe und kein Reset bei Fehler. Falsche Kombination: „Das Schloss bewegt sich nicht. Die Kombination scheint falsch zu sein.“
- Korrekt → dauerhaft entriegelt, Räder nicht mehr verstellbar, korrekte Symbole bleiben sichtbar, Notiz „Geheimer Durchgang im Gasthaus“. Kein automatischer Ortswechsel. C6.1 ergänzt „Geheimen Durchgang betreten“. Das Schloss wurde optisch akzeptiert; Screenshot einer falschen Kombination (Pik statt Kreuz) zeigte korrekte Fehlermeldung. Zugang und nachfolgender Raum wurden anschließend getestet.

### 10.7 C6.1 – Geheimer Vorbereitungsraum und Bildbetrachter

Nur über das entriegelte Bücherregal im Gasthaus betreten, nicht als öffentliche Kartenmarkierung. Rückweg durch linken Durchgang „Zurück ins Gasthaus“; normaler Kartenwechsel weiterhin möglich. Keine NPCs. Erster Besuch erzeugt Notiz. Hotspots: Bildbetrachter rechts, Glasplattenkiste daneben, Schubladenschrank links, Entwürfe an Wand, Geschenke unter Werkbank, Schneekugel mit Tannenbaum auf Schrank, Schriftrollen im Fass, Durchgang. C6.1a korrigierte Hitboxen, vom Projektinhaber akzeptiert. Hintergrund nicht ändern. Die dekorative Schneekugel ist nur Foreshadowing, nicht das finale magische Artefakt als sammelbarer Gegenstand. Andere Glasplatten sind Experimente, keine alternativen sammelbaren Items.

Glasbildplatte aus Gasthaus über normales Inventarsystem auf Bildbetrachter anwenden: Platte wird **einmalig verbraucht**, dauerhaft im Gerät installiert, Notiz; ursprüngliche Bodenspalte bleibt leer. Andere Items werden nicht verbraucht. Keine zusätzlichen Gates. Neun Bildfelder erscheinen; Aktion „Bildfelder untersuchen“ öffnet C6.2. Auch Spieler ohne Platte können jederzeit zum Gasthaus zurück und sie holen. Eingesetzter Zustand unabhängig von Besitz speichern.

### 10.8 C6.2 – Kontaktplattenrätsel (verbindliche Daten)

Nach Einsetzen der Glasbildplatte zugänglich. 3×3-Raster mit neun unterschiedlichen Platten; Antippen wählt aus/erneutes Antippen derselben hebt Auswahl auf, Antippen einer anderen tauscht beide inklusive ihrer Rotationen; Auswahl folgt der verschobenen Platte. Links-/Rechts-Buttons rotieren nur ausgewählte Platte je 90°. Kein Drag-and-drop-Zwang. Motive und Kontaktpositionen drehen gemeinsam; Symbole dürfen aufrecht bleiben. Sichtbare Hinweise: Fenster oben links, Haus direkt rechts davon (oben Mitte). Keine weiteren Positionshinweise im normalen UI. Keine farbliche Echtzeitbewertung einzelner Kanten.

Basisdefinitionen in Reihenfolge N, O, S, W; 0 = leer, 1 = Stern, 2 = Mondsichel, 3 = Raute:

| ID (intern) | Motiv | N | O | S | W |
|---|---|---|---|---|---|
| A | Fenster | 0 | 3 | 1 | 0 |
| B | Haus | 0 | 1 | 2 | 3 |
| C | Tannen | 0 | 0 | 2 | 1 |
| D | Geschenk | 1 | 1 | 3 | 0 |
| E | Schneeflocke | 2 | 2 | 2 | 1 |
| F | Glocke | 2 | 0 | 3 | 2 |
| G | Tasse | 3 | 2 | 0 | 0 |
| H | Uhr | 2 | 2 | 0 | 2 |
| I | Herz | 3 | 0 | 0 | 2 |

Fester Start: E C H / I A F / B G D; jede Zeile mit Drehungen 90°, 180°, 270° im Uhrzeigersinn. Keine zufällige Neuanordnung. Uhrzeigersinn [N,O,S,W] → [W,N,O,S]. Board und Rotation persistent, ausgewählte Platte nur Präsentationszustand. Ungültige gespeicherte Boards sicher behandeln, gültige Fortschritte nicht zurücksetzen.

„Anordnung überprüfen“ prüft tatsächliche rotierte Kanten: alle neun IDs genau einmal, zwölf interne Kontakte gleich und nicht leer, zwölf Außenkanten leer, Fenster oben links und Haus oben Mitte. Keine versteckte zusätzliche Prüfung der Motivorientierung. Falsche Lösung: „Die Bildplatten bilden noch kein vollständiges Bild.“ Bei korrekten Kontakten aber falschen Bildpositionen: „Die Kontakte stimmen, aber die Anordnung passt nicht zu den schwach erkennbaren Bildresten.“ Kein Verlust, keine Teilhinweise pro Verbindung. Erfolg: Board dauerhaft fixieren, Leuchteffekt, Notiz zur verborgenen Nachricht.

**Interne eindeutige Lösung:** A B C / D E F / G H I; alle Drehungen 0°. Die Basisdaten wurden beim Kontextupdate durch vollständige Python-Enumeration aller zulässigen Anordnungen/Rotationen überprüft: 8 Lösungen nur mit Kanten, genau 1 mit beiden Positionshinweisen. Das überprüft die Spezifikation, nicht die Repository-Implementierung. Keine permanenten automatisierten Tests dafür angelegt.

C6.2a: abgeschnittene Kontaktsymbole korrigiert, jetzt vollständig innerhalb der Glasfläche, keine Änderung der Rätsellogik. Playtest durch Entwickler unter fünf Minuten, Regeln klar, etwas Nachdenken, eher einfach, Bedienung gut. Schwierigkeit ausdrücklich beibehalten, als kürzeres Logikrätsel nach der umfangreichen Schablonenkette. Kein weiterer Polishing-Auftrag vor vollständigem Spiel.

### 10.9 C7 – Enthüllung, drittes Erinnerungsstück, Kapitelabschluss

Nach gelöstem Kontaktplattenrätsel „Nachricht lesen“, Dokument in Pergamentansicht, wiederholt lesbar. Titel „Für dich, mein Schatz“, Überschrift „Entwurf · Persönlich“. Der Brief wurde vor dem Unfall geschrieben, enthält keinerlei Kenntnis davon. Freigegebener Wortlaut:

> Dieses Jahr wollte ich dir etwas schenken, das man nicht einfach kaufen kann.
>
> Als ich diese seltsame Schneekugel entdeckt habe, hätte ich niemals gedacht, dass so etwas möglich ist.
>
> Eine ganze Welt, erschaffen aus Erinnerungen, Gedanken und Wünschen.
>
> Also habe ich angefangen, unsere eigene kleine Welt zu bauen. Einen Ort voller Menschen, die uns wichtig sind. Voller Dinge, die uns zum Lachen bringen. Voller kleiner Erinnerungen an das, was wir gemeinsam erlebt haben.
>
> Natürlich habe ich das nicht alleine hinbekommen. Zum Glück waren alle bereit, mir zu helfen.
>
> Und so ist Winterheim entstanden.
>
> Ich hoffe, du hast beim Entdecken dieser Welt mindestens genauso viel Spaß, wie ich beim Erschaffen hatte.
>
> Ich freue mich darauf, dir endlich alles zu zeigen.
>
> Ich liebe dich.

Explizites „Weiter“ startet einmalig Gedankensequenz (Sprecher ausschließlich „Du“, kein Freund-Sprite): „Warte mal ...“ / „Das hier ist alles für mich?“ / „Die geheimen Treffen, die Nachrichten, all diese Vorbereitungen ...“ / „Deshalb hat sich jeder so merkwürdig verhalten.“ / „Aber wenn das alles eine Überraschung sein sollte, warum ist er dann nicht hier?“ / „Irgendetwas muss schiefgelaufen sein.“ Erst Sequenzabschluss setzt Enthüllungsflag und Notiz. Replay ohne Spielzustandseffekte. Kein Unfallverursacher, keine Unfallmechanik, kein Aufenthaltsort des Freundes und keine Zukunftsauflösung enthüllt.

Schubladenschrank: eine Schublade steht offen, „Schublade öffnen“ → einmalig „Kleines Abenteuerbuch“ (`experience-memory`, geplantes SVG `public/items/experience-memory.svg`), unabhängig von Bildbetrachter/anderen Erinnerungen. Keine zusätzliche Schubladenaufgabe. Lupe auf Buch anwenden → „Es kommt nicht darauf an, wohin wir gehen. Sondern darauf, dass wir gemeinsam unterwegs sind.“ / **III · Erlebnisse**. Buch und Lupe behalten, Erkennung/Notiz persistent, Gravur wieder lesbar. Keine erfundenen realen Reisen oder Fotos. Keine NPC-Bestätigung nötig.

**Kapitel-3-Abschlussbedingungen (alle):** aktives Kapitel 3; Familie, Freundschaft und Erlebnisse jeweils erkannt; Kontaktplattenrätsel gelöst; Enthüllungssequenz abgeschlossen. Keine weiteren formellen Hinweis-, Besuchs- oder Dokumentgates. Beliebige Reihenfolge. Eligibility nach jeder relevanten Änderung (auch wenn zuletzt II erkannt wird) und beim Wiederherstellen eines geeigneten Saves prüfen. Fehlende Erinnerungen nach Enthüllung mit gezielter Aufgabe nach Besitz/Erkennung unterscheiden: Wirt nur falls Gläser noch fehlen, sonst Gravur untersuchen; Schublade nur falls Buch noch fehlt, sonst Gravur untersuchen. Nicht vorzeitig abschließen. Pending-Transition persistent, keine Unterbrechung laufender Detail-/Dialogansichten, kein mehrfacher Abschluss.

Kapiteloverlay: „KAPITEL III ABGESCHLOSSEN“ / „Jeder hat ein Geheimnis“ / „Drei von vier Erinnerungsstücken gefunden.“ / Familie, Freundschaft, Erlebnisse / „KAPITEL IV“ / „Die Wahrheit hinter der letzten Minute“ / „Winterheim sollte eine Überraschung sein. Doch irgendetwas hat den Plan durchkreuzt.“ / „Weiter“. Bestätigung aktiviert Kapitel 4, alle bisherigen Items, Hinweise, Ortszugänge und gelösten Rätsel bleiben erhalten, Uhr 23:59.

**Startaufgabe Kapitel 4:** „Sprich mit deiner Schwester über die Wahrheit hinter Winterheim.“ Dies war der historische Startzustand nach C7; die Kapitel-4-Ermittlung ist mittlerweile abgeschlossen (Abschnitt 12).

### 10.10 Inventar- und Zustandskontinuität ab Kapitel 4

| Gegenstand | Herkunft / bisherige Funktion | Status / spätere Funktion |
|---|---|---|
| Familienfoto | Holzlager; Gravur, Papa bestätigt | I · Familie, behalten; später Uhr |
| Zwei kleine Weizengläser | Wirt; Gravur per Lupe | II · Freundschaft, behalten; später Uhr |
| Kleines Abenteuerbuch | Vorbereitungsraum; Gravur per Lupe | III · Erlebnisse, behalten; später Uhr |
| IV · Liebe | Zusammengesetztes Holzherz aus Wartungskasten und Postamt | Gravur per Lupe; erkannt, behalten; später Uhr |
| Fünftes Element | Zukunft | Kein sammelbarer Gegenstand, Fassung bewusst leer |
| Lupe | Detektei | Wiederverwendbar, auch nach allen Gravuren |
| Magnet / Schnur / Magnet an Schnur | Werkstatt/Postamt; Kombination verbraucht Einzelteile | Wiederverwendbar; Glasbildplatte geborgen, falls noch nicht kombiniert weiterhin möglich |
| Schraubendreher | Werkstatt | Öffnet Wartungskasten in Kapitel 4; wiederverwendbar |
| Metallfragment | Schlüsselaufnahme im Wartungskasten | Physischer Beweis, behalten |
| Wartungsschlüssel W-03 | Fitnessstudio | Beschädigt, Bruchvergleich; kein Türöffner, behalten |
| Entriegelungskurbel | Papa nach Geständnis | Notentriegelung, behalten; nicht alte Hüttenkurbel oder W-03 |
| Taschenspiegel | Fitnessstudio | Brief entschlüsseln, behalten |
| Alter Schlüssel | Holzlager | Fach in Detektei geöffnet, behalten |
| Briefhälften / zusammengesetzter Brief | Postamt/Detektei | Je nach Fortschritt Fragmente oder Brief, Spiegelzustand persistent |
| Messingschablone | Fach in Detektei | Bauplanoverlay, behalten |
| Lieferzettel / Bauplan | Mama/Papa | Behalten, optional falls Schloss ohne Unterlagen gelöst |
| Glasbildplatte | Bodenspalte | Bei regulärem C7-Abschluss im Bildbetrachter installiert und nicht mehr im Inventar |
| Hundeleine | Fitnessstudio | Optional, behalten |
| Zahnrad W-17 | Holzlager | Bereits an Papa übergeben/verbraucht |

Kapitel 4 darf nur die tatsächlich für Kapitel 3 zwingenden Fortschritte voraussetzen. Café-Besuch, alle Gespräche, Briefentschlüsselung, Schablone, Lieferzettel, Bauplan und weitere optionale Items sind keine garantierten Voraussetzungen. Bereits gelöste Rätsel nicht zurücksetzen. Bestehende Figuren dürfen alte Gespräche behalten, sofern sie nicht irreführend sind; veraltete Hinweise gezielt aktualisieren, keine umfangreiche Dialogmigration ohne konkreten Auftrag.

## 11. Offene Abnahme, Polishing und Entscheidungen

### Funktionale Prüfung (vor Auslieferung)

Die nachfolgenden historischen Prüfpunkte bleiben gültig, werden aber gemäß Abschnitt 14 in den kapitelweisen Polishing-/Playtest-Ablauf integriert. E8 ist keine separate Vorab-Abnahme mehr.

- Vollständiger Durchlauf ab neuem Spielstand ohne Debug, Kapitel 1 und 2 inkl. tatsächlichem Übergang, später alle Kapitel. Orientierung, echte Schwierigkeit, Abwechslung, Story und Spielzeit prüfen; Spielzeit der Freundin bislang unbekannt. Alle Hinweise erreichbar (insb. R3b) und beide Beweisketten lösbar. Drei Hunde-Ablenkungen separat prüfen; keine doppelte Aufnahme, Reload und alternative Interaktionsreihenfolgen (z. B. frühe Zahnradübergabe). Keine Softlocks. C0 normaler UI-Zustand und lokales Panel prüfen; Debug in ausgeliefertem Build unzugänglich.
- Kapitel 3 im zusammenhängenden Lauf prüfen: alternative Tavernen-/Café-Reihenfolge, beide Brief- und Schablonen-Anwendungsreihenfolgen, optional fehlende Dokumente, alle vier Rotationen, Schloss ohne formelle Hinweissammlung, Glasplatte vor/nach Zugang, keine Doppelfunde nach Einsetzen, Kontaktplatten- und Schlosszustand nach Reload, Wiederöffnung und Notizen, C7 mit fehlender Freundschaft bzw. fehlendem Buch und unterschiedlicher Reihenfolge der letzten Bedingungen. Pending-Transition und Übergang zu Kapitel 4 nach Reload. Die Einzelpakete sind akzeptiert, dieser umfassende Test steht noch aus.
- Kapitel 4 im vollständigen Durchlauf gemäß `CHAPTER_04.md` v1.1 Abschnitt 10 prüfen: alternative Entdeckungsreihenfolgen, O1 nach gelöster Zeitleiste, alle vier technischen Begründungen, sechs gültige Kernargumentationen, falsche Konfrontationen, Fallaktennavigation, Herz vor/nach Geständnis bzw. Entriegelung, wiederholbare Inventarinteraktionen, Reload/Replay und ausstehender Kapitelwechsel. D5.2 meldete 32/32 bestandene einmalige Logikprüfungen, keine dauerhafte Suite. Einzelpakete abgenommen, nicht alle Randfälle separat nachgewiesen.
- Dialogregression nach C1.3: alle bisherigen Themen/Erstgespräche, Rückkehr zur richtigen Themenliste, Abschlussflags/Belohnungen genau einmal, keine Replay-Effekte; alte Themen (z. B. bereits erledigte Zahnrad-/Briefhinweise) auf erzählerische Aktualität prüfen.
- Echtes Zielhandy/Browser testen, responsive Portraitansicht und kleine Viewports, Text-/Dialoglesbarkeit, Touch-Flächen, Karte, Inventar, Save/Reload, Start/Fortsetzen/Neustart. Github-Pages-Deployment und QR-Code auf echter Truhe prüfen.

### Verschobener visueller und erzählerischer Feinschliff

Historisch vorgemerkte Punkte aus Kapitel 1–4 als Eingabe für die kommende Gesamtliste. Keine fertige oder vollständige Polishing-Liste; diese wird erst im neuen Chat erstellt. Weitere Ideen für das Finale stehen in `CHAPTER_05.md` Abschnitt 13.

- A6: Titelbild/Titelansicht, Miniaturdorf, Schlossdarstellung, Hütte mit geöffneten Zuständen (Schublade/Truhe/aktiviertes Miniaturdorf), Schlüssel/Kurbel-Assets. Keine künstliche Spielzeitstreckung.
- Statische eingesammelte Gegenstände (z. B. Magnet, Schraubendreher, Rahmen, Schlüssel) visuell glaubwürdig entfernen bzw. Zustandsvarianten/Overlays; weitere Inventar-Icons nach Bedarf. Kartenoptik, Scrollleisten, kleinere Überlappungen nur bei tatsächlichem Nutzen.
- Personalisiertes Familienfoto als freigegebene Spiel-Detailgrafik und ggf. passende Bildrahmenansicht (aktuell Landschafts-Platzhalter). Private Originalfotos nicht veröffentlichen; bei tatsächlicher persönlicher Grafik Freigabe und öffentliche Sichtbarkeit berücksichtigen.
- Wirt und Köchin auf ausdrücklichen Wunsch des Projektinhabers später neu generieren (Ähnlichkeit zu Referenzfotos verbessern); bisherige Sprites und akzeptierte Positions-/Hitboxintegration bis dahin behalten, danach erneut prüfen. Normale Inventar-SVGs erst gesammelt nach vollständigem Kernspiel polieren; Glasbildplatte bleibt.
- Optional zweite Hundepose, falls nach Gesamtplaytest sinnvoll; aktuelle Sprite-Lösung reicht funktional. Dialogtexte und persönliche Insider final überarbeiten, Sprecherstandard erhalten. Kein Musik-/Sound-Polishing (ausdrücklich gestrichen).
- Kapitel 4: Schwierigkeit, Fährten und Lesbarkeit im Gesamtplaytest beurteilen; Kapitel 5: vier Erinnerungsstücke, fünfte Fassung bewusst leer, faire Auflösung, Wiedersehen, finale Truhencode-Enthüllung. Echter Code 259 ist festgelegt; Truheninhalt, physische Schlossprüfung, Zielgerät und gegebenenfalls Zugriffsschutz bleiben offen. Kein Code aus dem Spiel mit echtem Geschenkcode verwechseln.

## 12. Implementierungsstand: Kapitel 4 – Die Wahrheit hinter der letzten Minute

**Status (14.12.2026):** D1–D7.2 inklusive Folgefixes nach Benutzerabnahmen abgeschlossen (14/14 Hauptpakete). `CHAPTER_04.md` v1.1 ist die ausführliche Kapitelgrundlage mit Dialogen, Dokumenten, Beweis-IDs und Rätsellösungen. Kein direkter Repository-Zugriff; Angaben basieren auf Implementierungsprompts, ausgewählten Screenshots, Cursor-Berichten und Benutzerabnahmen. Nicht jeder einzelne Randfall wurde separat bestätigt. Kein Commit in dieser Fassung verifiziert.

| Paket | Inhalt / wichtige Nachträge | Stand |
|---|---|---|
| D1 | Schwester, Ermittlungsauftrag, Fallakte | Abgenommen |
| D2.1 | 14 Themen, acht NPCs, Zeugenaussagen | Abgenommen |
| D2.2/a | Neun Dokumente, Diplom per Lupe; Lupenfix | Abgenommen |
| D3.1/a | Uhrabweichungen, Rückkehr aus Dokument erhält Listenstatus | Abgenommen |
| D4.1/a | Wartungskasten, Ereignisstreifen, vier Anzeigen; direkt interaktive Darstellung | Abgenommen |
| D3.2/a | Zeitleiste, abgeleitete Beweise, Kontrastfix | Abgenommen |
| D4.2/a | Technische Rekonstruktion plus Pflichtbegründungen | Abgenommen |
| D4.3/a/b | Fragment, W-03, Papas Werkzeug, Bruchvergleich und SVG-Fixes | Abgenommen |
| D5.1/a | Acht unabhängige Theorien, eigenständige Fallakte | Abgenommen |
| D5.2 | Zentraler Validator; einmaliger Harness 32/32 laut Cursor | Technisch und mit D5.3 spielerisch abgenommen |
| D5.3 | NPC-Konfrontationen, Geständnis und Hinweise | Abgenommen |
| D6/a | Holzherz, Gravur, fehlende SVGs repariert | Abgenommen |
| D7.1/a/b | Papas Anleitung/Kurbel, Stellräder; Dokument- und Kurbelinteraktionsfix | Funktion und Lösbarkeit bestätigt |
| D7.2 | Kapitelabschluss, Übergang zu Kapitel 5 | Abgenommen |

### 12.1 Kanonische Lösung und Zustandskontinuität

- Freund aktiviert innen Wartungsbetrieb; Meisterdetektiv betätigt außen um 23:59 versehentlich den Startimpuls; Getriebe frei, Sicherung löst aus. W-03 bricht, vier Erinnerungen verstreut, Turm verschließt sich. Detektiv gründet nach Unfall seine Detektei, um den Fehler wiedergutzumachen. Kein Bösewicht.
- Uhrabweichungen: Werkstatt/Zentraluhr 0, Postamt +4, Café −2, Fitnessstudio +1. Zeitleiste zehn Ereignisse, siehe Kapiteldokument. Technisches Rätsel: Startimpuls mit S, frei bewegliches Getriebe mit L, Wartungsbetrieb mit S+L, äußere Quelle mit H+K begründen. U1 benötigt alle vier tatsächlichen Anzeigen und richtige Lösung/Begründung (bereits legitim abgeschlossene Altsaves bleiben gültig).
- Sechs gültige Kernargumentationen gegen Meisterdetektiv: Gelegenheit beliebiges Paar aus O1/O2/O3, Zugang Z1, Unfallursache U1, Verbindung V1 + V2 oder V3. A1+A4 optionaler Alibi-Widerspruch. Beide Rekonstruktionen Pflicht, Geständnisfortschritt erst nach regulärem Dialogabschluss. Andere NPCs nie erfolgreich beschuldigen, aber individuelle Reaktionen.
- IV · Liebe: linke Herzhälfte im unteren Fach des geöffneten Wartungskastens, rechte in der Fundkiste im Postamt. Kombinieren in beiden Reihenfolgen verbraucht Einzelteile; Lupe auf Holzherz enthüllt „Nicht jeder Tag muss vollkommen sein. Solange wir ihn zusammen verbringen.“ Alle vier fertigen Erinnerungsstücke bleiben erhalten.
- Papa nach Geständnis: Entriegelungskurbel und Dokument Nr. 007; Anleitung über Fallakte und direkt am Rätsel. Stellräder Start (2,5,5,1), Ziel (0,0,0,0); D links 1, C links 1, B links 3, A links 3. Tür dauerhaft offen. Herz und Entriegelung dürfen in beiden Reihenfolgen fertig werden. Abschluss am Turm, keine voreilige Szene andernorts.
- D7.2: Abschlussdialog am Dorfplatz/Turm; „Schatz?“ ohne sichtbaren Freund. Kapiteloverlay IV abgeschlossen / V „Was noch vor uns liegt“. Erst Weiter aktiviert Kapitel 5. Alle bisherigen Zustände und Gegenstände behalten, Uhr bleibt 23:59.

## 13. Implementierungsstand: Kapitel 5 – Was noch vor uns liegt

**Status (14.12.2026):** E1.1–E7 einschließlich Folgeaufträgen funktional umgesetzt und nach Rückmeldungen des Projektinhabers akzeptiert; nach E7a erklärte er das Spiel ausdrücklich für funktional fertig. `CHAPTER_05.md` v1.0 bleibt die ausführliche Grundlage für Rätsel, Dialoge und Prüffälle. Diese Datei ist ein historischer Entwurf; insbesondere die dort noch offene Codeentscheidung und die Reihenfolge E8 → Polishing sind durch v0.6 dieses Kontexts überholt. Kein direkter Repository-Zugriff; Status basiert auf Prompts, Screenshots, Cursor-Berichten soweit vorgelegt und Benutzerabnahmen. Keine unabhängige Codeprüfung, keine verifizierten Commits oder vollständige Randfallabnahme.

| Paket | Inhalt | Stand |
|---|---|---|
| E1.1/a | Glockenturm, Zugang, Karte, Hotspot-Korrektur | Visuell abgenommen, Cursor meldete erfolgreiche Checks für E1.1 |
| E1.2 | Freund-Sprite, emotionales Wiedersehen, freiwillige Gespräche | Screenshot und Dialog akzeptiert |
| E2.1 | Vier Erinnerungsfassungen, Gravuren, Inventaranwendung | Abgenommen |
| E2.2 | Übergangsdialog, Taktwerk-Freischaltung | Abgenommen |
| E3 | Taktwerk, Hinweise, Erfolgsdialog | Abgenommen |
| E4.1 | Drei Aufzeichnungen am Arbeitstisch | Abgenommen |
| E4.2 | Freilauf, Erkenntnisdialog, Fassung Zukunft | Abgenommen |
| E5 | Mitternacht, dauerhafte 00:00-Anzeige, Finale im Turm | Abgenommen |
| E6 | Gemeinsamer Abschied aller acht menschlichen NPCs und Hund | Inhaltlich abgenommen |
| E6a | Hund im Abschiedsdialog kleiner darstellen | Fix beauftragt; korrigierter Screenshot nicht separat bestätigt, im Playtest kontrollieren |
| E7 | Schneekugel, letzter Dialog, Endscreen, persistenter Spielabschluss | Abgenommen |
| E7a | Dreistelliger Truhencode 259 | Festgelegt und nach Auftrag Spiel als funktional fertig bestätigt; physisches Schloss nicht separat verifiziert |
| E8 | Funktionale Gesamtintegration/Abnahme Kapitel 5 | In die neue kombinierte Polishing-/Playtest-Phase integriert, nicht separat vorziehen und nicht als vollständig geprüft markieren |

### 13.1 Kanonischer Ablauf und Rätsellösungen

- D7.2 bestätigt → Kapitel 5, Aufgabe „Betritt den Glockenturm.“ Turmtür entriegelt, Uhr 23:59. Alle vier Erinnerungsstücke erkannt und im Inventar. Keine optionalen Kapitel-4-Beweise oder früheren Gespräche als Gate. Vor Mitternacht freie Rückkehr und Karte; Karte schaltet Turm nach erstem Besuch frei. Fallakte bleibt lesbares Archiv.
- Einmaliges emotionales Wiedersehen direkt im Turm, keine zusätzliche Suche und kein „MEEEN“ in dieser Szene. Vier freiwillige Gesprächsthemen. Freier Zugriff auf die drei Aufzeichnungen nach Wiedersehen. Aufgabe „Untersuche das Uhrwerk und setze die vier Erinnerungsstücke ein.“
- Uhrdetail: fünf Fassungen (I oben, II rechts oben, III rechts unten, IV links unten, V links oben). Familie = Foto, Freundschaft = zwei kleine Weizengläser, Erlebnisse = Abenteuerbuch, Liebe = Holzherz. Beliebige Installationsreihenfolge über normales Inventar; Items aus tragbarem Inventar in persistenten installierten Zustand übertragen, Gravuren bleiben lesbar, keine erneute Aufnahme an Fundorten. V akzeptiert niemals ein Item; Fortschritt 0–4 von 4. Übergangsdialog schaltet „Taktwerk untersuchen“ frei.
- Taktwerk: neun Takte, vier Impulsgeber mit festen Abständen 2/4/3/1. Familie fest auf Start 1, übrige Startbereiche 1–5, 1–6, 1–8. Beide Impulse gemeinsam verschieben; Takt 9 darf im Entwurf belegt sein. Bestätigen prüft genau einen Impuls pro Takt 1–8, null auf Takt 9. Einzige Lösung Starts (1,4,2,6) → I, III, I, II, III, IV, IV, II, leer. 240 zulässige Kombinationen laut Spezifikation vollständig enumeriert; kein Nachweis der Repository-Implementierung durch diese Rechnung. Schwierigkeit bewusst einfach, vom Projektinhaber akzeptiert. Erfolg dauerhaft fixiert, Übergangsdialog.
- Drei Aufzeichnungen „Die Schneekugel“, „Die Fassungen“, „Letzter Versuch“ am Arbeitstisch, beliebig früh lesbar, einzeln entdeckbar. Keine Pflichtlektüre als Lösungs-Gate. Gesammelte Dokumente mit Quelle im Rätsel wieder lesbar; keine automatische Schlussfolgerung.
- Fassung V nach Taktwerk: Hebel Rücklauf/Freilauf; Freilauf bewusst bestätigen, V bleibt leer. Erkenntnisdialog schaltet Beschriftung „V · Zukunft“ und Aktion „Die Zeit weiterlaufen lassen“ frei. Keine fünfte Erinnerung als Item. Uhr noch 23:59.
- Bewusste Startaktion setzt dauerhaft 00:00. Historische Beweiszeiten unverändert. Mitternacht, Glocken und Lichter bislang durch Erzählertext dargestellt. Nach Mitternacht reguläre Ortswechsel gesperrt. Danach automatisch obligatorischer gemeinsamer Abschied im Turm, Reihenfolge: ihre Eltern, Schwester/Meisterdetektiv, Bruder, Köchin/Wirt, beste Freundin, Hund, gemeinsamer Abschluss. Bestehende Dialogoberfläche mit wechselnden Sprites; keine neue NPC-Suche und kein simultanes Gruppenbild nötig. Danach wieder zu zweit.
- Sichtbare stationäre Schneekugel auf Arbeitstisch, funktionaler SVG-Platzhalter (genauen Asset-Pfad im Code prüfen; vorgeschlagen `public/items/snow-globe.svg`). Vor Mitternacht nur Inspektion; nach Abschied Aktion „Winterheim verlassen“. Letzter Dialog endet mit gemeinsamer Berührung der Schneekugel. Erst letzte Bestätigung setzt persistenten Spielabschluss. Endscreen „Unser nächstes Abenteuer“, vorläufige persönliche Nachricht und dreistelliger Code **259**. Keine normale Spielnavigation oder aktive Quest auf Endscreen; Reload und Fortsetzen sollen den Abschluss wieder öffnen, kein neuer Durchlauf erforderlich. Expliziter bestätigter Neustart setzt Fortschritt zurück.
- Separate persistente Meilensteine für Puzzleerfolg und Abschluss der jeweiligen Dialoge, sichere Wiederaufnahme bei Reload, kein doppelter Fortschritt. Debug-Replays der Storysequenzen ohne Effekte; Randfälle in der kombinierten Abnahme prüfen. Alle genauen Dialogtexte und Hinweise siehe `CHAPTER_05.md`.

### 13.2 Assets und verbleibende Voraussetzungen

| Asset | Stand |
|---|---|
| `public/scenes/clock-tower.png` | Freigegebener Hochformat-Hintergrund mit verschneiter Nacht, fünf Fassungen; integriert |
| `public/characters/Freund.png` | Freigegebener weihnachtlicher Ganzkörper-Sprite; Projektinhaber freigestellt, Integration visuell akzeptiert |
| Schneekugel | Funktionaler Platzhalter, hochwertiges Asset im Polishing |
| Weihnachtsuhr, Taktwerk, Freilauf | Funktionale SVG/HTML/CSS-Oberflächen; visuelle Aufwertung vorbehalten |

Die vorläufige persönliche Abschlussnachricht bleibt bis zur ausdrücklichen finalen Freigabe. Der Code ist bereits entschieden; kein neuer Code ohne Auftrag. Statisch ausgelieferter Code ist technisch einsehbar, keine falschen Sicherheitsversprechen. Keine Musik und keine Soundeffekte, auch nicht im Finale. Aufwendige Cutscenes und zusätzliche Illustrationen sind ausdrücklich Teil des kommenden Gesamt-Polishings, keine fehlenden funktionalen Features. Detaillierte Kapitel-5-Prüffälle in `CHAPTER_05.md` Abschnitt 12 bleiben bestehen; beim Code statt Platzhalter den echten Code prüfen, bei Ablauf die neue Phase in Abschnitt 14 beachten.

## 14. Nächste Entwicklungsphase – Grafisches Polishing und kombinierter Playtest

**Verbindliche Entscheidung des Projektinhabers (14.12.2026):** Das Spiel ist funktional vollständig. E8 und das grafische Polishing werden kombiniert. Nicht erst einen eigenständigen vollständigen funktionalen Durchlauf durchführen und danach nochmals alles visuell testen. Stattdessen kapitelweise die grafischen Verbesserungen umsetzen und unmittelbar anschließend das entsprechende Kapitel regulär durchspielen, wobei Spielmechanik, Story, Bedienbarkeit und Grafik gemeinsam geprüft werden.

### 14.1 Vorbereitung im neuen Chat

- Der neue Chat übernimmt die grafische Entwicklungsphase. Zuerst diesen vollständigen Kontext lesen; Kapitelgrundlagen, bisherige Screenshots, freigegebene Grafiken und vorhandene Implementierung bei Bedarf heranziehen.
- **Erster Arbeitsauftrag im neuen Chat:** Eine vollständige, konkrete Liste aller sinnvollen grafischen Anpassungen für das gesamte Spiel erarbeiten. Diese in Kapitel 1 bis 5 aufteilen. Bei Bedarf Cursor für eine gezielte, zunächst ausschließlich lesende Bestandsaufnahme der tatsächlich vorhandenen Szenen, Assets, UI-/Rätselkomponenten, Zustandsdarstellungen und technischen Möglichkeiten nutzen. Keine pauschalen Umsetzungen oder Änderungen aus dem Audit ableiten, bis die Liste gemeinsam geprüft und priorisiert ist. ChatGPT plant, Projektinhaber entscheidet, Cursor implementiert, wie bisher.
- Alle bisherigen zurückgestellten Punkte aus Abschnitt 11 und `CHAPTER_05.md` Abschnitt 13 als Input berücksichtigen. Keine davon ungeprüft als Pflicht festschreiben. Die eigentliche Liste wird bewusst erst im neuen Chat erstellt; dieser Kontext enthält keine neu ausgearbeitete Liste.
- Kapitelübergreifende Komponenten jeweils einem sinnvollen ersten Kapitel zuordnen und gemeinsam genutzte Änderungen einmal konsistent umsetzen, nicht für jedes Kapitel duplizieren. Spätere Kapitel auf Auswirkungen prüfen. Die bereits akzeptierte visuelle Basis und Storykontinuität erhalten. Qualität und Deadline gehen vor Umfang.

### 14.2 Ablauf je Kapitel (1 → 5)

1. Gemeinsam die für das aktuelle Kapitel vorgesehenen grafischen Änderungen und notwendige Assets konkretisieren. Umsetzung in kleinen klaren Paketen; visuelle Einzelabnahmen wie bisher anhand echter Screenshots durch den Projektinhaber. Keine unaufgeforderten Änderungen an Rätsellogik, Story oder Fortschritt.
2. Nach Umsetzung aller vereinbarten grafischen Punkte des Kapitels beginnt der reguläre Playtest dieses Kapitels. Kapitel 1 startet mit bewusst neuem Spielstand am Titelbildschirm, ohne Debug-Abkürzungen. Die nachfolgenden Kapitel werden möglichst aus demselben fortlaufenden legitimen Spielstand erreicht; nach jedem Kapitel an dessen Übergang pausieren, das nächste Kapitel polieren, dann den Playtest fortsetzen. Speicherkontinuität bei allen Änderungen erhalten. Vor jedem nächsten Kapitel bei Bedarf einen privaten lokalen Save-Checkpoint sichern, ohne bisherige Spielstände zu beschädigen.
3. Gleichzeitig prüfen: visuelle Qualität, Atmosphäre, Szenen-/Hotspot-/Sprite-Positionen, Lesbarkeit und Touch-Bedienung sowie tatsächlicher Spielfluss, Rätsellösbarkeit, Schwierigkeit, Hinweise, Dialoge, Fortschritt, Übergänge, Speicherverhalten und Bugs. Die bereits dokumentierten funktionalen Prüfpunkte aus Abschnitt 11 und den Kapiteldokumenten einbeziehen. Pflichtpfad regulär durchspielen; alternative Lösungswege, Reload-/Replay-Randfälle bei Bedarf gezielt separat prüfen, da ein einziger Durchlauf nicht sämtliche Varianten abdecken kann.
4. Beobachtungen und konkrete Fehler festhalten, evidence-first beheben und betroffene Stellen erneut manuell prüfen. Nicht während des normalen Durchlaufs beliebig neue Features hinzufügen. Erst nach Abnahme des Kapitels mit dem nächsten Polishing-Block beginnen. Bei Änderungen an gemeinsamen Komponenten bereits geprüfte betroffene Ansichten erneut kontrollieren.
5. Kapitel 5 enthält den ursprünglichen E8-Prüfumfang einschließlich Abschluss, Code-Anzeige, Wiederaufnahme, Neustart und Debug-Replays. Kein separates E8 vor Kapitel 1. Am Ende des kombinierten Durchlaufs offene Prüfpunkte schließen, reale Zielgeräte-/Browser-Prüfung, Production-Build ohne Debug, endgültige Nachricht und physisches Schloss 259 prüfen, Hosting und QR-Code testen. Kein pauschaler zweiter kompletter Durchlauf vorgeschrieben; bei wesentlichen späten Änderungen oder Integrationsfehlern gezielte Regression bzw. erforderlichenfalls weiterer Durchlauf.

### 14.3 Rahmen für die grafische Phase

- Bestehender React-/TypeScript-/Vite-Stack, Portrait-Layout, malerische semi-realistische Winterheim-Grafik, warme Beleuchtung, wiedererkennbare Figuren. Einheitlicher Gesamtstil; freigegebene Assets nur nach Zustimmung verändern. ChatGPT erstellt freigegebene Illustrationen/Sprites/Overlay-Assets; Cursor integriert und erstellt passende UI-/SVG-/CSS-Elemente. Keine privaten Referenzfotos veröffentlichen.
- Statische Illustrationen mit einfachen gezielten Animationen, Überblendungen, Kamerabewegungen, Licht-/Schneeeffekten oder getrennten beweglichen Elementen sind für besondere Szenen erlaubt. Cutscenes sind grafisches Polishing, keine Pflicht zu allen fünf Ideen. Keine komplexe Video-Produktion oder neue Engine erforderlich. Keine künstliche Wartezeit, sichere Fortsetzung/Überspringbarkeit soweit sinnvoll, reduzierte Bewegung beachten, mobile Performance und tatsächliche Bildflächen-/Hitbox-Ausrichtung prüfen. Bestehende Dialog- und Fortschrittsinfrastruktur wiederverwenden, Replay ohne Save-Effekte.
- Das gesamte Spiel bleibt ohne Musik und Soundeffekte. Priorität: grafische Qualität, funktionale Stabilität und rechtzeitige Fertigstellung. Bei Zeitknappheit aufwendige optionale Effekte reduzieren, nicht Pflichtprüfungen, Ende oder mobile Bedienbarkeit.
- Cursor-Regeln unverändert: kleine englische Prompts, deutsche Spieltexte, Standardchecks `npm run typecheck` und `npm run build`, keine neuen automatisierten Tests ohne Auftrag, kein Dev-Server/Browser durch Cursor, keine Git-Operationen/Commit-Vorschläge, Kontext/Rules nur lesen. Projektinhaber übernimmt manuelle Tests und Commits. ChatGPT/Projektinhaber pflegen die Dokumentation.

**Nächster konkreter Schritt:** Lokale und im Projekt hinterlegte `PROJECT_CONTEXT.md` durch v0.6 ersetzen (privat/Git-ignore), einen neuen Chat für grafische Arbeiten starten und dort die kapitelweise Gesamt-Polishing-Liste erarbeiten. `CHAPTER_05.md` v1.0 und `.cursor/rules/winterheim.mdc` bleiben bei diesem Update unverändert; aktuelle Entscheidungen dieses Kontexts haben Vorrang gegenüber historischen Planungsangaben. Diese Fassung ersetzt v0.5.
