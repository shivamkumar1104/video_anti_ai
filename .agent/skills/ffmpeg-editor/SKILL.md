---
name: ffmpeg-editor
description: Cut, trim, concatenate, mix audio, burn subtitles, and encode video/audio using FFmpeg and FFprobe.
---
# FFmpeg & FFprobe Workflow
- Inspect media first: `ffprobe -v quiet -print_format json -show_format -show_streams <file>`
- Always use `ffmpeg -y` to overwrite without interactive prompts.
- Merge HyperFrames video + Edge TTS voiceover:
  `ffmpeg -y -i output/render.mp4 -i output/voiceover.mp3 -c:v copy -c:a aac -shortest output/final.mp4`
- Fast lossless trim: `ffmpeg -y -ss <start> -to <end> -i input.mp4 -c copy trimmed.mp4`
