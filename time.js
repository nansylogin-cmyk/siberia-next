/* All event timing refers to 5 December 2026, 11:15 MSK = 08:15 UTC. */
const REPORT_PUBLICATION_UTC = Date.parse('2026-12-05T08:15:00Z');
const reportPublished = Date.now() >= REPORT_PUBLICATION_UTC;
for (const el of document.querySelectorAll('[data-before]')) el.hidden = reportPublished;
for (const el of document.querySelectorAll('[data-after]')) el.hidden = !reportPublished;
