# Sources and assets

Prepared from the owner's existing academic website on 12 November 2026. Scientific content, images and existing interactions are preserved while the build is adapted for GitHub Pages.

## Academic content

- Biography, education and presentations: the owner's CV and cover-letter context used for the original website. Those private source documents and chat transcripts are not packaged.
- Recompiled the owner’s Overleaf CV and downloaded `PengpeiZhu_Europass_CV.pdf` on 30 December 2026. The three-page CV is served unchanged at `public/Pengpei-Zhu-CV.pdf`. Its SHA-256 is `ce3956b1760c8d10def290eacf4d787809e033b3a64b34fafa1ca154f4d6f3a4`.
- Institutional profile: https://cosmicdawn.dk/staff/pengpei-zhu/
- ORCID: https://orcid.org/0000-0002-6768-8335
- Publications: all 19 results from the existing SciX query, checked on 12 November 2026. Exact query: `lib/publication-source.json`; individual matching records: `docs/scix-matches.json`.
- Added metadata and full author lists: https://arxiv.org/abs/2610.19146 and https://arxiv.org/abs/2610.27101. Both are preprints in the verified SciX results. Other bibliography metadata retains the existing CV entries.
- Outflow research additions from the owner on 17 November 2026: `phd1_gas_recycling_schematic.png` and `rs_outflow_vesc_vout.pdf`, served under `public/research/` with their supplied bytes. The velocity plot also has a PNG preview rendered from the full PDF page.
- SQuIGGLE Figure 3: Zhu et al. (2025), *ApJ*, 981, 60, doi:10.3847/1538-4357/adaf1c. The web figure is the original vector image from [the author's paper](https://arxiv.org/html/2501.16459v1#S3.F3), distributed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). The page links to [the SciX record](https://scixplorer.org/abs/2025ApJ...981...60Z/abstract).

## Philosophy blogs

- The owner supplied both versions of *Astronomy After the Agent*. The September 2026 text (GPT 5.6) was transcribed from its bilingual PDF. The December revision (GPT 6.3) uses the supplied bilingual Markdown and its 21 references. The HTML diagram represents the same dependencies as the original in section 7.4.
- The Chinese text of *Nietzsche and Emerson on the Past* comes from the owner’s one-page PDF, 尼采和艾默生对于“过去”的看法. The English translation was made for the website. The Traditional Chinese texts use a script conversion of the Simplified Chinese.
- All three PDFs retain their original bytes. Each adjacent JPEG shows the first page.
- Christopher Menzel’s [Possible Worlds](https://plato.stanford.edu/entries/possible-worlds/) is external reading. The title and [members’ PDF](https://leibniz.stanford.edu/friends/preview/possible-worlds/) link to the publisher under the [SEP terms of use](https://plato.stanford.edu/info.html). The typographic cover is part of this site’s design.

## Branding and design

- Blog typography uses the Latin and Latin Extended variable fonts from [EB Garamond via Fontsource 6.0.1](https://www.npmjs.com/package/@fontsource-variable/eb-garamond/v/6.0.1). The four upright and italic WOFF2 files are unchanged. The stylesheet uses relative URLs. Copyright 2017 The EB Garamond Project Authors, [SIL Open Font License 1.1](public/fonts/OFL.txt).
- The owner selected design A on 30 December 2026. This square seal reads 朱芃佩, with 朱 on the right and 芃 above 佩 on the left. Its original vector paths draw on the Shuowen forms of [朱](https://www.shuowen.org/view/3546), [芃](https://www.shuowen.org/view/519) and [佩](https://www.shuowen.org/view/4936). The header (`public/branding/zhu-seal.svg`) and favicon (`public/favicon.svg`) use the same artwork, with cream lettering on terracotta. The 96 × 96 PNG favicon is rendered from this SVG.
- The earlier surname mark is archived at `docs/zhu-surname-seal.svg`. It was adapted from [朱-seal.svg](https://commons.wikimedia.org/wiki/File:%E6%9C%B1-seal.svg), a documented Shuowen small-seal form. Original vector by Tradittore (26 August 2023), based on character reference S04109. Wikimedia Commons marks the ancient-script outline public domain. The original vector is retained in `docs/zhu-seal-source.svg`. Only colour, margins and a terracotta seal background were added; the glyph geometry is preserved. The form was also checked against [Taiwan Ministry of Education, 朱](https://dict.variants.moe.edu.tw/dictView.jsp?ID=20676).

- DTU logo: https://media.adm.dtu.dk/designguide/DTU_Design_Guide_Pro_User/DTU_Design_Guide_Logo/Corporate_Red/Corp_Red_RGB/Corp_Red_RGB.png
- DAWN logo: https://cosmicdawn.dk/wp-content/uploads/2020/11/DAWNlogo_1625x375.png
- Transparent source assets retain their proportions and are presented in white with CSS, with a thin border/divider over the Milky Way.
- The owner's San Marco palette draws on Fra Angelico's paintings in Florence. The selected values are in `app/globals.css`, and the opening section credits the artist. [Museo di San Marco](https://museitoscana.cultura.gov.it/luoghi_della_cultura/museo_di_san_marco/)
- Page/index/progress inspiration: https://www.carlsbergfondet.dk/en/applicant/conferences/
- Research, presentations and photography organization references: https://jiaxuanli.me/research/ , https://jiaxuanli.me/talks/ , https://jiaxuanli.me/miscellany/photography/ . Only the owner's content/photos are included.

## Photographs

The owner supplied the current profile portrait on 17 November 2026. Its web copy at `public/portrait-pengpei-zhu.jpg` preserves the framing, decoded pixels and Display P3 colour profile.

The owner supplied the annotated archery photo on 17 November 2026. Its web copy at `public/archery-lagrange-points.jpg` preserves the framing, decoded pixels, sRGB profile and labels.

The astrophotographs are by Pengpei Zhu. On 16 November 2026, the gallery was expanded to include all 30 JPEGs with nonempty Finder comments in the owner's Astrophotos folder, alongside two earlier photographs. On 17 November, the owner removed “Twilight above the ridge” and supplied the caption “Center of the Milky Way at La Palma” and the month August 2025 for the earlier Milky Way photograph. The gallery now contains 31 images. Other capture dates come from EXIF DateTimeOriginal where available.

New web copies were made with lossless JPEG optimisation. Decoded pixels, colour profiles, framing and visible watermarks were preserved. EXIF (including GPS), XMP, IPTC and other JPEG comments were excluded. Captions and alternative descriptions are in `lib/photography.json`; reviewed file hashes are in `docs/assets-sha256.json`. The hero is the separately selected Milky Way image originally named `841891B8-CDB1-4740-BF61-4A57336F96B3_1_102_a.jpeg`.

Official names used in captions were checked with the [Royal House of Denmark](https://www.kongehuset.dk/en/palaces-and-the-royal-yacht/the-hermitage-palace/), the [Observatories of the Canary Islands](https://ocan.iac.es/), the [Cherenkov Telescope Array Observatory](https://www.ctao.org/emission-to-discovery/array-sites/ctao-north/) and [NASA’s Center for Near-Earth Object Studies](https://cneos.jpl.nasa.gov/news/news181a.html).

## Presentations

The owner supplied four slide decks and two posters on 17 November 2026. The PDF files in `public/talks/` preserve the supplied bytes. Their JPEG previews show the first page. The author’s slide covers supply the talk dates. The May 2024 poster title matches the conference programme. The dates and location were checked against the [Amsterdam University of Applied Sciences conference record](https://research.hva.nl/p/en/activities/nederlandse-astronomen-conferentie-2024) and [KU Leuven’s presentation record](https://fys.kuleuven.be/ster/research-projects/superstars-3d/superstars3d-talks-posters).

## Interactive scientific pages

- `public/interactive/uvj-sed-lab.html`: owner's UVJ + SED Lab. Scientific basis: Suess, Kriek, Price & Barro (2021), ApJ 915, 87, https://doi.org/10.3847/1538-4357/abf1e4 . Source figures, filter definitions and photometry conventions are credited inside the lab.
- `public/interactive/sandage-sfh.html`: owner's Sandage SFH lab. Uses the Sandage `t exp(−t²/2τ²)` form and embedded Planck18 age table. Original scientific assumptions, limits, provenance and sources are retained inside the page.
- Both standalone files preserve their embedded data and scripts. No remote script or data download is needed for the labs. Checksums are in `docs/assets-sha256.json`.
- Metallicity remains a placeholder.
- The owner supplied the current MapMyVisitors embed on 17 November 2026. The sandboxed `public/visitor-map.html` loads the script over HTTPS with the supplied widget key, colour and width. [MapMyVisitors](https://mapmyvisitors.com/)

## Co-author map

The institute and author associations in `lib/coauthors.json` come from the numbered affiliations on the individual paper bylines. The record for each paper links to its journal article or versioned arXiv abstract. A shared city can contain several separately named institutes. The UWA node in Perth represents the multi-site centre ASTRO 3D on the relevant byline.

The self-hosted basemap in `public/maps/world.svg` uses the public-domain Natural Earth 1:110m land and international land boundary datasets in an equirectangular projection. [Natural Earth land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) · [Administrative boundaries](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-boundary-lines/) · [Terms of use](https://www.naturalearthdata.com/about/terms-of-use/)

Markers use city centres rounded to two decimal degrees. Coordinates are primarily from GeoNames, licensed under CC BY 4.0, with Princeton and Sunspot from the University of North Texas gazetteer and the USGS Geographic Names Information System, respectively. [GeoNames](https://www.geonames.org/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Princeton](https://digital.library.unt.edu/explore/locations/p01224/) · [Sunspot](https://topoquest.com/place/new-mexico/locale/sunspot/936625)

## Build references

- https://nextjs.org/docs/app/guides/static-exports
- https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://github.com/actions/configure-pages

Dependencies and their licences are recorded by the npm lockfile and upstream packages.
