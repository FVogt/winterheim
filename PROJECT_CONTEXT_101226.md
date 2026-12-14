# PROJECT_CONTEXT — Das Geheimnis der letzten Weihnachtsminute

**Version:** 0.3 | **Stand:** 09.12.2026 | **Deadline:** 24.12.2026

Diese Datei ist die zentrale, von ChatGPT und dem Projektinhaber gepflegte Projektgrundlage. Cursor liest sie als Kontext und ändert sie nicht ohne ausdrücklichen Auftrag. Verbindliche Agent-Regeln stehen zusätzlich in `.cursor/rules/winterheim.mdc`.

## 1. Ziel und Prioritäten

Ein persönliches Weihnachtsgeschenk für die Freundin des Entwicklers: ein eigenständiges, deutschsprachiges Mystery-Adventure mit Point-&-Click-, Detektiv- und Escape-Room-Mechaniken. Eine Spielerin, keine kommerzielle Veröffentlichung. Das Spiel ist ein echtes Rätselspiel, kein Beziehungsquiz. Die Geschichte ist spannend und geheimnisvoll; die vertrauten Charaktere sorgen für liebevollen Humor; das Finale ist emotional.

- Mobile Web-App, Hochformat als primäres Layout, bequem per Touch spielbar; Einstieg idealerweise über einen QR-Code auf einer echten verschlossenen Truhe.
- Zielumfang: fünf Kapitel, etwa 2–3 Stunden Spielzeit, ca. 12–20 Rätsel als Richtwert. Nicht garantiert; Qualität und Fertigstellung gehen vor Umfang.
- Keine künstliche Spielzeitstreckung, keine unnötigen Wartezeiten, kein Grind, keine Bestrafung für falsche Lösungsversuche. Optionales Hinweissystem bis zur Lösung.
- Keine komplexen Animationen, keine laufenden Spielerfiguren, kein 3D, keine eigene Zeichenarbeit erforderlich.
- Die echte Truhe wird mit einem Zahlencode geöffnet, der erst im Finale enthüllt wird. Inhalt, Code und mögliche Zwischenbelohnungen noch offen.

## 2. Zeitbudget und Produktionsplan

Montag bis Donnerstag jeweils ca. 5 Stunden. 55 geplante Stunden, plus 5 Stunden Notfallpuffer am 24.12.

| Zeitraum | Budget | Ziel |
|---|---:|---|
| 07.–10.12. | 20 h | Konzept abschließen, Kapitel 1 ausarbeiten, Grafikstil und Engine etablieren, Kapitel 1 auf dem Handy spielbar |
| 14.–17.12. | 20 h | Kapitel 2–5 und vollständigen Handlungsbogen spielbar machen; falls nötig Umfang reduzieren |
| 21.–23.12. | 15 h | Gesamtdurchlauf, mobile Fehler beheben, Feinschliff, Finale, Hosting und QR-Code |
| 24.12. | 5 h | Ausschließlich Notfallpuffer |

**Priorität:** Bis 17.12. ein vollständiges Spiel mit Anfang und Ende anstreben. Zusätzliche Orte, Rätsel und Animationen erst nach vollständigem Kernspiel. Wenn Zeit knapp wird, zuerst optionale Inhalte streichen, nicht die Auflösung oder die mobile Bedienbarkeit.

**Aktueller Stand (09.12.):** Kapitel 1 und 2 sind implementiert; der Übergang zu Kapitel 3 wurde erfolgreich im normalen Spiel getestet. Die Entwicklung ist weiter als im ursprünglichen Wochenplan vorgesehen. Der vollständige zusammenhängende Playtest von Kapitel 1 und 2 wird zugunsten der weiteren Storyentwicklung auf später verschoben. Die ursprünglichen Budgets oben sind Planwerte, keine erfassten Ist-Stunden. Nächstes Ziel: C0 abnehmen und Kapitel 3 in kleinen Paketen entwickeln. Die Deadline und das Ziel 17.12. bleiben unverändert.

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
7. Im Glockenturm findet sie ihren Freund. Trotz repariertem Mechanismus und vier Erinnerungsstücken bleibt die Uhr stehen. Die Zukunft ist keine vergangene Erinnerung und kann nicht als Gegenstand gefunden werden. Die fünfte Fassung darf bewusst leer bleiben; das konkrete, fair lösbare finale Rätsel ist noch zu entwerfen. Sie bringt die Uhr zum Laufen: 00:00 Uhr, Glocken, Weihnachtslichter, Wiedersehen und Übergang in die Realität. Das nächste gemeinsame Erlebnis wartet außerhalb der Schneekugel; sie erhält den Code für die echte Truhe.

**Leitmotiv:** Schöne Erinnerungen sind wertvoll, aber die Zeit muss weiterlaufen, damit neue entstehen können. Humor kommt aus den vertrauten Figuren, nicht aus einer lächerlich gemachten Hauptgeschichte.

### Kapitel und Enthüllungen

| Kapitel | Inhalt | Spielzeit-Ziel |
|---|---|---:|
| 1 – Eine fremde Welt | Escape Room in der Hütte, Einführung, Dorfplatz, Mama, Uhr, erste offene Fragen | 10–15 min (nach erstem Playtest angepasst) |
| 2 – Der Fall der verschwundenen Teile | Freiere Erkundung, Hund und verschwundene Gegenstände, erste Beweise und Erinnerungsstücke | 30–40 min |
| 3 – Jeder hat ein Geheimnis | Widersprüche, geheime Nachrichten, versteckter Vorbereitungsraum, Überraschung enthüllt | 30–45 min |
| 4 – Die Wahrheit hinter der letzten Minute | Unfall rekonstruieren, Meisterdetektiv konfrontieren, übrige Teile und Zugang zum Turm | 30–45 min |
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

Ein Hintergrundbild pro Hauptschauplatz als Standard. Detailansichten und separate transparente Gegenstände statt vielfach neu generierter Raumvarianten. Dorfplatz als Hub, Karte nach Verlassen der Hütte verfügbar; Glockenturm früh sichtbar, erst im Finale betretbar. Kapitel 1 und 2: die ersten acht Orte in der folgenden Tabelle sind implementiert (inkl. Holzlager). Die übrigen sind geplant.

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
| Gasthaus zum letzten Schluck | Seine Eltern, Treffen, Alibis, ggf. magische Tränke |
| Café | Beste Freundin, Gerüchte und Widersprüche |
| Geheimer Vorbereitungsraum | Kapitel 3, Beweise für die vorbereitete Überraschung |
| Glockenturm | Kapitel 5, Uhrmechanismus, Finale |

Winterwald vorerst gestrichen; nur bei ausreichendem Zeitbudget optional. Die bestehenden Freischaltungen siehe Abschnitt 9; genaue Kartenpositionen der zukünftigen Orte noch offen. Miniaturdorf, normale Navigationskarte und Ermittlungsplan sind unterschiedliche Darstellungen mit unterschiedlichen Funktionen.

## 6. Gameplay und Rätseldesign

- Szenen: anklickbare Bereiche direkt auf Illustrationen, Detailansichten, Inspektionstexte, Gegenstände aufnehmen/benutzen; Kombinationen nur soweit tatsächlich benötigt.
- Dialoge: separate Charakter-Sprites, vergrößerte Darstellung im Dialog, auswählbare Gesprächsthemen und sequenzielle Storydialoge; humorvolle Antwortoptionen möglich, keine teuren verzweigten Storypfade erforderlich. Eine gemeinsame Dialogoberfläche für alle Auslöser (siehe Abschnitt 7).
- Inventar: Gegenstände mit Name, Bild, Beschreibung; horizontale Schnellleiste und vollständige Inventaransicht. Per Antippen auswählen und auf Ziel anwenden; Kombination über das generische Inventarsystem, kein Drag-and-drop-Zwang. Verständliches Feedback bei falscher Verwendung; keine dauerhaften Softlocks.
- Karte: nur freigeschaltete Orte betretbar, schneller Ortswechsel.
- Ermittlungsbuch: wichtige Hinweise, Aussagen, offene Fragen und Aufgaben automatisch sammeln; keine später nötige Information unwiederbringlich verlieren.
- Rätsel: möglichst wenige wiederverwendbare Typen (Code-/Symbolschloss, Gegenstandsverwendung, Reihenfolge/Zuordnung, Beweise/Deduktion). Neue individuelle Mechaniken nur wenn spielerisch nötig.
- Optionales Hinweissystem: 1. Denkanstoß, 2. konkreter Hinweis, 3. Lösung bzw. nächste exakte Aktion. Keine Strafe. Jeder Pflichtpfad muss abschließbar bleiben.
- Rätsel logisch aus der Spielwelt ableitbar, faire Hinweise, keine Kenntnis privater Fakten als zwingende Voraussetzung ohne Hinweis im Spiel. Lösungen und Abhängigkeiten vor Umsetzung festhalten.
- Finale darf nicht durch blindes Ausprobieren des fünften Elements oder eine unklare UI blockieren. Das leere Feld als bewusste Entscheidung erkennbar machen; konkrete Mechanik offen.

### Verbindliche Designentscheidungen aus Kapitel 2

- Freiheit bei der Lösungsfindung, aber keine wesentlich einfacheren Abkürzungen an zentralen Rätseln vorbei. Beweisführung (Wer?) und Routenrekonstruktion (Wo?) sind beide Pflicht. Mehrere logisch gleichwertige Beweisketten, alternative Hinweisquellen und Gegenstandsverwendungen sind erwünscht.
- Anspruchsvolle Rätsel sollen echte Denkarbeit verlangen. Kapitel 1 bleibt bewusst einfach; Kapitel 2 steigert die Schwierigkeit. Keine bloßen Klickfolgen oder künstliche Verlängerung durch Laufwege.
- Gesammelte, relevante Hinweise direkt in komplexen Rätseloberflächen nachlesbar machen. Nur entdeckte Hinweise mit Quellen anzeigen, keine unentdeckten Platzhalter, keine automatischen Schlussfolgerungen. Eingaben bleiben beim Schließen und Wiederöffnen erhalten.
- Keine sofortige Korrektheitsanzeige für einzelne Teilentscheidungen bei komplexen Logikrätseln. Vollständige Lösung bewusst abschicken, falsche Versuche ohne Verlust, kontextbezogenes Feedback und optionale gestaffelte Hinweise.
- Natürliche Inventarinteraktionen: Lupe, Magnet usw. über das normale Auswählen und Antippen eines Ziels benutzen, keine Spezialbuttons pro Werkzeug. Gegenstände früh sammeln und später wiederverwenden. Verbrauch nur bei dafür vorgesehenem erfolgreichem Einsatz, keine Kapazitätsgrenze oder Wegwerfmechanik. Kombinationen nicht von Auswahlreihenfolge abhängig machen.
- Hinweise und Gegenstände möglichst früh auffindbar machen, wenn das keine Story-Enthüllung vorwegnimmt. Alle notwendigen Informationen bleiben erneut einsehbar. Fortschrittsbedingungen nicht unnötig an das formelle Einsammeln aller Hinweise knüpfen, wenn eine richtige Lösung bereits eingegeben wurde.

### Zukünftige Questideen (noch keine finalen Spezifikationen)
- Hauptfall: Meisterdetektiv behauptet, er sei zur Unfallzeit in seiner Detektei gewesen; diese wurde erst danach gegründet. Schwester sah eine Gestalt, Bruder verlieh Werkzeug, Papa erklärt den Wartungshebel, beste Freundin widerlegt das Alibi. Mehrere unabhängige Beweise führen zur Konfrontation. Exakte Beweiskette und faire Alternativerklärungen noch ausarbeiten.
- Erinnerungsstücke: Familie (Familienfoto) ist als erstes Erinnerungsstück in Kapitel 2 festgelegt und implementiert. Freundschaft (zwei Gläser), Erlebnisse (Kamera), Liebe (persönliches Objekt) sind weiterhin Vorschläge; echte Gegenstände nach Möglichkeit bevorzugen. Fünftes Element: Zukunft (bewusst leer).

## 7. Technik, Grafik und Hosting (bestehende Grundlage)

- React + TypeScript + Vite, CSS, statisch hostbare Web-App. Kein Unity, kein Backend, keine Datenbank, keine Accounts. Keine zusätzliche Game Engine. Abweichungen nur bei begründetem Bedarf und nach Freigabe.
- Datengetriebene Szenen, Dialoge, Rätseldefinitionen und Fortschrittsbedingungen (JSON bzw. einfache typisierte Daten). Spielinhalt von generischen Mechaniken trennen. Keine universelle Engine, kein grafischer Editor, keine unnötigen Abstraktionen.
- Zentraler überschaubarer Spielzustand: Ort, Kapitel, Flags, Inventar, Hinweise, gelöste Rätsel, Dialogfortschritt. Automatisch in LocalStorage speichern und nach Reload wiederherstellen. Versionskennung und sicherer Umgang mit ungültigem Spielstand; Neustart nur mit Bestätigung. Browserwechsel/Löschen von Browserdaten kann Spielstand entfernen.
- Mobile-first, Hochformat; untere Navigation: Szene, Karte, Inventar, Notizen, Hilfe. Sichtbare 23:59-Uhr als wiederkehrendes Motiv. Texte gut lesbar, Bedienelemente ausreichend groß, Safe Areas berücksichtigen. Kein horizontaler Seiten-Scroll (horizontale Inventar-Schnellleiste ist beabsichtigt), kein Hover-Zwang, keine verdeckten Dialoge. Hotspots relativ zur tatsächlich dargestellten Bildfläche positionieren, unabhängig von Skalierung/Letterboxing.
- Grafikstil: gemütliche handgezeichnete Mystery-Illustrationen, warmes Licht, verschneite Umgebung, einheitliche Farbpalette; freigegebene malerische, semi-realistische Hintergründe im Hochformat 2:3 (kein ausgeprägter Pixel-Art-Stil). Charaktere als separate PNG-Sprites mit transparentem Hintergrund, nicht fest im Raum eingezeichnet. ChatGPT erstellt Hintergründe, Porträts und Gegenstände; Cursor integriert. UI in CSS, einfache Symbole/Rätsel in SVG/CSS. Bei Zustandsänderungen dieselbe Hintergrundgrafik beibehalten, separate Overlay-Assets einsetzen.
- Grober Asset-Richtwert (ursprünglich, inzwischen um Holzlager ergänzt): 11–12 Hauptszenen, 1 Karte, bis zu 11 Porträts (inkl. Hund/Hauptfigur nach Bedarf), 20–30 Gegenstände, 10–15 Detailansichten, Titelbild und wenige Finalbilder. Nur benötigte Assets produzieren. Platzhalter im Prototyp erlaubt, vor Auslieferung entfernen.
- Musik/Sound optional, nur vorhandene eigene oder passend lizenzierte Assets. Ton abschaltbar; keine obligatorische Audiowiedergabe für Rätsel ohne visuelle Alternative.
- Hosting: GitHub Pages unter `https://fvogt.github.io/winterheim/`, Repository `FVogt/winterheim` (öffentlich), GitHub Actions mit Vite-Base-Pfad für statischen Build/Deployment. H1/H1.1 umgesetzt, CI-Fehler zu Node-Typen und veralteter Actions-Runtime behoben. Der endgültige Handytest steht aus; derzeit manuelle Prüfung u. a. im Chrome-Gerätemodus (z. B. 390 × 844).
- Datenschutz: Original-Referenzfotos, private Notizen, Projektkontext, Kapitel-/Spoiler-Dokumente und private Daten niemals ins öffentliche Repository übernehmen. Freigegebene generierte Spielgrafiken sind für die Veröffentlichung vorgesehen. `.gitignore` für private Inhalte beachten. Ein nicht beworbener Link ist kein Zugriffsschutz; ausgelieferte Assets und Lösungsdaten sind technisch einsehbar. Echter Truhencode ist bei statischer Auslieferung kein technisch gesichertes Geheimnis. Kein Tracking, keine externen Dienste ohne Freigabe.

### Verbindliche UI- und Asset-Standards

- Hotspots und Sprite-Positionen auf die tatsächlich gerenderte Bildfläche beziehen, nicht auf den umgebenden Container. Bei Letterboxing darf nichts verrutschen oder abgeschnitten werden. Debug-Hotspots dürfen keine realen Interaktionen abfangen.
- Menschliche Charaktere in der normalen Szene ungefähr 55–62 % der tatsächlichen Bildhöhe als Ausgangspunkt; Position individuell nach Grafik und Perspektive. Im Dialog die bestehende vergrößerte Charakterdarstellung verwenden. Seitenverhältnis erhalten; transparente Flächen dürfen keine fremden Hotspots blockieren. Hund individuell skalieren, nicht wie Menschen behandeln.
- Ein gemeinsamer Dialog-Presentation-Pfad für normale Gespräche, Gegenstands-/Storydialoge und Debug-Replays. Kein zweites Storydialog-Layout, keine duplizierten Sprecherüberschriften, keine großen ungewollten Leerflächen. NPC bleibt auch bei Spielertext oder Erzählerpassage sichtbar. NPC-Sprechername gold, Spielerin mit „Du“ in dezentem Hellblau; beide mit normaler gut lesbarer Textfarbe. Erzähler ohne Sprecherüberschrift, kursiv in neutraler warmer Farbe. Der Sprecher muss textlich erkennbar sein, nicht nur durch Farbe. B7.4 wurde manuell als passend bestätigt.
- Sequenzielle Storydialoge nutzen die bestehende Dialogoberfläche mit „Weiter“ statt Themenauswahl; Debug-Replay muss exakt dieselbe Darstellung verwenden, aber ohne Fortschritts-, Inventar-, Notiz- oder Save-Effekte. Einmalige Storydialoge künftig für die entwicklerseitige Wiedergabe registrieren.
- C0 (beauftragt, noch nicht als umgesetzt bestätigt): normale Spieloberfläche vollständig von Debug-Buttons, Labels und Test-Controls bereinigen; Platz für Inventarleiste zurückgewinnen. Nützliche Funktionen nur lokal im Entwicklerpanel (vorgesehen Strg+Shift+D; H für Hotspots lokal erhalten), standardmäßig geschlossen/deaktiviert. Keine Debug-Controls oder Debug-Shortcuts in Production-Builds. Reset nur mit Bestätigung; reguläre Spieler-Neustartfunktion nicht entfernen. Konkreten Shortcut nach Abnahme aktualisieren.
- Statische Hintergrundobjekte dürfen nach dem Einsammeln vorerst sichtbar bleiben, aber nicht erneut sammelbar sein. Keine groben deckenden Patches; spätere saubere Zustands-Assets. Grafiken nur nach Freigabe ändern. Neue personalisierte Fotos nicht erfinden.

## 8. Zusammenarbeit und verbindliche Cursor-Regeln

Die operativen Regeln stehen zusätzlich in `.cursor/rules/winterheim.mdc` (englisch). Die folgenden, im Entwicklungsverlauf festgelegten Anforderungen gelten für neue Prompts; veraltete Regeln in älteren Dokumenten sind entsprechend zu übergehen. Die separate Rules-Datei wurde mit diesem Kontextupdate nicht bearbeitet.

1. `PROJECT_CONTEXT.md`, Projektregeln und weitere Dokumentation nur lesen; nicht selbst ändern, anlegen oder aktualisieren ohne ausdrücklichen Auftrag. ChatGPT/Projektinhaber entscheidet über Kontext- und Storyänderungen. Älteres `CHAPTER_01.md` ist eine Konzept-/Textgrundlage, kein aktueller Implementierungsstand.
2. Kleine, klar abgegrenzte Arbeitspakete; bestehende Funktionalität erhalten; keine ungefragten Refactorings, Features, Abhängigkeiten oder Architekturwechsel. KISS, funktionierendes Spiel vor technischer Perfektion.
3. Standardvalidierung für Cursor: Typecheck und Production-Build. Keine neuen automatisierten Tests ohne ausdrücklichen Auftrag. Vorhandene Tests nicht löschen oder abschwächen, um Fehler zu verstecken.
4. Cursor startet keinen Dev-Server, öffnet keinen Browser, ruft keine App-URLs auf und führt keine browserbasierte Prüfung durch. Der Projektinhaber übernimmt sämtliche manuellen/visuellen Tests (auch Mobilansicht, Touch, Reload). Cursor liefert konkrete manuelle Testschritte mit Sollverhalten und behauptet keine nicht durchgeführte Prüfung.
5. Fehler evidence-first: exakten fehlerhaften Ausführungspfad im Code verfolgen, mit nächstem funktionierenden Pfad vergleichen, Abweichung und Ursache belegen, erst dann kleinsten Fix umsetzen. Keine spekulativen CSS- oder Logikreparaturen; funktionierende Komponenten statt paralleler Nachbauten wiederverwenden. Screenshots sind Hinweise, keine Beweise für Codeursachen.
6. Keine privaten Informationen, Storytexte, Lösungen oder Grafiken eigenmächtig erfinden oder ändern. Fehlende Assets als klar markierte Platzhalter; keine externen Downloads/Uploads ohne Freigabe. Hotspots nur auf dargestellten Objekten bzw. über natürliche bestehende Inspektionen/Dialoge, nicht als willkürliche unsichtbare Bereiche.
7. Kurzer Abschlussbericht je Paket: Umsetzung, relevante Dateien, ausgeführte Checks und Ergebnis, konkrete manuelle Testschritte mit Sollverhalten, offene Punkte; bei Bugfixes bestätigte Ursache. Keine Git-Operationen und **keine Commit-Vorschläge** von Cursor. Git übernimmt der Projektinhaber selbst.
8. ChatGPT verfasst kleine englische Cursor-Prompts, plant Story/Rätsel und erstellt Grafiken. Cursor implementiert. Projektinhaber entscheidet, liefert persönliche Inhalte, prüft das Spiel und committet. Neuer Agent nach sinnvollen abgeschlossenen Paketen (z. B. Kapitelwechsel), nicht bei jeder Kleinigkeit. Alle Spieltexte deutsch.
9. Save-Kompatibilität bewahren, Fortschritt idempotent speichern, keine unerwünschten Gegenstandsverluste oder Softlocks. Bei einmaligen Storyereignissen Debug-Replays ohne Spielzustandsänderungen vorsehen. Keine Story-Enthüllung in Debug-Controls für normale Spieler.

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
| C0 | Debug-Buttons aus Spielansicht entfernen; lokales Entwicklerpanel | Prompt bereitgestellt; Umsetzung/Abnahme nicht ausdrücklich bestätigt |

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

Groß-/Kleinschreibung beachten (GitHub Pages). Neue freigegebene Assets nach Bedarf ergänzen. Die Tabelle dokumentiert die in den Arbeitspaketen verwendeten Pfade; keine Prüfung gegen aktuelles Repository erfolgt.

## 10. Kapitel 3 – Nächste Entwicklungsphase

**Startpunkt:** Kapitel 3, nach Familienfoto-Gespräch und bestätigtem Übergang, Auftrag an Schwester. Der Projektinhaber möchte direkt weiterentwickeln; der große Playtest folgt später. C0 ist der erste technische Schritt (Prompt bereits geschrieben; lokale Umsetzung/Abnahme bestätigen). Danach mit frischem Agenten bzw. dem bereits für C0 gestarteten Agenten C1 ausarbeiten. Nicht alle geplanten Kapitelinhalte auf einmal implementieren.

### 10.1 Storyziel (kanonisch)

Geheime Vorbereitungen, merkwürdige Aussagen und Widersprüche untersuchen. Anfangs Verdacht, dass vertraute Personen etwas verheimlichen und es mit dem Verschwinden des Freundes zusammenhängt. Am Ende des Kapitels Erkenntnis: Die Eingeweihten haben für sie zusammengearbeitet; Winterheim wurde als persönliche Überraschung für sie erschaffen. Nicht die eigentliche Unfallursache, genaue Position des Freundes oder die Lösung des fünften Elements enthüllen. Kein Bösewicht, keine böswillige Sabotage. Entwickler/Freund weiterhin nicht persönlich zeigen. Stärkeres klassisches Point-&-Click-/Escape-Room-Gameplay mit zusammenhängenden Gegenstands- und Geheimnisrätseln als Kontrast zu Kapitel 2.

### 10.2 Vorläufiger Paketplan (noch nicht detailliert freigegeben)

| Paket | Vorgesehener Inhalt |
|---|---|
| C0 | Entwickler-Bedienelemente aus normaler UI entfernen, lokale Debug-Werkzeuge erhalten |
| C1 | Schwester, geheime Nachricht, neue Hinweise |
| C2 | Gasthaus zum letzten Schluck, Eltern des Entwicklers |
| C3 | Weihnachtscafé, beste Freundin der Spielerin (nicht eingeweiht) |
| C4 | Zusammenhängende Inventar- und Geheimnisrätsel |
| C5 | Zugang zum geheimen Vorbereitungsraum |
| C6 | Vorbereitungsraum, Erinnerungsstücke |
| C7 | Story-Enthüllung, Kapitelabschluss |

Die Paketnamen sind ein Vorschlag. Rätselkette, Hinweisquellen, genaue Freischaltungen, Lösungen, benötigte Grafiken und Dialoge werden vor dem jeweiligen Prompt mit dem Projektinhaber ausgearbeitet. Bei Zeitdruck optionale neue Orte/Figuren oder Rätsel reduzieren, Kernenthüllung erhalten.

### 10.3 Gegenstände für spätere Kapitel

| Gegenstand | Herkunft / Stand | Geplante Verwendung (offen, sofern nicht als implementiert beschrieben) |
|---|---|---|
| Briefhälfte | Postamt, unabhängig sammelbar | Zweite Briefhälfte finden und kombinieren (C) |
| Alter Schlüssel | Holzlager, Pflichtfund | Verschlossenes Fach/Schrank (C; genauer Ort offen) |
| Taschenspiegel | Fitnessstudio, optional sammelbar | Spiegelverkehrte Nachricht (C) |
| Magnet / Magnet an Schnur | Werkstatt, Schnur aus Postamt; kombinierbar | Unerreichbaren metallischen Gegenstand bergen (C) |
| Schraubendreher | Werkstatt | Wartungsabdeckung/Mechanismus später, ggf. Kapitel 4 |
| Lupe | Detektei; Bissspuren, Routenfundstück und Foto bereits verwendbar | Weitere Detailuntersuchungen |
| Familienfoto | Holzlager; erkannt als Familie in B7 | Story, späterer Uhrmechanismus |
| Hundeleine | Fitnessstudio | Ablenkung bereits möglich, bleibt erhalten |
| Zahnrad W-17 | Holzlager | An Papa übergeben, verbraucht |

Gegenstände, die nicht zwingend in Kapitel 2 eingesammelt wurden, können am Anfang von Kapitel 3 fehlen. Frühe Sammlung darf nützlich sein, aber spätere notwendige Items müssen weiterhin erreichbar sein. Keine festen Annahmen über optionale Inventarinhalte. Das Foto bleibt Pflicht-Erinnerungsstück; die übrigen drei persönlichen Erinnerungsstücke sind noch nicht endgültig ausgewählt.

## 11. Offene Abnahme, Polishing und Entscheidungen

### Funktionale Prüfung (vor Auslieferung)

- Vollständiger Durchlauf ab neuem Spielstand ohne Debug, Kapitel 1 und 2 inkl. tatsächlichem Übergang, später alle Kapitel. Orientierung, echte Schwierigkeit, Abwechslung, Story und Spielzeit prüfen; Spielzeit der Freundin bislang unbekannt. Alle Hinweise erreichbar (insb. R3b) und beide Beweisketten lösbar. Drei Hunde-Ablenkungen separat prüfen; keine doppelte Aufnahme, Reload und alternative Interaktionsreihenfolgen (z. B. frühe Zahnradübergabe). Keine Softlocks. C0 normaler UI-Zustand und lokales Panel prüfen; Debug in ausgeliefertem Build unzugänglich.
- Echtes Zielhandy/Browser testen, responsive Portraitansicht und kleine Viewports, Text-/Dialoglesbarkeit, Touch-Flächen, Karte, Inventar, Save/Reload, Start/Fortsetzen/Neustart. Github-Pages-Deployment und QR-Code auf echter Truhe prüfen.

### Verschobener visueller und erzählerischer Feinschliff

- A6: Titelbild/Titelansicht, Miniaturdorf, Schlossdarstellung, Hütte mit geöffneten Zuständen (Schublade/Truhe/aktiviertes Miniaturdorf), Schlüssel/Kurbel-Assets. Keine künstliche Spielzeitstreckung.
- Statische eingesammelte Gegenstände (z. B. Magnet, Schraubendreher, Rahmen, Schlüssel) visuell glaubwürdig entfernen bzw. Zustandsvarianten/Overlays; weitere Inventar-Icons nach Bedarf. Kartenoptik, Scrollleisten, kleinere Überlappungen nur bei tatsächlichem Nutzen.
- Personalisiertes Familienfoto als freigegebene Spiel-Detailgrafik und ggf. passende Bildrahmenansicht (aktuell Landschafts-Platzhalter). Private Originalfotos nicht veröffentlichen; bei tatsächlicher persönlicher Grafik Freigabe und öffentliche Sichtbarkeit berücksichtigen.
- Optional zweite Hundepose, falls nach Gesamtplaytest sinnvoll; aktuelle Sprite-Lösung reicht funktional. Dialogtexte und persönliche Insider final überarbeiten, Sprecherstandard erhalten. Musik/Sound optional erst nach vollständiger Kernstory.
- Kapitel 4: Hauptunfall-Beweiskette, Zugang zum Turm; Kapitel 5: vier Erinnerungsstücke, fünfte Fassung bewusst leer, faire Auflösung, Wiedersehen, finale Truhencode-Enthüllung. Truheninhalt, echter Code, Zielgerät und finaler Zugriffsschutz noch nicht festgelegt. Kein Code aus dem Spiel mit echtem Geschenkcode verwechseln.

**Nächster konkreter Schritt:** C0-Abnahme bzw. Umsetzung falls noch nicht erfolgt; anschließend C1 und zusammenhängende Rätsel von Kapitel 3 ausarbeiten. Keine weiteren Kontext-/Regeldateien ohne ausdrücklichen Auftrag ändern. Diese Fassung ersetzt v0.1/v0.2 als aktuelle Arbeitsgrundlage.
