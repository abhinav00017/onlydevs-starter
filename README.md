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

1. `package.json`: the `name`.
2. `CLAUDE.md`: every line marked FILL IN.
3. `lib/site.ts`: name, domain, url, tagline, email.
4. `app/globals.css` and `app/layout.tsx`: the client's colours and font.
5. `.claude/memory/decisions.md`: the start date, client and repo.
6. This README: replace it with the project's own.

## Checks

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

## Database

Set `DATABASE_URL` (see `.env.example`), write tables in `db/schema.sql`, then run `npm run db:migrate`.
