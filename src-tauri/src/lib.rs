//! The Tauri app: commands, events, tray, plugins, and wiring between the `rewire-*` crates.
//!
//! Logic lives in the crates. This crate runs their effects and talks to the webview
//! (see `docs/ARCHITECTURE.md`).

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
