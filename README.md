# WUPP × FOLIE

The website of a car-wrapping studio in Wuppertal, and the small board the studio runs it from.

Phase one is the whole front end, with no database behind it: the demo data lives in the browser
(`localStorage`), so the site can be shown, clicked through and filled in on any laptop without a
single environment variable. Phase two swaps that one module for Supabase and leaves the screens
alone.

```
apps/web          the Next.js app — the only thing that is deployed
legacy-landing    the studio's original static page, kept as reference; not built, not served
docs              the spec and the plan this was built from
```

## Running it

Node 22 and pnpm 10 (`corepack enable` is enough).

```bash
pnpm install
pnpm dev                 # http://localhost:3000
```

The gate, exactly as CI runs it:

```bash
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm --filter web e2e --trace off      # browser tests, against the production build
```

`pnpm build` needs no environment variables, and there are none to set. If a command ever asks for
one, that is a bug in this repository, not a missing secret.

## Deploying to Vercel

Import the repository and set exactly this:

| Setting               | Value                                |
| --------------------- | ------------------------------------ |
| Root Directory        | `apps/web`                           |
| Framework Preset      | Next.js                              |
| Build Command         | `pnpm build`                         |
| Install Command       | `pnpm install` (the default is fine) |
| Output Directory      | leave empty — Next.js handles it     |
| Environment Variables | none                                 |

Nothing else needs to be configured. `legacy-landing/` is outside the root directory, so Vercel
never looks at it.

## Two things to decide before this goes public

Phase one is a demo, and two of its gaps are deliberate rather than unfinished:

- **An enquiry is not delivered anywhere.** There is no server and no mailbox: the booking form
  writes the enquiry into the visitor's own browser and then hands them a button — e-mail,
  WhatsApp or Instagram — to send it themselves. Whatever they do not send, the studio never
  sees. A form that quietly swallows requests costs the studio work, so either phase two's
  backend lands first, or the studio watches the inbox the buttons point at.
- **There is no Impressum and no Datenschutzerklärung.** A German commercial site needs both, and
  neither can be written without the studio's legal details (the operator's full name, the
  address, the VAT or tax number, who is responsible for the content). They are not in this
  repository, so the pages do not exist yet. Add them before the domain goes live.

## The studio's own details

The address is confirmed. The phone number, the WhatsApp line, the mail address and the opening
hours are **not known yet, and are deliberately empty** — a wrong number on a live shop site is
worse than no number. The site simply leaves those lines out until they are filled in.

Two places fill them:

- `apps/web/lib/demo/shop.ts` — the one file to edit for the real site. Everything on the page
  reads from it: the header, the footer, the booking page, the structured data.
- `/admin` → **Einstellungen** — the same fields as a form, which writes into the browser's demo
  store. This is for showing the board to the studio: what the owner types there appears at once,
  and disappears when the demo is reset. In phase one those values reach the booking page, which
  reads the store; the header and the footer are rendered on the server and still come from
  `shop.ts`.

## The board

`/admin`, behind a code. In phase one the code is `demo` (`/admin?code=demo` opens it directly) and
it protects nothing — it only keeps the board out of the way while the site is being shown. The
board is marked `noindex` and holds no real customer data; every name, plate and job in it is
invented.

Screens: **Heute** (today's inspections and the cars on the bench), **Kalender** (a fortnight, one
bar per job across its days), **Anfragen** (the enquiry pipeline), **Fahrzeuge** (a file per car),
**Umsatz** (how much work went through, not money — there are no prices yet) and
**Einstellungen**.

## Phase two, when it comes

`apps/web/lib/demo/store.ts` is the only module that knows where the data lives. Its exported
functions keep their signatures when Supabase replaces the body, and `lib/demo/types.ts` already
carries the column names a table would use.
