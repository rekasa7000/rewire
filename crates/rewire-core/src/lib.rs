//! Pure logic for rewire: the session state machine, metrics, filler rules, and phrase review scheduling.
//!
//! This crate does no IO: no audio, files, network, or clock. It takes inputs and returns outputs, so every
//! rule can be unit-tested. See `docs/ARCHITECTURE.md` sections 4 and 5.

pub mod session;
