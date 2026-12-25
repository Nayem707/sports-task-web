# Architecture plan

## Goals

Rebuild the BKSP public and transactional journeys as a modular React application that another engineer can extend without touching transport or layout internals.

## Layers

1. **Pages** compose features and shared UI. They do not call APIs.
2. **Features** own journey logic: forms, payment initiation, dashboard queries.
3. **Entities** hold domain types shared across features.
4. **Shared API** is the only place that knows URLs, tokens, retries, and mocks.
5. **App shell** owns routing, providers, layouts, and design tokens.

## State

- Locale: React context + `localStorage` (`bksp.locale` only)
- Auth session: React context + `sessionStorage`
- Server state: feature hooks + `useAsync`
- No global client store; the domain is request/response oriented

## Routing

Central route table in `src/app/router/routes.tsx`. Legacy BKSP paths redirect to the new information architecture without dropping the original intent.

## Tradeoffs

- In-memory mocks instead of MSW keep the dependency set small. Swap the mock branch in `apiRequest` when contracts are confirmed.
- Native `<dialog>` is used instead of a headless UI kit.
- A tiny validation helper is used instead of a schema library to keep the initial bundle small.
