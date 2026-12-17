# Accessibility review and fix plan

## Audit result

**2 critical issue groups confirmed.** No app files were changed during this review. Source inspection covered navigation, forms, shared controls, consent, dialogs, call pages, settings, and document language. Browser checks captured the privacy page at 1280×1800 and exercised mobile navigation and Mayday reading mode at 390×844.

### Critical

1. **Unnamed mobile navigation links — `src/components/AppShell.tsx`.** Below the small-screen breakpoint, the visible text for Vessels, Guide, and Settings disappears and the icons are hidden from assistive technology. The browser accessibility tree confirms three links with no names. Screen-reader users cannot identify their destinations.
2. **Reading mode leaves focus behind the overlay — `src/components/call/ReadModeOverlay.tsx`, `src/routes/call.$type.tsx`.** Opening Read leaves focus on the underlying Read button. Tab then reaches Further communication behind the overlay. Escape does not close it, and no dialog is exposed. Keyboard and screen-reader users can interact with content they cannot see instead of the reading controls.

### Warnings

1. **Small touch targets — shared controls and call navigation/actions.** Mobile measurements confirm header links at 40×32 px, the theme button at 36×36 px, call actions at 32 px high, and nature presets at 26 px high. The shared dialog close control is styled as a 16 px icon. These are difficult for users with limited dexterity, especially underway. Use 44×44 px as the design target; a smaller target is not automatically a WCAG failure when spacing exceptions apply.
2. **Insufficient text contrast — `src/styles.css`.** Browser-rendered token measurements show dark Mayday button text at approximately 4.33:1 and its accent text on cards at 3.70:1; light Pan-Pan button text at 4.41:1; light Sécurité button text at 3.59:1 and accent text on cards at 3.68:1; night muted text on cards at 4.33:1. These fall below 4.5:1 for normal text. Large text may have a lower threshold, so check actual uses individually.
3. **Missing main landmarks on exceptional screens — `TermsGate.tsx`, `src/routes/__root.tsx`.** The consent screen has zero main landmarks in the browser; the not-found and error screens use plain containers in source. Landmark navigation cannot reach their main content directly.
4. **Validation messages are not associated with fields — `src/routes/settings.tsx`, `src/routes/vessels.$id.tsx`, `src/components/VesselScanDialog.tsx`.** Interval, vessel-field, and pasted-code errors render separate paragraphs without `aria-invalid` or `aria-describedby`. Screen-reader users focusing the field may miss the error and how to correct it.

### Information / best practice

- **English radio passages inherit the selected UI language** in `call.$type.tsx`, `ReadModeOverlay.tsx`, and `FurtherComms.tsx`. Add `lang="en"` to the passages so screen readers pronounce them correctly in a translated interface.
- **Dynamic status updates have no dedicated announcement regions** in `PositionPanel.tsx`, `UpdateSection.tsx`, and `VesselScanDialog.tsx`. Announce relevant changes sparingly; do not announce the UTC clock every second or read the whole changing script automatically.
- **Multiple navigation regions are unnamed** in `AppShell.tsx` and `CallTabs.tsx`. Distinguish their purposes with translated labels.
- **The shared dialog close label is hardcoded in English** in `src/components/ui/dialog.tsx`. Use the selected interface language.

### Positive findings and limits

- The document sets its language and updates it when the selected UI language changes.
- Inspected form controls generally have associated labels, and the QR image has alternative text.
- Existing ordinary dialogs use Radix primitives; shared buttons and selects include focus styling.
- Status information includes text rather than relying solely on color.
- No positive tab indexes or autofocus were found in the searched TSX files.
- This is not a complete WCAG certification. Real VoiceOver/NVDA behavior, all dialog workflows, every language, 200–400% zoom, and every contrast combination still require verification.

## Implementation order

1. Give all three mobile navigation links translated accessible names. Preserve their current visual labels and destinations.
2. Convert reading mode to a properly named Radix dialog. Move focus inside when opened, keep keyboard interaction inside, close with Escape and Close, and return focus to Read. Preserve full-screen safe-area spacing, large script text, scrolling, and speech controls.
3. Enlarge shared primary controls and custom small controls to the 44 px target. Check wrapping and overflow on narrow screens; do not remove controls or compress text to make them fit.
4. Adjust only failing contrast combinations using semantic tokens. Keep distinct call colors and the red-light design. Where one accent cannot safely serve both backgrounds and text, separate those roles rather than sacrificing legibility.
5. Provide one main landmark for consent, error, and not-found views without creating nested main landmarks on ordinary pages. Improve error associations and add translated navigation-region names and dialog-close labels.
6. Mark English radio passages with `lang="en"`. Add restrained status announcements for connection/update results and field/camera errors, without repeated clock or GPS chatter.
7. Check each issue immediately after fixing it, then run the final regression checks. Update version from 1.3.4 to 1.3.5 and add the accessibility fixes to the changelog.

## Technical details

- Use existing Radix/shadcn primitives rather than implementing a custom focus trap.
- Keep the call page responsible for wiring state; maintain module-level call components.
- Leave radio wording, fixed channel 16 for Mayday/Pan-Pan/Sécurité, Standard-call channel priority, speech generation, local storage, and consent requirements unchanged.
- Add translated UI-only labels in all ten dictionaries when needed; radio wording stays in code.
- Use `min-h-dvh` for full-height exceptional screens and preserve existing safe-area support.
- Preserve existing focus indicators and verify visible focus on custom links/buttons before adding styling where needed.
- No new service, data storage, or package is expected.

## Verification

- Desktop and mobile: named header links, distinct navigation landmarks, no horizontal overflow at 320–390 px, and enlarged controls.
- All four call pages: open Read by keyboard, focus enters the dialog, Tab/Shift+Tab remain inside, Escape closes, and focus returns to Read. Underlying navigation must be inaccessible while open.
- Consent and exceptional pages: exactly one main landmark; consent still requires checkbox confirmation.
- Invalid interval, vessel fields, and pasted QR input: associated errors and appropriate invalid state.
- All display modes and call accents: measure actual text/background pairs against applicable contrast thresholds, including focus indicators.
- Switch to a non-English UI: document language follows it while radio passages remain marked English.
- Check zoom/reflow and reduced-motion behavior; manually verify VoiceOver/NVDA when available and clearly disclose anything not exercised.
- Run `bun run test --maxWorkers=2` and review fresh platform build results after changes. Keep the pinned bundler unchanged.
