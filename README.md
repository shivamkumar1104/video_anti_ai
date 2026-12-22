# video_anti_ai

An agent-driven short-form video production pipeline for creating high-retention, `1080×1920` (9:16) vertical videos using **Edge TTS**, **OpenAI Whisper**, **HyperFrames** (HTML/CSS/GSAP), and **FFmpeg**.

---

## Overview

`video_anti_ai` pairs a strict visual design system ([`DESIGN.md`](DESIGN.md)) and pacing specification ([`FRAME.md`](FRAME.md)) with modular AI agent skills and rules in [`.agent/`](.agent/). Every video follows a deterministic, code-first workflow—from script-to-speech synthesis and word-level timestamp extraction to GSAP-driven motion graphics and final muxing.

### Key Features

- **Automated Voiceover (`edge-tts`)**: Generates natural narration (`output/voiceover.mp3`) and initial VTT subtitles.
- **Word-Level Kinetic Captions (`whisper`)**: Extracts exact word timestamps (`--word_timestamps True`) to drive frame-accurate caption animations.
- **Deterministic Motion Graphics (`hyperframes` + GSAP)**: Builds modular HTML/CSS compositions (`hook`, `core`, `outro`, `captions`) in [`my-video/`](my-video/) with seek-safe GSAP timelines.
- **Bold Minimalist Dark-Mode System**: High-contrast `#09090B` carbon-black canvas, `#FFFFFF` typography, and a single `#00F0FF` electric cyan accent—formatted with Reels/Shorts safe zones.
- **Lossless Assembly & Verification (`ffmpeg` / `ffprobe`)**: Merges rendered video with narration and verifies duration, resolution, frame rate, and audio streams.

---

## Project Structure

```text
video_anti_ai/
├── .agent/
│   ├── rules/
│   │   └── video-pipeline.md        # Mandatory 5-step production order
│   └── skills/
│       ├── edge-tts-voiceover/      # Edge TTS narration workflow
│       ├── whisper-captions/        # Whisper word-timestamp transcription
│       └── ffmpeg-editor/           # FFmpeg/FFprobe trim, mux, and verify
├── my-video/                        # HyperFrames video project
│   ├── assets/                      # Audio & media assets (e.g., voiceover.mp3)
│   ├── compositions/                # Modular scene & caption compositions
│   │   ├── hook.html
│   │   ├── core.html
│   │   ├── outro.html
│   │   └── captions.html
│   ├── hyperframes.json             # HyperFrames configuration
│   ├── index.html                   # Main timeline & CSS design tokens
│   ├── meta.json                    # Project metadata
│   └── package.json                 # Preview, check, render, and share scripts
├── raw videos/                      # Source footage (gitignored)
├── style reference/                 # Visual & pacing references
├── output/                          # Generated voiceovers, transcripts, renders (gitignored)
├── export/                          # Final deliverables (gitignored)
├── DESIGN.md                        # Color, typography, and safe-zone spec
├── FRAME.md                         # Pacing, GSAP curves, and caption spec
└── README.md
```

---

## Prerequisites

Ensure the following tools are installed and available on your `PATH`:

- **Node.js & npm** (for HyperFrames CLI via `npx --yes hyperframes@0.10.60`)
- **Python** with:
  - [`edge-tts`](https://github.com/rany2/edge-tts) (`pip install edge-tts`)
  - [`openai-whisper`](https://github.com/openai/whisper) (`pip install openai-whisper`)
- **FFmpeg & FFprobe** (for media inspection, trimming, and final muxing)

---

## Production Pipeline

Follow the 5-stage workflow defined in [`.agent/rules/video-pipeline.md`](.agent/rules/video-pipeline.md):

### 1. Generate Voiceover (`edge-tts`)

Synthesize narration from your script and inspect its exact duration:

```bash
edge-tts --voice "en-US-AndrewNeural" --text "<script>" --write-media output/voiceover.mp3 --write-subtitles output/voiceover.vtt
ffprobe -v quiet -print_format json -show_format -show_streams output/voiceover.mp3
```

*(For longer scripts, pass `--file script.txt` instead of `--text`. Run `edge-tts --list-voices` to browse available voices.)*

### 2. Extract Word-Level Timestamps (`whisper`)

Generate `.json`, `.srt`, `.vtt`, `.tsv`, and `.txt` outputs with word-level timing for kinetic captions:

```bash
whisper output/voiceover.mp3 --model base --word_timestamps True --output_format all --output_dir output/
```

### 3. Build & Render Scenes (`hyperframes`)

Author or update scenes in [`my-video/compositions/`](my-video/compositions/) timed to `output/voiceover.json`, then validate and render from [`my-video/`](my-video/):

```bash
cd my-video

# Live browser preview
npm run dev

# Validate layout, contrast, and timeline integrity
npm run check

# Inspect key frames (optional)
npx --yes hyperframes@0.10.60 snapshot --at 0.5,2,5,10

# Render video
npm run render
```

### 4. Assemble Final Video (`ffmpeg`)

Merge the rendered HyperFrames video with the Edge TTS voiceover:

```bash
ffmpeg -y -i output/render.mp4 -i output/voiceover.mp3 -c:v copy -c:a aac -shortest output/final.mp4
```

### 5. Verify Output (`ffprobe`)

Confirm final duration, `1080×1920` resolution, `30 fps` frame rate, and synced AAC audio:

```bash
ffprobe -v quiet -print_format json -show_format -show_streams output/final.mp4
```

---

## Design & Motion Standards

- **Visual System ([`DESIGN.md`](DESIGN.md))**: Carbon-black (`#09090B`) background, elevated surfaces (`#121216`), crisp white (`#FFFFFF`) headlines, slate (`#94A3B8`) metadata, and a single electric cyan (`#00F0FF`) accent. Reserves `35–45%` negative space and respects 9:16 platform UI safe zones (top `220px`, bottom `360px`, lower-right `120px`).
- **Pacing & Motion ([`FRAME.md`](FRAME.md))**: Starts immediately at `0.0s` with zero dead air, shifts visual beats every `1.5s–2.5s`, uses deterministic GSAP spring curves (`back.out(1.7)`, `power4.out`), and renders `2–4` word kinetic captions at `bottom: 22%`.

An agent-driven short-form video production pipeline for creating high-retention, `1080×1920` (9:16) vertical videos using **Edge TTS**, **OpenAI Whisper**, **HyperFrames** (HTML/CSS/GSAP), and **FFmpeg**.

---

## Overview

`video_anti_ai` pairs a strict visual design system ([`DESIGN.md`](DESIGN.md)) and pacing specification ([`FRAME.md`](FRAME.md)) with modular AI agent skills and rules in [`.agent/`](.agent/). Every video follows a deterministic, code-first workflow—from script-to-speech synthesis and word-level timestamp extraction to GSAP-driven motion graphics and final muxing.

### Key Features

- **Automated Voiceover (`edge-tts`)**: Generates natural narration (`output/voiceover.mp3`) and initial VTT subtitles.
- **Word-Level Kinetic Captions (`whisper`)**: Extracts exact word timestamps (`--word_timestamps True`) to drive frame-accurate caption animations.
- **Deterministic Motion Graphics (`hyperframes` + GSAP)**: Builds modular HTML/CSS compositions (`hook`, `core`, `outro`, `captions`) in [`my-video/`](my-video/) with seek-safe GSAP timelines.
- **Bold Minimalist Dark-Mode System**: High-contrast `#09090B` carbon-black canvas, `#FFFFFF` typography, and a single `#00F0FF` electric cyan accent—formatted with Reels/Shorts safe zones.
- **Lossless Assembly & Verification (`ffmpeg` / `ffprobe`)**: Merges rendered video with narration and verifies duration, resolution, frame rate, and audio streams.

---

## Project Structure

```text
video_anti_ai/
├── .agent/
│   ├── rules/
│   │   └── video-pipeline.md        # Mandatory 5-step production order
│   └── skills/
│       ├── edge-tts-voiceover/      # Edge TTS narration workflow
│       ├── whisper-captions/        # Whisper word-timestamp transcription
│       └── ffmpeg-editor/           # FFmpeg/FFprobe trim, mux, and verify
├── my-video/                        # HyperFrames video project
│   ├── assets/                      # Audio & media assets (e.g., voiceover.mp3)
│   ├── compositions/                # Modular scene & caption compositions
│   │   ├── hook.html
│   │   ├── core.html
│   │   ├── outro.html
│   │   └── captions.html
│   ├── hyperframes.json             # HyperFrames configuration
│   ├── index.html                   # Main timeline & CSS design tokens
│   ├── meta.json                    # Project metadata
│   └── package.json                 # Preview, check, render, and share scripts
├── raw videos/                      # Source footage (gitignored)
├── style reference/                 # Visual & pacing references
├── output/                          # Generated voiceovers, transcripts, renders (gitignored)
├── export/                          # Final deliverables (gitignored)
├── DESIGN.md                        # Color, typography, and safe-zone spec
├── FRAME.md                         # Pacing, GSAP curves, and caption spec
└── README.md
```

---

## Prerequisites

Ensure the following tools are installed and available on your `PATH`:

- **Node.js & npm** (for HyperFrames CLI via `npx --yes hyperframes@0.10.60`)
- **Python** with:
  - [`edge-tts`](https://github.com/rany2/edge-tts) (`pip install edge-tts`)
  - [`openai-whisper`](https://github.com/openai/whisper) (`pip install openai-whisper`)
- **FFmpeg & FFprobe** (for media inspection, trimming, and final muxing)

---

## Production Pipeline

Follow the 5-stage workflow defined in [`.agent/rules/video-pipeline.md`](.agent/rules/video-pipeline.md):

### 1. Generate Voiceover (`edge-tts`)

Synthesize narration from your script and inspect its exact duration:

```bash
edge-tts --voice "en-US-AndrewNeural" --text "<script>" --write-media output/voiceover.mp3 --write-subtitles output/voiceover.vtt
ffprobe -v quiet -print_format json -show_format -show_streams output/voiceover.mp3
```

*(For longer scripts, pass `--file script.txt` instead of `--text`. Run `edge-tts --list-voices` to browse available voices.)*

### 2. Extract Word-Level Timestamps (`whisper`)

Generate `.json`, `.srt`, `.vtt`, `.tsv`, and `.txt` outputs with word-level timing for kinetic captions:

```bash
whisper output/voiceover.mp3 --model base --word_timestamps True --output_format all --output_dir output/
```

### 3. Build & Render Scenes (`hyperframes`)

Author or update scenes in [`my-video/compositions/`](my-video/compositions/) timed to `output/voiceover.json`, then validate and render from [`my-video/`](my-video/):

```bash
cd my-video

# Live browser preview
npm run dev

# Validate layout, contrast, and timeline integrity
npm run check

# Inspect key frames (optional)
npx --yes hyperframes@0.10.60 snapshot --at 0.5,2,5,10

# Render video
npm run render
```

### 4. Assemble Final Video (`ffmpeg`)

Merge the rendered HyperFrames video with the Edge TTS voiceover:

```bash
ffmpeg -y -i output/render.mp4 -i output/voiceover.mp3 -c:v copy -c:a aac -shortest output/final.mp4
```

### 5. Verify Output (`ffprobe`)

Confirm final duration, `1080×1920` resolution, `30 fps` frame rate, and synced AAC audio:

```bash
ffprobe -v quiet -print_format json -show_format -show_streams output/final.mp4
```

---

## Design & Motion Standards

- **Visual System ([`DESIGN.md`](DESIGN.md))**: Carbon-black (`#09090B`) background, elevated surfaces (`#121216`), crisp white (`#FFFFFF`) headlines, slate (`#94A3B8`) metadata, and a single electric cyan (`#00F0FF`) accent. Reserves `35–45%` negative space and respects 9:16 platform UI safe zones (top `220px`, bottom `360px`, lower-right `120px`).
- **Pacing & Motion ([`FRAME.md`](FRAME.md))**: Starts immediately at `0.0s` with zero dead air, shifts visual beats every `1.5s–2.5s`, uses deterministic GSAP spring curves (`back.out(1.7)`, `power4.out`), and renders `2–4` word kinetic captions at `bottom: 22%`.
