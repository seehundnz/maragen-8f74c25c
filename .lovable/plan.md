# Einzeilige Telefonnavigation und konsistente Vorschau

## Ziel
Die gesamte obere Leiste bleibt auf Telefonen in einer Zeile, ohne die Schaltflächen wieder kleiner zu machen. Vorschau und direkt geöffnete App sollen bei gleicher Ansichtsbreite dieselben Buttonhöhen verwenden.

## Bestätigter Ausgangspunkt
- Die Kopfzeile und ihr Navigationsbereich erlauben derzeit beide einen Zeilenumbruch.
- Auf Telefonen wird der vollständige App-Name neben dem Symbol angezeigt; die Menütexte werden bereits ausgeblendet.
- Gemeinsame Buttons sind auf mindestens 48 Pixel Höhe eingestellt, große Buttons auf mindestens 56 Pixel. Die Menüaktionen verwenden ebenfalls 48 Pixel.
- Die App verhindert ihre Offline-Zwischenspeicherung in eingebetteten Ansichten und auf Lovable-Vorschauadressen. Eine Cache-Ursache für die gemeldete Abweichung ist deshalb nicht bestätigt.

## Umsetzung
1. **Telefon-Kopfzeile einzeilig machen.** Auf Telefonen das Radio-Symbol und den vollständigen App-Namen als Startseitenlink sichtbar beibehalten. Daneben Installieren, Schiffe, Anleitung, Einstellungen und Anzeigemodus in einer festen Zeile lassen. Alle Aktionen bleiben erreichbar und mindestens 48 Pixel hoch und breit. Abstände auf sehr schmalen Ansichten reduzieren, nicht die Buttons. Wenn der Platz neben dem Namen nicht für alle Aktionen gleichzeitig reicht, nur den Menübereich horizontal wischbar machen; der Name bleibt sichtbar und die Seite selbst wird nicht breiter. Auf größeren Bildschirmen den vollständigen App-Namen und die Menübeschriftungen beibehalten.
2. **Vorschauabweichung zuerst untersuchen.** Bei identischer Ansichtsbreite die tatsächlichen Buttonhöhen, geladene Version und Styles der eingebetteten und direkt geöffneten Vorschau vergleichen. Prüfen, ob lediglich die Darstellung skaliert ist oder tatsächlich ältere Styles geladen werden. Einen bestätigten Fehler gezielt beheben; keine zusätzlichen Höhenänderungen nur für die Vorschau einführen. Wenn der Unterschied nur aus der Lovable-Anzeige stammt, die Grenze klar benennen und die dokumentierte Vorschau-Aktualisierung verwenden.
3. **Auf schmalen Geräten prüfen.** Bei 320, 393 und 430 Pixeln sowie auf Tablet und Desktop kontrollieren: vollständiger App-Name sichtbar, alle Kopfaktionen in einer Zeile, kein seitlicher Seitenüberlauf, keine kleineren Touchflächen. Bei Platzmangel alle Menüaktionen durch horizontales Wischen und per Tastatur erreichen können. Mit sichtbarer und ausgeblendeter Installieraktion prüfen. Startseite, Menülinks, Installierdialog und Anzeigemodus-Schalter bedienen; die vier Rufseiten und den Lesemodus auf unveränderte Buttonhöhen prüfen.
4. **Abschluss.** Version auf 1.3.7 erhöhen, Changelog ergänzen und die bestehenden Tests sowie die Prüfung auf Fehler ausführen. Den verbleibenden Unterschied der eingebetteten Vorschau nur als behoben melden, wenn er dort nachvollziehbar geprüft wurde.

## Technische Details
- Änderungen hauptsächlich in `src/components/AppShell.tsx`; `InstallButton.tsx` nur für gegebenenfalls erforderliche mobile Abstände.
- Mobile Kopfzeile ohne `flex-wrap`, Startseitenlink mit Symbol und vollständig sichtbarem App-Namen ohne Abschneiden oder Ausblenden. Der Link schrumpft nicht; der Menübereich erhält `min-w-0` und bei Platzmangel horizontales Scrollen. Ab dem geeigneten größeren Breakpoint wieder vollständige Menübeschriftungen.
- Breitenbudget: Fünf Menüaktionen benötigen allein mindestens 240 Pixel, zusätzlich kommen der vollständige App-Name, das Symbol und Abstände hinzu. Deshalb nicht voraussetzen, dass auf 320 Pixeln alle Aktionen gleichzeitig sichtbar sein können; stattdessen den Menübereich innerhalb der verbleibenden Breite wischbar halten. Safe-Area-Abstände weiter berücksichtigen.
- Bestehende Buttonhöhen und Funkspruchlogik bleiben unverändert.
- Keine Löschung von Schiffsprofilen, Einstellungen oder Zustimmung; kein Eingriff in den Offlinebetrieb der veröffentlichten App ohne nachgewiesenen Bedarf.

## Prüflimit
Der genaue Zustand des vom Nutzer geöffneten Lovable-Editors ist bislang nicht direkt gemessen. Die Vorschauabweichung bleibt bis zu einem Vergleich dort unbestätigt; ein fehlerfreier Direktaufruf allein reicht nicht als Nachweis.
