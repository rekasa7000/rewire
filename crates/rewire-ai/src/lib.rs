//! AI calls: feedback, Say again rewording, Bridge, and interview questions.
//!
//! The client will sit behind the `Llm` trait, with `MockLlm` for tests. The API key never leaves Rust, and the AI
//! must not invent facts in the user's answers. See `docs/AI-BEHAVIOR.md`.
