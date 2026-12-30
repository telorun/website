# telo.run

The landing site of [Telo](https://github.com/telorun/telo): the front page, `/for-developers`,
`/for-teams` and `/for-ai`, and the permanent redirects from the addresses the documentation had on
`telo.run` to [`docs.telo.run`](https://docs.telo.run). English stands at the root, and every other
language under its code, as `/pl`.

Every page is rendered to static HTML when the site is built. Scripts only add behaviour: the
manifest that follows the reader, the two things to try on the front page, tabs, copy buttons and
the theme and language menus. The site is served by Cloudflare Workers static assets, with no Worker code.

## Commands

You need Node 22.18 or newer and pnpm.

```bash
pnpm install
pnpm run dev              # http://localhost:4100, reloads on save
pnpm run build            # the site, in site/build/client
pnpm run typecheck
pnpm test                 # redirects, sitemap, the manifests the pages show, translations
pnpm run translations     # what is missing or outdated in the translations
pnpm run check:addresses  # after a build: every page, redirect and 404 under Cloudflare's runtime
```

## Files

| Path | What it holds |
| --- | --- |
| `redirects.yaml` | Old addresses on `telo.run` and where they lead. |
| `site/app/routes/` | One file per page, for every language. |
| `site/messages/` | The text of the pages, one directory per language. |
| `site/app/i18n/locales.ts` | The languages. |
| `site/app/site-pages.ts` | Each page's address, its message files and the files that date it in the sitemap. |
| `site/manifests/` | The manifests the pages show. |
| `site/recorded/` | Output copied from a run of the CLI. |
| `wrangler.jsonc` | The Cloudflare deployment. |

## Text and translations

The text of a page is in `site/messages/en/<page>.json`; `common.json` and `landing.json` hold what
pages share, `client.json` what the scripts say, and `app.json` the words of the sample application.
A message can hold `{placeholders}` and tags:
`<b>`, `<code>` and `<em>`, and names such as `<docs>` that the page's component turns into links.
A translation keeps the same ones. `{count:linia|linie|linii}` picks the form of a word for a number
(one, few, many).

Write a translation as its reader would say it, not sentence by sentence after the English.

`sources.json` beside a translation records which English each message was translated from. When the
English changes, `pnpm test` fails, and so does CI, until the translation is looked at again. Edit
it if it needs it, then record that it matches:

```bash
pnpm run translations                      # lists what to look at
pnpm run translations pl home:hero.title   # this message matches the English again
```

`pl --all` records every message, for a new translation; it reviews nothing.

To add a language, add its line to `site/app/i18n/locales.ts` and translate the files of
`messages/en` into a directory named after its code. Its `share` picture goes into `site/public`. A script written right to left also needs work
in `styles.css`.

The sample application is translated too: `app.json` holds its labels and status values, and
`content/manifests/localize.ts` writes them into the manifests, the screens and the excerpts, line for
line. Put a translated manifest through `telo check` when you change those words. What the CLI itself
prints is in English in every language, since that is what a reader will see; the `explained` messages
stand beside it on translated pages.

## Changing a manifest on the page

The front page grows one application in three steps: `site/manifests/api`, `screen` and `payment`.
`change-request` is `screen` with the lines `/for-teams` shows. Each names exact module versions, so
what a reader copies keeps working, and nothing but your edit ever changes them. No check in CI runs
them: check each one you change, with the CLI version the page names.

```bash
npm install -g @telorun/cli@0.150.0
telo format site/manifests/payment/telo.yaml
telo check site/manifests/payment/telo.yaml   # no errors and no warnings
```

The pages also quote what the CLI said about these files. Record it again after a change:

- **The four mistakes** (`MISTAKES` in `site/app/content/landing.ts`): make each edit in a copy of
  `payment`, run `telo check`, and copy the message. Line numbers move with the file.
- **The assistant's mistake** (`LOOP` in `site/app/routes/for-ai.tsx`): the same, with
  `page: !ref newExpense` misspelt.
- **`telo describe`**: `telo describe site/manifests/payment/telo.yaml > site/recorded/describe.txt`.
- **The run without Telo** (`site/app/routes/home.tsx`): `telo package telo.yaml --out expenses`,
  then start the file on its own and request `/api/expenses`. The sizes it prints are on the page.
- **The hero graph** (`site/app/components/HeroGraph.tsx`) is drawn by hand from the references of
  `payment`.

Raising the CLI version means repeating all of the above, since the page names it.

## Redirects

A line of `redirects.yaml` is `old: new`, and the build writes it to `_redirects` as a 301. A line
from a page's address to a page of `docs.telo.run` also redirects its `.md` companion. There is no
catch-all, and `/schemas/…` and `/sbom` stay 404: they are identifiers, not pages. Cloudflare takes
2,000 static and 100 dynamic rules; the build fails beyond that.

## Deployment

CI builds and checks every pull request and every push to `main`. A push to `main` also deploys
the build (the deployment `website` on `telo.run`) when the repository variable `TELO_RUN_LIVE` is
`true`, unless a newer commit is already on `main`.

Set up once:

1. In Cloudflare, create an API token from the **Edit Cloudflare Workers** template, limited to the
   account and the `telo.run` zone.
2. In the repository's settings, create the environment `production`, admit only the branch `main`
   to it, and add the secrets `CLOUDFLARE_API_TOKEN` (the token) and `CLOUDFLARE_ACCOUNT_ID` (the
   account ID shown on the Workers overview).
3. The custom domain `telo.run` comes from `wrangler.jsonc`, and the first deploy creates it. The
   zone has to be on the same account.

**A deploy takes `telo.run` over at once.** In CI, wrangler overwrites the DNS records that already
point the domain elsewhere, GitHub Pages included, without asking. `TELO_RUN_LIVE` is the switch
that lets it: **do not set it before `docs.telo.run` answers**, since every redirect leads there.

At the switch: check that the documentation answers on `docs.telo.run`, then set the repository
variable `TELO_RUN_LIVE` to `true` (Settings, Secrets and variables, Actions, Variables; a variable
of the `production` environment is not read) and run CI's latest run on `main` again, or push.
Afterwards, submit `https://telo.run/sitemap.xml` to the search engines.

## License

MIT.
