# rewire privacy policy (draft)

> Draft for review. Fill in the placeholders in `<angle brackets>` before publishing. Not legal advice.

**Effective date:** `<date>`
**Developer:** `<developer or business name>`, Philippines
**Contact:** `<contact email for privacy questions>`

## The short version

- rewire records your voice **only while you practice**, and it processes it **on your computer**.
- Your practice data (transcripts, numbers, phrases) is saved **only on your computer**. We do not have a server
  and we never receive it.
- If you add your own AI key, the **text** of your answers is sent to the AI provider you chose (Anthropic) to
  give you feedback. Your audio is never sent.
- rewire has no ads, no analytics, and no tracking.

## 1. What rewire processes

| Data | Where it goes | Kept |
|---|---|---|
| Your voice during a drill or review | Processed in memory on your computer to measure timing and create a transcript | Not saved, unless you turn on "Keep audio" in Settings |
| Transcripts, timing numbers, feedback, phrases, interview sets, settings | A database file on your computer | Until you delete them |
| Job descriptions you paste | The database on your computer, and the AI provider when you create a question set | Until you delete them |
| Your AI key | Windows Credential Manager on your computer | Until you remove it |
| App logs (errors, no transcripts) | A log folder on your computer | Rotated automatically |

## 2. What leaves your computer

**a) AI features (only if you add a key).** When you use feedback, the Bridge, reworded questions, or interview
prep, rewire sends the needed **text** (the question, your transcript, your Bridge text, or the job
description) to **Anthropic** using your own API key. This happens under your own agreement with Anthropic,
and their terms and privacy policy apply to that data. rewire never sends your audio, your history, or
anything about other sessions.

**b) Speech model download.** On first setup, rewire downloads a speech model from **Hugging Face**. Like any
download, their servers see your IP address. No personal data is sent.

**c) Nothing else.** rewire does not send usage statistics, crash reports, or identifiers to the developer or to
anyone else.

## 3. Your choices and rights

- **See your data:** Settings → Data → Export creates a ZIP of everything rewire stored.
- **Delete your data:** Settings → Data → Delete everything removes the database, saved audio, and your AI
  key. Uninstalling the app does not delete your data unless you choose to.
- **Turn off AI:** remove your key in Settings → AI. The core practice still works.
- Under the Philippine Data Privacy Act of 2012, you have rights over your personal data. Because your data stays
  on your own device, you can use these rights directly with the tools above. For questions, contact us at the
  address at the top.

## 4. Recording rules

rewire only records **your own voice**, and only during a drill or phrase review that you start. It never
records calls, meetings, system audio, or other people.

## 5. Children

rewire is not designed for children under 16.

## 6. Security

Your AI key is stored in Windows Credential Manager, not in a plain file. The app's interface has no internet
access; only the app core can contact the two services above. Report security problems as described in
`SECURITY.md`.

## 7. Changes

If this policy changes, the new version will be included with the app update and shown in the About screen,
with a new effective date. Any future feature that sends more data will be **opt-in**.
