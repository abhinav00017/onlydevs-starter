# onlydevs-starter

The starting point for every onlydevs client project. Same stack and working rules as the onlydevs site.

## Start a new project

```bash
gh repo create client-name --template abhinav00017/onlydevs-starter --private --clone
cd client-name
git config user.name "Abhinav Naidu Chintala"
git config user.email "abhinavch53@gmail.com"
npm install
npm run dev
```

Then fill in:

1. The brief: Claude interviews Abhinav about facts and the client's world (questions in `docs/brief-template.md`), writes `docs/brief.md`, and gets his OK on the facts. Claude then makes every design choice itself (`.claude/skills/site-design`).
2. `package.json`: the `name`.
3. `CLAUDE.md`: every line marked FILL IN.
4. `lib/site.ts`: name, domain, url, tagline, email.
5. `app/globals.css`, `app/layout.tsx` and `lib/motion.ts`: the client's colours, fonts and motion (all starter values are placeholders).
6. `.claude/memory/decisions.md`: the start date, client and repo.
7. `app/page.tsx` and `lib/photos.ts`: delete the test bench and its placeholder photo; build the client's page fresh.
8. This README: replace it with the project's own.

## Checks

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

## Database

Set `DATABASE_URL` (see `.env.example`), write tables in `db/schema.sql`, then run `npm run db:migrate`.
