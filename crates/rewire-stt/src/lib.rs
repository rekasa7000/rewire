//! On-device speech-to-text with word timestamps, and the speech model manager (download, resume, SHA-256).
//!
//! The engine will sit behind the `Stt` trait so tests can use a fake. See `docs/ARCHITECTURE.md`.
