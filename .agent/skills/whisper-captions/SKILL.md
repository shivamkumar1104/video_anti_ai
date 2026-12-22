---
name: whisper-captions
description: Transcribe audio/video and generate accurate SRT/VTT/JSON timestamps using Whisper.
---
# Whisper Transcription Workflow
- Generate captions and timestamps: `whisper output/voiceover.mp3 --model base --word_timestamps True --output_format all --output_dir output/`
- Use the JSON/SRT output to sync animated captions and kinetic typography in HyperFrames.
