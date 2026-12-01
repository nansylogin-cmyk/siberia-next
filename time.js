/* Quest schedule: reveal the fictional conference report at 10:00 Moscow time on 5 December 2026 (07:00 UTC). */
const REPORT_PUBLICATION_UTC = Date.parse('2026-12-05T07:00:00Z');
const reportPublished = Date.now() >= REPORT_PUBLICATION_UTC;
for (const el of document.querySelectorAll('[data-before]')) el.hidden = reportPublished;
for (const el of document.querySelectorAll('[data-after]')) el.hidden = !reportPublished;
