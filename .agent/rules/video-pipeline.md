# Video Production Pipeline Rules
When asked to create or edit a video in this workspace, follow this exact order:
1. **Voiceover (`edge-tts`)**: Generate `output/voiceover.mp3` first and check duration with `ffprobe`.
2. **Captions (`whisper`)**: Run Whisper with `--word_timestamps True` on `output/voiceover.mp3`.
3. **Animation (`hyperframes`)**: Build HTML/CSS/GSAP scenes timed to the audio and Whisper cues, then render via `npx hyperframes render`.
4. **Assembly (`ffmpeg`)**: Trim clips, merge HyperFrames video with Edge TTS audio, and export `output/final.mp4`.
5. **Verify**: Check final video duration, resolution, and audio streams with `ffprobe`.
