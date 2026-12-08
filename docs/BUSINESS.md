# rewire: business model

> **Right now, rewire is a personal tool.** The business plan only matters after the 30-day dogfood test
> works ([MVP.md](MVP.md#7-dogfood-plan-30-days)). Until then: no payments, no marketing, no outside
> contributors.

## 1. Why a one-time price fits

rewire costs almost nothing to run per user:

- Speech-to-text runs on the user's computer.
- AI uses the user's own key (they pay the provider directly).
- There are no servers, accounts, or sync.

No running cost means **no reason for a subscription**. A one-time price is honest, and it matches what
Filipino buyers prefer (no recurring card charges). This replaces the earlier subscription idea.

## 2. License and price options

| Option | What it is | Pros | Cons |
|---|---|---|---|
| **A. Open source (GPL-3.0) + paid installer** (recommended) | Code is public under GPL-3.0. Anyone can build it free. The signed, ready-to-install app with updates costs a one-time fee. | Trust: a mic app people can audit. GitHub works as marketing. Forks must stay open. Same model as some well-known open-source desktop tools. | Some people will build it free or share builds. Revenue depends on convenience and goodwill. |
| B. Open source (MIT) + donations | Free everything, GitHub Sponsors or Ko-fi | Simplest, most adoption | Almost no revenue. Anyone can sell a closed copy. |
| C. Closed source, one-time license | Private code, license keys | Clear "pay to use" | Needs license-key code and a server, piracy is likely, lower trust for a mic app, no community |
| D. Source-available (for example PolyForm Noncommercial) + paid | Code visible, commercial use restricted | Visible code, some protection | Not "open source" by definition, which confuses people. Little community upside. |

**Decided (2026-12-08): A.** GPL-3.0-or-later for the code ([LICENSE](../LICENSE)), plus a paid signed
Windows installer ([ADR-007](DECISIONS.md)). Keep the copyright fully yours (see the CLA note) so you can
change course later.

### CLA note
If outside people contribute code under GPL, you can no longer relicense their parts on your own. So, until a
CLA is in place: **do not accept outside code PRs** ([CONTRIBUTING.md](../CONTRIBUTING.md)). When you are ready
for contributions, use a simple Contributor License Agreement (for example via CLA Assistant) that lets you
relicense.

## 3. Pricing (to test, not final)

| Tier | Price | What you get |
|---|---|---|
| Build it yourself | Free | Source code, build instructions |
| rewire for Windows | **₱499 one-time** (about US$9) | Signed installer, auto-updates for all 1.x versions, starter question pack |
| Student / can't afford | Free on request | Same as paid; an honor system |
| Team (BPO trainers, review centers), later | Per-seat, quoted | Bulk keys, custom question packs, a short onboarding call |

Test the price with a pre-sale page before v1.0 ([section 6](#6-launch-path)).

## 4. Where to sell

| Channel | Notes to check before choosing |
|---|---|
| Merchant of record (Lemon Squeezy, Paddle, Gumroad) | They handle VAT and sales tax worldwide. **Check that payouts to the Philippines are supported** and what fees apply. |
| Microsoft Store | Signs and distributes the app, handles payments, builds trust with Windows users. Check the current developer registration and revenue-share terms. |
| Direct GCash / Maya | Popular in PH, but you handle receipts and taxes yourself |

Business registration and taxes for income in the Philippines (DTI/BIR) are in
[legal/README.md](legal/README.md#8-selling-in-the-philippines).

## 5. Customer and market

| | |
|---|---|
| Customer | Filipino professionals who think in Filipino and are judged in spoken English |
| Segments, by urgency | 1. Job seekers with an interview soon (highest urgency). 2. Remote developers and VAs. 3. BPO applicants and agents. 4. Nurses and caregivers interviewing abroad. 5. Fresh graduates. |
| Job to be done | "Make me sound as smart out loud as I am in writing, before my next interview." |
| Competitors | ELSA (pronunciation), Duolingo (vocabulary), Yoodli (presentation skills), Google Interview Warmup (free, text-based), generic AI conversation apps |
| Gap | None is built for Filipino speakers, uses Taglish as a bridge, or treats answer speed as the main thing to fix |
| Unfair advantage | The founder is the customer. Filipino-first. Private and offline. |

Market size numbers are **not** in this doc yet. Before v1.0, pull current figures from primary sources
(for example IBPAP for the IT-BPM workforce, POEA/DMW for overseas deployment) and cite them.

## 6. Launch path

1. **v0.1 to v0.2 (private):** the founder uses it for 30 days. Record real numbers.
2. **Build in public:** short posts with real data ("my start time: 4.1 s → 1.6 s in 30 days") on TikTok,
   LinkedIn, Reddit (r/Philippines, r/phcareers), and Filipino developer and VA Facebook groups.
3. **Waitlist and pre-sale page:** a one-page site with a demo GIF and ₱499 pre-order (or ₱299 early bird).
   Success signal: at least 50 waitlist sign-ups or at least 10 pre-orders in 30 days.
4. **v1.0:** license decided, signed installer, Store listing, payment live.
5. **B2B pilots:** 1-2 BPO training teams or review centers, free for one batch in exchange for numbers and
   a testimonial.

## 7. Numbers to watch (after launch)

Downloads → onboarding completed → baseline done → 5 sessions in week 1 → paid. All measured **without
telemetry**: use store and payment data only, plus an optional, opt-in anonymous "share my progress" export
that users send on purpose.
