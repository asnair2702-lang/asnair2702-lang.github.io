# Abhishek S Nair: personal site

A single-page portfolio laid out as an engineering drawing set. It is built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Motion and Lucide icons.

The signature interaction is Fig. 1: a live potential-flow solution past a cylinder. Your cursor is the cylinder.

There is also an easter egg: press **D** to see the page as a dimensioned drawing.

## Editing content

All text lives in `src/content/`. You don't need to touch any components to update it.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, headline, intro, About story, working principles, availability line, personal chapter |
| `experience.ts` | Roles (dates, responsibilities, contributions, tools) and leadership positions |
| `projects.ts` | Project entries and their figure captions |
| `skills.ts` | Evidence sources and skill groups (the traceability matrix) |
| `education.ts` | Degrees, certifications, achievements |
| `work.ts` | The "How I work" process content |
| `beyond.ts` | Interests, pastimes, looking ahead, milestones |
| `social-links.ts` | Email, LinkedIn, GitHub, resume file name |
| `site.ts` | Section list, drawing revision letter and date |

**Personal chapter:** in `profile.ts`, `personalChapter.approved` must be `true` for the 2022 story to appear. It is hidden while it's `false`.

**Resume:** the public PDF is `public/Abhishek_S_Nair_Resume.pdf`, generated from `resume/resume.html`. It has no phone number. To update it, edit the HTML and run `npm run resume`. This needs Microsoft Edge and Windows.

**Portrait:** `public/portrait.jpg`.

## Running locally

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

**Windows Smart App Control note:** Smart App Control on this PC blocks Next.js's native compiler (`@next/swc-win32-x64-msvc`). The project uses the WebAssembly compiler instead, through the `--webpack` flag and the `@next/swc-wasm-nodejs` package. Before building, point Next at it:

```powershell
$env:NEXT_TEST_WASM_DIR = (Resolve-Path node_modules\@next\swc-wasm-nodejs).Path
```

The GitHub Actions build on Linux uses the native compiler and needs none of this.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | The public URL, e.g. `https://username.github.io`. Used for canonical links, Open Graph tags, the sitemap and robots.txt. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Optional | A free [Web3Forms](https://web3forms.com) access key. With it, the contact form delivers messages to your inbox. Without it, the form opens the visitor's mail app with the message pre-filled and says so honestly. It never shows a fake success. |

On GitHub, set these as **repository variables**, not secrets, under Settings → Secrets and variables → Actions → Variables:

- `SITE_URL`
- `WEB3FORMS_KEY`

The Web3Forms key is designed to be public.

## Deployment (GitHub Pages, free)

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. The repo is named `<username>.github.io`, so the site is served at `https://<username>.github.io/`.
2. Under Settings → Pages → Build and deployment, set the source to **GitHub Actions**.
3. Push to `main`, then watch the Actions tab.

## Limitations

- **Free subdomain, not a custom domain.** `username.github.io` belongs to GitHub. You can add a domain you own later under Settings → Pages → Custom domain, plus a DNS record. Buying a domain is a paid step and is not done here.
- **Static hosting only.** There is no server. The contact form relies on Web3Forms (a free tier with monthly limits) or the mailto fallback.
- **Public repo.** GitHub Pages on a free account requires a public repository, so the source is visible. The repo contains no phone number or private documents.
- **Not shown on purpose.** Ball-mill design details (only the resume-level description is published) and anything not verified from source documents.

**Social preview image:** `src/app/opengraph-image.png` (1200x630). Its original generator is kept in `scripts/opengraph-image.tsx.txt`. To regenerate it, temporarily move that file back to `src/app/opengraph-image.tsx`, build, then copy `out/opengraph-image` over the PNG.
