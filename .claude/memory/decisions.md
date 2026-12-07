---
name: decisions
description: Every product and tech decision for this project, dated. Append, never rewrite.
metadata:
  type: project
---

# Decisions

Newest at the bottom. One dated heading per day. Say who decided.

## YYYY-MM-DD (project start)

- Started from the onlydevs-starter template: Next.js 16.4, React 19.3, Tailwind v4, Neon, Vitest, Vercel.
- FILL IN: the client, the repo URL, and where it is cloned.

## 2026-12-08 (from Abhinav)

- Our brand on every client site ("also add in starter how we put our brand"): `components/BuiltBy.tsx` renders "Site by" and the onlydevs logo (public/brand/onlydevs-wordmark.png), linking to https://onlydevs.co.in. It goes small in the footer's bottom row; `onDark` turns the logo white for dark footers. The facts live in `BUILT_BY` in lib/site.ts. Taken from THE COMMUNITY site, where Abhinav picked it.
- Tests now unmount after each test (tests/setup.ts), so a page can be rendered in more than one test.
