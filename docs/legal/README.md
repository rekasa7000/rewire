# rewire: legal

> **Not legal advice.** These are working notes and drafts written by the founder with AI help. Before
> selling rewire or publishing it widely, have a Philippine lawyer review the license choice, the privacy
> policy, and the terms of sale.

## Documents

| Document | Status | Needed by |
|---|---|---|
| `LICENSE` (repo root) | Done: GPL-3.0 text, used as GPL-3.0-or-later | Now |
| [PRIVACY.md](PRIVACY.md) | Draft | v0.1 (shown in the app's About screen) |
| [TERMS-OF-SALE.md](TERMS-OF-SALE.md) | Draft (for option A) | v1.0 (paid builds) |
| [THIRD-PARTY.md](THIRD-PARTY.md) | Plan + known list | v0.1 (About screen) |
| `SECURITY.md` (root) | Done | Now |
| `CONTRIBUTING.md` (root) | Done | Now |
| `CODE_OF_CONDUCT.md` (root) | To do: add Contributor Covenant 2.1 through GitHub's "Add file → Code of conduct" | Before accepting contributions |

## 1. License

**Decided 2026-12-08: GPL-3.0-or-later** ([LICENSE](../../LICENSE), [ADR-007](../DECISIONS.md)). Signed
installers are sold as a one-time purchase. Reasons are in
[BUSINESS.md](../BUSINESS.md#2-license-and-price-options).

What this means in practice:
- Anyone may use, study, change, and share rewire, including selling copies, as long as they share the source
  under the GPL too. Selling convenience builds is allowed and expected.
- Paid terms ([TERMS-OF-SALE.md](TERMS-OF-SALE.md)) cover only the purchase and support. They must never add
  restrictions on the software.
- Every dependency must be GPL-3.0-compatible. `cargo-deny` enforces the allow list
  ([CI-CD.md](../CI-CD.md#23-securityyml)). MIT, Apache-2.0, BSD, ISC, Zlib, MPL-2.0, Unicode-3.0, and OFL (fonts)
  are fine. Avoid GPL-2.0-only, "non-commercial", and proprietary licenses.
- Source files may carry a short header later (`SPDX-License-Identifier: GPL-3.0-or-later`).
- Copyright stays with the founder. A CLA is needed before accepting outside code if relicensing should stay
  possible.
- The repo is public, so the docs (including the business plan) are visible to anyone.

## 2. Trademark check for "rewire"

Risk: **medium to high.** "ReWire" is a well-known name in music software (a protocol by Reason Studios, Class 9
software). There are also apps called "Rewire" (habit and mental-health apps).

Before any public release:
1. Search **IPOPHL** (Philippines) and the **WIPO Global Brand Database** for "rewire" in Class 9 (software) and
   Class 41 (education and training).
2. Search USPTO and EUIPO if selling abroad.
3. Check the domains (`rewire.app`, `getrewire.com`, `rewire.ph`), the social handles, and Microsoft Store name
   availability.
4. If there is a conflict in Class 9 or 41, rename. Backups: **respond**, **reply**, **recall** (check them
   the same way).
5. If clear and the product is launching: consider filing with IPOPHL (Class 9 + 41).

## 3. Privacy and data protection

- **Philippines: Data Privacy Act of 2012 (RA 10173).** rewire stores personal data (voice, transcripts)
  **only on the user's own computer**, and the developer never receives it. This greatly reduces obligations,
  but the privacy policy must still say clearly what is processed, where, and what goes to third parties (the
  AI provider, with the user's own key).
- **AI provider:** when the user adds their key, text is sent to Anthropic under **the user's own agreement with
  Anthropic**. The app must say this before the key is saved (onboarding step 4) and in Settings → AI.
- **Model downloads:** the app contacts Hugging Face to download the model. The privacy policy mentions that
  their servers see the user's IP address.
- **No telemetry** in v0.x. Adding any analytics later requires opt-in and a privacy policy update.
- **GDPR / other countries:** if sold in the EU, the same local-first design applies. Review before selling
  there.
- **Children:** not designed for under 16s. The terms state this.

## 4. Terms

- v0.x (personal use): no terms needed.
- v1.0 with option A: [TERMS-OF-SALE.md](TERMS-OF-SALE.md) covers payment, refunds, updates, support, and
  warranty. With GPL, the terms must **not** add restrictions on using, copying, or changing the software
  (the GPL forbids extra restrictions). They only cover the purchase and service.
- v1.0 with option C: write a full EULA (license grant, restrictions, termination).

## 5. Recording law (RA 4200)

The **Anti-Wiretapping Act (RA 4200)** makes it illegal to record a private conversation without the consent of
all parties. Product rules that follow from this:

- rewire records **only the user's own voice, only while the user is in a drill or review.**
- rewire never records system audio, calls, meetings, or interviews.
- The planned v0.2 "after-call debrief" works by the user **re-speaking** what they wish they had said. It
  never records the call itself. The UI says so.
- These rules are written as a product principle ([PRODUCT.md](../PRODUCT.md#10-non-goals-for-the-mvp)) so
  that no future feature breaks them by accident.

## 6. Generated assets

- Images made with AI image tools: check each tool's terms for commercial use and ownership before using the
  images in the shipped app or in marketing. Final logo and icon are redrawn as original SVG.
- Keep a note of the tool and the date for each generated concept in `assets/brand/src/PROVENANCE.md`.
- Sounds are synthesized by the founder (owned). Any CC0 sound gets its source recorded in THIRD-PARTY.md.
- The bundled question bank and starter phrases are written originally. Do not copy question lists from books
  or websites.

## 7. Third-party licenses

See [THIRD-PARTY.md](THIRD-PARTY.md). The About screen must show all notices (MIT/Apache/OFL require their
license text and copyright lines to travel with the app).

## 8. Selling in the Philippines

Before taking money (v1.0):
- Register the business (DTI for a sole proprietorship) and register with the **BIR** for income tax and
  invoicing. Ask an accountant about the right tax type for digital sales.
- The **Internet Transactions Act of 2023 (RA 11967)** and the **Consumer Act (RA 7394)** apply to online selling
  to Filipino consumers: clear price, seller identity and contact, refund terms, honest claims.
- **Marketing claims:** only state results from real data (for example the founder's own numbers, clearly
  labeled as one person's result). Never promise "you will pass your interview".
- A merchant-of-record platform handles foreign sales tax and VAT; local obligations still apply.

## 9. Claims and disclaimers (in-app and marketing)

- "rewire is a practice tool. It does not guarantee job offers or test scores."
- "AI feedback can be wrong. You decide what to say."
- "rewire is not affiliated with Anthropic, Microsoft, or OpenAI." (Whisper models are by OpenAI; Windows
  voices by Microsoft.)

## 10. Checklist by phase

| Phase | Legal to-dos |
|---|---|
| Now | Done: GPL-3.0-or-later LICENSE, SECURITY, and CONTRIBUTING are in place. |
| v0.1 | Privacy text in the About screen. Third-party notices generated and shown. Recording-scope rule enforced in code review. |
| Before public | Trademark search. CODE_OF_CONDUCT. CLA if contributions are accepted. |
| v1.0 (selling) | Lawyer review. DTI/BIR registration. Terms of sale final. Refund flow. Store and merchant agreements accepted. Signed installer. |
