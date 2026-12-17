use serde::{Deserialize, Serialize};
use ts_rs::TS;

/// What the user asks the drill to do. The frontend sends one with `session_intent(intent)`; Rust decides
/// what happens (docs/ARCHITECTURE.md#8-ipc-contract).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS)]
#[ts(export)]
pub enum Intent {
    /// Hear the question again, reworded or slower. Never translated.
    SayAgain,
    /// Say it in Filipino or Taglish first, then get the natural English.
    Bridge,
    /// The answer is finished.
    Done,
    /// Skip this question.
    Skip,
    /// Go to the next question.
    Next,
    /// Answer the same question again.
    AnswerAgain,
    /// Pause the drill (`Esc`).
    Pause,
    /// Carry on after a pause.
    Resume,
}
