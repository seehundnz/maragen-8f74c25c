# Accessibility improvements – 1.3.5

- [x] Name mobile navigation links and fix reading-mode keyboard focus
- [x] Enlarge touch targets and correct failing contrast combinations
- [x] Add landmarks, associated errors, language annotations, and restrained announcements
- [x] Verify mobile/desktop behavior, regression tests, version and changelog

Verification limits: real VoiceOver/NVDA, native iPad safe areas, and the runtime error screen were not exercised. Browser reflow was checked at 320, 390, 640, and 1280 px; this is not WCAG certification.

# Button usability correction – 1.3.6

- [x] Increase shared and standalone button heights and small-button labels
- [x] Verify all call pages, settings, vessels, dialogs and consent at mobile/tablet/desktop sizes
- [x] Check version, changelog and build

# Single-line phone navigation – 1.3.7

- [x] Keep the full app name visible and fit all menu icons without horizontal scrolling
- [x] Verify phone/tablet/desktop layouts, keyboard access and unchanged button heights
- [x] Compare direct and embedded rendering and report any unverified editor-only discrepancy
- [x] Check tests, build, version and changelog

- [x] Reduce mobile icon spacing while preserving 48 px button height

Verification limits: direct and same-sized local iframe rendering both measured 48 px button height at 320/393/430/640/768/1280 px. The actual Lovable editor preview could not be inspected because its URL redirected automation to platform sign-in; that editor-only discrepancy remains unconfirmed. Native iPad behavior was not exercised.
