---
version: alpha
name: junspine-profile
description: Calm editorial monograph for Junseok Bae, MD. Warm ivory and stone reading surfaces, deep navy chrome, one muted gold accent. Tokens live only on :root in src/styles/profile.css. English / is the default; Korean /ko/ is the optional translation.
source: main at 8106fd0 (PR #9)
stylesheet: src/styles/profile.css
layouts:
  - src/layouts/ProfileLayout.astro
  - src/layouts/TopicLayout.astro
pages:
  - src/components/profile/ProfilePage.astro
  - src/components/profile/TopicPage.astro
---

# Design System: junspine.com

This file documents the live profile and topic surfaces. Every hex, font stack, spacing token, and layout rule below is taken from `src/styles/profile.css` and the layouts/components listed above. Do not invent tokens.

Public profile and topic pages import `src/styles/profile.css` only. `src/styles/globals.css` belongs to leftover starter routes and is not the profile design system.

## 1. Visual Theme & Atmosphere

Hallmark genre is **editorial**. The critique in the stylesheet is: calm spine-neurosurgeon monograph; ivory and navy surfaces, one gold accent, no looping chrome.

- **Mood:** quiet academic monograph, not a clinic landing page or SaaS dashboard.
- **Density:** readable editorial measure (`--measure: 42rem`) inside a `1120px` page (`--max`).
- **Surfaces:** ivory canvas, stone alternate bands, paper for award image wells, navy header/hero/footer, navy-2 for affiliations and the publications band.
- **Accent:** one muted gold. Gold on light is `--gold`; gold on navy is `--gold-on-dark`. Hairlines on navy use `--gold-line`.
- **Chrome:** sticky navy header, sentence-case labels, static affiliation list, hairline rules. No marquee, no glow, no count-up, no decorative pulse.
- **Photography:** one studio portrait in the hero (`/images/profile.webp` with `/images/profile.jpg` fallback). Award gallery shows trophies and certificates only.
- **Floor 12:** headline, lead sentence, and ORCID/PubMed actions sit in the 1280×800 first screen.
- **Floor 13 waiver:** the physician profile keeps verified credentials and one lead paragraph in the hero for readers and AEO.

## 2. Color Palette & Roles

All colors are `:root` tokens. Use the custom properties; do not add literal hex in components.

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#1a2332` | Body text on ivory/stone/paper |
| `--ink-secondary` | `#3a4656` | Secondary prose (`.philosophy`) |
| `--muted` | `#4f5b68` | Captions, citation meta, disclaimer |
| `--ivory` | `#f6f3ec` | Page canvas, `.section-ivory`, FAQ intro, current language chip |
| `--stone` | `#ece6db` | Alternate section band (`.section-stone`) |
| `--paper` | `#fbf9f4` | Award image well |
| `--line` | `#d5cec0` | Hairline rules on light surfaces |
| `--navy` | `#0c1624` | Header, hero, topic hero, footer, current-language text |
| `--navy-2` | `#132033` | Affiliations strip, `.section-ink` |
| `--navy-ink` | `#f3eee4` | Primary text and links on navy |
| `--navy-secondary` | `#d5dde8` | Nav, hero lead, affiliations text |
| `--navy-muted` | `#b7c2d0` | Brand role, hero alt, impact labels, footer, breadcrumbs |
| `--gold` | `#6f5224` | Accent on light: fact labels, tab index, timeline years, topic-link hover |
| `--gold-on-dark` | `#d4bc8e` | Accent on navy: kicker, identity, affiliations label, breadcrumb slash, ink-section links |
| `--gold-line` | `#c4a574` | Gold hairline mixed into navy borders |
| `--white` | `#ffffff` | Skip-link surface; 4% mix on editorial-row hover |
| `--focus` | `#6f5224` | Focus ring on light |
| `--focus-on-dark` | `#d4bc8e` | Focus ring on header, hero, topic hero, ink section, footer |

Derived mixes already in the stylesheet (keep these recipes):

- Header and impact-strip rules: `color-mix(in srgb, var(--gold-line) 28%, transparent)`
- Role-pill rules: `color-mix(in srgb, var(--gold-line) 40%, transparent)`
- Affiliations bottom rule: `color-mix(in srgb, var(--gold-line) 20%, transparent)`
- Language-switch border: `color-mix(in srgb, var(--navy-secondary) 28%, transparent)`
- Editorial-row rule: `color-mix(in srgb, var(--navy-ink) 16%, transparent)`
- Editorial-row hover: `color-mix(in srgb, var(--white) 4%, transparent)`

Section rhythm on the profile: navy hero → navy-2 affiliations → ivory `#who` → stone `#specialties` → ivory `#career` → navy-2 `#publications` → ivory `#faq` → navy footer.

## 3. Typography Rules

### Font stacks

English (`html` default):

- `--serif`: `"Fraunces", "Noto Serif KR", Georgia, serif`
- `--sans`: `"Plus Jakarta Sans", "Noto Sans KR", sans-serif`

Korean (`html[lang="ko"]` overrides the same tokens):

- `--serif`: `"Noto Serif KR", "Noto Sans KR", serif`
- `--sans`: `"Noto Sans KR", sans-serif`

Google Fonts loaded by `ProfileLayout.astro` and `TopicLayout.astro`:

`Fraunces` opsz/wght `9..144,500` and `9..144,600`; `Noto Sans KR` `400;500;700`; `Noto Serif KR` `500;600;700`; `Plus Jakarta Sans` `400;500;600;700`; `display=swap`.

### Hierarchy (English)

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Body | `--sans` | `1.0625rem` | inherited | `1.65` | inherited |
| `h1`–`h4` | `--serif` | see below | `600` | `1.15` | `-0.03em` |
| Profile `h1` | `--serif` | `clamp(2.25rem, 4.4vw, 3.5rem)` | `600` | `1.15` | `-0.03em` |
| Topic `h1` | `--serif` | `clamp(2rem, 4.4vw, 3.25rem)` | `600` | `1.15` | `-0.03em` |
| Section `h2` | `--serif` | `clamp(1.75rem, 3.2vw, 2.5rem)` | `600` | `1.15` | `-0.03em` |
| Explorer `h3` | `--serif` | `1.75rem` | `600` | `1.15` | `-0.03em` |
| Topic `h3` | `--serif` | `1.375rem` | `600` | `1.15` | `-0.03em` |
| Citation `h4` | `--serif` | `1.125rem` | `600` | `1.3` | `-0.03em` |
| Brand name | `--serif` | `1.125rem` | inherited | `1.2` | `-0.02em` |
| Brand role | `--sans` | `0.8125rem` | inherited | inherited | `0` |
| Hero kicker | `--sans` | `0.9375rem` | inherited | inherited | `0` |
| Hero identity | `--serif` | `clamp(1.125rem, 2vw, 1.375rem)` | `500` | `1.35` | `-0.02em` |
| Nav link | `--sans` | `0.9375rem` | inherited | inherited | inherited |
| Language chip | `--sans` | `0.8125rem` | inherited | inherited | inherited |
| Impact value | `--serif` | `clamp(1.75rem, 3vw, 2.5rem)` | inherited | `1` | inherited; `tabular-nums` |
| Impact label | `--sans` | `0.875rem` | inherited | inherited | inherited |
| Fact `dt` | `--sans` | `0.875rem` | inherited | inherited | `0` |
| FAQ summary | `--serif` | `1.25rem` | inherited | `1.35` | inherited |
| Award caption title | `--serif` | `1.125rem` | `600` | `1.3` | `-0.02em` |

`h1` uses `text-wrap: balance`. Headings use `overflow-wrap: break-word`. Kickers, brand role, and fact labels keep `letter-spacing: 0` and sentence case.

### Korean CJK

On `html[lang="ko"]`:

- `word-break: keep-all`
- `overflow-wrap: anywhere`
- Body: `line-height: 1.7`, `letter-spacing: 0`, `font-family: var(--sans)`
- Headings and display numerals (`h1`–`h4`, `.brand-name`, `.hero-identity`, `.faq-item summary`, `.citation-rows h4`, `.honor-figure figcaption strong`, `.impact-item strong`, `.timeline span`, `.editorial-rows span`, `.panel-index`, `.tab span`): Noto Serif KR, `font-weight: 700`, `letter-spacing: -0.02em`, `font-style: normal`
- `h1`–`h3`: `line-height: 1.35`, `text-wrap: balance`
- `em`, `i`, `cite`: `font-style: normal`

Korean pages set `lang="ko"` from copy (`htmlLang`). Do not italicize Korean, do not apply Latin tracking habits, and do not break Hangul mid-word.

## 4. Component Stylings

Profile markup lives in `ProfilePage.astro`. Topic markup lives in `TopicPage.astro`. Shared chrome: skip link, sticky header, language switch, footer.

### Skip link (`.skip-link`)

Off-canvas until focus: `transform: translateY(-160%)`. On `:focus` / `:focus-visible`, `translateY(0)`. Surface `--white` on `--ink`. Target `#main`. Copy: “Skip to content” / “본문으로 건너뛰기”.

### Header (`.site-header`)

Sticky, `z-index: 30`, `--navy`, gold-line bottom mix. Inner row min-height `--header-h` (`64px`), padding `var(--space-3) 0`. Brand is undecorated `--navy-ink`. Nav links `--navy-secondary`, hover `--navy-ink`. Language switch is a 1px bordered pair; current locale (`aria-current="true"`) fills `--ivory` with `--navy` text. Profile nav: Profile / Specialties / Career / Publications / FAQ (Korean equivalents on `/ko/`). Topic nav is a single home link.

### Hero (`.hero`, `.topic-hero`)

Navy field, `--navy-ink` text. Profile hero grid: copy + portrait. Kicker is sentence case, `--gold-on-dark`, `0.9375rem`, tracking `0`. Profile `h1` is the roman name (`Junseok Bae, MD` / `배준석`) with **no** italic `<em>`. Identity line is serif gold-on-dark. Credentials are a vertical `.role-pills` list with gold-line rules, not chips. Profile links (ORCID, PubMed, Google Scholar) are underlined `--navy-ink`, hover `--gold-on-dark`. Portrait: `width: min(100%, 320px)`, `aspect-ratio: 2 / 3`, `object-fit: cover`, `object-position: center top`. Impact strip: 2 columns, 4 columns from `900px`; values are static tabular serif figures (72 / 5 / 16 / 2022).

Topic hero padding: `var(--space-10) 0 var(--space-12)`. Breadcrumb uses `/` separators in `--gold-on-dark`. Topic kicker is the sentence-case `eyebrow` string from copy.

### Affiliations (`.affiliations`)

Static wrapping list on `--navy-2`. Label “Affiliations and journals” / “소속 및 학술지”. Every name stays visible. The data key is still `editorial.marquee`; the UI is **not** a looping ticker.

### Sections, facts, explorer

`.section` padding `var(--space-16) 0` (`64px`). Summaries and `.prose p` cap at `--measure`. Fact index: gold `dt`, hairline `border-top`. Specialty explorer: numbered tabs (`01`–`04`) with gold serif indices; active tab `--navy` and `font-weight: 600`. Without JS, all panels remain visible. `/js/profile.js` adds `.is-enhanced` and toggles `.is-active`. Topic index and related links hover to `--gold`.

### Career, awards, publications

Career grid sticks the summary from `900px` at `top: calc(var(--header-h) + var(--space-6))`. Timeline is a 1px `--line` rail with gold serif years.

Award gallery (`.honors-gallery`): three figures, one column by default, **three columns from `900px`**. Images: `/images/parviz-kambin-award-2022.webp`, `/images/endoscopic-5000-cases-trophy.webp`, `/images/wsc-best-paper-award-2026.webp`. Each is `1152×864`, `aspect-ratio: 4 / 3`, `object-fit: cover`, paper well, hairline top and bottom. Captions sit under the image. Award visuals are trophies and certificates only.

Publications band (`.section-ink`): editorial rows `72px` year column + title/meta. Year is gold-on-dark serif tabular. Row hover is a 4% white mix. Links `--gold-on-dark`, hover `--navy-ink`.

### FAQ and footer

FAQ layout splits from `900px`. Intro is sticky. Spine illustration (`/images/spine-illustration.webp` / `.png`) is square, `mix-blend-mode: multiply`, `width: min(68%, 240px)` then `min(100%, 280px)` from `900px`. `details.faq-item` summaries hide the native marker and use `+` / `–`. Footer is navy, `--navy-muted` text, `--navy-ink` links, hover `--gold-on-dark`. Footer always links `llms.txt`.

### Radius, borders, elevation

Single radius token: `--radius: 8px` (language switch). Depth is surface change plus 1px hairlines. The stylesheet defines no `box-shadow`.

### Interaction states

Links transition `color`, `background-color`, and `border-color` at `--duration` / `--ease`. Tabs transition `color` and `border-color`. Editorial rows transition `background-color`. Hover changes color or surface only.

## 5. Layout Principles & 4px Grid

### Spacing tokens (`:root`)

| Token | Value |
|---|---|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--space-10` | `40px` |
| `--space-12` | `48px` |
| `--space-16` | `64px` |
| `--space-20` | `80px` |
| `--header-h` | `64px` |
| `--radius` | `8px` |
| `--max` | `1120px` |
| `--measure` | `42rem` |

Base unit is **4px**. New spacing must use these tokens.

### Page frame

`.header-inner`, `.page-inner`, `.footer-inner`: `width: min(var(--max), calc(100% - var(--space-8)))`, `margin-inline: auto`.

`html` and `body` set `overflow-x: clip`.

### Grids and breakpoints

Default: single column stacks with token gaps.

`@media (min-width: 900px)`:

- `.hero-grid`, `.about-grid`, `.career-grid`, `.explorer`, `.topic-split`: `minmax(0, 1.05fr) minmax(280px, 0.95fr)`
- `.impact-strip`: 4 columns
- `.honors-gallery`: 3 columns
- `.faq-layout`: `minmax(240px, 0.82fr) minmax(0, 1.18fr)`
- Career summary and FAQ intro: `position: sticky`

`@media (max-width: 720px)`:

- Tighter header/hero padding
- Portrait `min(100%, 240px)`, centered
- `.section` padding `var(--space-12) 0` (`48px`)

Topic copy and lists cap at `46rem`. FAQ intro measure is `36rem`.

### Routes

English `/` is the default profile. Korean `/ko/` is the optional translation. Eight bilingual specialty pages:

| English | Korean |
|---|---|
| `/endoscopic-cervical-spine-surgery/` | `/ko/endoscopic-cervical-spine-surgery/` |
| `/endoscopic-thoracic-spine-surgery/` | `/ko/endoscopic-thoracic-spine-surgery/` |
| `/endoscopic-lumbar-spine-surgery/` | `/ko/endoscopic-lumbar-spine-surgery/` |
| `/adult-spinal-deformity-surgery/` | `/ko/adult-spinal-deformity-surgery/` |

Trailing slashes are required (`astro.config.mjs`). Canonical host is `https://junspine.com`.

## 6. Motion & Accessibility ("The Floor")

Motion tokens: `--ease: cubic-bezier(0.22, 1, 0.36, 1)`, `--duration: 160ms`.

Allowed motion: short color/surface hover; skip-link reveal; native smooth scroll (`html { scroll-behavior: smooth }`).

Required floor:

- Tokens on `:root` only
- 4px spacing grid
- `overflow-x: clip` on `html` and `body`
- Instant `:focus-visible`: `outline: 2px solid var(--focus); outline-offset: 3px`
- Dark surfaces switch the ring to `--focus-on-dark`
- `@media (prefers-reduced-motion: reduce)`: `scroll-behavior: auto`; transitions and animations collapse to `0.01ms`; `animation-iteration-count: 1`
- Keyboard skip link to `#main`
- Language current state via `aria-current="true"`
- Explorer tabs expose `role="tablist"` / `tab` / `tabpanel` and `aria-selected`
- Portrait, award, and illustration images carry locale-specific `alt` text
- Award images `loading="lazy"` `decoding="async"`

Forbidden motion and decoration: `transition: all`; layout-property animation; looping marquee; ticker; count-up; pointer-follow glow; scroll-reveal; `animate-pulse`; `animate-ping`.

## 7. Hard Site Invariants

These are content and infrastructure rules. Visual work must leave them intact.

### Language

- `/` English default
- `/ko/` Korean optional translation
- Eight bilingual specialty topic pages listed above
- Reciprocal language switch on every profile and topic page

### AEO / SEO (preserve)

- JSON-LD on profile and topic layouts
- Five Springer `Book` nodes: Ligament Reconstruction for Spine (2026); Transforaminal Endoscopy for Lumbar Spine (2023); Endoscopic Procedures on the Spine, 2nd ed. (2023); Laser Spine Surgery (2021); Minimally Invasive Thoracic Spine Surgery (2020)
- Six `sameAs` URLs:
  1. `https://orcid.org/0000-0003-0042-7242`
  2. `https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko`
  3. `https://www.linkedin.com/in/junseok-bae-23aa7331/`
  4. `https://cheongdam.wooridul.co.kr/about/doctors?id=2`
  5. `https://www.youtube.com/@JunSpine`
  6. `https://blog.naver.com/junspine365`
- `<link rel="canonical">` plus `hreflang="en"`, `hreflang="ko"`, `hreflang="x-default"` (English URL)
- `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`

### Official titles and Korean copy

Use these titles exactly:

| English | Korean |
|---|---|
| Honorary President (2023–) | 명예원장 (2023–) |
| Former President (2017–2023) | 병원장 / 전 병원장 (2017–2023) |
| Co-Director of Wooridul MISS Fellowship Program | 국제팰로우십 공동디렉터 |
| Executive Editor, Neurospine | Neurospine **편집위원** |
| Associate Editor, European Spine Journal | European Spine Journal **부편집위원** |

Korean professional name is always **배준석 원장**.

Never write: `연구소장`; `Research Center Director`; `원장님`; subject honorifics `~하십니다` or `~계십니다`; Neurospine `편집장`; European Spine Journal `부편집장`.

### Award gallery

Keep the three-item gallery and files `parviz-kambin-award-2022.webp`, `endoscopic-5000-cases-trophy.webp`, `wsc-best-paper-award-2026.webp`. Desktop 3 columns, mobile 1 column. Award images show objects (trophy, certificate, card), never a face photo.

## 8. Do's and Don'ts

### Do

- Read color, type, space, radius, measure, and motion from `:root` tokens in `src/styles/profile.css`.
- Keep English `/` as default and Korean `/ko/` as the translation, including the eight topic URLs.
- Keep JSON-LD, five Springer Book nodes, six `sameAs` URLs, canonical, hreflang, `llms.txt`, `robots.txt`, and `sitemap.xml`.
- Keep official titles and the Korean forms 명예원장, 병원장, 국제팰로우십 공동디렉터, 편집위원, 부편집위원, 배준석 원장.
- Keep the three award images, 3-col desktop / 1-col mobile gallery, and object-only award visuals.
- Keep sentence-case kickers with `letter-spacing: 0`.
- Keep the roman `h1` free of italic `<em>`.
- Keep the affiliations strip static and complete.
- Keep Korean `word-break: keep-all` and `font-style: normal`.
- Keep `:focus-visible`, `overflow-x: clip`, and `prefers-reduced-motion` fallbacks.
- Limit hover motion to color and surface at `160ms`.
- Fit hero headline, lead, and ORCID/PubMed actions in the 1280×800 first screen.

### Don't

- Invent tokens, hex values, font stacks, or spacing steps.
- Style profile or topic pages from `src/styles/globals.css`.
- Use `transition: all`, looping marquees, count-up, glow, or pulse/ping animation.
- Set uppercase tracked eyebrows.
- Put italic `<em>` inside `h1`.
- Italicize Korean or any `em` / `i` / `cite` on `html[lang="ko"]`.
- Break Hangul with `word-break` other than `keep-all`.
- Mention 연구소장 or Research Center Director.
- Use 원장님, ~하십니다, or ~계십니다 for Dr. Bae.
- Translate Neurospine Executive Editor as 편집장 or European Spine Journal Associate Editor as 부편집장.
- Replace award object photos with face photos, drop a gallery item, or change the 3-col / 1-col gallery.
- Remove or rewrite AEO/SEO files and tags while doing visual work.
