# FRAME.md — Fast-Paced Short-Form Pacing & Motion Spec

Rules for building high-retention, zero-dead-air short-form videos (`15s–60s`) with snappy spring entrances and Whisper-synced kinetic captions in HyperFrames.

---

## 1. Timeline & Pacing Rules (Zero Dead Air)

- **Frame 0 Hook (`0.0s–1.5s`):** Start immediately on a bold visual + first spoken word. No fade-ins from black, no empty intro cards, no silence before voiceover.
- **Audio Tightness:** Trim all pauses `> 0.15s` in `output/voiceover.mp3` (or keep `edge-tts` phrasing tight). If a sentence breathes too long, split and tighten with FFmpeg.
- **Visual Beat Cadence:** Trigger a meaningful visual change (new scene, card reveal, camera punch-in, or highlight shift) every **`1.5s–2.5s`** maximum. Never hold a static frame for `> 3.0s`.
- **Seamless Transitions:** Use hard cuts on audio transients or `0.15s–0.20s` whip-slides / J-cuts where the next visual anticipates or lands right on the spoken word.

---

## 2. Snappy Spring Entrances (Deterministic GSAP)

All animations must be deterministic and seek-safe on HyperFrames' paused `window.__timelines` root timeline (no `Date.now()`, no `Math.random()`, no `repeat: -1`).

### Standard Motion Curves
- **Snappy Spring Entrance:** `ease: "back.out(1.7)"` or `ease: "power4.out"`
  - Duration: `0.24s–0.32s`
  - Transform: `y: 28 -> 0`, `scale: 0.92 -> 1.0`, `autoAlpha: 0 -> 1` (animate a child wrapper, never `.clip` directly).
- **Fast Exit:** `ease: "power3.in"`
  - Duration: `0.14s–0.18s`
  - Transform: `y: 0 -> -18`, `autoAlpha: 1 -> 0`.
- **Beat Punch-In (Emphasis):** `ease: "power2.out"`
  - Duration: `0.20s`
  - Transform: `scale: 1.0 -> 1.06` on key stats or punchlines.
- **Staggered List / Cards:** `stagger: 0.06s` (max `0.08s`) so multi-item reveals feel crisp, never sluggish.

---

## 3. Kinetic Word-by-Word Captions

Captions are driven by Whisper's `--word_timestamps True` JSON output (`output/voiceover.json`) and rendered inside a dedicated `data-track-kind="captions"` host.

### Chunking & Placement
- **Chunk Size:** `2–4` words per line (or `1` word solo for high-impact punchlines).
- **Position:** Centered horizontally, `bottom: 22%` (inside the 80% title-safe zone and above platform UI chrome).
- **Legibility:** Crisp drop shadow (`0 4px 20px rgba(0, 0, 0, 0.95)`) or dark pill (`rgba(9, 9, 11, 0.78)` with `1px solid rgba(255, 255, 255, 0.08)`).

### Word-by-Word Animation
- **Group Entrance:** `0.12s` snap-in (`scale: 0.94 -> 1.0`, `y: 10 -> 0`, `ease: "power3.out"`) on the first word's `start` timestamp.
- **Active Word State:** At each word's exact Whisper `start` time:
  - Color switches from `#FFFFFF` to `#00F0FF` (`--accent-cyan`).
  - Micro-pop: `scale: 1.0 -> 1.12 -> 1.0` over `0.12s` (`ease: "back.out(2)"`).
- **Spoken / Past Words:** Return to `#FFFFFF` (or `#94A3B8` if de-emphasizing) so the eye locks onto the active cyan word.

---

## 4. Production Checklist (Before Render)

1. **Voiceover & Transcript:** `edge-tts` audio generated, dead air trimmed, Whisper `--word_timestamps True` JSON verified.
2. **HyperFrames Check:** Run `npx hyperframes check` — zero errors, zero layout/contrast warnings.
3. **Frame Inspection:** Run `npx hyperframes snapshot --at 0.5,2,5,10` to verify contrast, safe zones, and spring landing states.
4. **Final Assembly & Verify:** Merge with `ffmpeg -y`, then run `ffprobe` to confirm exact duration, `1080×1920` resolution, `30 fps`, and synced AAC audio.
