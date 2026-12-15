# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/gredoz/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Gredoz
**Updated:** 2026-12-15
**Category:** B2B Software, Hardware & Data Solutions (Kurdistan & Iraq)
**Design Dials:** Variance 6/10 (Architectural Asymmetric) | Motion 4/10 (Desktop Gaussian Blur-Fade, Mobile Compositor Fade) | Density 2/10 (Spacious Editorial)

---

## Global Rules

### Brand Color System (Preserved Brand Identity)

Gredoz preserves its signature **Knot Orange** (`#E15813`) and **Logo Deep Navy** (`#152852`) alongside high-contrast neutral light and dark surfaces. Brand orange is used **surgically** (primary CTA actions, active navigation indicators, featured border rules, key phrase emphasis, sketch accents, and focus rings) — never as large background floods or decorative status dots.

| Role | Light Mode | Dark Mode (Default) | CSS Variable |
|------|------------|---------------------|--------------|
| Brand Accent (Knot Orange) | `#E15813` (`oklch(0.632 0.185 41.7)`) | `#E15813` (`oklch(0.632 0.185 41.7)`) | `--brand` |
| Brand Hover | `#C94B0F` (`oklch(0.575 0.185 41.7)`) | `#EE6A28` (`oklch(0.675 0.185 41.7)`) | `--brand-hover` |
| Brand Foreground | `#FFFFFF` (`oklch(0.99 0 0)`) | `#FFFFFF` (`oklch(0.99 0 0)`) | `--brand-foreground` |
| Brand Subtle Tint | `oklch(0.632 0.185 41.7 / 9%)` | `oklch(0.632 0.185 41.7 / 14%)` | `--brand-subtle` |
| Logo Navy | `#152852` (`oklch(0.24 0.065 262)`) | `#152852` (`oklch(0.24 0.065 262)`) | `--brand-navy` |
| Canvas Background | `#FFFFFF` (`oklch(1 0 0)`) | `#090909` (`oklch(0.14 0 0)`) | `--background` |
| Subtle Surface | `#F7F7F5` (`oklch(0.978 0.002 80)`) | `#111111` (`oklch(0.168 0 0)`) | `--surface` |
| Card Background | `#FFFFFF` (`oklch(1 0 0)`) | `#141414` (`oklch(0.185 0 0)`) | `--card` |
| Foreground Ink | `#0A0A0A` (`oklch(0.145 0 0)`) | `#FAFAFA` (`oklch(0.985 0 0)`) | `--foreground` |
| Muted Ink | `oklch(0.46 0 0)` | `oklch(0.70 0 0)` | `--muted-foreground` |
| Hairline Border | `oklch(0.915 0 0)` | `oklch(1 0 0 / 10%)` | `--border` |

---

### Typography & Multilingual RTL Rules

- **Primary Font (Latin, Arabic, Kurdish)**: `Arkan_Graphik` (`--font-arkan` attached to `<html>`, weights `400`, `500`, `600` via `next/font/local`).
- **No Monospace / Uppercase Captions on Localized Text**: Never apply `font-mono`, `uppercase`, or wide letter-spacing (`tracking-wider`, `tracking-[...]`) to localized copy, labels, or Arabic/Kurdish (`html[dir="rtl"]`) text. In `globals.css`, `html[dir="rtl"]` binds `--font-mono` to `var(--font-arkan)` and unlayered `html[dir="rtl"] * { letter-spacing: 0; }` overrides utility tracking classes across Arabic and Kurdish scripts.
- **Scale & Proportions**:
  - Homepage Hero H1: `text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight leading-[1.12] md:leading-[1.08] text-balance`
  - Subpage `PageHero` H1: `text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight leading-[1.1] text-balance`
  - Profile H1 (`/team/[slug]`): `text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-balance`
  - Section Heading H2: `text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.14] text-balance`
  - Pillar / Card Heading H3: `text-lg` to `text-2xl` (and `text-2xl sm:text-3xl` on `/services` pillars) `font-medium tracking-tight`
  - Body Copy: `text-sm sm:text-base leading-relaxed font-normal`
- **RTL Support (`ar` & `ku` default)**:
  - Use logical CSS utilities exclusively (`ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`, `border-s-*`).
  - Mirror directional icons (`ArrowRight`, `ArrowLeft`) with `rtl:rotate-180` and `ArrowUpRight` with `rtl:-scale-x-100`.
  - Wrap phone numbers and email addresses with `dir="ltr"` and `w-fit`.

---

### Editorial Hand-Drawn Sketch System

- **Component**: `<EditorialSketch />` (`src/components/ui/editorial-sketch.tsx`) renders theme-paired, auto-trimmed 32-bit RGBA transparent PNG line sketches (`public/images/sketches/{motif}-{light,dark}.png`) via `next/image` without opaque bounding boxes or CSS blend hacks.
- **Six Curated Motifs**:
  - `hero`: Architectural isometric cube with Knot Orange thread (`Hero.tsx`, `eager` LCP priority, subtle desktop `.animate-hero-float` + warm radial halo).
  - `knot`: Unravelling knot sketch (`AboutStats.tsx`, `flipRtl`).
  - `process`: Four-node delivery flow line (`Process.tsx`, `flipRtl`).
  - `collab`: Interlocking partnership rings (`EngagementModels.tsx`).
  - `systems`: Connected hardware/software/data topology (`Faq.tsx`).
  - `footer`: Panoramic signature line art (`footer.tsx`, `flipRtl`).

---

### Architectural Layout & Geometry

- **Container Width**: `max-w-7xl mx-auto px-5 sm:px-6` across all headers, heroes, sections, and footer (`max-w-3xl mx-auto px-5 sm:px-6` on `/team/[slug]`).
- **Mobile Header**: Compact `size-8 md:size-9` (`32x32` mobile / `36x36` desktop) header utility buttons with opaque `bg-background` when scrolled on mobile and `md:bg-background/85 md:backdrop-blur-md` on desktop.
- **Theme-True Tonal Rhythm**: Sections step exclusively between `--background` (`default`) and `--surface` (`subtle`) within the active Light or Dark theme, with directional `bordered` (`true | "top" | "bottom"`) preventing double `2px` seams.
- **Luxury Whitespace Cadence**:
  - Homepage Hero: `min-h-[100svh] md:min-h-[100dvh]` full opening stage.
  - Subpage `PageHero`: `pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20` with clean single `border-b`.
  - Standard `<Section>`: `py-20 sm:py-24 md:py-28 lg:py-32` (`compact`: `py-14 sm:py-16 md:py-20`).
- **Scroll Motion**: Bidirectional reveal transitions (`Reveal`) use compositor-only `opacity` + `translateY` on touch/mobile and desktop Gaussian blur-fade (`blur(5px)` -> `none`) under `@media (min-width: 768px) and (hover: hover)`, releasing GPU layers (`filter: none; transform: none;`) when settled and honoring `prefers-reduced-motion: reduce`. Lenis smooth scrolling activates only on fine-pointer desktop devices.
- **Background Restraint**: `.bg-tech-grid` and `AmbientGlow` are reserved for `Hero` (`opacity-45`) and `PageHero` (`opacity-50` / `opacity-40`).

---

### Site-Wide Page Hierarchy & Tonal Rhythm

#### Homepage (`/[locale]`) — Theme-True Tonal Cadence
1. **Hero (`default`, `100svh`/`100dvh`)**: Two-tier stage — centered 12-col split with `hero` sketch, display headline, subheadline, and single primary CTA (`Talk to us`); horizon hairline; lower 3-discipline anchor bar (`Software`, `Hardware`, `Data`).
2. **About (`subtle`, `bordered`)**: Two-column manifesto with `knot` sketch + `/about` link.
3. **Services (`default`)**: Three open hairline columns (icon, title, concise 1-sentence summary, `Learn more` link to `/services#{pillar}`).
4. **Process (`subtle`, `bordered`)**: Split header with `process` sketch + 4-step delivery rail (`Listen`, `Plan`, `Build`, `Support`).
5. **Features (`default`)**: Three clean principle columns.
6. **Engagement Models (`subtle`, `bordered`)**: Split header with `collab` sketch + 3 partnership cards (top 2 highlights each, Turnkey accented with `border-t-2 border-t-brand`) + 4 concise guarantees.
7. **FAQ (`default`)**: 12-column split (sticky header + `systems` sketch, hairline-divided accessible accordion starting collapsed).
8. **CTA (`subtle`, `bordered="top"`)**: Split closing banner with brand-orange action button.
9. **Footer (`default`, `border-t`)**: Top editorial signature band with `footer` sketch + 4-column theme-true footer with localized Erbil contact info.

#### Subpages
- **`/about`**: `<PageHero />` -> Story + 3 discipline pillars (`subtle`, `bordered="bottom"`) -> Values (`default`) -> Erbil HQ Specs (`subtle`, `bordered`) -> `<Team />` (`default`) -> `<Cta surface="subtle" />`.
- **`/services`**: `<PageHero />` with interactive discipline jump buttons -> 4-metric strip (`subtle`, `compact`, `bordered="bottom"`) -> `<ServicePillar />` bands (`default`) -> `<Process surface="subtle" bordered="top" />` -> `<Cta surface="default" />`.
- **`/team`**: `<PageHero />` -> `<Team showHeader={false} />` minimal directory (`default`: glyph + name + role + arrow) -> `<Cta surface="subtle" />`.
- **`/team/[slug]`**: Minimal `max-w-3xl` editorial blog profile: back link -> author header -> overview prose -> expertise -> technologies -> other members.
- **`/contact`**: `<PageHero />` -> 12-col split (`ContactInfo` ledger + `ContactForm` in `<Suspense>`) -> 3-step response process (`subtle`, `bordered="top"`).

---

### React 19 & Next.js 16 Implementation Contract

- **Server Components by Default**: All pages, metadata generators, and static sections are async Server Components using `getTranslations`, `setRequestLocale`, and `buildPageMetadata` (`src/lib/seo.ts`).
- **Client Leaves Only**: `Navbar`, `ThemeToggle`, `LanguageSwitcher`, `ThemeProvider`, `SmoothScroll`, `Reveal`, `FaqAccordion`, `ContactForm`, `Drawer`, and `DropdownMenu`.
- **Server-Safe Button Variants**: `buttonVariants` lives in `src/components/ui/button-variants.ts` without client-only imports so RSCs can style `<Link>` elements safely.
- **Zero Duplication**: Shared `<Section>`, `<SectionHeader>`, `<PageHero>`, `<EditorialSketch>`, `<BrandLogo>`, `brandRich`, `buildPageMetadata`, `<Process>`, `<Cta>`, and `<ServicePillar>`.

---

### Pre-Delivery Checklist

- [x] No status badges, eyebrow/kicker labels above headers, or section/card numbering (`01`, `02`, `03`)
- [x] No `font-mono` or letter-spaced uppercase captions on Kurdish/Arabic or localized UI text
- [x] No emojis in UI, code, or documentation
- [x] Consistent Lucide icons, `rtl:rotate-180` on directional arrows, `aria-hidden="true"` on decorative icons
- [x] Visible `:focus-visible` outlines (`--ring`) and semantic heading order (`h1` -> `h2` -> `h3`) on all routes
- [x] WCAG 4.5:1+ contrast across Light and Dark themes (no jarring inverted bands)
- [x] `prefers-reduced-motion` respected in CSS, `Reveal`, and `SmoothScroll`
- [x] Clean `tsc --noEmit`, `npm run lint`, and `npm run build` across `en`, `ar`, `ku`
