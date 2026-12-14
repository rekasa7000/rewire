//! Microphone capture, playback, and voice activity detection.
//!
//! Real devices will sit behind the `AudioInput` and `AudioOutput` traits so tests can use fixture WAV files
//! instead of the microphone. Timing uses the audio clock, never wall-clock time. See `docs/ARCHITECTURE.md`.
