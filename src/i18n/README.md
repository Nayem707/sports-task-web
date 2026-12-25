# i18n

react-i18next is the only translation engine. Components use `useLocale()` from `src/i18n/hooks/useLocale.ts`. Do not import the i18next instance in UI code.

## Namespaces

| Namespace | Owner | Contents |
| --- | --- | --- |
| `common` | Shared UI | Navigation, actions, status, form errors, site chrome, home, and small public pages |
| `about` | About page | Institutional about copy |
| `events` | Events | Event list, cards, and details |
| `admission` | Admission | Application form, lookup, and applicant copy |
| `payments` | Payments | Fee payment, lookup, and mock gateway |
| `dashboard` | Student area | Login, dashboard, and fee labels that are student-specific |

Add a namespace only when a feature would add 30+ keys to an existing one. Register it in `src/i18n/config.ts`, add `en`/`bn` JSON files, and add a lazy loader entry in `src/i18n/loader.ts`.

## Key naming

- Use semantic nested keys: `nav.home`, `actions.save`, `status.loading`, `form.required`.
- Never use the English sentence as the key.
- Keep nesting at 3 levels or fewer.
- Put reusable terms in `common`.
- Keep user-facing strings in JSON only.

## Language

- Detection order: `localStorage` (`i18nextLng`) → `navigator` → `htmlTag`.
- Supported languages: `bn`, `en`. Fallback: `en`.
- Manual switching lives in the header select.
- `document.documentElement.lang` updates on language change.
- The previous `bksp.locale` key is migrated once into `i18nextLng`.

## Checks

```bash
node scripts/check-locales.mjs
```

This fails if a Bangla or English namespace file is missing a key.
