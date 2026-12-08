# rewire: product

> Stop translating. Start answering.

Customer #1 is the founder: a Filipino developer who writes English fluently but lost an interview because
live answers had to pass through Filipino first.

## Problem statement

Bilingual Filipino professionals can write English fluently but freeze in live English conversation. They hear
a question, translate it into Filipino, form the answer in Filipino, translate it back, and then search for the
English words. In an interview, that loop shows up as missed questions, long pauses, and answers that are
shallower than what they actually think.

| Pain point | What it really is | Why typing hides it |
|---|---|---|
| Vocabulary | Recall under time pressure: the words are known but come too slowly. Feels like a multiple-choice exam with too many options competing. | Typing gives unlimited time to pick |
| Listening / processing | Understanding at real speed, with no rewind | Text stays on the screen |
| Thinking | Translation lag: Filipino → English adds a delay before every answer | Nobody sees you pause while typing |

**This is a speed problem, not a knowledge problem.** Duolingo-style apps teach knowledge. rewire trains speed.
The main metric is the number of seconds between hearing a question and starting to answer.

## Capabilities

### Core loop (MVP)

1. **Listen-only questions.** The AI asks by voice, with no text on screen, at natural speed. "Say that again"
   gets it reworded or slowed down, never translated.
2. **Answer timer.** Measures how long you take to start speaking, plus long pauses, fillers ("uhm", "parang")
   and words per minute.
3. **Filipino bridge.** When stuck, say it in Filipino or Taglish. rewire gives the natural English way to say
   it (not a word-for-word translation), and then you say it again in English.
4. **Your own phrase bank.** Words and phrases you reached for and missed are saved automatically and come back
   later as spoken drills at increasing intervals (spaced repetition).

### Interview layer

5. **Interview mode.** Paste a job description and it generates behavioral and technical questions, with
   realistic follow-ups.
6. **Answer outlines.** STAR (Situation, Task, Action, Result) and PREP (Point, Reason, Example, Point) are
   always ready, so you never build an answer from scratch.
7. **Phrases that buy time.** Drills on natural ways to start an answer ("That's a good question. The way I see
   it…").

### Habit and progress

8. A 10-minute daily session from the system tray or a hotkey.
9. **After-call debrief.** After a real interview or meeting, say what you wished you had said, and turn it into
   drills.
10. **Progress dashboard:** time-to-start-answering trend, how often you fall back to Filipino, phrase bank size.
11. **Private by default.** Speech-to-text runs on your computer, and you bring your own AI key.

## Business model

- **Customer:** Filipino professionals who think in Filipino but get judged in English:
  - developers and VAs applying for remote or foreign jobs
  - BPO applicants and agents preparing for promotion interviews
  - nurses and caregivers facing interviews abroad
  - fresh graduates
- **Job to be done:** "Make me sound as smart out loud as I am in writing, before my next interview."
- **Competitors and the gap:**
  - ELSA trains pronunciation.
  - Duolingo trains vocabulary.
  - Yoodli trains presentation skills.
  - Google Interview Warmup is free but text-based.
  - None of them is built for Filipino speakers, uses Taglish as a bridge, or treats answer speed as the main
    thing to fix.

| Tier | Price (to test) | What's included |
|---|---|---|
| Free | ₱0 | 1 session/day, timer, basic phrase bank |
| Interview Sprint | ₱499 one-time, 14 days unlimited | Interview mode with your job description, daily drills |
| Pro | ~₱249/month | Everything, unlimited, progress history |
| Bring your own key | One-time license | For technical users |
| B2B (later) | Per-seat license | BPO training teams, review centers, recruitment agencies |

- **Costs:** speech-to-text runs on the user's computer, so it costs almost nothing. AI cost per session is
  small. The MVP needs no server.
- **Channels:** the founder's own story ("I froze in an interview, so I built this") posted publicly on TikTok,
  Reddit PH, Filipino developer and VA Facebook groups, and LinkedIn. BPO and job-seeker communities come next.
- **Advantage:** the founder is the customer, and the product is Filipino-first.
- **Validation:** use it daily for 30 days before the next interview and track time to start answering. If it
  drops a lot, that number becomes the marketing ("from 4 seconds to 1").

## Build order

1. Mic capture + on-device transcription (`whisper-rs`) with word timestamps
2. Answer timer: time to first word, pauses, fillers, words per minute
3. Spoken question playback (TTS) + "Say that again" rewording
4. Filipino bridge (AI call with your own key)
5. Phrase bank + spaced repetition
6. Interview mode, answer outlines, after-call debrief, progress dashboard
