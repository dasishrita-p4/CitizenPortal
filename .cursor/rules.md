# Project rules

Agent-oriented rules live under **`.cursor/rules/*.mdc`** (Cursor picks these up automatically). This file is a short human summary.

## Tech stack

- HTML5 multi-page site, CSS3 (`assets/css/main.css` + vendors), **vanilla JavaScript** (no SPA framework).
- Bootstrap 5, Bootstrap Icons, AOS, GLightbox, Swiper, ApexCharts; SATHI widget (`portal-chatbot.js`).
- Forms folder: PHP samples (`forms/`).

## Product / UX

- Citizen Portal — **Odisha Police** branding; bilingual **English / Odia** patterns in markup and widgets.
- Gov-style header (utility bar, branding, nav). Do not redesign UI unless asked.

## Implementation habits

- Reuse Bootstrap patterns and existing scripts; extend `main.js` or add scripts under `assets/js/`.
- For future API usage, prefer one shared module rather than duplicated `fetch` calls.
- Match existing report/table styling when adding similar UI.
