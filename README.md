# Basanta Sunuwar: portfolio

Next.js (App Router), TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger and Lenis. Statically generated.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production, use this for Lighthouse
npm run typecheck && npm run lint
```

## Edit content

Everything is in `lib/data.ts`. Empty fields are hidden.

| To do this | Change |
|---|---|
| Add a role | a new entry at the top of `experience` |
| Complete a case study | `role`, `problem`, `solution`, `result`, `features` on a `featuredProjects` entry |
| Add an icon or screenshots | put files in `public/apps/<id>/`, then set `icon` and `screenshots: [{ src, alt }]` |
| Restore a store link | remove `unavailable: true` (or replace the `href`) |
| Show GitHub | set `profile.github` |

Then run `npm run cv` to regenerate the downloadable CV (needs Google Chrome; set `CHROME_PATH` for Chromium).
To use your own PDF instead, replace `public/Basanta-Sunuwar-CV.pdf` and don't run `npm run cv`.

## Contact form

Create a free access key at https://web3forms.com with the receiving email, then set
`NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` and in Vercel. Without a key the form opens the visitor's email app.

## Deploy on Vercel

1. Push this folder to a GitHub repository. The original CV is git-ignored; keep it that way.
2. On vercel.com choose **Add New → Project** and import the repository.
3. Under Environment Variables add `NEXT_PUBLIC_WEB3FORMS_KEY`, plus `NEXT_PUBLIC_SITE_URL` if you use a custom domain.
4. Deploy. After adding a key or domain later, redeploy.
