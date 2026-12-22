# DESIGN.md — Bold Minimalist Dark-Mode Aesthetic

A high-contrast, carbon-black visual system with crisp white typography and a single electric cyan accent. Built for maximum legibility on mobile screens and clean, distraction-free storytelling in HyperFrames.

---

## 1. Color System

| Token | Hex / Value | Role | Usage Rules |
| :--- | :--- | :--- | :--- |
| `--bg-carbon` | `#09090B` | Primary canvas | Default background for all scenes |
| `--bg-elevated` | `#121216` | Cards, pills, containers | Subtle separation without breaking dark mode |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | Dividers, card strokes | `1px` crisp borders; never heavy outlines |
| `--text-primary` | `#FFFFFF` | Headlines, active copy | Primary focal text (21:1 contrast on `#09090B`) |
| `--text-secondary` | `#94A3B8` | Labels, metadata, subtitles | Supporting context only; never for key hooks |
| `--accent-cyan` | `#00F0FF` | **Single** brand accent | Active caption words, key metrics, CTAs, highlights |
| `--accent-cyan-glow` | `rgba(0, 240, 255, 0.22)` | Subtle emphasis | Soft text/box glow or 10% tint pill backgrounds |

### Color Discipline
- **One Accent Only:** Never introduce secondary neon colors (no purple, magenta, green, or amber competing with `#00F0FF`).
- **Semantic Exception:** Only use `#FF3B30` (danger) or `#22C55E` (success) if a data comparison explicitly requires red vs. green; otherwise, use `#00F0FF` vs. `#94A3B8`.
- **Negative Space:** Keep 35–45% of every frame open `#09090B` carbon-black space so the white type and cyan accent hit immediately.

---

## 2. Typography

- **Display & Headings:** Geometric sans-serif (`Inter`, `Space Grotesk`, or `Plus Jakarta Sans` loaded via `@font-face` in `assets/fonts/`).
- **Monospace / Data:** `JetBrains Mono` for code, timestamps, and live counters (`font-variant-numeric: tabular-nums`).

### Type Scale (1080×1920 Vertical)

| Role | Size | Weight | Line Height | Tracking | Color |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hook / Hero Display** | `84px–108px` | `800` | `0.98` | `-0.035em` | `#FFFFFF` |
| **Scene Headline** | `56px–72px` | `700` | `1.05` | `-0.025em` | `#FFFFFF` |
| **Kinetic Caption** | `52px–64px` | `800` | `1.12` | `-0.02em` | `#FFFFFF` + `#00F0FF` active word |
| **Body / Callout** | `36px–42px` | `500` | `1.30` | `-0.01em` | `#E2E8F0` |
| **Micro Label / Tag** | `22px–26px` | `600` | `1.20` | `+0.08em` (uppercase) | `#94A3B8` or `#00F0FF` |

---

## 3. Layout & Safe Zones

- **Primary Format:** `1080×1920` (9:16 vertical short-form) at `30 fps` (or `1920×1080` for 16:9).
- **Action-Safe Box (90%):** Keep all visual elements inside `54px` horizontal / `96px` vertical margins.
- **Title-Safe Box (80%):** Keep all headlines, captions, and UI cards inside `108px` horizontal / `192px` vertical margins.
- **Platform UI Clearance (9:16):**
  - Top `220px`: Clear for status bar / Reels & Shorts header.
  - Bottom `360px`: Clear for platform description, handle, and audio bar.
  - Right `120px` (lower half): Clear for like/comment/share buttons.

---

## 4. Surfaces & Visual Components

- **Minimal Cards:** Background `#121216`, `1px solid rgba(255, 255, 255, 0.08)`, `border-radius: 16px`, `padding: 28px 32px`.
- **Accent Pill / Tag:** Background `rgba(0, 240, 255, 0.10)`, `1px solid rgba(0, 240, 255, 0.35)`, text `#00F0FF`, `border-radius: 999px`.
- **Background Texture (Optional):** Ultra-subtle `1px` grid (`rgba(255, 255, 255, 0.03)` at `48px` spacing) or a single off-center radial vignette (`rgba(0, 240, 255, 0.06)`)—never noisy gradients.

---

## 5. Drop-In CSS Variables (`index.html`)

```css
:root {
  --bg-carbon: #09090b;
  --bg-elevated: #121216;
  --border-hairline: rgba(255, 255, 255, 0.08);
  --text-primary: #ffffff;
  --text-secondary: #94a3b8;
  --accent-cyan: #00f0ff;
  --accent-cyan-glow: rgba(0, 240, 255, 0.22);
}
```
