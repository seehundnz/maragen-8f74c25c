# Einzeilige Telefonnavigation und konsistente Vorschau

## Ziel
Die gesamte obere Leiste bleibt auf Telefonen in einer Zeile, ohne die Schaltflächen wieder kleiner zu machen. Vorschau und direkt geöffnete App sollen bei gleicher Ansichtsbreite dieselben Buttonhöhen verwenden.

## Bestätigter Ausgangspunkt
- Die Kopfzeile und ihr Navigationsbereich erlauben derzeit beide einen Zeilenumbruch.
- Auf Telefonen wird der vollständige App-Name neben dem Symbol angezeigt; die Menütexte werden bereits ausgeblendet.
- Gemeinsame Buttons sind auf mindestens 48 Pixel Höhe eingestellt, große Buttons auf mindestens 56 Pixel. Die Menüaktionen verwenden ebenfalls 48 Pixel.
- Die App verhindert ihre Offline-Zwischenspeicherung in eingebetteten Ansichten und auf Lovable-Vorschauadressen. Eine Cache-Ursache für die gemeldete Abweichung ist deshalb nicht bestätigt.

## Umsetzung
1. **Telefon-Kopfzeile einzeilig machen.** Auf Telefonen nur das Radio-Symbol als Startseitenlink sichtbar anzeigen, den App-Namen für Screenreader beibehalten. Daneben Installieren, Schiffe, Anleitung, Einstellungen und Anzeigemodus in einer festen Zeile lassen. Alle Aktionen bleiben erreichbar und mindestens 48 Pixel hoch und breit. Abstände auf sehr schmalen Ansichten reduzieren, nicht die Buttons. Auf größeren Bildschirmen den vollständigen App-Namen und die Menübeschriftungen beibehalten.
2. **Vorschauabweichung zuerst untersuchen.** Bei identischer Ansichtsbreite die tatsächlichen Buttonhöhen, geladene Version und Styles der eingebetteten und direkt geöffneten Vorschau vergleichen. Prüfen, ob lediglich die Darstellung skaliert ist oder tatsächlich ältere Styles geladen werden. Einen bestätigten Fehler gezielt beheben; keine zusätzlichen Höhenänderungen nur für die Vorschau einführen. Wenn der Unterschied nur aus der Lovable-Anzeige stammt, die Grenze klar benennen und die dokumentierte Vorschau-Aktualisierung verwenden.
3. **Auf schmalen Geräten prüfen.** Bei 320, 393 und 430 Pixeln sowie auf Tablet und Desktop kontrollieren: alle Kopfaktionen in einer Zeile, kein seitlicher Überlauf, keine kleineren Touchflächen. Mit sichtbarer und ausgeblendeter Installieraktion prüfen. Startseite, Menülinks, Installierdialog und Anzeigemodus-Schalter bedienen; die vier Rufseiten und den Lesemodus auf unveränderte Buttonhöhen prüfen.
4. **Abschluss.** Version auf 1.3.7 erhöhen, Changelog ergänzen und die bestehenden Tests sowie die Prüfung auf Fehler ausführen. Den verbleibenden Unterschied der eingebetteten Vorschau nur als behoben melden, wenn er dort nachvollziehbar geprüft wurde.

## Technische Details
- Änderungen hauptsächlich in `src/components/AppShell.tsx`; `InstallButton.tsx` nur für gegebenenfalls erforderliche mobile Abstände.
- Mobile Kopfzeile ohne `flex-wrap`, Startseitenlink mit benanntem Symbol; ab dem geeigneten größeren Breakpoint wieder vollständige Beschriftungen.
- Breitenbudget bei 320 Pixeln: Startseitenaktion 48 Pixel + fünf Menüaktionen je 48 Pixel + 8 Pixel Abstand + 16 Pixel Außenabstand = 312 Pixel. Auf größeren Telefonen sind zusätzliche Abstände möglich. Safe-Area-Abstände weiter berücksichtigen.
- Bestehende Buttonhöhen und Funkspruchlogik bleiben unverändert.
- Keine Löschung von Schiffsprofilen, Einstellungen oder Zustimmung; kein Eingriff in den Offlinebetrieb der veröffentlichten App ohne nachgewiesenen Bedarf.

## Prüflimit
Der genaue Zustand des vom Nutzer geöffneten Lovable-Editors ist bislang nicht direkt gemessen. Die Vorschauabweichung bleibt bis zu einem Vergleich dort unbestätigt; ein fehlerfreier Direktaufruf allein reicht nicht als Nachweis.
