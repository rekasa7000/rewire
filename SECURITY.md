# Security policy

## Reporting a vulnerability

Please **do not** open a public issue for security problems. Use GitHub's private vulnerability reporting:
**Security → Report a vulnerability** on this repository.

You can expect a first reply within 7 days. Please include the version, steps to reproduce, and the impact.

## Scope

Especially important for rewire:

- anything that could expose a user's AI key (it must stay in Windows Credential Manager and inside the Rust
  core)
- anything that lets the app's web interface reach the internet or run remote code
- audio being recorded outside a drill or review, or recording anything other than the user's microphone
- tampered model downloads or updates (signature and SHA-256 checks)
- local data (transcripts, audio) being readable by other users or apps more than necessary

## Supported versions

Only the latest release gets security fixes during `0.x`.
