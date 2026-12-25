# Accessibility and performance checklist

## Accessibility (WCAG 2.1 AA targets)

- [x] `lang` attribute follows the active locale
- [x] Skip to content link
- [x] Semantic landmarks: header, nav, main, footer
- [x] Visible `:focus-visible` styles
- [x] Form labels, required indicators, inline errors, and error summary
- [x] Keyboard-accessible mobile menu via native `<dialog>`
- [x] Application and payment flows operable without a pointer
- [x] Status/error announcements with `role="alert"` or `role="status"`
- [x] Colour contrast: deep green/navy text on paper/white, white text on primary
- [x] `prefers-reduced-motion` disables non-essential animation
- [x] Print stylesheet for applicant copies

Manual follow-up:

- Run Lighthouse accessibility on mobile after `npm run preview`
- Spot-check Bangla screen-reader names for mixed-language labels

## Performance

- [x] Route-level code splitting with `React.lazy` and `Suspense`
- [x] Heavy journeys (apply, payment, dashboard, fees) are separate chunks
- [x] Likely next routes prefetch on hover/focus
- [x] Skeleton loaders reserve space and reduce layout uncertainty
- [x] Images use explicit width/height; campus photography is omitted to avoid heavy unoptimized assets
- [x] Fonts use `display=swap`
- [x] Bundle analysis script: `npm run analyze` writes `dist/stats.html`

Target: Lighthouse Performance 90+ and Accessibility 95+ on mobile where the hosting environment allows. Mock latency is 220ms in development and 0 in tests.

## Bundle notes (production build, 25 Dec 2026)

Gzip sizes from `vite build`:

- App shell `index-*.js`: 15.45 kB
- React vendor: 68.02 kB
- Router vendor: 30.01 kB
- CSS: 5.25 kB
- Home route: 1.50 kB
- Application form route: 3.55 kB
- Payment route: 1.48 kB
- Dashboard route: 0.85 kB

Initial load is React + router + shell + home. Apply, payment, dashboard, and fees remain separate chunks. Full treemap: `dist/stats.html` after `npm run analyze`.
