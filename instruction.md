# Portfolio Website — Project & Architecture Guide v3 (`instruction.md`)

> **Purpose:** Architecture, visual system, section placement and verification checklist for
> **Priyanshu Dey's Engineering Portfolio**. v3 keeps the F1 × CR7 identity but **simplifies it**,
> fixes the hero name-wrapping bug, replaces the hero with a poster-style "BUILD" landing section,
> and adds a closing "side-profile" section.
>
> **Agent rule #1 — Do not overdo the theme.** F1 × CR7 is a *flavour*, not a costume. Use the
> crimson/gold palette, telemetry labels and the Pit Wall Radio card as accents. Do NOT add new
> decorative effects beyond what is listed here. When in doubt, remove rather than add.
>
> **Agent rule #2 — Learn the site first.** Before editing, read the existing repo (folder
> structure, CSS files, React components, tokens in `:root`) and *follow the structure that already
> exists*. Do not reorganise folders. Reuse existing tokens, components and naming.

---

## 0. Reference Files (provided by the owner — read these before coding)

Place/keep these in the repo under `/reference/` (create the folder if missing). Treat them as the
source of truth for layout and component code:

| File | What it is | Where it is used |
|---|---|---|
| `reference/hero-create.png` | Orange "CREATE" poster hero (Semaan) | **Layout reference for the Hero / landing section (§3)** |
| `reference/ending-less-is-more.png` | Dark "less is more." page with side-profile portrait over a yellow circle | **Layout reference for the Closing section (§7)** |
| `reference/bug-name-vertical-1.png`, `bug-name-vertical-2.png` | Screenshots of the current hero bug (letters stacked vertically) | **Bug to fix (§2)** |
| `reference/particle-title.tsx` + `reference/demo.tsx` | `ParticleTitle` React/TS component (canvas text → dust → text) | **Optional single use, §6** |
| Prompt / CSS link supplied by the owner | Extra prompts and styling snippets | Merge into `css/theme-motion.css` or the matching component CSS; never overwrite existing tokens |

The two layout references are for **composition, proportion and hierarchy only**. Do not copy
their colours, logos, brand names ("Semaan", "mnmlst.") or placeholder text.

---

## 1. Project Overview & File Layout

- **Owner:** Priyanshu Dey — 3rd-year B.Tech CSE student (Techno International New Town, MAKAUT) &
  IIT Madras Data Science Programme student (Diploma in Data Science, pursuing).
- **Focus:** Robotics & Hardware, Embedded Systems, Computer Vision (OpenCV / EasyOCR), Machine
  Learning, Data Science.
- **Structure:** Keep the structure the agent created in the previous iteration (separate CSS and
  React components). Original vanilla layout for reference:
  `index.html`, `css/base.css`, `css/theme-motion.css`, `js/portfolio.js`, `assets/`, `AGENTS.md`.
- **If the project uses shadcn + Tailwind + TypeScript:** put `ParticleTitle` in
  `/components/ui/particle-title.tsx`. This folder is the shadcn convention; imports like
  `@/components/ui/...` and the CLI's generated components depend on it, so create it if absent.
- **If it does NOT use shadcn / Tailwind / TypeScript:** do not migrate the whole site for one
  component. Either skip `ParticleTitle` (§6) or set up Tailwind + TS via the shadcn CLI
  (`npx shadcn@latest init`) in a way that does not break the existing CSS. Ask the owner first.

---

## 2. Bug Fix — Name Rendering in Vertical Columns (do this FIRST)

**Symptom (see bug screenshots):** the oversized hero letters (e.g. `E`, `Y`) are stacked one per
line down the page, overlapping the portrait card.

**Likely cause:** the per-letter masked spans lost horizontal layout — the line wrapper is not a
nowrap flex/inline row, or each letter is `display: block`, or the wrapper is inside a narrow
column that forces a wrap per letter.

**Required fix:**
- Each name line wrapper: `display: flex; flex-wrap: nowrap; white-space: nowrap;` (or
  `display: inline-block; white-space: nowrap`).
- Each letter span: `display: inline-block` — never `block`.
- Wrapper must not sit inside a `width`-constrained grid cell; allow `overflow: visible` on the
  wrapper and clip only the individual letter masks.
- Add `aria-label="Priyanshu Dey"` on the heading and `aria-hidden="true"` on the split letters.
- Verify at 1920, 1440, 1024, 768 and 390 px widths that the name is always **horizontal on one
  line per word**.

> In v3 the giant name nameplate is **retired** (see §3). The fix still applies to any remaining
> split-letter text. Remove the now-unused masked-letter and cursor-parallax code so the bug cannot
> return.

---

## 3. Hero / Landing Section — "BUILD." Poster Layout

**Placement:** the first full-viewport section directly under the topbar (the landing section the
visitor sees after the page loads and the first scroll begins). Reference: `reference/hero-create.png`.

**Layout (desktop ≥ 850px, 3 zones in one `min-height: 100vh` grid):**
1. **Left zone (≈ 45% width) — statement.**
   - Eyebrow (small, letter-spaced, telemetry mono): `PRIYANSHU DEY · B.TECH CSE · IIT MADRAS DS`.
   - Giant condensed uppercase word **`BUILD.`** (`font-size: clamp(5rem, 16vw, 15rem)`,
     `line-height: .85`, white, tight tracking). Add Google Font **Anton** (or *Bebas Neue*) for
     this one display word only; everything else stays Poppins.
   - Two-line subcopy under it (Poppins 300, muted): `Hardware that moves.` / `Models that learn.`
   - Pill CTA **`VIEW WORK ↗`** — white pill, soft red glow, links to `#projects`. A second ghost
     CTA `GITHUB ↗` may sit beside it. Keep the existing ink-fill hover (§3.2).
2. **Centre zone — cut-out portrait.** The owner's photo (background removed, PNG/WebP, grayscale
   with a subtle crimson rim light) overlapping the right edge of the word `BUILD.` — the head
   sits *in front of* the last letters, exactly like the reference. Portrait bleeds off the bottom
   edge. If a transparent cut-out is not available yet, use the existing portrait with a CSS
   `mask-image` fade and flag it in the PR notes as a placeholder.
3. **Right zone (≈ 20%) — availability block.**
   - Tiny label `AVAILABLE FOR ●` (crimson dot, gentle pulse).
   - Heading `Internships & Research Projects` (Poppins 500, 1.5rem).

**Background:** left ~55% a diagonal crimson-to-black gradient
(`linear-gradient(120deg, #b51b28 0%, #5a0f17 45%, var(--bg) 100%)`) with one large soft
circle shape behind the head (like the reference's orange blob). Right side stays dark `--bg`.
No white panel — the reference's white right side becomes the dark theme's `--panel`.

**Mobile (< 850px):** stack — eyebrow, `BUILD.` (≈ 28vw), portrait, subcopy, CTAs, availability
block. Portrait max-height 55vh. Everything horizontal, no letter wrapping.

**3.1 Motion (keep minimal):** one fade-and-rise of the word + portrait (≤ 600ms, single
`@keyframes`). No cursor parallax, no masked-letter staggering, no telemetry boot intro (remove it
from the DOM/CSS/JS). All motion off under `prefers-reduced-motion: reduce`.

**3.2 Ink-fill CTAs:** keep the existing expanding-disc hover/focus fill and sliding arrow.

---

## 4. Visual Design System (unchanged, restated for consistency)

- **Typography:** `Poppins` (300–900) for all text; `Anton` for the single hero word and the
  closing-section words only; `monospace` for telemetry labels and chart text.
- **Tokens (`:root`):** `--bg #090809`, `--panel #110e10`, `--panel2 #171113`, `--line #382226`,
  crimson `#b51b28 / #e10600 / #ff5c66`, gold `#ffd100`, cyan `#00f0ff` (use sparingly),
  `--text #f3efed`, `--muted #b6a9a8`, `--dim #776b6c`.
- **Accent budget:** crimson = primary accent; gold = only the closing-section circle and chart
  highlights; cyan = Pit Wall Radio "sent" flash only.

---

## 5. Pit Wall Radio Widget (retained)

- Placed directly under the hero. Card: `PIT WALL // TRANSMISSION`, `MSG 01 / 04`.
- 4 first-person mindset lines (< 120 chars), typed ~65 ms/char, hold ~1.5 s, cyan flash on "sent",
  then advance. Pauses off-screen (`IntersectionObserver`) and on tab hidden. Full first message
  instantly under `prefers-reduced-motion: reduce`.

---

## 6. Optional: `ParticleTitle` Component (use at most ONCE)

- Source: `reference/particle-title.tsx` → `/components/ui/particle-title.tsx` (see §1 for
  prerequisites). Import: `import { ParticleTitle } from "@/components/ui/particle-title";`
- **Single approved use:** the section interlude between *Projects* and *Education*, with
  `text="From hardware to intelligence."`. Do not use it for the hero, the closing section, or any
  other heading.
- Props: `text` (string), `className` (string). Needs no assets and no extra npm packages.
  It follows `<html class="dark">` / `data-theme="dark"`; make sure the site sets one of them.
- The component has a fixed `h-[360px]`; on mobile override with `className="h-[220px]"`.
- Its palette is neutral grey/blue. If it looks off-brand, adjust the `DARK` palette blobs toward
  crimson (`[181,27,40]`) — change nothing else in the engine.
- If the project is not React/TS/Tailwind, **skip this section entirely**.

---

## 7. Closing Section — "Less is more" Side-Profile Layout

**Placement:** the **last content section, directly above the footer**, after Technical Toolkit /
Idols / Vision & Mission. Reference: `reference/ending-less-is-more.png`.

**Layout (desktop):** full-width dark section (`--bg`), 3 zones:
1. **Left:** small mono wordmark `PRIYANSHU.DEY` top-left; lower-left a 2-line paragraph (muted):
   `Robotics, embedded systems and machine learning — built with curiosity.` and an underlined
   text link `Get in touch` (mailto / LinkedIn).
2. **Centre:** a large **gold circle** (`#ffd100`, ≈ 38vw, `border-radius: 50%`) with the owner's
   **side-profile portrait** (grayscale cut-out, facing right toward the text) overlapping it,
   head partially breaking the circle's top edge like the reference.
3. **Right:** stacked giant Anton words, right-aligned, three lines:
   **`HARDWARE`** / **`TO`** / **`INTELLIGENCE.`** (the final line may run off the bottom edge,
   as "more." does in the reference). Size `clamp(3rem, 9vw, 9rem)`, white.

**Asset:** needs a side-profile cut-out at `assets/profile-side.png`. If it does not exist, ask the
owner to supply one; until then use the existing portrait cropped to the head, mirrored so it
faces the text, and note it as a placeholder.

**Mobile:** stack — wordmark, circle + portrait, the three words (left-aligned, ≈ 15vw), paragraph,
link. Footer follows.

**Motion:** one fade-in on scroll (`IntersectionObserver`, once). Nothing else.

---

## 8. Projects Section — 3D Flip Cards (retained)

All 5 projects and tags unchanged (`NEURASYNC`, `ClassRoom Compass AI`, `FloodWarden`,
`Drone & Robotics Systems`, wide `Literary Consistency Detection Pipeline`). Closed face: number,
badge, title, tag pills, flip cue. Open face (click / Enter / Space): `rotateY(180deg)` with summary,
tech stack, close cue; flips back on second click, `Escape`, or blur. Native `<button>`,
`aria-expanded`, visible focus ring, reduced-motion fallback.

---

## 9. Retained Sections (preserve intact)

Topbar, Stats Strip (`8.41`, `8.00`, `2nd`, `2×`), Teamwork (`404 Bots not found`), Journey,
Education & Academics (SGPA chart `y = 148 - (SGPA - 8.0) * 160` for `8.09`, `8.34`, `8.64`,
`8.57`, CGPA `8.41`), Technical Toolkit, Idols 3D flip card, Vision & Mission tiles, Footer. Keep
inline base64 photos working.

**Section order (top → bottom):** Topbar → **Hero "BUILD." (§3)** → Pit Wall Radio (§5) → Stats →
Teamwork → Journey → Projects (§8) → *[optional ParticleTitle interlude (§6)]* → Education →
Toolkit → Idols → Vision & Mission → **Closing "Hardware to Intelligence" (§7)** → Footer.

---

## 10. Verification Checklist

- [ ] Name/words never wrap one-letter-per-line at 390, 768, 1024, 1440, 1920 px
- [ ] Telemetry boot intro, masked-letter nameplate and cursor parallax fully removed
- [ ] Hero matches `reference/hero-create.png` composition (word + overlapping portrait + availability block) in the crimson/dark palette
- [ ] Closing section matches `reference/ending-less-is-more.png` composition, sits directly above the footer
- [ ] No brand names or placeholder text from the references copied
- [ ] `ParticleTitle` used at most once, or skipped if the stack does not support it
- [ ] No new colours, fonts (beyond Anton) or effects added beyond this document
- [ ] `prefers-reduced-motion: reduce` disables all animation
- [ ] Lighthouse accessibility ≥ 95; keyboard focus visible on all buttons/cards
- [ ] Works on `file://` and `http://`; existing folder structure unchanged
- [ ] Notes in the PR list any placeholders (portrait cut-out, side-profile photo)
