---
name: edge-tts-voiceover
description: Generate AI voiceovers and audio narration from scripts using edge-tts.
---
# Edge TTS Voiceover Workflow
- Generate `.mp3` voiceover: `edge-tts --voice "en-US-AndrewNeural" --text "<script>" --write-media output/voiceover.mp3 --write-subtitles output/voiceover.vtt`
- For longer scripts, save text to `script.txt` and pass `--file script.txt`.
- Use `edge-tts --list-voices` when a specific accent, language, or gender is requested.
