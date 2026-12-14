//! Text-to-speech rendered to a buffer, so rewire plays it through its own output and knows the exact end time.
//!
//! The engine will sit behind the `Tts` trait, with `FakeTts` for tests. See `docs/ARCHITECTURE.md` and ADR-010.
