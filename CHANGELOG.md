# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html):

- **MAJOR** — breaking changes or fundamental reworks
- **MINOR** — new features, backwards-compatible
- **PATCH** — bug fixes, text corrections, small improvements

## [1.3.9] - 2026-12-17

### Fixed

- Restored the original compact mobile switch styling (36 × 20 px track, 16 px thumb) in settings; normal action button sizes remain unchanged

## [1.3.8] - 2026-12-17

### Changed

- Enlarged the header radio icon and full app name to use the available space beside the compact navigation; narrow phones retain a single line and unchanged button heights

## [1.3.7] - 2026-12-17

### Fixed

- Phone headers keep the full app name and all navigation icons on one line without swiping; compact horizontal spacing preserves 48 px button height, while larger screens retain full menu labels

## [1.3.6] - 2026-12-17

### Fixed

- All shared action buttons now have a minimum height of 48 px, prevent flex shrinking, and use readable labels even in the small variant; large actions are at least 56 px tall
- Header actions, situation presets, expandable sections, select triggers, switches and dialog close buttons use consistent 48 px touch targets

## [1.3.5] - 2026-12-17

### Fixed

- Mobile navigation links have translated accessible names; navigation regions are clearly distinguished
- Reading mode uses a modal dialog with keyboard focus management, Escape dismissal and focus restoration
- Enlarged touch controls and improved text contrast in dark, light and night display modes
- Added main landmarks to consent and exceptional screens, associated validation errors, and restrained status announcements
- English radio passages are identified for screen readers; dialog close labels follow the selected language
- Visible keyboard focus and reduced-motion support across shared controls

## [1.3.4] - 2026-12-17

### Fixed

- Mayday, Pan-Pan and Sécurité scripts always use VHF channel 16, regardless of entered, vessel or app channels; their channel field is read-only
- Standard calls retain channel priority: entered channel, vessel channel, then app default
- Regression tests cover fixed channel 16 for all three call types and unchanged Standard call priority

## [1.3.3] - 2026-12-17

### Fixed

- Radio scripts now use the entered VHF channel first, then the vessel profile's default channel, and finally the app-wide default; the script matches the channel suggested in the form
- Regression tests cover channel priority for all four call types

## [1.3.2] - 2026-10-22

### Fixed

- Manual position: empty fields no longer set 0° N 0° E; values outside ±90° / ±180° are rejected; a comma is accepted as decimal separator
- Positions just below a full degree no longer read "60.00 minutes" but carry over to the next degree
- GPS error messages are now shown in the selected language
- "Check for updates" now shows a message when there is no internet connection

### Changed

- Further-communication radio phrases are kept in one place (still always in English); only their headings are translated
- Mayday/call page split into smaller parts; the "Speak" button no longer rebuilds every second
- Automatic tests for radio scripts and position formatting
- Consistent code formatting

### Removed

- About 30 unused packages and the old red-light switch setting left over from before the three display modes

## [1.3.1] - 2026-10-10

### Fixed

- Published app showed "This page didn't load" after the 1.3.0 update: pinned the bundler to a working version.

## [1.3.0] - 2026-10-10

### Changed

- Updated all app packages to their latest compatible versions; resolved three known security advisories in build tools
- Status icons in Settings now use theme colours that adapt to dark, light and night mode
- AI voice requests are now limited to 2,000 characters

### Fixed

- Translated remaining English status labels (offline service, online/offline) in several languages

### Removed

- Unused interface building blocks

## [1.2.3] - 2026-10-03

### Changed

- Repository ignore list now excludes environment files, TypeScript cache and workspace cache.

## [1.2.2] - 2026-10-03

### Fixed

- Header spacing below the status bar on iPad; solid header background so the top row no longer looks blurred.

## [1.2.1] - 2026-09-16

### Fixed

- Applied the corrected distress wording ("SILENCE MAYDAY", uppercase "ALL STATIONS" in the SILENCE FINI script) to all interface languages

## [1.2.0] - 2026-09-14

### Added

- Czech as a new interface language (10 languages total); selectable in Settings and on the first-start terms screen — radio scripts remain in English

## [1.1.3] - 2026-09-13

### Fixed

- App now automatically recovers from stale cached module imports after a version update by clearing the service-worker cache and reloading once

## [1.1.2] - 2026-09-13

### Fixed

- Position format dropdown in Settings is now wide enough for long labels while staying within the screen on small phones (`w-full max-w-md`)

## [1.1.1] - 2026-09-08

### Fixed

- Typo in the distress relay script placeholder (`DSITRESS` → `DISTRESS`) in all languages
- Silence request now uses the standard phrase `ALL STATIONS, ALL STATIONS, ALL STATIONS / SEELONCE MAYDAY`
- Removed a stray trailing space in the "end of distress" script and unified procedure-word capitalisation
- German wording unified to "UKW"; German guide now uses the product name "VHF Call Builder" like all other languages
- Installed app now opens the home screen with all call types instead of jumping straight to Mayday
- README no longer claims a bilingual UI; it now lists all nine supported languages

## [1.1.0] - 2026-09-05

### Added

- Light display mode alongside the existing dark and red-light night modes
- Header icon now cycles through all three display modes (dark, light, night)
- Display mode selector in Settings replaces the red-light on/off switch

### Changed

- Display mode is always explicit; the device colour-scheme preference is never applied automatically (default: dark)

## [1.0.0] - 2026-09-05

First public release.

### Added

- VHF call script builder for MAYDAY, PAN-PAN, SÉCURITÉ and standard calls
- Multiple local vessel profiles (name, MMSI, call sign, type, hull color, persons on board, channel)
- MMSI validation (exactly 9 digits)
- Live GPS position and UTC time with configurable auto-refresh
- Emergency home screen with large call-type buttons
- Channel 16 notice before distress/urgency/safety scripts
- DSC distress alert instructions on the Mayday page (collapsible)
- "Further communication" section on the Mayday page (relay, SEELONCE MAYDAY, false alert cancellation, SILENCE FINI)
- Read mode (full-screen script display) with iOS safe-area support
- Text-to-speech for scripts: on-device voice by default, optional AI voice (opt-in) with NATO phonetic pronunciation
- Multilingual UI: English, German, Spanish, French, Croatian, Italian, Dutch, Norwegian, Swedish (radio scripts stay in English)
- Vessel profile sharing via QR code (offline)
- Terms gate on first launch with language selector and versioned consent
- Terms of Use page and privacy/GDPR page
- Night mode (red light) with quick toggle in the header
- PWA support: installable, offline-capable, background updates with version/build info in Settings
- Manual "update check" and "clear local data" in Settings
- AGPL-3.0-or-later licence with source code link in the app
- SEO: sitemap, canonical URLs, JSON-LD, noindex for private pages
