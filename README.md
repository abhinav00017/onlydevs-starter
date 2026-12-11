# onlydevs-starter

The starting point for every onlydevs client site.
It gives each project the same stack, working rules, motion plumbing and design playbook.
Each site still gets its own design, built from the client's own world.

What is inside:

- **Stack:** Next.js 16.4, React 19.3, TypeScript, Tailwind v4, `motion`, Lenis, Vitest, Neon (optional), Vercel.
- **Design playbook:** `.claude/skills/site-design/`. Claude follows it for every site, page or section.
- **Motion plumbing:** `components/motion/` (reveals, magnetic buttons, smooth scroll, an optional intro shell, reduce motion). It decides how things move, never what a section looks like.
- **Our credit:** `components/BuiltBy.tsx`, "Site by" and the onlydevs logo, in every client footer.
- **Working rules:** `CLAUDE.md` and `.claude/memory/decisions.md`.

## Start a new client project

### 1. Make the repo

1. On github.com, create a new **private**, **empty** repo, for example `client-name`. Do not add a README or licence.
2. Clone it next to the starter:

```bash
cd ~/passion-projects && git clone https://github.com/abhinav00017/client-name.git
```

Git warns "You appear to have cloned an empty repository". That is fine.

### 2. Copy the starter in

This copies the starter's committed files only. No git history, no `node_modules`, no `.env` files.

```bash
git -C ~/passion-projects/onlydevs-starter archive HEAD | tar -x -C ~/passion-projects/client-name
```

### 3. Set up the project

```bash
cd ~/passion-projects/client-name
```

```bash
git config user.name "Abhinav Naidu Chintala" && git config user.email "abhinavch53@gmail.com"
```

```bash
npm pkg set name=client-name && npm install
```

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

All four checks should pass on the fresh copy.

### 4. Start Claude in the new folder

Open a new Claude Code session in `~/passion-projects/client-name` and say, for example:

> New client project: client-name. Start the kickoff.

Claude then:

1. **Interviews you** about facts and the client's world: the business, their people, place, things, customers' words, confirmed facts, photos, must-haves and hard no's. It never asks about fonts, colours or layout.
2. **Writes `docs/brief.md`** and asks you to OK the facts.
3. **Fills in the project:** `CLAUDE.md` (every FILL IN line), `lib/site.ts`, `.claude/memory/decisions.md`, and this README.
4. **Lists every image the site needs** in `docs/image-prompts.md`. Your client's real photos first. Every other image gets a Gemini prompt for you to run; Unsplash photos stand in until they arrive.
5. **Designs and builds the whole draft by itself**, in the same session, from the client's context. Fonts, colours, layout, motion and the signature moments are its call.
6. **Shows you the site locally** with a short "why" list: each big choice and the client detail it came from. Never a half-done build.

You react to the finished draft. Your feedback goes into the project's decisions.

### 5. Commit and push

Only when you are happy with the draft. Tell Claude "commit and push", or:

```bash
git add -A && git commit -m "First draft of the client-name site" && git push -u origin main
```

### 6. Deploy to Vercel

Run these in the project folder. Vercel is not connected to GitHub, so a push never deploys by itself.

```bash
vercel link
```

If the site needs secrets (for example `GEMINI_API_KEY` for an Ogi chat), add each one as sensitive. Never paste keys into chat or commits.

```bash
vercel env add GEMINI_API_KEY production --sensitive
```

```bash
vercel deploy --prod --yes
```

### 7. Connect the client's domain

```bash
vercel domains add clientdomain.in
```

At the domain's DNS (GoDaddy, for example), set what Vercel shows. For THE COMMUNITY that was:

- `A` record, name `@`, value `216.198.79.1`
- `A` record, name `@`, value `64.29.17.1`
- `CNAME` record, name `www`, value the one Vercel gives (or the bare domain, if the DNS editor refuses it)

Delete any other `A` record on `@`. Then update `SITE.url` in `lib/site.ts` to the domain and deploy again.

## Before launch

- Move the Vercel project to a **Pro plan** or the client's own account. The free Hobby plan is for non-commercial use.
- Swap any demo keys (for example the onlydevs Gemini key) for the client's own paid key.
- Replace every sample photo with the client's real photos.
- Check that every fact on the site was confirmed by the client.

## Rules that come with every project

- Personal onlydevs work. Commit with the personal email above, never a work email.
- Never commit `.env*` files or secrets.
- Show changes locally first. Commit, push and deploy only on Abhinav's word.
- Run the four checks before calling anything done.
- Do not edit the starter from a client project. If a client project teaches something every site should have, add it to the starter in its own session.

## Checks

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

## Database (optional)

Most sites do not need one. If one does: set `DATABASE_URL` (see `.env.example`), write tables in `db/schema.sql`, then run `npm run db:migrate`.

## Updating the starter

Change the starter in its own folder, `~/passion-projects/onlydevs-starter`, and push it.
Projects already started from it do not change. New projects get the update.
