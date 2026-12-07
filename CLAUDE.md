# PROJECT NAME

<!-- New project: replace every line marked FILL IN, then delete this comment. -->

FILL IN: one or two lines on what this project is, who the client is, and the live domain.

Built by onlydevs from the onlydevs-starter template. Personal work of Abhinav and the onlydevs founders.

@AGENTS.md
@.claude/memory/MEMORY.md

## What this project is

- FILL IN: what we are building, for whom, and the main pages or features.
- FILL IN: the spec, if there is one (for example `docs/spec.html`). Decisions in `.claude/memory/decisions.md` win over the spec.

## Boundaries

- Personal. Nothing to do with Automate Accounts or Automate Insurance. Do not touch `~/automateaccounts/`.
- Commit as Abhinav Naidu Chintala <abhinavch53@gmail.com>. Never the work email. Check `git config user.email` before the first commit.
- Never paste, print or commit secrets. Never read or copy `.env*` files into commits.
- Sibling repos in `~/passion-projects/` are for reference only. Do not edit them from here.

## Content rules

- FILL IN: the client's rules on wording, contact details, pricing and claims.
- Honest proof only. No made-up logos, numbers, reviews or testimonials.

## Stack

- Next.js 16.4 (App Router, `cacheComponents`, `partialPrefetching`), React 19.3, TypeScript strict, `@/*` alias.
- Tailwind CSS v4 through the Turbopack loader. Brand tokens live in `app/globals.css`.
- `motion` for animation, `lucide-react` for icons, `zod` for input checks.
- Neon Postgres through `lib/db` (`getQuery`). Schema in `db/schema.sql`, run with `npm run db:migrate`.
- Tests: Vitest, Testing Library, jsdom, in `tests/`. Database tests use PGlite, so they need no network.
- Hosting: Vercel.
- Site-wide facts (name, url, email, public pages) live in `lib/site.ts`. Change them there, nowhere else.
- Add a library only when the project needs it (for example AI SDK for a chat, three.js for 3D). Log it in the decisions.

## Style

- FILL IN: the client's brand: colours, font, tone.
- Our brand: every client site credits onlydevs. Put `<BuiltBy />` (components/BuiltBy.tsx) in the footer's bottom row: "Site by" and the onlydevs logo, linking to onlydevs.co.in. Keep it small. Use `onDark` on a dark footer. Make sure nothing fixed (a chat button, a bubble) covers it.
- Respect "reduce motion": no animation when it is on.
- Every page works on phones first.

## Checks

Run all four before saying a change is done:

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

## How we work

- Speak plainly. Short, simple, straight. One point at a time. Do not assume; ask.
- Show changes locally first. Commit and push only after Abhinav's OK.
- No deploy per change; deploy on his word.
- When Abhinav makes a decision in chat, add it to `.claude/memory/decisions.md` in the same turn, dated.
- Plain English. One idea per sentence. Active voice. Under 20 words a sentence.
- Do not claim work is done before it is done. Say what you tested and what you did not.
- Commit messages: one short line saying what changed and why.
