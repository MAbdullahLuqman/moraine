# Product facts and open questions

Reviewed against the [public Chrome Web Store listing](https://chromewebstore.google.com/detail/moraine-move-a-chat-to-an/njgdecnofmpfjffdohmliinohdpkjoaj) on 2026-12-21. The listing describes a desktop Chrome extension that prepares Full chat or rule based Brief transfers, lets users review before sending, can copy text or save Markdown, and does not route conversations through Moraine servers. It says drag and drop was checked on ChatGPT, Claude, Gemini, and Grok; other integrations are experimental. Attachment behavior varies by site, and some files need manual reattachment. The extension is independent of the assistants.

Pending founder verification: exact current extension version and free limits; pair specific transfers; attachment and code formatting matrix; approved assistant brand assets; production host; pricing, paid availability, team policies, enterprise terms, migration pilot scope; privacy policy and security language. Website analytics and extension privacy must be reviewed separately.

The Chrome Web Store listing is a public product description, not a substitute for hands on testing. The sample transfer page is deliberately noindex.

Homepage copy supplied on 2026-12-22 specifies 25 assistants, no account, and browser based use. The count now matches the installed extension version noted below; recheck it when the extension changes.

The installed Moraine extension version 1.5.9 site configuration was manually checked on 2026-12-27. It lists 25 named AI websites, recorded in `src/content/assistants/showcase.ts`. The Chrome Web Store listing also says 25 websites. This verifies the displayed names and count, not pair specific behavior, file handling, or approved third party logos.

The `/pricing` page stays noindex. The site owner supplied its prices and plan descriptions in a screenshot on 2026-12-28: Free $0; Pro $9/month; Teams $15/seat/month; Enterprise $25/seat/month billed yearly with a $10,000 annual minimum; founding Pro $49/year for the first 1,000 subscribers. Paid plans are labelled Opening soon. The page has email CTAs and no checkout. These commercial details are owner-supplied, not independently tested. `/security` and `/privacy` are noindex product overviews, not approved security statements or a legal privacy policy. The `/community` page points to existing help and contact paths; no public forum is claimed.

The owner supplied `docs/source/phase-one-landing-pages.md` on 2026-12-28. It describes Moraine Thread JSON and explicitly says direct PDF, Markdown, Word, HTML, and TXT downloads were not confirmed and the extension was not operated end to end during preparation. The owner subsequently removed mandatory workflow checks from the publication gate; no claim of completed testing should be inferred. Do not invent a completed manual test from its publication request. Where this source differs from older listing descriptions, recheck the installed release before publishing stronger feature claims.

The website now stores CMS revisions and support requests in Supabase. This is separate from the extension's conversation handling. The Help form tells visitors their contact details and message are stored for support; it does not collect raw IP addresses or send automatic emails. The privacy overview remains an overview rather than an approved legal policy.
