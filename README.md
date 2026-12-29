# Kickpost

Web-App, mit der Fußballvereine Spieltag-Grafiken erstellen: Verein anlegen, Kader eintragen, Vorlage wählen, Bild speichern.

- Kein Server, keine Anmeldung. Verein, Kader und Fotos bleiben im Browser des Geräts.
- `clubs.js`: Vereine und ungefähre Farben. `designs.js`: Farben, Bausteine, Stile Clean, Kurve, Flutlicht, Schal. `styles2.js`: Stile Verlauf, Vollbild, Schatten, Panel, Diagonale. `backgrounds.js`: Hintergrundmotive. `sub.js`: Auswechslung. `crestcut.js`: Wappen zuschneiden. `lang.js`: Englisch, Deutsch steht direkt im Code; neue Texte dort ergänzen. `app.js`: Oberfläche, Liga (Gegner und Spielplan) und Speicherung.
- Kein Build-Schritt. Lokal testen: `python3 -m http.server`.
- Die Schriften in `fonts/` stehen unter der SIL Open Font License.
- Vereinsnamen dienen nur als Beispiel, echte Wappen sind nicht enthalten.
- Bei jeder Änderung an den Skripten die Zahl hinter `?v=` in `index.html` erhöhen, sonst zeigen Browser kurz alte Dateien.
- Aussehen der App: drei Designs (Dunkel, Vereinsfarbe, Hell) über `data-look` am `<html>`. Farben stehen in `index.html`, die Vereinsfarbe rechnet `dress()` in `app.js` lesbar.
- `poster.js`: Stil Poster (Name hochkant, Spieler freigestellt davor, zweites Foto `player.photo2`).
- `table.js`: vier Designs für Tabelle und Ergebnisse, Sponsorenleiste. `liga.js`: Tabelle rechnen (`league.base` = Startstand, `league.rounds` = Ergebnisse).
- `cutman.js`: Spieler freistellen (Anzeige, Pinsel). `cutout/worker.js` rechnet im Hintergrund mit U²-Net (klein) auf dem Gerät; Lizenzen in `cutout/LIZENZEN.md`. Spieler: `raw` = Foto mit Hintergrund, `at` = Lage darin.
- `caption.js`: fertige Texte und Hashtags zum Posten, je Vorlage drei Fassungen in Deutsch und Englisch.
- Schrift je Bild: `FONTS`, `TY` und `txt()` in `designs.js`. Jedes Spiel in `S.league.games` merkt sich unter `g` die Einstellungen seiner Bilder.
- `frei.js`: bewegliche Teile für „Frei gestalten“ (Bildschirm und Zufallsknopf `zuPick` stehen in `app.js`). Jedes Teil einer Grafik wird über `mov(id, zeichnen)` gezeichnet; `S.ui.fx[Vorlage]` merkt sich Lage, Größe, Drehung, Farbe je Stil und Format sowie eigene Texte und Bilder (`S.pics`). Neue Teile in den Vorlagen ebenso mit `mov()` einrahmen und in `FXN` benennen.
- `scan.js` und `ocr/`: Tabelle aus einem Bildschirmfoto lesen (Tesseract, läuft auf dem Gerät; Lizenzen in `ocr/LIZENZEN.md`). `scRows` macht aus Wörtern Zeilen, `scCrest` findet das Wappen links vom Namen. `league.base[id].r` = Spiele, bei denen nur die Anzahl bekannt ist; dann zeigen die Tabellenbilder keine Spalten S, U, N.
- Aussehen der App (pro Gerät): `look` = Aufbau, `tone` = Hintergrund, `accent` = eigene Farbe oder leer für Vereinsfarbe (alles in localStorage).
- `sw.js`: hält die App für den Start ohne Internet auf dem Gerät. Neue Bilder in `bg/` oder `intro/` dort in die Liste schreiben.
- `bg/`: fertige Hintergrundfotos (KI-erzeugt), Liste in `backgrounds.js`.
- `intro.js`: Einleitung beim ersten Start (Merker `intro` in localStorage), auch über die Einstellungen. Die Bilder darin sind echt und mit dem erfundenen Beispielverein gezeichnet. Die Spielerfotos in `intro/` (auch im Beispiel der App) sind KI-erzeugt (keine echten Personen) und freigestellt.
- `info/`: Werbeseite mit Beispielbildern. `impressum.html` und `datenschutz.html` sind auf der Werbeseite und in den Einstellungen der App verlinkt.
