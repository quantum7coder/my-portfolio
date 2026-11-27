# Portfolio Website — Project & Architecture Guide v2 (`instruction.md`)

> **Purpose:** This document defines the architecture, visual system, components, and verification
> checklist for **Priyanshu Dey's Engineering Portfolio** (`E:\MyPortfolio`). It retains the F1 × CR7
> identity and content while upgrading the hero (two-line masked nameplate + cut-out portrait +
> telemetry boot intro + ink-fill CTAs), adding the **Pit Wall Radio** self-typing widget, and
> upgrading the **Projects** cards into an accessible 3D flip pattern.

---

## 1. Project Overview & Modular File Layout

- **Owner:** Priyanshu Dey — 3rd-year B.Tech Computer Science & Engineering student (Techno
  International New Town, MAKAUT) & IIT Madras Data Science Programme student (Diploma in Data
  Science, pursuing).
- **Focus Areas:** Robotics & Hardware, Embedded Systems, Computer Vision (OpenCV / EasyOCR),
  Machine Learning, and Data Science.
- **File Layout (Zero-Build Vanilla HTML/CSS/JS):**
  - `E:\MyPortfolio\index.html` — Semantic HTML5 markup, inline SVG charts/icons, and base64 hero &
    Team 404 photography.
  - `E:\MyPortfolio\css\base.css` — Reset, `:root` tokens, layout grids, `.semester-line-chart`,
    responsive breakpoints (`850px`, `560px`), and `@media print`.
  - `E:\MyPortfolio\css\theme-motion.css` — Dark F1 × CR7 theme, kinetic animations, masked hero
    nameplate, telemetry boot intro, ink-fill CTAs, Pit Wall Radio, 3D project flip cards, idols
    flip card, vision tiles, and `@media (prefers-reduced-motion: reduce)`.
  - `E:\MyPortfolio\js\portfolio.js` — Clean modular vanilla JS behaviors (no frameworks, no build
    step; works on both `file://` and `http://`).
  - `E:\MyPortfolio\assets\` — Local imagery for Idols & Vision sections.
  - `E:\MyPortfolio\AGENTS.md` — Active workspace coding standards.

---

## 2. Visual Design System & Aesthetic

- **Typography:** Google Font `Poppins` (300–900, normal & italic), `monospace` for SVG chart &
  telemetry labels.
- **Core Palette (`:root` tokens):**
  - Background: `#090809` (`--bg`), panels `--panel: #110e10`, `--panel2: #171113`.
  - Borders: `#382226` (`--line`).
  - Accents: Crimson/F1 Red (`#b51b28`, `#e10600`, `#ff5c66`), Championship Gold (`#ffd100`),
    Telemetry Cyan (`#00f0ff`).
  - Text: `#f3efed` (`--text`), muted `#b6a9a8` (`--muted`), dim `#776b6c` (`--dim`).

---

## 3. Hero Section — v2 Spec

- **3.1 Two-Line Masked Nameplate:** `PRIYANSHU` (crimson accent) and `DEY` (ink/outlined
  telemetry style) rendered at large viewport-relative scale, split into individual masked letters.
  Line 1 rises from below; Line 2 drops from above (right-to-left), staggered `~0.05s` per letter.
  Instant in place under `prefers-reduced-motion: reduce`.
- **3.2 Cut-Out Portrait with Parallax Drift:** Grayscale portrait layered in front of the
  nameplate (above the second name line, bleeding off the bottom edge). On fine-pointer desktop,
  portrait and name lines drift subtly opposite the cursor (`pointermove`, max ~15px). Disabled on
  touch and reduced motion.
- **3.3 Telemetry Boot Entrance:** ~1.5s first-paint intro with SVG/CSS wireframe trace → crimson/cyan
  sweep → circular radar-ping reveal. Skippable on any `keydown` or `pointerdown`. Absent under
  `prefers-reduced-motion: reduce`.
- **3.4 Ink-Fill CTAs:** `Explore GitHub ↗` and `LinkedIn ↗` pill buttons with expanding accent disc
  hover/focus fill, color inversion, and sliding arrow swap.

---

## 4. "Pit Wall Radio" Widget

- Telemetry radio card (`PIT WALL // TRANSMISSION`, `MSG 01 / 04`) placed directly under the hero.
- Cycles through 4 short first-person mindset lines (<120 chars) blending Verstappen precision and
  Ronaldo work ethic.
- Types at ~65ms/char (extra pause on punctuation), holds ~1.5s, flashes cyan border + checkmark/flag
  on "sent", and advances. Pauses when off-screen (`IntersectionObserver`) or tab hidden
  (`visibilitychange`). Instant full first message under `prefers-reduced-motion: reduce`.

---

## 5. Projects Section — 3D Flip Cards

- Retains all 5 existing projects & tags (`NEURASYNC`, `ClassRoom Compass AI`, `FloodWarden`,
  `Drone & Robotics Systems`, wide `Literary Consistency Detection Pipeline`).
- **Closed face:** Number/category, type badge, title, tag pills, and subtle flip cue.
- **Open face (on click / Enter / Space):** CSS 3D `rotateY(180deg)` reveal with project summary,
  tech stack, and close cue. Flips back on second click, `Escape`, or `blur`.
- **Accessibility:** Native `<button>` controls, `aria-expanded`, keyboard focus styling, and clean
  mobile/reduced-motion fallback.

---

## 6. Retained Sections & SGPA Chart Math

- Topbar, Stats Strip (`8.41`, `8.00`, `2nd`, `2×`), Teamwork (`404 Bots not found`), Journey,
  Education & Academics (`y = 148 - (SGPA - 8.0) * 160` for `8.09`, `8.34`, `8.64`, `8.57`,
  CGPA `8.41`), Technical Toolkit, Idols 3D flip card, Vision & Mission expandable tiles, and Footer
  are preserved intact with both inline base64 photos.
