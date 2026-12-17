//! The drill intents are part of the IPC contract (docs/ARCHITECTURE.md#8-ipc-contract): the frontend sends
//! them by these exact names.

use rewire_core::session::Intent;

#[test]
fn intents_serialize_to_their_contract_names() {
    let cases = [
        (Intent::SayAgain, "SayAgain"),
        (Intent::Bridge, "Bridge"),
        (Intent::Done, "Done"),
        (Intent::Skip, "Skip"),
        (Intent::Next, "Next"),
        (Intent::AnswerAgain, "AnswerAgain"),
        (Intent::Pause, "Pause"),
        (Intent::Resume, "Resume"),
    ];

    for (intent, name) in cases {
        assert_eq!(
            serde_json::to_value(intent).unwrap(),
            serde_json::json!(name)
        );
        assert_eq!(
            serde_json::from_value::<Intent>(serde_json::json!(name)).unwrap(),
            intent
        );
    }
}

#[test]
fn an_unknown_intent_is_rejected() {
    assert!(serde_json::from_value::<Intent>(serde_json::json!("Translate")).is_err());
}
