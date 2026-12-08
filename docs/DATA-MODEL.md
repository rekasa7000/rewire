# rewire: data model

Everything is stored locally in one SQLite file: `%APPDATA%\dev.rekasa.rewire\rewire.db`. Nothing is synced.
Migrations live in `crates/rewire-store/migrations/` and run at startup inside a transaction. The database
is backed up to `rewire.db.bak` before any migration.

Conventions: IDs are ULIDs (text, sortable by time). Times are UTC ISO-8601 text. Durations are integer
milliseconds. JSON columns are validated in Rust before writing.

## Tables

### `settings`
| Column | Type | Notes |
|---|---|---|
| key | TEXT PK | e.g. `audio.input_device`, `practice.session_length` |
| value | TEXT (JSON) | |

### `question_sets`
| Column | Type | Notes |
|---|---|---|
| id | TEXT PK | |
| kind | TEXT | `bundled`, `interview`, `baseline` |
| title | TEXT | |
| job_description | TEXT NULL | Interview sets only |
| created_at | TEXT | |

### `questions`
| Column | Type | Notes |
|---|---|---|
| id | TEXT PK | |
| set_id | TEXT FK → question_sets | |
| text | TEXT | |
| category | TEXT | `general`, `behavioral`, `technical`, `motivation`, `curveball`, `small_talk` |
| difficulty | INTEGER | 1-3 |
| follow_up | TEXT NULL | |
| source | TEXT | `bundled`, `ai` |
| archived | INTEGER | 0/1 |

### `sessions`
| Column | Type | Notes |
|---|---|---|
| id | TEXT PK | |
| kind | TEXT | `baseline`, `drill`, `interview`, `bank_review` |
| set_id | TEXT NULL | |
| started_at / ended_at | TEXT | |
| planned_count | INTEGER | |
| completed | INTEGER | 0/1 |

### `attempts`
One answer to one question. "Answer again" creates a new attempt with `attempt_no + 1`.

| Column | Type | Notes |
|---|---|---|
| id | TEXT PK | |
| session_id | TEXT FK | |
| question_id | TEXT FK | |
| attempt_no | INTEGER | |
| is_follow_up | INTEGER | |
| said_again | INTEGER | Replay count |
| used_bridge | INTEGER | |
| no_answer | INTEGER | |
| early_start | INTEGER | Speech began before the cue ended |
| clock_fallback | INTEGER | Wall clock used instead of the audio clock |
| transcript | TEXT NULL | |
| words | TEXT (JSON) NULL | `[{w, start_ms, end_ms, filler}]` relative to `cue_end` |
| audio_path | TEXT NULL | Only if "keep audio" is on |
| stt_model | TEXT | e.g. `ggml-small-q5_1` |
| created_at | TEXT | |

### `attempt_metrics`
| Column | Type |
|---|---|
| attempt_id | TEXT PK FK |
| start_ms, first_word_ms, answer_ms, speaking_ms | INTEGER NULL |
| word_count, filler_count, pause_count, longest_pause_ms, filipino_words | INTEGER |
| wpm | REAL NULL |
| fillers | TEXT (JSON) — `{"uhm": 2, "parang": 1}` |

### `feedback`
| Column | Type | Notes |
|---|---|---|
| attempt_id | TEXT PK FK | |
| strength | TEXT | |
| fix | TEXT | |
| better_answer | TEXT | |
| phrases | TEXT (JSON) | Suggested phrases |
| model | TEXT | |
| input_tokens / output_tokens | INTEGER | For the cost display |
| created_at | TEXT | |

### `bridges`
| Column | Type |
|---|---|
| id | TEXT PK |
| attempt_id | TEXT NULL FK (the English attempt that followed) |
| question_id | TEXT FK |
| source_transcript | TEXT (what Whisper heard) |
| edited_transcript | TEXT (what the user sent) |
| english_simple, english_professional | TEXT |
| chunks | TEXT (JSON) |
| model | TEXT |
| created_at | TEXT |

### `phrases`
| Column | Type | Notes |
|---|---|---|
| id | TEXT PK | |
| text | TEXT | The English phrase |
| situation | TEXT | Spoken prompt for review ("When you need a moment to think...") |
| note | TEXT NULL | Optional meaning or Filipino note |
| source | TEXT | `starter`, `bridge`, `feedback`, `manual` |
| source_ref | TEXT NULL | bridge or attempt id |
| archived | INTEGER | |
| created_at | TEXT | |
| due_at | TEXT | Next review |
| interval_days | REAL | |
| ease | REAL | Starts at 2.5 |
| reps / lapses | INTEGER | |

### `phrase_reviews`
| Column | Type |
|---|---|
| id | TEXT PK |
| phrase_id | TEXT FK |
| reviewed_at | TEXT |
| rating | TEXT (`again`, `hard`, `good`, `easy`) |
| match_score | REAL (0-1 fuzzy match of what was said) |
| start_ms | INTEGER NULL |

### Views
- `daily_stats(day, sessions, median_start_ms, median_first_word_ms, fillers_per_min, bridge_rate)`.
  Medians are computed in Rust (SQLite has no median function), cached in the `daily_stats_cache` table, and
  rebuilt for a day when that day changes.

## Export

`data_export` writes a ZIP:
```
rewire-export-2026-12-08/
  README.txt            what each file is
  sessions.csv  attempts.csv  metrics.csv  phrases.csv
  full.json             everything, including feedback and bridges
  audio/                only if "keep audio" is on
```

## Delete everything

Close the database, delete `rewire.db`, `rewire.db.bak`, `audio/`, and the Credential Manager entry. Models
and logs are deleted only if the user ticks "also delete speech model and logs". Then the app restarts into
onboarding. This is covered by an integration test.

## Retention

- Audio: off by default. If on, keep the last 200 attempts and delete older ones automatically.
- Everything else: kept until the user deletes it.
