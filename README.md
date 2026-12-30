# WatchKit — Is Your Watch Keeping Honest Time?

A free, single-file web app for mechanical-watch owners: measure drift in seconds per day, get a plain-language verdict, plan servicing, and keep a collection ledger. No signup, no backend — everything lives in your browser's localStorage.

**Live:** https://abhiramunni.github.io/watchkit/

## What it does
- **Live dial hero** — a working analog clock (Roman numerals, smooth second hand) over warm watchmaker-bench photography with slow Ken Burns drift.
- **Finder** — automatic / hand-wound / quartz × runs fast / slow / stopped / got wet → the right first advice for that combination.
- **Drift calculator** — offset at setting, offset now, days between → seconds/day, verdict (chronometer-grade −4/+6, healthy, regulate, magnetism suspect, service likely; separate quartz bands), weekly and 30-day error, days to be a minute out, reset rhythm, and a drift meter.
- **Beat-rate converter** — 18,000–36,000 vph → Hz and ticks per second, plus a power-reserve "runs until" estimate.
- **Movement library** — 12 movements common in India (Seiko NH35, Miyota 8215, ETA 2824-2, Sellita SW200, Seiko 7S26/4R36, HMT 0231, Seagull ST1901, Unitas 6497, Miyota VK63, Seiko solar, Ronda 763) with beat rate, reserve and hacking, filterable and starrable.
- **Service planner** — last service + interval → due date and countdown, with an 8-step pre-service checklist and progress ring.
- **Collection ledger** — name, drift, last-service year per watch; average drift, most honest watch, overdue count. Names are HTML-escaped.
- **Bench test quiz** — 6 questions with explanations and a saved best score.
- **Honest guides** — water resistance, magnetism, winding, the date-change danger zone, storage, buying used in India.
- Cinematic gear intro (tap to skip, quick on return), 3-step onboarding, copy-result, two-tap erase-all.

## Hand-checked example
Set at +2 s, checked at +38 s after 6 days → (38−2)/6 = **+6.0 s/day**, chronometer-grade. One week: +42 s. Thirty days: +180 s (3.0 min). A full minute out in 10 days. 28,800 vph = 4 Hz, 8 ticks/second.

## Design
Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), Fraunces + Inter, dial-centred "watchmaker's bench" layout with a central chapter spine — structurally different from the previous daily apps. AI-generated photography with Ken Burns motion; inline SVG icons only; no emoji.

## Tech
One self-contained `index.html` (plus two photos). Vanilla JS, localStorage key `watchkit_v1`. QA: `qa-test.js` — 83 headless jsdom assertions, `node --check` clean, zero uncaught errors.

## Privacy
Nothing leaves your device. Erase-all wipes local storage in two taps.

MIT licensed. Built as part of a daily helpful-app series.
