# Changelog

## v1.0.0 (unreleased)

Bugify becomes **Kharchi (خرچی)**, a Laal Community app.

- Pages: Dashboard (with all the stats), Budgets, Expenses (with a filter per budget) and Settings; top navigation on desktop, a bottom tab bar on phones.
- Header capsule: a sliding فا / پښ language switch next to a light/dark toggle whose sun turns into a moon; the theme follows the system until you pick one.
- Settings: change your name, delete single budgets, delete all expenses, download a JSON backup, and delete everything.
- Our own confirmation dialog (keyboard friendly, bottom sheet on phones) replaces the browser's confirm(); the delete button left the header.
- Dashboard stats: this month vs last month, total spent, average and largest expense, share of budget spent, spending per budget against its limit, and spending per Solar Hijri month for the last six months.
- Amounts are written as "افغانی" instead of the ؋ sign; calmer, less crowded layout.
- New bento-grid design: summary tile with totals and a spending ring, budgets as tiles, expenses as a clean list; light motion that plays once (tiles rise in, bars and the ring fill), dark mode, and respect for reduced-motion settings.
- Fixed: creating a budget did nothing (the form posted to the layout route instead of the dashboard).
- New name, logo, colours and illustration; Persian is the main language and Pashto the second, with a language switch. The whole app is right-to-left with the bundled Vazirmatn font.
- Amounts in Afghani (؋), dates in the Solar Hijri calendar; amounts can be typed with Persian or Latin digits.
- Security: dependencies updated (19 known vulnerabilities, 2 critical, now 0); Content Security Policy and security headers; every input validated (name length, positive bounded amounts, expense only for an existing budget); corrupted or tampered storage no longer crashes the app; "Delete all data" now really removes budgets and expenses, not just the name; error pages no longer show raw errors; no source maps in the build.
- Fixed: "View all expenses" linked to a page that did not exist; an expense whose budget was gone crashed the table; spending above the budget showed a negative "remaining".
- Data saved by Bugify moves to the new keys automatically.
- Tests (Vitest), CI with `npm audit`, Dependabot, SECURITY.md.
- License: Laal Community Restricted Use License (LCRUL).
