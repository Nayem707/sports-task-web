# BKSP Services Portal

Modern, accessible React frontend for Bangladesh Krira Shikkha Protishtan (BKSP), modelled on the public journeys of [bkspds.gov.bd](https://bkspds.gov.bd).

This repository is a **frontend rebuild**. It does not invent a production backend. Until official API contracts are confirmed, every service call goes through a typed adapter and an in-memory mock.

## Setup

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173/`.

Demo student login:

- User ID: `ADP-2025-0142`
- Password: `bksp-demo`

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit and component tests |
| `npm run analyze` | Build and print asset sizes |

## Architecture

```text
src/
  app/                 # router, providers, layouts, global styles
  pages/               # route-level screens, lazy loaded
  features/            # admission, payments, auth, events, results, media, dashboard
  entities/            # event, application, student types
  shared/
    ui/                # accessible primitives
    api/               # client, endpoint adapters, mocks
    hooks/ lib/ config/ types/
  i18n/                # react-i18next init, namespaces, locale JSON
```

Rules:

- Presentational components do not call `fetch`.
- Feature hooks own form and journey state.
- `shared/api/client.ts` owns transport, timeout, retry, and auth headers.
- Payment redirects are resolved in `shared/api/payments.ts`.
- Session tokens live in `sessionStorage`. Payment wallet secrets are never collected or stored.
- UI strings live in `src/i18n/locales`. See `src/i18n/README.md`.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home, quick actions, notices, running events |
| `/events` | Filterable event list |
| `/events/details/:eventId` | Event details and apply CTA |
| `/events/apply/:eventId` | Admission application form |
| `/application/copy` | Applicant copy lookup |
| `/application/:applicationId/copy` | Printable applicant copy |
| `/payment` | Resume unpaid application payment |
| `/payment/:applicationId` | Applicant payment initiation |
| `/payment/gateway/:paymentId` | Mock Ekpay confirmation |
| `/results` | Result list and registration lookup |
| `/login` | Student/applicant login |
| `/dashboard` | Authenticated dashboard |
| `/dashboard/fees` | College fee payment |
| `/media/results` | Result and guideline documents |
| `/about`, `/sports`, `/notices`, `/contact`, `/complain` | Institutional pages |

Legacy redirects:

- `/events/running` → `/events`
- `/events/running/:eventId/details` → `/events/details/:eventId`
- `/events/:eventId` → `/events/details/:eventId`
- `/apply/:eventId` → `/events/apply/:eventId`
- `/events/results` → `/results`
- `/custom/login` → `/login`
- `/application/download-applicant-copy` → `/application/copy`
- `/complain/new` → `/complain`

## API integration points

Set `VITE_API_MODE=live` and `VITE_API_BASE_URL` when a real backend is available. Keep secrets off the frontend.

Assumed endpoints are listed in `src/shared/api/endpoints.ts`. Unknown contracts are documented in [docs/API_CONTRACTS.md](docs/API_CONTRACTS.md).

## Accessibility and performance

See [docs/A11Y_PERFORMANCE.md](docs/A11Y_PERFORMANCE.md).

Highlights:

- Skip link, landmarks, labelled forms, error summaries
- Keyboard-operable menus, dialogs, application, and payment flows
- `prefers-reduced-motion` support
- Route-level `React.lazy` + `Suspense`
- Route prefetch on hover/focus

## Known limitations

- Mock data only; live Django APIs are not wired.
- Payment confirmation is a clearly labelled mock gateway, not real Ekpay/bKash/Nagad.
- Applicant photos are captured as file names only.
- Official campus photography and logo artwork were not copied; the UI uses an original mark.
- Playwright E2E is not bundled; the admission + payment happy path is covered by an adapter-level test.
# sports-task-web
