# Aaja Kati? — आज कति?

One page for daily Nepal: today's rates, exam results, price calculators,
date converter, forms, Kalimati, health checkers, degree costs, Nepali tools,
holidays and plain-language law — in Nepali + English, mobile-first, light theme.

Built by **Bibek Lamichhane** ([Code-with-Bibek](https://github.com/Code-with-Bibek)), Nepal.
MIT licensed (see `LICENSE`).

## The 12 sections

1. **Aaja Kati?** — daily board: BS date, USD/NPR, hallmark gold & silver per tola, petrol / diesel / LPG, NEPSE close.
2. **Mero Result** — SEE, NEB +2, TU, CTEVT, Lok Sewa (PSC): official links only. SMS keyword shown only where the board publishes one (SEE: `SEE <symbol no.>` to 35001). No result is ever claimed to be out — status is "check official site".
3. **Kati Parcha?** — price calculators: gold (by tola/gram), currency (USD↔NPR), and a groceries list where you enter the prices you were quoted.
4. **Kun Din?** — sait/event checklists (wedding, bratabandha, griha prabesh, pasni, exam) plus a working BS⇄AD converter.
5. **Bijuli Kati?** — power & internet info with official NEA / NTC / Ncell links. No feeder load-shedding schedule is shown — NEA publishes no standing one.
6. **Sajilo Form** — plain guides for citizenship, passport, PAN, driving licence, Lok Sewa application and TU registration, with "verify at the office" notes.
7. **Kheti Kati?** — Kalimati mandi prices. No prices are listed in this snapshot (none were verified for 9 Dec 2026) — the section links the official Kalimati price page instead of inventing numbers.
8. **Mero Swasthya** — BMI, blood-pressure and diabetes-risk checkers. Information only, with a clear "no diagnosis" disclaimer, plus Swasthya Bima enrolment steps.
9. **Padhai Kati?** — degree-cost calculator driven by fees *you* enter. No per-college fees are invented; course durations and scholarship facts are listed per course.
10. **Nepali Tools** — Ropani/Aana/Paisa/Daam ⇄ sq ft, EMI, VAT (13%), salary tax (FY 2082/83 slabs), gold weight.
11. **Chhutti Kati?** — public holidays for 2083/84. Only holidays fixed to a BS date are dated (AD dates computed by the page's converter); lunar festivals are listed without dates, with a pointer to the official holiday list.
12. **Sajilo Kanun** — plain-language legal Q&As, with a "not legal advice" note and where to complain.

## Data — as of 9 Dec 2026

Every figure on the page is labelled with its date and source. The snapshot lives in
[`data/rates.json`](data/rates.json) and is embedded in `app.js` as a fallback:

| Figure | Value | Source |
|---|---|---|
| USD selling rate | NPR 148.36 | Nepal Rastra Bank — https://www.nrb.org.np |
| Hallmark gold | NPR 255,300 / tola (yesterday 254,600) | FENEGOSIDA — https://www.fenegosida.org/ |
| Silver | NPR 3,325 / tola (yesterday 3,335) | FENEGOSIDA |
| Petrol / Diesel | NPR 200 / litre | Nepal Oil Corporation — https://www.noc.org.np (in effect since 3 Aug 2026) |
| LPG | NPR 2,060 / cylinder | Nepal Oil Corporation |
| NEPSE close | 2,600.93 (+2.84), 9 Dec 2026 | Nepal Stock Exchange — https://www.nepalstock.com.np |

Live rates change daily. **The hosted version refreshes every morning at 06:30 NPT**;
this static repo is a snapshot — update `data/rates.json` (and the matching
constants in `app.js`) when you refresh it.

BS⇄AD conversion uses the standard BS month-length table (BS 2000–2090) from the
published nepali-date-converter dataset. Verified: BS 2083-08-24 = 10 Dec 2026 AD;
BS 2080-01-01 = 14 Apr 2023 AD.

## How to run locally

No build step, no dependencies, no server required:

```bash
# Option 1 — just open it
open index.html        # or double-click index.html

# Option 2 — serve it (needed for the rates.json fetch override)
python -m http.server 8000
# then visit http://localhost:8000
```

Everything works from `file://` too: the embedded snapshot in `app.js` is used
when `data/rates.json` cannot be fetched.

## Files

- `index.html` — all 12 sections, Nepali + English
- `style.css` — light theme, system fonts, mobile-first, no external fonts/CDN
- `app.js` — board rendering, BS⇄AD converter, all calculators (gold, currency, groceries, BMI, BP, diabetes risk, degree cost, land, EMI, VAT, salary tax, gold weight), holiday list
- `data/rates.json` — the verified rate snapshot with sources
- `README.md`, `LICENSE` (MIT, © 2026 Bibek Lamichhane), `.gitignore`

## What is deliberately NOT in here

- No invented prices, result statuses, sait dates, Kalimati prices, holiday dates for lunar festivals, or feeder load-shedding schedules. Where a fact could not be verified, the page says so and links the official source.
- No tracking, no cookies, no external requests (the only fetch is the local `data/rates.json`, and only when served over HTTP).

## License

MIT — see `LICENSE`. Copyright 2026 Bibek Lamichhane.
