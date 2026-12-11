# TGS Construction — reference inventory and feature map

Last audited: 2026-12-10 (headless Chromium at 1440×900, 768×1024 and 390×844).

Three references, in this order of responsibility:

1. **TGS identity** — `TGS Construction Logo_Light.png` and `TGS Construction Logo_Dark.png` in the repo root (kept untouched; trimmed display copies are in `public/brand/`).
2. **UI, UX and motion** — https://www.havenconstructions.com.au/
3. **Feature and navigation coverage** — https://sobhaconstructions.com/

Legend for the feature map: **Type** = Page · Section (in-page) · Filter · Form · Control · Outbound link · Global UI.
**⚑** = company-specific Sobha destination that needs a TGS equivalent, or must be dropped.

---

## 1. Haven: measured implementation targets

Values were read from computed styles and bounding boxes. A viewport of 1440 has a 15px scrollbar, so the layout width is 1425.

### Grid and type

| Token | 390px | 768px | 1425px | Phase 1 implementation |
| --- | --- | --- | --- | --- |
| Outer gutter (also column gap) | 14px | 25px | 44px | `--gutter: clamp(0.875rem, 0.17rem + 2.9vw, 4rem)` |
| Columns | 12 | 12 | 12 (col + 44px gap) | `.grid` in `src/styles/layout.css` |
| Small text | 14.0px / 1.5 | — | 14.7px / 1.5 | `--fs-small` |
| Body text | 15.8px / 1.5 | — | 17.7px / 1.5 | `--fs-body` |
| h2 | 28.7px / 1.2, −0.04em | — | 47.5px / 1.2, −0.04em | `--fs-h2` |
| Weight | 400 throughout (Suisse Intl Regular) | | | Archivo 400; display headline 500 (see below) |
| Section intro | h2 spans cols 1–8; label under it in cols 1–4; body in cols 6–11 | | | `SectionIntro` |

### Opening viewport

| Element | Haven (1425 / 390) | TGS Phase 1 (1440 / 390) |
| --- | --- | --- |
| Menu pill | fixed, centred, 420×64 at y=27, `#f6f6f6`; shrinks to 320 after scroll (max-width 1.4s expo) | 425×64 at y=25, `--color-surface`; shrinks on scroll |
| Logo | 36px icon, top-left, scrolls away | 152px lockup, top-left, scrolls away (desktop); 104px tile in fixed bar (compact) |
| Right action | "Let's Talk" text link | "Start a project" orange button, ink text |
| Lede | 350px block at right, ~24px above the headline, blue square bullet; hidden below 1024px | 352px max, orange square bullet; hidden below 1024px |
| Headline | Logo wordmark, one line, gutter to gutter, 389px cap height | "Built true." one line, ink fitted gutter to gutter by container units; 256px cap height |
| Meta row | `EST. 1990` / `MELBOURNE` | `TGS CONSTRUCTION` / `PLAN · BUILD · HANDOVER` (no unverified claims) |
| Media top (the fold) | y=852 desktop, 734 tablet, 674 phone | y=852, 735, 674 ✓ |
| Media | 100vh tall, inset one gutter, video | 100svh, inset one gutter, still photograph with portrait crop below 2:3 aspect |
| Compact layout | below ~1024px: icon left, burger right, no pill | same breakpoint (1024px) |

### Motion (observed)

| Behaviour | Haven measurement | TGS Phase 1 | Status |
| --- | --- | --- | --- |
| Load sequence | Brand-colour curtain with the mark (~0.6s) → curtain lifts while the wordmark rises (~0.8s) → header, lede lines and media follow (total ≈ 2s). Captured at 5 fps. | Ink curtain with the dark logo drawn in from the left → curtain lifts (clip-path, 0.9s in-out) → headline rises from a mask → drafting rules draw → header, lede, meta fade up → media wipes up. | **Approximation**: frame-rate sampling cannot give exact easing or timing. |
| Hero scroll | Headline block drifts at ~0.47× scroll and the meta row at ~0.41×. Media scrolls 1:1 over it, and its side inset closes from one gutter to 0 when it reaches the top. | Intro block drifts at 0.45×. Media inset closes in step with progress (`--reveal`). | Matches measured ratios; the two drift rates are merged. |
| Menu open | Pill → brand panel: background 1s `cubic-bezier(.19,1,.22,1)`, rows grid 0.5s `cubic-bezier(.4,0,.2,1)`, rows stagger up, row rules grow from the left, burger turns into a flat X | Same easings. Panel opens via CSS `grid-template-rows`; Motion staggers rows and draws rules; flat X | Stagger interval and offsets are an **approximation** |
| Menu keyboard | Escape does **not** close Haven's menu; no focus management observed | Escape closes and restores focus; focus moves to the first link; arrow/Home/End keys; closes when focus leaves or on an outside press | Intentional improvement |
| Hero → philosophy | Pinned stage, 2.2 viewports long. Frame scales linearly from 0.2 to 1 (offset `start end` → `end end`). Words at 20% and 80% of width, labels at 13% and 86% of height (phone: words above and below, labels vertical). Images swap during the pin. | Same scale curve, positions and track length. One image (no swap). | Image swapping is not implemented (only one licensed detail image). |
| Section text | Fade/rise on entry | `Reveal`: opacity + 32px rise, 1.1s expo, once | **Approximation** (not measured per line) |
| Smooth scrolling | Inertial wheel scrolling appears active (likely a Lenis-style library) | Native `scroll-behavior: smooth` for anchors only | Not replicated: it hijacks scrolling and conflicts with reduced motion |

### Brand decisions taken from the logo

- Ink `#111111`, paper `#FFFFFF`, accent `#FF7F00`, line `#989898` → `src/styles/tokens.css` (with semantic aliases and contrast notes).
- Orange is reserved for the primary action, the headline's full stop, the square bullets (taken from the mark's window squares) and one detail per drawing sheet.
- Drafting gray is used only for rules: hairlines on the cap line and baseline of the headline overshoot into the margins, like the construction lines in the mark.
- Archivo variable (OFL), self-hosted in `src/styles/fonts/`. Swap point for Suisse Intl: `src/styles/fonts.ts`.
- The display headline uses weight 500. Haven's wordmark is a logo with heavy stems, and Archivo 400 at 370px reads too light next to it. All running text stays at 400, as measured.

---

## 2. Sobha audit → TGS feature map

Source root: `https://sobhaconstructions.com/` (abbreviated `S/` below).

### 2.1 Global UI

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G1 | Desktop header: logo + About, Portfolio, Expertise, Projects, Careers (hover dropdowns) + Contact | Global UI | S/ | `SiteHeader` + `MenuNav` (single data source `src/features/navigation/site.ts`) | Haven-style pill menu replaces the dropdowns. Group children as sub-rows or second-level panels when sections ship. | — | 1 ✅ · 3 ✅ groups (fixtures) |
| G2 | Header quick contact: phone (`tel:0091502300202`), email (`mailto:`), and an icon linking to `#` | Outbound link | S/ | Contact rows in the menu panel (`contact` in `site.ts`) | Render only verified values; the `#` icon on Sobha is a dead link — do not copy | Verified phone, email | 2 ✅ (renders when verified) |
| G3 | Mobile hamburger → off-canvas menu with accordion toggles per group and a Close button | Global UI | S/ (390px) | `MenuNav` compact layout | Accordion for grouped children when Phase 3 adds them; Escape/focus behaviour already in place | — | 1 ✅ · 3 ✅ disclosures (fixtures) |
| G4 | Fixed social rail (phone, Instagram, Facebook, LinkedIn, X) | Global UI / Outbound | S/ | Footer social row (not a floating rail) | `rel="noopener"`, new-tab notice | Verified social profile URLs | 4 ✅ fixtures · awaiting verified URLs |
| G5 | Scroll progress / back-to-top button | Control | S/ | Footer "Back to top" | Native anchor to `#main`; respect reduced motion | — | 5 ✅ live |
| G6 | "Enquire Now" modal: Name, Email, Phone (number), Message (required); inline Bootstrap validation ("Looks good!", "Please enter your messsage."); opened from the home SUBMIT button | Form | S/ (modal `#enquire-now`) | `/contact#enquire`, plus a reusable `EnquiryForm` that may open in a dialog | Server Action, labelled fields, client + server validation, error summary, honeypot or captcha, consent line linking to Privacy, success state. Use `type="tel"`, not `number`. | Receiving inbox / CRM endpoint; privacy wording; response-time promise | 2 ✅ |
| G7 | Footer: Company Overview, Careers, Projects, Portfolio, Privacy Policy, Expertise | Global UI | S/ | `SiteFooter` (shares `primaryNav`) | Grows with the nav data | — | 1 ✅ (live items) |
| G8 | Footer outbound: "Explore Sobha Realty" ⚑, "Globalsurf" ⚑ | Outbound link | https://sobharealty.com/ · https://www.globalsurf.ae/ | Drop, or replace with TGS group/partner sites if any | Mark external links | Confirm whether TGS has related entities | — |
| G9 | Footer phone (`tel:+97144238064`) | Outbound link | S/ | Footer contact block | Already wired to `contact` data | Verified phone | 2 ✅ (renders when verified) |

### 2.2 Home page

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | Hero slider: 5 slides with headlines + pagination | Section / Control | S/ | Replaced by the Haven-style single hero | — | TGS hero photography to replace the editorial image | 1 ✅ |
| H2 | Intro "A passion for quality, innovation and people excellence" | Section | S/ | Philosophy intro | — | Verified positioning copy | 1 ✅ (provisional copy) |
| H3 | Legacy teaser ("1976", READ MORE → `company-overview#legacy`) ⚑ | Section | S/ | Home "Our story" teaser → `/about#history` | Only verified dates and milestones | Founding year, milestones | 3 ✅ fixtures · awaiting TGS content |
| H4 | Portfolio carousel (14 slides, prev/next, dots) | Section / Control | S/ | Services teaser → `/services/[discipline]` | Keyboard-operable carousel or static grid | Discipline list, images | 3 ✅ fixtures · awaiting TGS content |
| H5 | "Prominent projects" with **ONGOING / COMPLETED** toggle (`ProjectOngoing()` / `ProjectCompleted()`) + carousel + ALL PROJECTS | Filter / Section | S/ | Featured work section with a status toggle → `/projects` | Toggle implemented as tabs (`role="tablist"`) or links with `?status=` | Project records + photography + status | 2 ✅ |
| H6 | "Business driven by innovation": AI-based site monitoring, BIM ⚑ | Section | S/ | Approach teaser → `/approach#technology` | Only tools TGS actually uses | Technology list | 3 ✅ fixtures · awaiting TGS content |
| H7 | Enquire section (SUBMIT opens the modal) | Form trigger | S/ | Footer CTA → `/contact#enquire` | See G6 | — | 2 ✅ |

### 2.3 About

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | Company overview page | Page | S/company-overview | `/about` | Section intro grid, image | Company overview copy | 3 ✅ fixtures · awaiting TGS content |
| A2 | Our specialisation (Civil, MEP, Infrastructure, Facades, Modular) | Section | S/company-overview | `/about#services` → links to `/services/*` | Cards linking to disciplines | Discipline list | 3 ✅ fixtures · awaiting TGS content |
| A3 | Mission & vision | Section (anchor `#mission-vision`) | S/company-overview#mission-vision | `/about#mission` | Two-column statements | Approved mission and vision | 3 ✅ fixtures · awaiting TGS content |
| A4 | Corporate philosophy | Section (anchor `#corporate-philosophy`) | S/company-overview#corporate-philosophy | `/about#philosophy` (home philosophy expands here) | — | Approved philosophy | 3 ✅ fixtures · awaiting TGS content |
| A5 | Legacy timeline 1976–2022 (year carousel) ⚑ | Section / Control | S/company-overview#legacy | `/about#history` | Accessible timeline (list, not carousel-only) | Verified milestones | 3 ✅ fixtures · awaiting TGS content |
| A6 | Our values (5 values) | Page | S/our-values | `/about#values` (section, not a page) | — | Values copy | 3 ✅ fixtures · awaiting TGS content |
| A7 | Philanthropy: initiatives + YouTube video (`youtube.com/watch?v=kl5OX0VDp-E`) ⚑ | Page / Outbound | S/philanthropy | `/about#community` only if TGS has programmes | Lazy video facade (no autoplay) | Community programmes, media | 4 ✅ fixtures · conditional, awaiting an approved programme |
| A8 | Awards & recognition: award cards, "VIEW GALLERY" opens image files ⚑ | Page / Control | S/awards-recognition | `/recognition` | Accessible lightbox (dialog, focus trap, Escape) | Verified awards, certificates, press | 4 ✅ fixtures · awaiting verified entries |

### 2.4 Portfolio (five disciplines)

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | Portfolio overview | Page | S/portfolio | `/services` | Discipline index | Confirm which disciplines TGS offers ⚑ | 3 ✅ fixtures · awaiting TGS content |
| P2 | Civil ("The role we play", "Our services") | Section (`#Civil`) | S/portfolio#Civil | `/services/civil` (or the TGS equivalent) | Page per discipline, or anchored sections | Scope copy, images | 3 ✅ fixtures · awaiting TGS content |
| P3 | MEP (Mechanical, Electronic, Plumbing subsections) | Section (`#MEP`) | S/portfolio#MEP | `/services/mep` | Sub-sections | Scope copy | 3 ✅ fixtures · awaiting TGS content |
| P4 | Infrastructure & landscaping | Section (`#Infrastructure&Landscaping`) | S/portfolio#Infrastructure&Landscaping | `/services/infrastructure` | Avoid `&` in fragment IDs | Scope copy | 3 ✅ fixtures · awaiting TGS content |
| P5 | Facades | Section (`#Facades`) | S/portfolio#Facades | `/services/facades` | — | Scope copy | 3 ✅ fixtures · awaiting TGS content |
| P6 | Modular | Section (`#Modular`) | S/portfolio#Modular | `/services/modular` | — | Scope copy | 3 ✅ fixtures · awaiting TGS content |
| P7 | "Work your way" (technology, collaborative skill share, manpower training) + Read More buttons + carousel | Section / Control | S/portfolio | `/services` closing section | "Read more" must expand real content (disclosure) | Copy | 3 ✅ fixtures · awaiting TGS content |

### 2.5 Expertise and the ideas programme

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E1 | Expertise overview ("Unique ideas transformed into reality") | Page | S/expertise | `/approach` | Anchored topic sections; in-page sub-nav | — | 3 ✅ fixtures · awaiting TGS content |
| E2 | Quality | Section (`#Quality`) | S/expertise#Quality | `/approach#quality` | — | QA process, certifications | 3 ✅ fixtures · awaiting TGS content |
| E3 | Craftsmanship | Section (`#Craftsmanship`) | S/expertise#Craftsmanship | `/approach#craftsmanship` | — | Copy, detail photography | 3 ✅ fixtures · awaiting TGS content |
| E4 | Health, Safety, Security & Environment (commitment, "140+ million fatality-free manhours" stat ⚑, training, recognition) | Section (`#Health,Safety,Security&Environment`) | S/expertise | `/approach#safety` | Stats only from verified records | Safety policy, verified metrics | 3 ✅ fixtures · awaiting TGS content |
| E5 | Business excellence | Section (`#BusinessExcellence`) | S/expertise#BusinessExcellence | `/approach#delivery` | — | Copy | 3 ✅ fixtures · awaiting TGS content |
| E6 | Backward integration ⚑ | Section (`#BackwardIntegration`) | S/expertise#BackwardIntegration | Drop unless TGS has in-house supply/fabrication | — | Confirm | 3 ✅ conditional (`integration`, needs `confirmedByTGS`) |
| E7 | Technology | Section (`#Technology`) | S/expertise#Technology | `/approach#technology` | — | Tool list | 3 ✅ fixtures · awaiting TGS content |
| E8 | Innovation | Section (`#Innovation`) | S/expertise#Innovation | `/approach#innovation` | — | Copy | 3 ✅ fixtures · awaiting TGS content |
| E9 | Sustainability | Section (`#Sustainability`) | S/expertise#Sustainability | `/approach#sustainability` | — | Verified practices/ratings | 3 ✅ fixtures · awaiting TGS content |
| E10 | **Sobha Ideas** (ideas programme) ⚑ | Section (`#SobhaIdeas`) | S/expertise#SobhaIdeas | TGS equivalent (e.g. an improvement programme) or drop | — | Confirm with TGS | 3 ✅ conditional (`ideas`, needs `confirmedByTGS`; omitted in fixtures) |
| E11 | "Read More" disclosures on expertise topics | Control | S/expertise | `<details>` or a button with `aria-expanded` | Real content only | — | 3 ✅ fixtures · awaiting TGS content |

### 2.6 Projects

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Projects listing ("Here's a look at our most distinguished projects") | Page | S/projects | `/projects` | Haven card grid (staggered 1 + 2 layout), lazy images | Project records | 2 ✅ |
| R2 | Status filter `<select>`: All / Ongoing / Completed / Upcoming (`ProjectByStatus(this.value)`) | Filter | S/projects | `/projects?status=` (searchParams, shareable URL) | Segmented links or tabs; announce the result count; works without JS | Status per project | 2 ✅ |
| R3 | Ongoing projects | Page | S/ongoing-projects | `/projects?status=ongoing` (no separate page) | — | — | 2 ✅ |
| R4 | Upcoming projects | Page | S/upcoming-projects | `/projects?status=upcoming` | — | — | 2 ✅ |
| R5 | Completed projects | Page | S/completed-projects | `/projects?status=completed` | — | — | 2 ✅ |
| R6 | "More projects" container (`#MoreProjects`) | Section | S/projects | Pagination or "Load more" (link-based) | — | — | 2 ✅ |
| R7 | Project detail: breadcrumb (Home › Projects), title, image carousel, full-size image links (lightbox) | Page / Control | S/project/sobha-seahaven | `/projects/[slug]` with `generateStaticParams` | Accessible gallery, image `sizes`, alt text per image; no lightbox-only content | Photography, scope, location, year, client consent | 2 ✅ |
| R8 | Prev / Next project navigation | Control | S/project/sobha-seahaven (Prev → sobha-reserve, Next → waves-opulence) | `/projects/[slug]` footer | Order defined in data | — | 2 ✅ |
| R9 | Home featured-work preview | Section | S/ | Home `#work` | Slots become links when R7 ships | 3+ featured projects | 2 ✅ |

### 2.7 Careers

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Careers landing: "A career with us…", Technicians, Working at Sobha | Page | S/careers | `/careers` | — | Employer copy, team photography | 4 ✅ fixtures · awaiting TGS content |
| C2 | "Where do you place yourself?" pathway links: A World of Opportunities → `techatsobha`, Join Our Team → `careers-listing`, Life at Sobha → `lftsobha` | Control / Page links | S/careers | `/careers#pathways` | Two of three Sobha targets returned **HTTP 500** during audit (`techatsobha`, `lftsobha`) — verify each TGS target exists | Pathway definitions | 4 ✅ fixtures · awaiting pathway definitions |
| C3 | Life at Sobha gallery (events) ⚑ | Section | S/careers | `/careers#culture` (optional) | — | Culture photography with consent | 4 ✅ fixtures · awaiting consented photography |
| C4 | Diversity & inclusion, employee benefits, learning & development | Section | S/careers | `/careers#benefits` | — | Verified benefits | 4 ✅ fixtures · awaiting verified benefits |
| C5 | Employee testimonials carousel | Section / Control | S/careers | `/careers#people` | Real, consented quotes only | Testimonials | 4 ✅ fixtures · awaiting consented stories |
| C6 | Careers video (YouTube `youtu.be/O97mtS9-uOE`) | Outbound / Media | S/careers | Optional video with a facade | No autoplay; captions | Video | 4 ✅ fixtures · awaiting a captioned video |
| C7 | Career listing ("Explore a career with us") — no openings were listed at audit time | Page | S/careers-listing | `/careers/openings` (or a section) | Empty state required; job detail pages if roles exist | Role data source | 4 ✅ fixtures · awaiting approved roles |
| C8 | "Join our talent community" application form `#frmJob`: Name*, Email*, Phone*, Resume (file), reCAPTCHA, posts to `actions/apply-now2.php`; Bootstrap validation ("Please enter your name.", "Please provide a valid email address.", "Please provide a valid phone.") | Form | S/careers-listing | `/careers/apply` | Server Action with file-type and size limits, virus-scan/storage plan, spam protection, consent and retention notice, accessible errors | Storage destination, HR inbox, privacy text | 4 ✅ fixtures · intake off until configured (§7.4) |

### 2.8 Contact, privacy and outbound

| # | Feature | Type | Source URL | Proposed TGS destination | Interaction / content requirement | TGS assets required | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K1 | Contact page: "Get in touch", email (`mailto:`), phone (`tel:`), office ("Sobha Hartland" ⚑) | Page | S/contact | `/contact` | Click-to-call/email, address block | Verified email, phone, address, hours | 2 ✅ (renders when verified) |
| K2 | Google Maps embed | Outbound / Embed | S/contact (`google.com/maps/embed…`) | `/contact#map` | Click-to-load facade (privacy), link out to maps | Office location | 2 ✅ (renders when verified) |
| K3 | Enquiry form | Form | S/ (modal) | `/contact#enquire` | See G6 | — | 2 ✅ (form hidden until delivery is configured) |
| K4 | Privacy policy, with outbound opt-out links (`optout.aboutads.info`, `youronlinechoices.eu`) | Page / Outbound | S/privacy-policy.php | `/privacy` | Must match TGS's actual analytics and forms | Legal text from TGS | 2 ✅ · 5 ✅ accurate for analytics and storage (wording awaiting TGS) |
| K5 | Social profiles (Instagram, Facebook, LinkedIn, X) ⚑ | Outbound link | S/ footer and rail | Footer | — | TGS profile URLs | 4 ✅ fixtures · awaiting verified URLs |

### 2.9 Not verified / caveats

- `S/techatsobha` and `S/lftsobha` returned HTTP 500 during the audit. Their content is unknown.
- Mobile off-canvas: the toggle sat outside Playwright's viewport hit area, so it was opened by script. Structure was read from the DOM (Close button, five accordion toggles, Contact, phone and email).
- The enquiry and application forms were **not submitted**, so no data was sent. Server-side validation and success states are unknown.
- Sobha project detail content beyond the title and gallery is sparse (two pages sampled: `sobha-seahaven`, `villas-phase-i`).

---

## 3. Phased delivery

| Phase | Scope | Blocked on (TGS input) |
| --- | --- | --- |
| **1 — done** | Visual system and tokens, header and responsive menu, homepage hero, philosophy transition and intro, featured-work preview (placeholder sheets), footer contact block, image credits | — |
| **2 — done** | `/projects` with status filter and pagination, `/projects/[slug]` with gallery and lightbox, one project collection, homepage featured work from that collection, `/contact` + server-side enquiry form, `/privacy`, shared footer, not-found page. See §5. | Content and configuration only (§5.4) |
| **3 — templates done** | `/about`, `/services`, `/services/[discipline]`, `/approach`, grouped menu, homepage story/services/approach teasers. Demonstrated with fixtures; **nothing published in production yet** (each overview returns 404 and stays out of the menu until approved content exists). See §6. | Company copy, discipline list, verified milestones and metrics (§6.4) |
| **4 — templates done** | `/careers`, `/careers/openings`, `/careers/openings/[slug]`, `/careers/apply` with résumé upload, `/recognition`, `/about#community`, footer social links. Demonstrated with fixtures; **nothing published in production yet** (every careers route and `/recognition` return 404; no social row). See §7. | Employer copy, roles, HR destination and storage, awards evidence, consented stories, profile URLs (§7.4) |
| **5 — done** | Search metadata, canonical URLs, `sitemap.xml`, `robots.txt` and structured data from the publication records; branded 1200 × 630 social previews; analytics consent flow with a local test recorder (production: no analytics); footer "Back to top"; homepage load sequence moved to CSS (mobile LCP improved). **Live in production:** distinct titles and descriptions, robots.txt, the default preview image route and Back to top; canonical links, previews in page metadata, structured data and the sitemap switch on when `SITE_ORIGIN` is set. See §8. | Verified domain (`SITE_ORIGIN`); analytics provider decision (§8.9) |

When a destination ships, add it to `primaryNav` in `src/features/navigation/site.ts`. The desktop menu, compact menu and footer all read from that list. About, Services, Approach, Recognition and Careers are added automatically when their content is published (§6, §7).

---

## 4. Brand and reference items still needing verification

- **Typeface**: Archivo stands in. Supply a licensed Suisse Intl webfont to match Haven exactly (swap in `src/styles/fonts.ts`).
- **Logo**: only raster PNGs (936×484, opaque) exist. A vector (SVG) master would allow a crisper header at all densities and a proper favicon. `src/app/icon.png` is a crop of the TGS letters from the light PNG.
- **Photography**: every image is a licensed editorial placeholder (see `public/images/CREDITS.md`); none is a TGS project.
- **Copy**: the hero line "Built true.", the lede, philosophy text and meta labels are provisional TGS copy and need approval. No locations, years, counts, awards or clients are claimed.
- **Contact details**: every value in `src/features/navigation/contact-details.ts` is `null`. The menu, footer, contact page and privacy notice hide what is missing. Nothing shows "To be confirmed".
- **Haven motion**: load-sequence timings, menu stagger and section reveals are approximations sampled at 5 fps. Haven swaps gallery images during the pin; TGS uses one image.


---

## 5. Phase 2 delivery record (projects, contact and enquiries)

### 5.1 What shipped

| Area | Where | Notes |
| --- | --- | --- |
| Project collection | `src/features/projects/data.ts` (typed by `types.ts`) | One ordered list feeds the index, filters, homepage featured work, case studies and previous/next links. Each record has a `publication` value: `draft` appears nowhere and its URL returns 404; `listed` gets a card without a link; `published` gets a card and a case study. The build fails on bad or duplicate slugs and on a cover without alt text. |
| Filtering rules | `src/features/projects/filters.ts` | `/projects` shows All. `?status=ongoing\|completed\|upcoming` filters, and `&page=n` paginates at 6 per page (two lead + pair groups). An unknown status falls back to All with a notice and `noindex`. An invalid page number falls back to page 1 with a notice. A page past the end shows a notice with a link to the last page. An empty result shows its own message. A result count sits in a `role="status"` region. |
| Index | `/projects` (`ProjectIndex.tsx`) | Haven's one-plus-two composition: lead 1336×740 and staggered pair 643×846 at 1440px. Below 768px each card is a 4:5 crop set by the image's `focus`, with the title and status directly beneath. Filters and pagination are plain links, so they work without JavaScript and with refresh and Back/Forward. Filters keep the scroll position. |
| Case study | `/projects/[slug]` (`ProjectDetail.tsx`) | Reading order: breadcrumb, title, status, full-bleed lead photograph, statement, facts list, story and scope, gallery, enquiry CTA, previous/next. The breadcrumb's "Projects" link returns to the filtered list the visitor came from (session storage; falls back to `/projects`). Only published slugs are generated (`dynamicParams = false`), so every other slug is a real HTTP 404. |
| Gallery | `ProjectGallery.tsx` | Haven's rhythm: wide, centred, pair, centred, repeat. Each image links to the full file, so it works without JavaScript. With JavaScript it opens a modal `<dialog>`: Close, previous/next buttons, ←/→ keys, touch swipe and Escape. Focus returns to the image last viewed, and page scroll is locked while it is open. |
| Homepage | `FeaturedWork.tsx` / `FeaturedTabs.tsx` | Completed and Ongoing tabs (ARIA tabs with arrow, Home and End keys); without JavaScript both lists show. Published cards link to their case studies. An empty collection shows one short editorial note and a single drawing sheet. |
| Contact | `/contact`, `#enquire` (`src/features/contact/`) | Phone (`tel:`), email (`mailto:`), address and a click-to-load map each render only when set in `contact-details.ts`. |
| Enquiry form | `EnquiryForm.tsx`, `actions.ts`, `validation.ts`, `delivery.ts` | Visible labels. `type="tel"` accepts international formats with 6–15 digits, `+`, spaces, brackets, dots and dashes. Privacy link. The same validation runs in the browser and on the server. Each field shows its own error, and a summary receives focus and links to each field. Pending feedback, duplicate-click guard, server idempotency, honeypot. Entered values are kept after any recoverable error. Success appears only after the adapter confirms. With no delivery configured the form is replaced by an "unavailable" notice. Configuration: `docs/enquiry-delivery.md`. |
| Privacy | `/privacy` (`PrivacyNotice.tsx`) | States only what the code does: no cookies, one session-storage item for the projects list, analytics only with consent and only when a provider is configured (none in production; Phase 5), enquiries forwarded and not stored by the site, and a map that loads only on request. Items needing TGS wording are visibly marked "Awaiting TGS confirmation" (§5.4). |
| Integration | `site.ts`, root layout | The menu shows Home, Projects, Philosophy and Contact. "Start a project", "Discuss a project" and the footer's "Send an enquiry" go to `/contact#enquire`. The footer lists Privacy. `/#work`, `/#philosophy` and `/#contact` still resolve on the homepage. The root layout renders one header and one footer, and each page renders one `<main id="main">`. The intro loader stays on the homepage only. `SiteLink` now leaves query changes to next/link and handles only same-document hash links, which scroll and move focus. A case study marks the Projects menu item as `aria-current="true"`. |
| Test build | `npm run build:test` → `.next-test`, port 4318 | Aliases (in `next.config.ts`) swap in `test/fixtures/projects/data.ts`, which has 11 records: 7 completed, 3 ongoing, 0 upcoming, 1 listed-only and 1 draft. It also swaps in synthetic contact details and the local enquiry adapter (`…@fail.test` fails, anything else succeeds). Pages carry a striped "Test build" banner and `noindex`. Production builds contain no fixture text, images or adapter (checked by searching `.next`). |

Cache Components is off (see `next.config.ts`). With it on, the response begins with a 200 shell before the page renders. That shell would prevent a real 404 for unknown slugs and would hide the query-driven list from visitors without JavaScript.

### 5.2 How it was tested

Two builds were tested separately: production with empty data and no delivery on port 4317, and the test build with fixtures on port 4318. Both were tested at 390, 768 and 1440px with Playwright (Chromium). Results on 10 December 2026:

| Suite | Result |
| --- | --- |
| `npm run build`, `npm run build:test`, `npx tsc --noEmit`, `npm run lint` | All clean |
| Phase 1 regression on both builds: menu keyboard (Enter, arrows, Home/End, Escape and focus return, focus-out and outside-click close), touch open/close at 390 and 768, same-page and cross-page links, skip link, reduced motion, overflow | 44/44 on each build |
| Phase 2 journeys and edge cases | 92/92 |
| Webhook adapter against a local HTTPS receiver (synthetic data) | A 503 answer shows the failure state; a 200 answer shows success with the returned reference. Bearer token and `Idempotency-Key` are sent. |

The Phase 2 suite covered:

- **Journey 1:** home → menu Projects → Completed → page 2 → Back, Forward and refresh → case study → lightbox opened by keyboard (arrows, wrap, Escape, focus return) and by mouse (Next, Close) → Back to the filtered list. Repeated on a phone with taps and a swipe. On the phone it also checked the card crop, that titles sit beneath images and the case-study reading order.
- **Without JavaScript:** filter, pagination and Back; gallery links to full-size files; both featured lists visible; the enquiry form validated on the server with values kept, then sent successfully.
- **Journey 2:** project → Discuss a project → `/contact#enquire` with focus on the heading → empty submit (summary focused, 3 field errors, `aria-invalid`) → summary link focuses the field → errors clear as fields are corrected → pending state → double click delivered once → simulated failure (alert focused, values kept) → success (focused, reference shown).
- **Production:** `/contact` shows no form, inputs, phone, email or map. Unpublished, draft and unknown slugs return HTTP 404. No fixture content appears.
- **Reduced motion:** every reveal is visible on `/`, `/projects`, the case study and `/contact`.

### 5.3 Reference behaviour and deliberate differences

| Behaviour | Status |
| --- | --- |
| Index card captions | Haven shows captions as a hover label on desktop and over the image on phones. TGS puts the title and status beneath the image at every width, as the Phase 2 brief requires. |
| Staggered pair | Haven's pairs sit level and look staggered only while its parallax moves them. TGS offsets the right card (4–10rem) statically. |
| Case-study opening | Haven opens with a full-bleed photograph under the header. TGS puts the breadcrumb and h1 first, then the full-bleed photograph, so the header never sits on an image. |
| Haven's "In collaboration", highlight slider and awards blocks | Not built: they need TGS content such as collaborators and awards (Phase 4). |
| Gallery, statement and facts | Grid, spacing and image ratios follow the measurements. Reveal timing is approximate. |

### 5.4 Inputs needed from TGS

**To publish real projects.** For each project, add one record to `src/features/projects/data.ts`:

1. Approved title, status, and completion or expected year.
2. A one-sentence statement and 1–3 paragraphs.
3. Verified scope delivered by TGS.
4. Facts cleared for publication, for example location, sector, client and architect, with client consent.
5. A cover photograph and 2–10 gallery photographs that TGS owns or has licensed, each with alt text and an optional focal point.
6. A publication level: `listed` or `published`. Optionally `featured` for the homepage.

**To receive enquiries:**

1. An approved receiving service and its HTTPS endpoint: `ENQUIRY_WEBHOOK_URL`, plus `ENQUIRY_WEBHOOK_TOKEN`.
2. Who answers enquiries, and how long enquiries are kept.

**To finish the contact page and privacy notice:**

1. Verified public email, phone and office address, plus the map URLs if wanted, in `contact-details.ts`.
2. Registered business name and number.
3. Privacy request contact, response time, and the applicable privacy law and regulator.
4. Hosting provider and its log retention.


---

## 6. Phase 3 delivery record (about, services and approach)

### 6.1 What shipped

**Published in production: nothing yet.** No TGS company copy, discipline list or approach material has been approved. In the production build, `/about`, `/services`, every `/services/<slug>` and `/approach` return HTTP 404. The menu, footer and homepage are exactly as in Phase 2. Everything below is built and **demonstrated with fixtures** in the test build (`npm run build:test`, labelled and `noindex`).

| Area | Where | Behaviour |
| --- | --- | --- |
| Company story (A1–A6) | `/about` · `src/features/about/` (`data.ts`, `types.ts`, `content.ts`, `AboutPage.tsx`) | One record. Each section appears only when it has content, in this order: overview with an "On this page" contents list, lead photograph, What we do `#services`, Mission and vision `#mission`, Philosophy `#philosophy` (three staggered photographs), Values `#values`, History `#history`, then an enquiry block. The contents list and the menu's About links come from the same list of rendered sections. History is an `<ol>` with `<time>`. The year stays beside its milestone at every width. The build fails on a non-four-digit year or milestones out of order. `aboutContent = null` → 404. |
| Services (P1–P7) | `/services`, `/services/[discipline]` · `src/features/services/` | One collection. A published record supplies its index row, static route (`dynamicParams = false`; drafts and unknown slugs → real 404), metadata (title, description, canonical, OG image), menu link, homepage row and `/about#services` row. The index is a numbered, scannable list with a one-sentence summary per discipline. A detail page shows breadcrumb, title and summary, photograph, statement, "What the work covers" `#scope` (sub-areas, e.g. MEP's mechanical/electrical/plumbing), "How TGS contributes" `#role`, "How we work" `#how-we-work` (P7 disclosures, only when present), related projects `#related` (only slugs that are **published** case studies, rendered with the project cards), an enquiry block (`/contact#enquire`) and other services. |
| Approach (E1–E11) | `/approach` · `src/features/approach/` | Topics with fixed ids that double as anchors: `#quality`, `#craftsmanship`, `#safety` (health, safety, security and environment), `#delivery`, `#technology`, `#innovation`, `#sustainability`, plus conditional `#integration` and `#ideas`, which render only with `confirmedByTGS: true`. Topics always render in that order. A numbered contents list is built from the rendered topics, so every link lands on an `h2`. Supporting detail uses native `<details>` (E11). Deep links clear the fixed header through `scroll-margin-top`, and the target heading receives focus. No published topic → 404. |
| Menu (G1, G3) | `site.ts`, `MenuNav.tsx` | `NavItem.children` adds groups. **Desktop**: the open panel widens and shows each group's links beside the parent. **Below 1024px**: the parent link stays a link, and a separate toggle (`aria-expanded`, `aria-controls`, named "Services pages" and so on) expands one group at a time with a grid-rows animation. Collapsed links are hidden, so they leave the tab order. Arrow, Home and End keys move across visible links and toggles. Escape closes and returns focus to the toggle. The current section's group opens with the menu, and `aria-current` marks the page and section. The panel scrolls inside its own height, so the last link of the longest group stays reachable. "Philosophy (/#philosophy)" leaves the menu once `/about` is published, because the company story covers it. |
| Homepage (H3, H4, H6) | `PhilosophyIntro`, `ServicesTeaser`, `ApproachTeaser` | H3: "Our story" and "Our history" links under the philosophy text, when About and its history exist. H4: a "What we build" services list after featured work, when a service is published. H6: the Technology topic, or Delivery if Technology is missing, with links to `/approach#technology` and `/approach`. All three are absent in production. The opening is unchanged (media top 852/735/674px at 1440/768/390). `/#philosophy`, `/#work` and `/#contact` still resolve. New homepage anchors: `#services`, `#approach`. |
| Shared components | `src/components/ui/` | Added only where two or more pages use them: `SectionIntro` (moved from home), `SectionIndex` (contents lists on About and Approach), `DisclosureList` (Services and Approach), `Breadcrumb` (case study and service page), `FocusHashTarget` (contact, about, approach) and `features/contact/EnquiryCta` (case study, service, about, approach). `Reveal` gained `rise={false}`: section headings fade without rising, because browsers scroll to a heading's transformed box, which left deep links 32px under the header. |
| Fixtures | `test/fixtures/{about,services,approach}.ts`, aliased in `next.config.ts` | Five reference disciplines. Civil (2 related projects) and Facades (1). Infrastructure names a listed-only project, so it shows none. MEP has sub-areas. Modular has no photographs. A draft "interiors" returns 404. The approach has eight topics: `integration` is shown as confirmed, and `ideas` is omitted as unconfirmed. Every text says "Fixture". Images reuse the credited project fixture images. |

### 6.2 Haven measurements: matched and approximated

Measured on havenconstructions.com.au `/about` and `/expertise` at 1440 and 390px.

| Detail | Haven | TGS | Status |
| --- | --- | --- | --- |
| Page and section heading | 47.5px / 1.2, −0.04em (28.7px phone) | `--fs-h2` | Matched |
| Opening | h1 top 192px, rule, label left, body cols 6–11 | `PageIntro` | Matched (Phase 2) |
| Section intro grid | h2 cols 1–8; label cols 1–4; body cols 6–11 | `SectionIntro` | Matched |
| About lead photo | 1336×640 · phone 361×416 | same ratios | Matched |
| About portraits | 3 × 416×815, each 80px lower | 3 × span 4, +80px / +160px | Matched |
| Expertise lead photo | 1336×648 · phone 361×475 | service page hero | Matched |
| Expertise single photo | 646×656 at cols 6–11 | service "Our role" and approach topic images | Matched |
| Rule-separated lists | awards list (name, award, year on one row; phone keeps the year beside the text) | milestones, values, service rows | Matched pattern; column spans approximated |
| Portraits on phones | swipe slider of 361×511 | lead + pair at 361:511 (no slider) | Approximated: no hidden or scroll-jacked content |
| Collaborators, people and awards blocks | present | not built: need TGS content (Phase 4) | Not built |
| In-page contents, disclosures, grouped menu | not on Haven | from the Sobha inventory, styled with Haven rules and type | TGS addition |
| `--fs-h3` (22→34px) | not measured | statements, index rows | TGS step |
| Reveal timing | fade/rise | existing `Reveal`; headings fade only | Approximated |

### 6.3 How it was tested (10 December 2026)

| Check | Result |
| --- | --- |
| `npm run build`, `npm run build:test`, `npm run typecheck`, `npm run lint` | Clean |
| Phase 3 suite (both builds; 390, 768 and 1440px; Playwright Chromium) | 100/100 |
| Phase 1 regression (menu focus, keyboard and touch, anchors, reduced motion, overflow) | 45/45 production, 45/45 test build |
| Phase 2 regression (filters, pagination, history, lightbox, enquiry form, no-JS) | 92/92 |
| Production output scan (`.next`) | No fixture text or images |

The Phase 3 suite covered:

- **Journey A (390px, touch):** open the menu and check that the Services toggle is separate from the Services link. Expand it, and check only one group is open at a time. Expand Approach (the longest group) and scroll the panel, checking that the last link is reachable and clear of the test banner. Then open Civil. The page follows the reading order, and the reopened menu shows the group expanded with `aria-current`. Open the "How we work" disclosure, follow the related project, then go through "Discuss a project" to `/contact#enquire` with focus on its heading.
- **Journey B:**
  - About opens from the menu; its contents list matches the rendered sections.
  - The History link updates the URL, puts the heading below the fixed bar and gives it focus.
  - The five milestones read with each year beside its text on a phone; Back works.
  - `/approach#safety` opened directly lands the heading clear of the header with focus, and still does after a refresh.
  - A detail can be expanded. Contents → `#technology`, then Back returns to `#safety` with the detail still open, and Back again returns to the previous page.
  - Desktop deep links clear the menu pill.
  - The homepage teaser lands on `#technology`.
- **Production:**
  - Every menu, footer and homepage link and its anchor resolves, in both builds.
  - All in-page links land on `h2` or `h3` headings.
  - `/about`, `/services`, `/approach`, `/services/civil` and the draft `/services/interiors` return real 404s, and so do unknown slugs in the test build.
- **Keyboard:**
  - Desktop: the groups are visible, and arrows move into group links with visible focus.
  - Phone: Enter and Space toggle a group, arrows skip collapsed links, and Tab moves through expanded links.
  - Escape returns focus to the toggle.
- **Without JavaScript:** headings and sections are visible, native disclosures open, contents links jump, and the footer reaches About, Services and Approach.
- **Reduced motion:** all reveals are visible on the new pages, and disclosures open without a transition.
- **Horizontal overflow:** none on 13 pages across both builds at all three widths.

### 6.4 Approvals needed from TGS to publish

1. **About** (`src/features/about/data.ts`): company overview, then optionally mission and vision, philosophy, values and dated milestones (verified years). Photographs with rights and alt text.
2. **Services** (`src/features/services/data.ts`): which disciplines TGS offers. For each: summary, statement, what it covers, TGS's role, optional photographs, and which published projects may be linked as examples. "How we work" items, if wanted.
3. **Approach** (`src/features/approach/data.ts`): which topics to publish and their copy. Tools named only if used; safety and sustainability figures only from verified records. Confirm whether **in-house integration** and an **ideas programme** exist, by setting `confirmedByTGS`.
4. Phase 2 inputs are still pending: project records, contact details, the enquiry endpoint and privacy wording (§5.4).

---

## 7. Phase 4 delivery record (careers, applications, recognition, community, social)

### 7.1 Live in production versus demonstrated with fixtures

**Live in production: nothing new.** TGS has not yet approved any employer copy, role, award, community programme or social profile, and online applications are not configured. In the production build:

- `/careers`, `/careers/openings`, every `/careers/openings/<slug>`, `/careers/apply` and `/recognition` return HTTP 404.
- The menu and footer have no Careers or Recognition link, and the footer has no social row or heading.
- `/about` still returns 404 (Phase 3), so `#community` is not reachable.
- The privacy notice has no job-applications or video section.

Everything below is built and **demonstrated with fixtures** in the labelled, `noindex` test build (`npm run build:test`).

| Area | Where | What works (fixtures) | Production today |
| --- | --- | --- | --- |
| Careers landing (C1–C6) | `/careers` · `src/features/careers/` (`data.ts`, `types.ts`, `content.ts`, `CareersPage.tsx`) | "View openings" and the open-role count sit in the opening block, above the fold on a 390px phone (button top at 320px). Sections in fixed order, each only with content: Pathways `#pathways`, Technicians `#technicians`, Benefits `#benefits`, Learning and development `#learning`, Culture `#culture` (staggered photographs and a click-to-load video), People `#people` (story carousel). One list feeds the contents list and the menu's Careers links. | 404 |
| Pathways (C2) | `#pathways` | Each pathway must lead to a destination that exists. The build fails on an internal link to a section that does not render, and `/careers/apply` is allowed only with the talent community enabled. External links must be https and open in a new tab with a notice. The two Sobha targets that returned errors were not copied: pathways use TGS's own pages. | — |
| Employee stories (C5) | `StoriesCarousel.tsx` | Without JavaScript every story is listed. With JavaScript it is a carousel: labelled "Previous story" and "Next story" buttons, a polite "Story 2 of 3" counter (the reference's counter-and-caption layout), and no autoplay. A story requires `consentRecorded: true`. | — |
| Video (C6, A7) | `src/components/ui/VideoFacade.tsx` | Poster with "Play video". Nothing loads until it is activated; then the player appears with captions on by default, and focus moves to it. Supports self-hosted MP4/WebM with WebVTT, or YouTube via `youtube-nocookie.com` with `cc_load_policy=1`. Optional transcript disclosure. Without JavaScript the poster links to the file. The privacy notice gains a YouTube sentence only when a YouTube video is published. | — |
| Openings (C7) | `/careers/openings`, `/careers/openings/[slug]` | A list of open roles: title, location, arrangement, type and closing date, each shown only when supplied. A role page shows the summary, facts, intake status, responsibilities, requirements, "also welcome" items and how to apply. Draft and unknown slugs are real 404s (`dynamicParams = false`). A closed role (by status or by passed `closesAt`) leaves the list, but its page stays and says so. Three independent states: careers unpublished (all 404); published with zero openings (a useful empty state with the talent community, pathways, "Working at TGS" and social profiles); a role open while intake is unavailable ("Online applications are not open yet", plus the email if verified). | 404 |
| Application (C8) | `/careers/apply`, `ApplicationForm.tsx`, `actions.ts` | `?role=` carries the role into a labelled role select. Fields: full name, email, telephone and résumé, with "PDF or Word (.docx), up to 5 MB" beside the upload. Privacy summary, retention sentence and a link to `/privacy#applications`. Inline errors, an error summary that receives focus, pending feedback and a duplicate-submit guard. Entered text is kept after every recoverable error; after a no-JS round trip the form explains that the browser cleared the file. The server re-checks the role, size, type, content and spam check, then scans, stores privately and delivers. Success appears only after HR confirms. A retry after a delivery failure reuses the stored résumé, so HR receives exactly one application. Talent-community (general) applications appear only when `talentCommunity` is true. Full process: `docs/applications.md`. | No form: route 404 |
| Recognition (A8) | `/recognition` · `src/features/recognition/` | An editorial list grouped by year, newest first, with a "Years" contents list. Each row has the title on the left and the kind (Award, Commendation, Certification, Press) right-aligned, then the awarding body or publication. Optional extras: a certificate gallery (thumbnails open the shared lightbox), a press link (new tab, with a notice) and the related project (linked only while it is a **published** case study). An entry can also be text only. Drafts never appear. | 404, no menu link |
| Lightbox | `src/components/ui/Lightbox.tsx` | Extracted from the project gallery and shared with recognition: modal `<dialog>`, Previous/Next, ←/→ with wrap, swipe, Escape, focus return to the image last viewed, scroll lock, and a fade (none with reduced motion). The project gallery now uses it, unchanged in behaviour. | Project gallery unchanged |
| Community (A7) | `/about#community` (`about/types.ts`, `content.ts`, `AboutPage.tsx`) | Optional `community` block in the About record: initiatives (title, partner, description, photograph, external link) and an optional video. It appears in About's contents list and in the menu's About group. A direct link puts the heading below the fixed header (112px) with focus, including after a refresh. | — (About is 404) |
| Social links (G4, K5) | `src/features/navigation/social.ts`, `SiteFooter.tsx` | A "Follow TGS" list in the footer. Each link is named "LinkedIn: TGS Construction profile (opens in a new tab)", with `target="_blank"` and `rel="noopener noreferrer"`. The build fails on a non-https URL, a host that does not match the network, or a duplicate. Fixture URLs must use `.example`. With no profiles there is no row and no heading. | No row |
| Fixtures | `test/fixtures/careers/`, `test/fixtures/recognition/`, `test/fixtures/social.ts`, `about.ts` | **Openings:** an open role with every field, an open role with optional facts omitted, a closed role, a role past its closing date and a draft. **Stories:** three, one without a photograph. **Video:** a 9-second synthetic WebM with WebVTT captions. **Recognition:** an award with a two-image certificate gallery (synthetic, marked "NOT A REAL AWARD") and a published project; a press-only entry; a text-only certification; a commendation naming a listed-only project; and a draft. **Also:** one community initiative, two `.example` social profiles and synthetic résumés. | Not in output |

### 7.2 Haven reference: matched and approximated

| Detail | Haven (measured 10 December 2026) | TGS | Status |
| --- | --- | --- | --- |
| Awards and collaborators list | 14.7px / 22px type, name left and descriptor right-aligned on one line, 1px rules (rgb 216 216 224), about 15px above and below each rule; the phone keeps both columns | Recognition rows, opening rows, role facts | Matched pattern. TGS adds a second line (source, actions) and a year heading, and uses the slightly larger `--fs-body` for titles |
| Carousel | 876×689 image, "2/5" counter left and caption right beneath, Previous/Next halves over the image | Story carousel: portrait at 876/689 in columns 7–12, counter and labelled buttons beneath | Approximated. Explicit buttons instead of invisible click halves; no swipe track |
| Photography | lead 1336×640 / 361×416; single 646×656 at columns 6–11; three staggered 416×815 at +80px | careers hero, technicians and community images, culture photographs | Matched |
| Headings and section intros | `--fs-h2`, `SectionIntro` grid | same components | Matched (Phase 3) |
| Careers, openings, application form, video | not on Haven | Sobha inventory, styled with Haven type, rules and spacing | TGS addition |

### 7.3 How it was tested (11 December 2026)

| Check | Result |
| --- | --- |
| `npm run build`, `npm run build:test`, `npm run typecheck`, `npm run lint` | Clean |
| Phase 4 suite (both builds plus a second test server on port 4319 for runtime states; 390, 768 and 1440px; Playwright Chromium) | 120/120 |
| Phase 1 regression (menu keyboard and touch, anchors, reduced motion, overflow) | 45/45 production, 45/45 test build |
| Phase 2 regression (filters, pagination, history, lightbox, enquiry form, no-JS) | 92/92 |
| Phase 3 regression (grouped menus, deep links, disclosures, 404s) | 100/100 (two expectations updated: the item after Approach is now Recognition, and About lists Community) |
| Homepage opening (media top) | 852 / 735 / 674px at 1440 / 768 / 390, unchanged |
| Production output scan (`.next`) | No fixture text, certificates, video, captions, test intake, `.example` links or test log strings |

Journeys covered:

- **Phone application:**
  - Open the menu and expand Careers; its last link is reachable above the banner. Open Current openings, then the site engineer role.
  - On the role page, requirements are readable and the intake status sits directly under the summary. Reading order: title, status, duties, requirements, how to apply.
  - Apply. The role is preselected and the size/type hint is tied to the field. Enter an invalid email: the summary is focused, its link focuses the field, the error clears as it is corrected, and the chosen file stays selected.
  - Submit: pending text appears, then a focused confirmation with the reference.
  - Afterwards the log has one acceptance and no personal data. The résumé is stored with mode 0600 in a 0700 folder, marked delivered, and has no URL.
- **Retry after a delivery failure:**
  - The first attempt fails. The alert is focused, the details are kept, and the form notes "We already have synthetic-resume.docx" with the file field optional.
  - A double-clicked retry succeeds. The log shows one store and one acceptance on attempt 2, with no duplicate.
  - An address that always fails never shows success.
- **Files:**
  - Oversized (6 MB): refused in the browser with no upload. Without JavaScript the server refuses it and keeps the text.
  - A `.png`: refused.
  - A program renamed `.pdf`: refused by the server content check.
  - A scanner-flagged file: refused and not stored.
  - Without JavaScript, after an email error the form explains that the browser cleared the file; choosing it again succeeds.
- **Role closed after the form was opened:**
  - The server restarts with the role closed while the tab stays open. Submitting gives an accurate "have now closed … has not been sent" message with focus on the summary, and keeps the text and file.
  - The role list refreshes without the closed role. Choosing the estimator role succeeds, and the closed role's page says so.
- **Zero openings:** role pages 404. The landing says "No openings at the moment". The openings page offers the talent community, "Working at TGS" and Follow TGS, with no overflow at 390 or 1440px. Apply offers only a general application.
- **Unconfigured intake:** tested both switched off and through the real production checks with no settings.
  - Role pages say online applications are not open and show no Apply button.
  - `/careers/apply` has no form or file field, and there is no talent-community link.
  - The server logs the missing settings by name only.
- **Recognition with the keyboard:**
  - Tab to a certificate thumbnail and press Enter: a named dialog opens. → moves to image 2 and wraps; Escape closes, and focus returns to thumbnail 2. Tab reaches the related project, and Enter opens it.
  - Press links open in a new tab with a notice. The listed-only project is not linked, and the draft is hidden.
  - Without JavaScript, thumbnails link to the image files.
- **Community:** `/about#community` opened directly puts the heading at 112px with focus at 390 and 1440px, and again after a refresh. The contents list and menu include Community.
- **Careers landing:**
  - Every contents link lands on an `h2`, and the menu children match the rendered sections. Every pathway destination resolves.
  - Carousel: Next and Previous, the announcement and wrap. Without JavaScript all three stories are listed and there are no buttons.
  - Video: nothing loads before Play. After Play it has captions showing and focus. The WebM and VTT are served as `video/webm` and `text/vtt`.
- **Reduced motion:** all reveals visible on `/careers`, `/recognition` and `/about`. **Overflow:** none on 8 pages at 390, 768 and 1440px.

### 7.4 Exact TGS inputs needed

**To publish Careers** (`src/features/careers/data.ts`, `careersContent`):

1. Page title and one to three intro paragraphs.
2. Optionally, for each section:
   - **Pathways:** title, description, destination (an existing page or a checked https URL) and link text.
   - **Technician roles:** copy and a role list.
   - **Benefits** and **learning and development:** verified items.
   - **Culture:** photographs with consent and alt text.
   - **Video:** title, poster, and either an MP4/WebM with a WebVTT captions file, or a YouTube id whose captions TGS has checked.
   - **Employee stories:** name, role, quote and photograph, each with the person's recorded consent.
3. Whether TGS accepts general applications (`talentCommunity`).

**To list a role** (`openingsData`): a slug that is never reused, the title, a one-to-two-sentence summary, and responsibilities and requirements. Optionally location, work arrangement, employment type, team, closing time (ISO 8601 with offset), desirable items and how-to-apply notes.

**To switch on online applications** (all required; see `docs/applications.md`):

1. Applicant privacy wording: a summary, a retention statement and the full notice.
2. The HR destination's HTTPS endpoint and a dedicated token (`RECRUITMENT_WEBHOOK_URL`, `RECRUITMENT_WEBHOOK_TOKEN`). The endpoint must answer 2xx only once HR has the application.
3. A private persistent storage path (`RECRUITMENT_STORAGE_DIR`) or a decision to use object storage instead.
4. A ClamAV daemon (`RECRUITMENT_CLAMD`).
5. Cloudflare Turnstile keys.
6. The retention period in days, with the daily purge job scheduled (`npm run applications:purge`).
7. Whether an explicit consent checkbox is required under TGS's privacy law; the form currently shows a notice only.

**To publish Recognition** (`src/features/recognition/data.ts`): for each entry, the year, kind, title, awarding body or publication and the evidence (the awarder's page or the certificate). Optionally a category, description, certificate images with alt text, a press URL, and the related project's slug (linked only if that case study is published).

**To show Community** (`src/features/about/data.ts`, `community`): an approved programme with title and description. Optionally the partner's name with their agreement, a photograph with consent, the partner's https URL and a captioned video. It needs About to be published.

**To show social links** (`src/features/navigation/social.ts`): the full https URL of each official TGS profile.

Phase 2 and 3 inputs are still pending (§5.4, §6.4).

---

## 8. Phase 5 delivery record (discovery, social previews, analytics consent, back to top, performance)

### 8.1 What shipped

| Capability | Where | Behaviour | Production today |
| --- | --- | --- | --- |
| Public site origin | `src/features/seo/origin.ts`, `SITE_ORIGIN` in `.env.example` | One build-time setting, validated (https, origin only). Without it, every output that would name a domain is omitted: no canonical links, og:url, preview images in metadata, structured data or sitemap. Nothing falls back to `localhost` (Phase 4 fixture pages emitted `og:image` on `http://localhost:3000`; fixed). | Not set: these outputs are off |
| Page metadata | `src/features/seo/metadata.ts` (`pageMetadata`), used by every route | Distinct titles (detail pages add their section, e.g. "Frame Hall · Projects") and descriptions (≤160 characters, shortened at a word). Open Graph and Twitter card on every page. The test build is always `noindex, nofollow`. | Titles, descriptions, og:title/description/type live |
| Sitemap | `src/app/sitemap.xml/route.ts`, `src/features/seo/discovery.ts` | Lists exactly the pages that render and may be indexed, from the same records as the routes. Built per request because roles close at a set time. 404 without an origin and in the test build. | 404 (no origin) |
| robots.txt | `src/app/robots.ts` | Production: allow all, plus `Sitemap:` once the origin is set. Test build: `Disallow: /`. | Live (allow, no Sitemap line) |
| Structured data | `src/features/seo/structured-data.ts`, `JsonLd.tsx`, `Breadcrumb.tsx` | Organization on the homepage; BreadcrumbList wherever a visible breadcrumb renders, from the same trail; JobPosting on a role page only under the rules in §8.3. | Off (no origin) |
| Social previews | `src/app/social/…`, `src/features/seo/social.ts`, `social-card.tsx`, `fonts/` | 1200 × 630, built at build time from the supplied logo, Archivo (static instances of the site's variable font, SIL OFL) and the ink/paper/orange tokens. A record's own card exists only while the record is published. | `/social/default.png` served; not referenced until the origin is set |
| Analytics consent | `src/features/analytics/` | One integration point (`provider.ts`, `types.ts`). With no provider (production) there is no prompt, no settings button and no request. With one, a non-blocking prompt, "Analytics settings" in the footer and controls on `/privacy#analytics`. See §8.5. | Off: no provider chosen |
| Privacy notice | `src/features/contact/PrivacyNotice.tsx` | "Cookies and storage", "Analytics" and "Maps and video" sections that follow the active configuration (§8.5). | Says: no cookies, one session-storage item, no analytics |
| Back to top | `src/features/navigation/BackToTop.tsx`, footer | Discreet footer link to `#main` (§8.6). | Live |
| Load sequence | `IntroLoader.tsx`, `IntroItem.tsx` (CSS animations) | Same timings and easings as before, but it starts at first paint instead of after JavaScript (§8.7). | Live |

### 8.2 Canonical, sitemap and robots rules

- **Canonical** = the page's own clean URL on `SITE_ORIGIN`. Each valid project filter and page is its own canonical, shareable page (`/projects?status=completed&page=2`), so later pages of results stay reachable and indexable through the pager's real links. An unrecognised value (`?status=foo`, `?page=x`) renders the normalised view, points its canonical at it, and is `noindex, follow`. A page past the end, or a filter with no projects, is `noindex, follow` with no canonical.
- **Sitemap** lists `/`, `/projects`, each published case study, `/contact` and `/privacy`. It adds `/about`, `/services` and each service, `/approach`, `/recognition`, `/careers`, `/careers/openings` and each open role only while they render. It never lists listed-only or draft projects (no detail page), closed roles (their page stays but is `noindex`), `/careers/apply` (`noindex`, no canonical) or filtered views (reachable from `/projects`).
- **Real 404s are unchanged:** draft, unknown and unpublished detail routes, and their preview images, return HTTP 404.
- **Test build:** `noindex, nofollow` everywhere, `Disallow: /`, no sitemap. It ignores `SITE_ORIGIN` and uses the reserved `https://fixture.tgs.example`, so fixture URLs can never appear under the production domain.

### 8.3 Structured data rules

| Type | Where | Facts included | Omitted until verified |
| --- | --- | --- | --- |
| Organization | Homepage | Name "TGS Construction" and logo (supplied brand files), URL; email, telephone and `sameAs` profiles only once confirmed in `contact-details.ts` / `social.ts` | Postal address (stored as display lines, not a structured address), founding date, registration |
| BreadcrumbList | Case study, service, role, openings and apply pages | The visible trail, item for item | — |
| JobPosting | Role page | Title, description (summary, responsibilities, requirements, how to apply), `datePosted`, `validThrough` (closing time), `employmentType`, work address or remote countries, hiring organization, `directApply` | Salary. Emitted only when the role is open, online applications are configured (a genuine way to apply) and the record has `posting` facts (date posted plus an address with country, or remote countries). |

### 8.4 Social previews

- `/social/default.png`: the logo on ink with "Built true." and "Plan · Build · Handover". Used by every page without its own card.
- `/social/projects/<slug>.jpg`: the case study's cover photograph, cropped to 1200 × 630 at the record's `focus` (the same object-position the site uses). Used only when the image is marked `clearedForSharing: true`. The logo and title sit on an ink panel at the foot; JPEG keeps it around 175 KB.
- `/social/<projects|services|careers>/<slug>.png`: branded title card when no photograph is cleared. Long titles step down in size and are shortened at a word, three lines at most.
- Checked by eye at full size and as 300 px thumbnails (logo and title legible): a short title, a long title, a missing (uncleared) photograph, a cleared photograph, and a withdrawn project (its image URL returns 404 and its page metadata falls back with it).

### 8.5 Analytics consent

- **Integration point:** `src/features/analytics/provider.ts` exports `analyticsProvider`, which is `null` in production. A provider implements `start()` (load its script, called only after consent), `pageView(path)` and `stop()`. It also supplies its own name, a consent version and privacy sentences.
- **Flow (only when a provider is configured, with JavaScript):** first visit shows a non-modal prompt, "Analytics on this website", with equal-weight "Allow analytics" and "Don’t allow" buttons and a link to `/privacy#analytics`. It is early in keyboard order, after the skip link. Choosing closes it, announces the result and moves focus to the main content. "Analytics settings" in the footer reopens it with the current state, and focus returns to the button afterwards. `/privacy#analytics` has the same controls.
- **What is remembered:** `localStorage["tgs:analytics-consent"]` = choice, consent version, date. Not a cookie and never sent to the server. A new consent version asks again. If storage is blocked, the choice lasts for that page only.
- **What is sent:** one page view per intended navigation (a change of path or query, including a filter or page of projects; not a fragment link), carrying the path only. No query string, form values, résumé details or file names. Nothing before consent or after withdrawal; without JavaScript, nothing ever.
- **Map and video** keep their own click-to-load controls, independent of analytics.
- **Test path:** the test build aliases `provider.ts` to `test/fixtures/analytics-provider.ts`, a recorder that loads a stand-in script and posts page views to `node test/analytics-receiver.mjs` (port 4320). The receiver also counts every request, which is how "zero requests" is proven.

### 8.6 Back to top

`<a href="#main">Back to top ↑</a>` in the footer's last row, in the footer's muted colour, 44 px tall.

- **Without JavaScript:** the browser jumps to `#main` and keeps the path and query (`/projects?status=completed&page=2#main`). It scrolls smoothly unless reduced motion is set.
- **With JavaScript:** the URL is untouched, the page scrolls to the top (instantly with reduced motion) and focus moves to `<main>`, so the next Tab continues inside the content.

### 8.7 Performance

**Tool:** Lighthouse 12.8.2 (navigation, performance category) in Chrome for Testing 159, headless. It ran against local production-mode builds (`next build` + `next start`): production on port 4317 and the fixture build on 4318, the only build with an image-heavy case study. Each figure is the median of 3 runs.

- **Mobile:** Lighthouse default, Moto G Power emulation, 412 × 823 at DPR 1.75.
  - *Simulated:* 150 ms RTT, 1.6 Mbps, 4× CPU slowdown.
  - *Applied ("devtools"):* 562.5 ms RTT, 1.47 Mbps, 4× CPU.
- **Desktop:** Lighthouse desktop preset, 1350 × 940 at DPR 1. Simulated 40 ms RTT, 10 Mbps, no CPU slowdown.

| Page | Viewport · throttling | LCP before | LCP after | CLS before → after |
| --- | --- | --- | --- | --- |
| Homepage (production) | Mobile · simulated | 3.23 s | **2.41 s** | 0 → 0 |
| Homepage (production) | Mobile · applied | 3.61 s | **1.66 s** | 0 → 0 |
| Homepage (production) | Desktop · simulated | 0.67 s | 0.64 s | 0 → 0 |
| Homepage (fixture build) | Mobile · simulated | 3.40 s | **2.56 s** | 0 → 0 |
| Case study `fixture-frame-hall` | Mobile · simulated | 3.48 s | **2.71 s** | 0 → 0 |
| Case study `fixture-frame-hall` | Mobile · applied | 1.57 s | 1.65 s (= first paint) | 0 → 0 |
| Case study `fixture-frame-hall` | Desktop · simulated | 0.89 s | 0.89 s | 0 → 0 |

"Before" for simulated runs is the Phase 4 build. "Before" for applied runs is the Phase 5 build before the fixes; the code on the loading path had not changed since Phase 4.

**Issues found and fixed:**

1. **Homepage intro waited for JavaScript.** The curtain and the hero image's wipe were Motion animations, so the hero stayed hidden until scripts had downloaded and hydrated. Under applied throttling, LCP render delay was 1.44 s. The same sequence now runs as CSS animations from first paint, with the same delays, durations and easings from `motion.ts`, and render delay is 0.03 s. The header already used CSS, so the three parts now start together.
2. **Header logos were preloaded ahead of the main photograph.** React preloads eager images, so both header logos were fetched first. They are now `fetchPriority="low"`: still loaded at once, but no longer preloaded.
3. **Case-study hero** uses Next's `preload`.

The case study's applied-throttling LCP now equals its first paint: the blurred placeholder paints as soon as the stylesheet arrives, so the remaining time is HTML plus CSS round trips on the throttled connection. The homepage fold is unchanged (media top 852 / 735 / 674 px at 1440 / 768 / 390, both builds), and no image crops changed.

### 8.8 How it was tested (11 December 2026)

| Check | Result |
| --- | --- |
| `npm run build`, `npm run build:test`, `npm run typecheck`, `npm run lint` | Clean, no warnings |
| Phase 5 suite (`phase5.mjs`): titles, descriptions and robots on 15 fixture and 4 production pages; canonical rules; 404s; JSON-LD content and escaping; preview image type and size; consent flow by network; back to top; reduced motion; contrast; overflow at 390, 768 and 1440 | 124/124 |
| Discovery verification: a throwaway copy of the repo, production-mode builds with `SITE_ORIGIN=https://tgs.example`. Synthetic records are published (a photo-cleared case study, a long-title case study, a listed-only project, a service, a role), then withdrawn, plus a fixture build with the same origin. | 62/62 |
| Phase 1 regression (menu keyboard/touch, anchors, reduced motion, overflow) | 45/45 production, 45/45 test build |
| Phase 2 regression (filters, pagination, browser history, lightbox, enquiry submission, no-JS) | 92/92 |
| Phase 3 regression (grouped menus, deep links, disclosures, 404s) | 100/100 |
| Phase 4 regression (role → apply on a phone, retry after delivery failure gives one accepted application, file errors, role closed mid-form, zero openings, unconfigured intake, recognition gallery, community deep link) | 120/120 |
| Production output scan (`.next`) | No fixture origin, fixture text, recorder, receiver, `.example` profiles or verification data |

The earlier suites start each browser as a returning visitor who declined analytics. The prompt only exists in the test build, and this keeps their keyboard-order expectations valid. Phase 5 tests the prompt itself.

Three kinds of expectation changed:

- Status checks are now scoped to `main`, because the consent announcer is also a status region.
- Service and role titles now carry their section ("Civil · Services").
- Canonicals are now absolute on the fixture origin.
| Homepage fold | 852 / 735 / 674 px, unchanged |

The discovery verification proves:

- **Publishing** adds each page's sitemap entry, canonical, preview image (200), BreadcrumbList and, for the role, JobPosting.
- **Withdrawing** removes them in the next build: pages and images return 404 and sitemap entries disappear.
- **The listed-only project** shows on the index but never gets a detail URL.
- **The same build without intake settings** drops JobPosting.
- **The fixture build** stays `noindex` with no trace of the production origin.

None of the verification data exists in the repository or in the delivered `.next` build.

Consent was verified from network activity: requests to the receiver were counted in the browser and at the receiver itself.

- **First visit, browsing without choosing:** 0 requests.
- **Decline:** 0 requests, including after a reload and further navigation. Only the choice is stored, and no cookies are set.
- **Accept:** the stand-in script loads once, the current page is recorded once, and then one event per navigation (filter, page 2, case study, Back, full load). Fragment links send nothing, and a reload sends one event.
- **Payloads** after filling the enquiry form and submitting a synthetic application contain only `type`, `path` and `at`.
- **Withdrawal** from the footer: 0 requests afterwards, and the stand-in script is removed.
- **Production:** no prompt, no settings button, and no request to any other origin.

### 8.9 Launch handover: what TGS supplies and what each input enables

**Public site**

| TGS supplies | Enables |
| --- | --- |
| The verified domain the site will be served from over HTTPS, set as `SITE_ORIGIN` at build time | Canonical links, `og:url` and preview images in shared links, `sitemap.xml` with the `Sitemap:` line in robots.txt, and Organization and BreadcrumbList structured data. Without it the site works but advertises no domain. |
| Approved records (§5.4, §6.4, §7.4): case studies, services, company story, approach, recognition | Each record's page, menu link, sitemap entry and title card, all in the same build |
| Per photograph: confirmation that it may be used in shared links (`clearedForSharing: true`) | A photographic preview for that case study or service instead of the branded card |
| Verified email, telephone and official profile URLs | Footer and contact details, plus `email`, `telephone` and `sameAs` in Organization data |
| Business name, hosting provider and log retention for the privacy notice | Removes the "Awaiting TGS confirmation" markers |
| After launch: access to a search console account for the domain | Submitting the sitemap and monitoring indexing. This is TGS's own account; the site needs no code change. |

**Enquiries**

| TGS supplies | Enables |
| --- | --- |
| The service that receives enquiries: `ENQUIRY_WEBHOOK_URL` and its own `ENQUIRY_WEBHOOK_TOKEN` (`docs/enquiry-delivery.md`) | The online enquiry form. Until then the contact page says online enquiries are unavailable and points to the verified details. |
| That service's name, storage location and retention period | Accurate enquiry wording in the privacy notice |

**Recruitment**

| TGS supplies | Enables |
| --- | --- |
| Approved careers content | `/careers` and `/careers/openings`, the menu group and their sitemap entries |
| Each role record | Its role page, openings list entry, title card, and a sitemap entry while it is open |
| Per role: date first advertised, work address with country (or remote countries) and employment type (`posting`) | JobPosting data for search engines' job listings, but only while the role is open and online applications are on |
| Applicant privacy wording; HR destination (`RECRUITMENT_WEBHOOK_URL`, `RECRUITMENT_WEBHOOK_TOKEN`); private storage (`RECRUITMENT_STORAGE_DIR`); malware scanning (`RECRUITMENT_CLAMD`); Cloudflare Turnstile keys; retention days with the daily purge scheduled (`docs/applications.md`) | Online applications with résumé upload. Role pages say "Apply", and JobPosting may declare `directApply`. With any one missing, roles stay readable and say online applications are not open. |
| Whether a consent checkbox is legally required | Adding it to the form, if needed |

**Optional analytics**

| TGS supplies | Enables |
| --- | --- |
| **Decision still open:** whether to use analytics at all and, if so, which provider. For the provider: who operates it, what it records, where the data is held, how long it is kept, any cookies it sets, and whether TGS's privacy law needs consent (the flow asks either way). | A developer implements `provider.ts`: `start`, `pageView`, `stop`, name, consent version and privacy sentences. That switches on the prompt, footer "Analytics settings", controls and wording on `/privacy`, and path-only page views after consent. Until then production has no analytics, no prompt, and no third-party requests. |

**First release (11 December 2026).** The production build has no approved TGS material yet: copy is provisional, photography is credited reference imagery, and every contact value is `null`. A visitor's journey stops at `/contact`, which has no form, email or phone. The minimum inputs for a first release are collected in `docs/first-release-content-request.md`.
