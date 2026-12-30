# Pengpei Zhu · Astronomy

Pengpei's personal academic website for Pengpei Zhu (朱芃佩), with research, publications, interactive astronomy labs, talks and posters, astrophotographs, philosophy essays, a downloadable CV, and contact information.

This website includes **20 publications and preprints**, matched to the existing SciX search. Visit the site at **[pengpeizhu.com](https://pengpeizhu.com/)**. The source is in the public [PengpeiZhu/pengpei-astro-website repository](https://github.com/PengpeiZhu/pengpei-astro-website). Feature and maintenance history is recorded in [UPDATES.md](UPDATES.md).

## Edit the website text

Open [SITE-TEXT.md](SITE-TEXT.md) on GitHub and click the pencil icon. Edit the text under the relevant heading. Use ordinary Markdown for links, bold text and paragraphs. Keep the section labels in place and commit to `main` to publish automatically. Clear the Job search badge text to hide the badge.

The [Simplified Chinese](SITE-TEXT.zh-Hans.md) and [Traditional Chinese](SITE-TEXT.zh-Hant.md) files follow the same headings. Interface labels and translated photo captions live in [lib/site-labels.json](lib/site-labels.json).

The table below points to the files for publication records, talks and photo captions.

## Review locally

For a fresh clone, install Node.js 24, then run `npm ci` and `npm run build` to create `out/`. Built files and dependencies are intentionally excluded from Git.

The accompanying local review ZIP includes a built copy in `out/`. On macOS, **double-click `Preview.command`** to open that copy in your browser. Keep its terminal window open while reviewing; press Ctrl+C to stop. This uses Python 3 and does not install anything.

Alternatively, with Node.js 24 installed, run:

```sh
npm run preview
```

Open the address printed in the terminal, normally **http://127.0.0.1:4173/**. Stop the preview with Ctrl+C. This previews the actual static files intended for hosting, including both full interactive labs. Do not open `out/index.html` directly using `file://`: browser restrictions would prevent lab previews from loading.

For changes or a clean checkout:

```sh
npm ci
npm run check
npm run typecheck
npm run dev
```

The development address is **http://127.0.0.1:3100/**. Build a new review copy with:

```sh
npm run build
npm run preview
```

## What is included

| File or folder | Purpose |
| --- | --- |
| `SITE-TEXT.md` | Editable homepage text, including the biography, research descriptions, figure captions and job-search badge |
| `app/page.tsx` | Formats the Markdown when building the website |
| `app/home.tsx` | Homepage layout, navigation and controls |
| `app/layout.tsx` | Page title, description and image used when sharing links |
| `app/globals.css` | San Marco colours, typography, responsive layout and progress bars |
| `app/interactive-projects.tsx` | Left-hand lab selector and full-page links |
| `app/lab-preview.tsx` | Limited previews using the original lab scripts in isolated frames |
| `lib/publications.json` | The 20 records, individual BibTeX citations and SciX order |
| `lib/coauthors.json` | Paper-by-paper affiliations, institute names and city locations for the [co-author map](https://pengpeizhu.com/#coauthor-map) |
| `lib/publication-source.json` | SciX query and last verification date |
| `lib/presentations.ts` | Talk and poster titles, events, dates and preview sizes |
| `lib/philosophy.ts` | Essay titles, dates, model versions and page counts |
| `content/philosophy/<slug>/` | English, Simplified Chinese and Traditional Chinese Markdown bodies |
| `public/philosophy/` | Original essay PDFs and first-page previews |
| `lib/photography.json` | Gallery captions, image dimensions and dates |
| `public/talks/` | Presentation PDFs and first-page previews, named by presentation ID |
| `public/` | Photographs, logos, science figure, CV, bibliography and lab HTML files |
| `docs/scix-matches.json` | One-to-one match between all 20 website records and SciX |
| `docs/assets-sha256.json` | Checksums for the reviewed asset set |
| `AGENTS.md` | Maintenance instructions and established content/design decisions |
| `UPDATES.md` | Dated feature and maintenance history |
| `.github/workflows/pages.yml` | GitHub Pages workflow that publishes on pushes to `main` |

The website is exported as ordinary HTML, CSS and JavaScript using Next.js. It requires no application server, database, ChatGPT account, Sites credentials, or API keys. All assets needed to display the site are included. Publication searches, institutional profiles and source-paper links lead to their respective external websites.

## Publications

The count and year menu are derived from the data. The newest entry is the [mass fundamental plane preprint](https://arxiv.org/abs/2612.02587), added to the SciX search by its arXiv identifier. The All filter follows the order returned by SciX. Selected retains the existing editorial selection.

After editing publication data, run `npm run bibliography` to regenerate the downloadable BibTeX file. Update the dated SciX match and affected checksum when intentionally changing the verified list. `npm run check` detects duplicate records, mismatched membership, stale bibliography downloads and changed assets.

For each new paper, use the affiliation numbers on the journal or arXiv byline to assign every co-author to all of their listed institutes in `lib/coauthors.json`. Reuse the same author spelling across papers. Each paper carries its own source link, so a change of institution stays tied to the correct publication. The map places institutes at city coordinates and groups nearby markers according to the zoom level.

Each institute and city keeps its original `name` and both Chinese labels under `translations` (`zh-Hans` and `zh-Hant`). Use the institution’s own Chinese name when available. Map search accepts all three spellings on each language page.

The downloadable CV is the owner's **three-page PDF compiled from Overleaf on 30 December 2026**, with 21 papers. The supplied document is preserved unchanged, served at the stable `Pengpei-Zhu-CV.pdf` download path.

## Philosophy blogs

Use the same `series` in `lib/philosophy.ts` to group editions in the left column. Level-two headings populate the contents list. The right column links to other essays and the localized homepage. On narrow screens both columns open from the sticky menu bar.

Read aloud uses the browser’s speech synthesis with the page language. Playback includes the diagram text and skips reference numbers and the final bibliography. Available voices depend on the device and browser. EB Garamond and its licence are in `public/fonts/`. Chinese characters use the reader’s system serif fonts.

Each essay uses a stable slug and opens in a new tab. Keep the section order aligned in `en.md`, `zh-Hans.md` and `zh-Hant.md` so the language menu can preserve the current section. The article header supplies the title and subtitle. Add translations of listing text in `lib/site-labels.json`. Use the slug for the PDF and preview filenames and record the hashes in `docs/assets-sha256.json`. The December article renders its Na I D diagram from the supplied labels. The external Stanford reading uses the publisher’s links.

## GitHub Pages

Push changes to `main` or merge a pull request into `main` to publish an update. GitHub Actions checks the content and types, verifies the static export, and publishes the build to GitHub Pages. Check the run under **Actions → Publish website to GitHub Pages**. To redeploy on demand, choose **Run workflow** and select `main`.

**Settings → Pages → Source** is configured as **GitHub Actions**, with `pengpeizhu.com` as the custom domain. Cloudflare DNS points that domain to GitHub Pages. The workflow reads the Pages URL and configures the public asset prefix and sharing metadata. The custom domain serves the site at `/`.

To preview a build with the production domain in sharing metadata:

```sh
NEXT_PUBLIC_BASE_PATH='' NEXT_PUBLIC_SITE_URL=https://pengpeizhu.com npm run build
npm run preview
```

The preview server reads the build's base path and prints the matching local address. Optional `.env.local` settings can be based on `.env.example` and are ignored by Git. Set `NEXT_PUBLIC_SITE_URL` to the origin and `NEXT_PUBLIC_BASE_PATH` to the project path when testing a prefixed deployment.

The workflow follows [GitHub's custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Next.js static export support](https://nextjs.org/docs/app/guides/static-exports). See [UPDATES.md](UPDATES.md) for publication and validation records.

## Preserved placeholders and credits

The metallicity explorer is a placeholder. UVJ + SED and Sandage SFH are fully included. The Visitors section loads the owner's MapMyVisitors embed. See [ASSET-SOURCES.md](ASSET-SOURCES.md) for provenance and [RIGHTS.md](RIGHTS.md) for attribution and reuse notes.
