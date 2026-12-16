# RAS of IIT website: build spec

13 December 2026. Turns the signed-off direction (the master plan) and the Programme theme designs into ordered, testable steps. Where the two differ, the master plan wins.

No sponsor prices appear in this file, and none may appear in any committed file.

## 0. Open decisions

Work continues on the suggested default until someone decides otherwise.

| # | Decision | Suggested default | Needed by | Who |
| --- | --- | --- | --- | --- |
| D1 | Home theme | **Decided 13 Dec:** C Programme layout in the dark colours of A, with no white surfaces (MainDark board) | Done | Heshan |
| D2 | `.lk` domain | **On hold.** Build and test on the free Vercel address | Before launch (M8) | Heshan |
| D3 | Who controls DNS for ras.iit.ac.lk | Assume IIT IT. Ask them now; redirects cannot go live without them | Ask in M1, needed M8 | Heshan |
| D4 | Contact email | **Decided 13 Dec:** ieeeras@iit.ac.lk. Stored once in Site settings | Done | Heshan |
| D5 | Join: on-site form or outside link | **On-site form** (name, email, degree and year, interests), saved in the admin and read by Admins. A Site setting can switch it to an outside link | M4 | Heshan |
| D6 | VERTEX'26 benefit values per tier | **On hold** (VERTEX is not the current focus). Leave empty; the public table hides rows with no values | Later | Sponsors manager |

Found while writing this spec:

| # | Decision | Suggested default | Needed by |
| --- | --- | --- | --- |
| D7 | Where CVs and PDFs live | **Decided 13 Dec:** Cloudinary (no payment card needed; Cloudflare R2 dropped). CVs as private, signed-access files; turn on PDF delivery; 10 MB cap | Done |
| D8 | Sending email | **Decided 13 Dec:** Resend free plan with our own cap of **80 a day** (limit is 100). Sign-in codes and invites go first; the rest queue, and an Admin chooses how to split a large send over days | Done |
| D9 | Event registration. Designed (with CV upload) but not described in the plan | Build it on-site; Events managers see registrations; delete them 90 days after the event | M4 |
| D10 | "Members only" event kits. There are no member accounts, only team logins | Members = signed-in team. Participants get a **Link only** kit | M4 |
| D11 | Home page "Join the RAS network by email" box (in the design, not in the plan) | Leave out at launch; it needs consent, unsubscribe and a sending list | M4 |
| D12 | The sponsor deck is a public download, so its prices are reachable by anyone | Keep the public download. The alternative is sending it after an inquiry | M4 |
| D13 | Media role permissions (missing from the plan's role table) | Create and edit social posts; upload images; read events. Nothing else | M2 |
| D14 | VERTEX game in the browser | **On hold.** Does not block M5 or launch | Later |
| D15 | Do whole-year deals use up a tier slot on each event | Yes, for every event inside the deal's dates | M4 |
| D16 | Post dates | Announcement 14 days before; reminder 24 hours before; sponsor thank-you 1 day after; recap within 48 hours | M4 |

Hardcover round (16 December 2026). Built with these defaults; each is easy to change:

| # | Decision | Default used |
| --- | --- | --- |
| H1 | Hardcover look on every page, or Home, login, register and admin only | Home, login, register and admin in the hardcover look; other pages stay as built, on the shared colour tokens |
| H2 | Official partner and IEEE logo files | Dashed "Official logo here" boxes; upload in the admin when the files arrive |
| H3 | Chapter email | ieeeras@iit.ac.lk, kept in one constant |
| H4 | TechTrek IV dates and the CV company | "Soon" and "[Company name]"; the CV block stays off until a company is set |
| H5 | Which home sponsors show | All eight named in the chapter's own event pages, each switchable in the admin |
| H6 | Home news cards | Hand-written card copy on three stories (MicroMaze winners, Vertex'26 thanks, TechTrek IV registration), in the reference order |
| H7 | Search icon in the hardcover header | Links to News until a search page exists |
| H8 | Admin sign-in | Invite only: password, authenticator code, emailed code as backup, one-time backup codes. No magic link |
| H9 | Database and secrets missing (preview builds) | Site shows built-in defaults; admin opens read-only with a notice |

## 1. Stack and ground rules

| Layer | Choice |
| --- | --- |
| Site | Next.js (App Router), TypeScript, static pages rebuilt on edit |
| CMS and admin | Payload CMS in the same app |
| Database | Neon Postgres, free plan |
| Images | Cloudinary, free plan |
| Other files | Cloudinary, private and public folders (D7) |
| Video | RAS YouTube channel; thumbnail first, player on press |
| Hosting | Vercel Hobby for build and test; **Pro before public launch** |

- Use the latest stable Payload and a Next.js version it supports; pin both.
- Free-plan limits and alert thresholds are in `LIMITS.md` (checked 13 Dec 2026). Re-check before launch.
- Secrets live in environment variables only. Commit `.env.example` with names, never values.
- The old template files stay untouched until launch; the new app goes in `web/`.
- Each step ends with its test passing. A milestone ends with the gate in section 9.

## 2. Data model

| Collection | Key fields | Notes |
| --- | --- | --- |
| `users` | name, email, roles[], status (invited, active, ended), accessEndsAt, totpSecret, failedAttempts | Invite only |
| `people` | name, slug, bio, photo, links, terms[] {year, position, team}, user? | Public author and team profiles, kept separate from logins |
| `articles` | type (news, guide), title, slug, summary, body, locale, status, author, reviewer, tags, linkedEvent, publishAt, heroImage (alt required), level, readingTime | Drafts and versions on |
| `reviewComments` | article, quote, text, author, resolved | |
| `tags` / `topics` | name, slug, hubIntro | Topics drive hub pages |
| `glossary` | term, definition, locale, related[] | |
| `series` | name (RobotNexus, MicroMaze, Tracktion), slug, intro, rules, faq | Competition pages |
| `events` | title, slug, type (competition, workshop, industry, showcase), series?, season, start, end, venue, audience, fee, schedule[], registration {open, closes, teamSize}, cvUpload {on, company, deleteAt}, video, gallery | |
| `results` | event, rank, team, university, bestTime, runs | |
| `registrations` | event, teamName, contactName, email, members[], consentAt, cv? | D9 |
| `sponsors` | name, slug, logo, about, url, since | |
| `packages` | event, tier, **price** (restricted), slots, benefits[] {benefit, kind: yes-no, number, minutes; value} | Copy to next event |
| `deals` | sponsor, event or wholeYear, tier or inKindType, stage (inquiry, talking, agreed, ended), endDate, **amount** (restricted), deliverables[] {benefit, auto, done, doneAt} | Event sponsors = agreed and ended deals |
| `inquiries` | name, company, email, interest, event, package, message, status | Sponsor form |
| `impactReports` | event, attendance, photos, sections[] per sponsor | One per event |
| `cvFiles` | registration, company, fileKey, deleteAt, deletedAt | Private bucket |
| `eventKits` | event, visibility (public, link, members), endsAt | |
| `kitLinks` | kit, kind (code, diagram, slides, guide, rules), label, url, note | |
| `socialPosts` | event, kind (announce, reminder, thanks, recap, extra), caption, image, videoUrl, dueAt, status, postedOn[], showOnEventPage | |
| `projects` | title, slug, summary, howItWorks[], parts[], repoUrl, video, demoUrl, team (people), shownAt (event) | |
| `impactEntries` | school, date, students, note, photos | |
| `joinRequests` | name, email, degree, year, interests, consentAt | D5 |
| `redirects` | from, to | |
| `metrics` | path or sponsor, kind (view, outbound click), day, count | No personal data; feeds the impact report |
| `auditLog` | actor, action (publish, delete, role change, login lockout), target, at | Append only |
| Globals | siteSettings (email, socials, join mode), homePage, sponsorPage (why, deck file) | |

## 3. Roles and access

P = publish (includes create and edit), D = draft only, M = manage, blank = no access.

| Area | Writer | Editor | Events mgr | Sponsors mgr | Media | Tech team | Admin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| News | D | P | D | | | | P |
| Academy | D | P | | | | D | P |
| Events, competitions, results, registrations | | | P | | read | | P |
| Sponsors, packages, deals, inquiries, CVs | | | | P | | | P |
| Social posts | | | | | P | | P |
| Event kits | | | | | | P | P |
| Projects | | | | | | P | P |
| Team pages | | | P | | | | P |
| Users and roles | | | | | | | M |

- A person can hold several roles; access is the union.
- Invite: an Admin enters name, email, roles and an optional end date. On first sign-in the person sets a password and an authenticator app.
- After the end date the account cannot sign in and open sessions stop working.
- At least two active Admins: block any change that would leave fewer.
- `price` and `amount` are readable only by Sponsors managers and Admins, at field level, in the admin **and** the API.
- Access is enforced in Payload access functions, not by hiding menu items.

## 4. Public page templates

Design board in brackets. "No board" means build it from the shared parts and show Heshan before moving on.

| Template | Routes | Must contain |
| --- | --- | --- |
| Home [Main, MainDark, Mobile] | `/` | Hero, stats (only confirmed numbers), events rail with next event first, three competitions, Academy levels and languages, latest news, projects, impact, sponsors by tier, get-involved routes |
| Section list [Events] | `/events`, `/news`, `/projects`, `/learn`, `/competitions` | Type and year filters kept in the URL, upcoming before past, show more, empty state |
| Article [Article, ArticleDark] | `/news/[slug]`, `/learn/[slug]`, `/si/learn/[slug]`, `/ta/learn/[slug]` | Short answer first, author and reviewer, updated date, language switch, contents list, copy-code button, related event, previous and next |
| Event [Event] | `/events/[slug]` | "Powered by" line, facts row, register, add to calendar, schedule, kit block, click-to-load video, sponsors in tier order then in-kind by type, updates from social posts, share links |
| Competition [Competition] | `/competitions/[series]`, `/competitions/[series]/[year]` | Season switch, podium, full results table, rules and PDF, past seasons, FAQ |
| Project [Project] | `/projects/[slug]` | Demo or video, code link, how it works, parts and tools, gallery, team, shown at |
| People [People] | `/about/team`, `/people/[slug]` | Term switch, committee, teams, past committees; profile with bio and stories |
| Sponsors [Sponsors] | `/sponsors` | Why sponsor, live partners in tier order, in-kind, packages with slots left and **no prices**, benefits table, deck download, past partners |
| Sponsor profile [SponsorProfile] | `/sponsors/[slug]` | Logo, about, site link (counted), events supported |
| Landing and form [Partner, Register] | `/sponsors/partner`, `/events/[slug]/register`, `/join`, `/contact` | Labels, inline errors, consent line, bot check, success state. Join and Contact have no board |
| Event kit [EventKit] | `/events/[slug]/kit` | Links by kind, open-until date, visibility states, ended notice |
| Links [Mobile] | `/links` | Next event first, automatically; results, news, Academy, partner, social |
| Other, no board | `/about`, `/about/history`, `/about/alumni`, `/impact`, `/glossary`, `/search`, `/privacy`, `/editorial-policy`, 404, error | |

Menu: About, Competitions, Events, Projects, Academy, News, Impact, Sponsors, Join, Contact. The design header has no Contact link; the plan puts it in the menu, so add it.

Every page links sideways (guide to competition, story to event, project to showcase).

### Design tokens

| Token | Light (not used; kept swappable) | **Dark (main)** |
| --- | --- | --- |
| Page | #FFFFFF | #0F0F0F |
| Surface / tint | #F6F2F5 | #161616 |
| Block | #540045 | gradient hero |
| Accent | #BA024A | #E0337A |
| Ink | #0F0F0F | #FFFFFF |

- Type: Archivo variable (width axis; headings set wide, 112 to 118%). Display 112, 88, 56; card title 22; body 18 on 1.7; label 12.5 caps. Noto Sans Sinhala and Noto Sans Tamil for those languages. Self-host all fonts.
- **Fix in the dark theme:** #E0337A fails 4.5:1 for small text on dark surfaces (4.24 on #161616), and white text on #E0337A is 4.26. Use #FF6AA1 for small accent text, and #C2185B behind white button text (5.87).
- Layouts come from the Programme boards; colours come from the dark column. Only Home and Article have dark boards, and those were made by colour mapping and not visually checked. Apply the dark tokens to every other template.
- No white page or card surfaces, in the public site or in share images.

## 5. Admin screens

| Screen | Board | What it does |
| --- | --- | --- |
| Sign-in and invite accept | none | Password, authenticator app, email code backup |
| Dashboard | none | Items waiting on me: reviews, due posts, inquiries, CVs expiring |
| Newsroom | AdminNews | Queue tabs, editor, review comments, lock notice, schedule, version history, author card |
| Events and competitions | none | Event form, schedule, results, registrations, registration and CV settings |
| Event kits | EventKit (states) | Links, visibility, end date |
| Social posts | AdminSocial | Four-post plan, caption, image, video link, copy per platform, mark posted |
| Sponsors | AdminIO | Deals, tiers and packages, inquiries, impact reports, CVs, deck upload |
| Projects, People, Glossary, Impact | none | Standard collection screens |
| Users and roles | AdminUsers | Invite, roles, end date, status, last sign-in |

Use Payload's built-in admin; add custom views only for the newsroom queue, post plan and sponsor screens.

### Newsroom review flow

```
Writer: Draft ──submit──▶ In review ──approve──▶ Approved ──▶ Published
                             │                      └──▶ Scheduled ──▶ Published
                             ▼
                      Changes requested ──resubmit──▶ In review
```

- Only Editors and Admins approve, publish or schedule.
- While one person edits, others see "Locked by name"; versions allow rollback.
- Comments attach to quoted text; the author is notified in the admin.
- Publishing rebuilds the article, list pages, home and the news sitemap.
- Editing a published story saves a draft; the live page changes only when an Editor publishes.
- Scheduled publishing needs a job runner. Vercel's free plan runs cron only once a day, so trigger the job by hand while testing; per-minute cron comes with Pro.

## 6. Feature rules

### Sponsors

- Tiers, in order: Title partner, Platinum, Gold, Silver, Bronze, Collaborative. Slots: 1, 1, 2, 2, 3, 2.
- In-kind types: gift or prize, media, digital media, food and beverage, hardware, printing.
- Tier set and benefits are editable per event and can be copied to the next one. VERTEX'26 has 32 benefits, each yes or no, a number, or minutes.
- "Logo and profile on the RAS website" is on in every tier.
- Slots left = slots minus agreed deals in that tier.
- An agreed Title deal adds "Powered by [sponsor]" to the event title.
- When a deal ends: the offer leaves the Sponsors page, the company moves to Past partners, the logo stays on the event page.
- Saving a deal copies its tier's benefits into a deliverables checklist. Ticked by the site: logo on event page, website profile, Powered-by title, thank-you post marked posted, mention in a news article, after-movie link, impact report. Ticked by hand: banners, stall, pitch, booklet, certificates, reps and the rest.
- Impact report: one per event, a section per sponsor and in-kind partner, with page views, outbound clicks, posts, photos and attendance. A person sends it; the site never emails sponsors.
- **Seed prices are typed into the admin by hand. They never go into code, seeds, tests or fixtures.**

### CVs

- Upload appears only on a form where an Admin or Sponsors manager switched it on and named one company.
- Optional, PDF only, up to 5 MB, consent box unticked by default, delete date shown on the form.
- Upload goes **directly to the private bucket** with a short-lived signed URL (server functions on Vercel cap request size below 5 MB). Check file type and size again on the server side.
- Only Sponsors managers and Admins can download (zip per company). No public URL ever. Downloads are logged.
- A daily job deletes files after the date and records that it did.

### Event kits

| State | Behaviour |
| --- | --- |
| Public | Listed on the event page, indexable |
| Link only | Unlisted URL with a random token, `noindex`, not in sitemaps or menus |
| Members | Sign-in required (D10) |
| Ended or deleted | Short "this kit has closed" notice with links to results and Academy, never an error page |

A weekly job checks every kit link and lists broken ones on the dashboard.

### Social post plan

- Saving a new event creates four posts: announcement, 24-hour reminder, sponsor thank-you (names read from the event's sponsors) and recap. Dates per D16.
- Changing the event date moves the dates of posts not yet marked posted.
- One caption, image and video link per post; a copy button per platform (Facebook, Instagram, LinkedIn, YouTube, WhatsApp channel). Admins can add platforms.
- The site generates a share image per post and a link to the event page tagged per platform. No link shorteners.
- "Show on event page" turns the post into an update there.
- At launch the PR team schedules in Meta Business Suite and LinkedIn. No direct posting from the site.

## 7. Motion spec

| Token | Duration | Easing | Used for |
| --- | --- | --- | --- |
| Fast | 150 ms | ease-out | Hover, press, tabs, toggles |
| Base | 240 ms | cubic-bezier(.2,.7,.2,1) | Cards, menus, panels |
| Slow | 400 ms | cubic-bezier(.2,.7,.2,1) | Page head, hero |
| Stagger | 40 ms per item, max 6 | as Base | Rails, grids |

| Template | Motion | Reduced motion |
| --- | --- | --- |
| Home | Headline rises 16 px and fades; stats count up once; event cards fade up; image zoom 1.03 on hover | Plain 150 ms fade, no count |
| Section list | Filter underline slides; results fade out then in | Instant swap |
| Article | Reading progress bar; active contents link; images fade in; language crossfade | Bar stays, no crossfade |
| Event | Facts fade up; sticky tabs; register lifts 2 px | Tabs stick only |
| Competition | Podium rises 3rd, 2nd, 1st (120 ms apart); table crossfades on season switch | Shown at once |
| Project | Gallery slides on swipe or arrows | No slide |
| People | Portraits fade up; term crossfade | Plain swap |
| Forms | Focus ring; errors slide down; send button becomes a tick | No slide |
| Event kit | Copy tick; ended notice fades | None |
| Admin | Panels fade and slide; toasts leave after 4 s | Toasts stay until closed |

- Animate only `transform` and `opacity`. Animate once, on first scroll into view.
- All text, stats and results are in the server HTML and visible without JavaScript.
- The shared-system board gives slightly different numbers (22 px rise, 4% zoom). This table is the one to follow.

## 8. SEO and security

### SEO blueprint

- Pre-built pages, permanent lowercase URLs, canonical tags, per-page title, description and share image.
- URL patterns: `/news/robotnexus-2026-winners`, `/learn/line-follower-robot`, `/si/learn/line-follower-robot`, `/competitions/robotnexus/2026`, `/events/vertex-2026/kit`, `/people/firstname-lastname`.
- Speed: main content within 2.5 s, taps answered within 200 ms, layout shift under 0.1.
- Structured data: Organization, NewsArticle, Event, Person, BreadcrumbList, VideoObject.
- Sitemaps: general and news. `hreflang` for English, Sinhala, Tamil, only where a translation exists.
- Google News: dated stories, named authors with profile pages, editorial policy page.
- Topic hubs (Robotics in Sri Lanka, Micromouse, and more) linking guides, stories and competitions both ways.
- Guides open with a short plain answer and clear headings. Do not rely on How-to or FAQ rich results.
- Measure with Search Console, Bing Webmaster Tools and privacy-friendly analytics.
- Links to earn: IIT, IEEE Sri Lanka Section, IEEE RAS chapter listings, sponsors, partner clubs.
- Keywords to confirm with real data: robotics competition Sri Lanka, micromouse Sri Lanka, line follower robot guide, ESP32 tutorial Sinhala, Arduino projects for beginners, ROS 2 beginner guide, robotics workshop Colombo, IEEE RAS Sri Lanka.
- Moving from ras.iit.ac.lk: list every URL Google knows (including `/tracktion.html` and PDFs under `/rn/`), map each to a new page, add permanent redirects kept at least a year, then file a change of address.
- Rhythm: one story per event within 48 hours; two Academy guides a month.

### Security must-haves before launch

- Domain, Neon, hosting, Cloudinary, file store and email accounts owned by a shared RAS email.
- Invite only. Password plus authenticator app, email code as backup; passkeys later.
- Lockout after five wrong tries; sessions expire (suggest 8 hours idle).
- Publishes, deletes and role changes logged.
- HTTPS, HSTS, content security policy and the other standard headers.
- Dependency vulnerability alerts; secrets out of the repo.
- Bot check and rate limit on every public form.
- Uploads limited to images and PDF, checked by content, size capped.
- Automatic database export, stored off Neon, restore tested once. The plan says weekly; daily is recommended because Neon restores only 6 hours.
- Collect only what each form needs, with a privacy page, following Sri Lanka's Personal Data Protection Act; delete on schedule.
- Usage alerts for hosting, database, images and file store.
- OWASP Top 10 review and a test for every cell of the role table.

## 9. Milestones and build steps

Work one milestone at a time, in order. Do not start the next until the current one passes its gate.

**Gate for every milestone:** every flow in it works; speed targets met on a low-cost phone; keyboard-only and screen reader checks pass; structured data validates for its pages. (M1 has no pages; its own tests apply.)

Main flows to keep testing: student (search → guide → competition → join), company (sponsors → past results → packages → contact), reader (story → event → projects → next event), writer (draft → review → published → indexed).

### M1. Setup

| Step | Build | Done when |
| --- | --- | --- |
| 1.1 | Shared RAS email; ask IIT about DNS (D3) | Email works; request sent |
| 1.2 | On hold: register the `.lk` domain (D2), before M8 | Domain owned by the shared email |
| 1.3 | Neon, Vercel, Cloudinary, file store, email, YouTube access | Each signed up with the shared email; two people can recover each |
| 1.4 | Check free-plan limits (done 13 Dec) | Limits and alert thresholds written down in `LIMITS.md` |
| 1.5 | App skeleton in `web/`, lint, type check, tests, `.env.example` | Fresh clone builds and tests pass |
| 1.6 | Staging site, `noindex`, behind Vercel login, deployed with the command-line tool | Staging URL asks for login; search engines blocked |

### M2. Foundation

| Step | Build | Done when |
| --- | --- | --- |
| 2.1 | Payload with Neon, migrations | Admin loads on staging; migration runs from empty |
| 2.2 | Dark theme tokens as default, light set kept; fonts; contrast fix | Site renders dark with no white surfaces; contrast test passes |
| 2.3 | Shared parts: header, footer, breadcrumb, page head, tabs, cards, fact row, steps list, logo grid, form fields, chips, YouTube loader | A parts page shows each at 390 and 1440 px; keyboard works |
| 2.4 | Users, roles, invite, end date, two-Admin guard | A test per role-table cell passes; second-to-last Admin cannot be removed |
| 2.5 | Authenticator app, email code, lockout, session expiry, audit log. Spike 2FA first: plan for custom work or a plugin | Sixth wrong try is locked; role change appears in the log |
| 2.6 | Images on Cloudinary (alt required); private and public file buckets | Image upload renders resized; a private file has no public URL |
| 2.7 | Site settings, security headers, motion tokens | Header scan passes; reduced-motion turns movement off |

### M3. Newsroom

| Step | Build | Done when |
| --- | --- | --- |
| 3.1 | People and author profiles | `/people/[slug]` lists that person's stories |
| 3.2 | Articles with drafts, versions, locking, tags, event link | Second editor sees the lock; an old version restores |
| 3.3 | Review flow and comments | Writer cannot publish by UI or API |
| 3.4 | Article and news list templates | Story reads fully with JavaScript off |
| 3.5 | Scheduled publishing | A story set 10 minutes ahead publishes when the job runs after that time; on-time publishing is rechecked after the Pro upgrade (8.3) |
| 3.6 | News sitemap, NewsArticle and Breadcrumb data, editorial policy | Validators pass |

### M4. Events and sponsors

| Step | Build | Done when |
| --- | --- | --- |
| 4.1 | Events, series, results; list, event and competition templates | A past season shows podium and table; `.ics` opens in a calendar |
| 4.2 | Registration and join, contact forms (D5, D9) | Bad input shows inline errors; bot and rate limits block floods |
| 4.3 | Sponsors, packages, deals, access rules | A signed-out visitor and a Writer get no price or amount from any page or API |
| 4.4 | Sponsors page, profile, event sponsor block, Powered-by, slots | Ending a deal removes the offer and keeps the event logo |
| 4.5 | Inquiry form to the admin | Inquiry appears for Sponsors managers only |
| 4.6 | Deliverables checklist and impact report | Each automatic item ticks on its trigger |
| 4.7 | CV upload, private storage, zip download, delete job | No public URL works; files gone after the date |
| 4.8 | Event kits, four states, link check | Each state behaves as in section 6 |
| 4.9 | Social post plan, share images, `/links`, update blocks | New event has four dated posts; `/links` follows the next event |

### M5. Academy and projects

| Step | Build | Done when |
| --- | --- | --- |
| 5.1 | Guides with levels: first circuit, PID, line followers, micromouse, computer vision, ROS 2, robot arms | Path order and previous/next work |
| 5.2 | Sinhala and Tamil routes and fonts | `hreflang` correct; missing translations are not linked |
| 5.3 | Topic hubs and glossary | Hub and guide link both ways |
| 5.4 | Projects (VERTEX project added when D14 is picked up) | Demo or video plays; team links to profiles |
| 5.5 | Team, history, alumni, impact pages | Past terms stay visible after a new term is added |
| 5.6 | Home page with live data, `/search` | Home shows the next event without manual edits |

### M6. SEO and hardening

| Step | Build | Done when |
| --- | --- | --- |
| 6.1 | All structured data, sitemaps, canonicals, share images | No validator errors on any template |
| 6.2 | Redirect collection and old URL map | Every old URL returns a permanent redirect to a working page |
| 6.3 | Speed pass | Targets met on every template on a throttled mobile run and one real low-cost phone |
| 6.4 | Accessibility pass | Keyboard and screen reader checks pass on every template and form |
| 6.5 | Security pass | Section 8 list complete; OWASP review written up |
| 6.6 | Weekly export, usage alerts, error monitoring | A restore from export succeeds |

### M7. Theme check

| Step | Build | Done when |
| --- | --- | --- |
| 7.1 | Review the built dark theme with the board (D1) | Every template checked on phone and desktop; contrast and speed re-checked |

### M8. Launch

| Step | Build | Done when |
| --- | --- | --- |
| 8.1 | Load content: at least ten Academy guides, every past RobotNexus, MicroMaze and Tracktion page with results, the VERTEX project if D14 is done | No bracketed placeholders remain on any public page |
| 8.2 | Confirm facts shown on Home (founding year, event count, participant numbers, award) and partner names and logos | Each confirmed by Heshan |
| 8.3 | **Upgrade to Vercel Pro**, point the domain, remove `noindex` | Production loads on the `.lk` domain |
| 8.4 | Turn on redirects; Search Console, Bing, change of address; monitoring | Old links land correctly; sitemaps accepted |

## 10. Hardcover round: ordered, testable steps

Order matters. Each step is done when its test passes.

| Step | Build | Done when |
| --- | --- | --- |
| H.1 | Tokens and fonts: cloth, spine, foil, page and rule colours as CSS variables on one wrapper; DM Serif Display, Instrument Serif, Space Mono, Caladea and Inter loaded once | Variables resolve in the browser; no font request fails; other pages are unchanged |
| H.2 | Home, all 12 sections and motion: cover, story bubbles, ribbon, news first and fixed, next up, latest events, contents, shelf, event names band, stats, partners, back cover, footer | At 1280 px and 390 px each section height matches the reference page; reveals, count-up, countdown and shelf motion work; with reduced motion everything shows its end state at once; no console errors |
| H.3 | Admin Home page settings: featured event (automatic or chosen), story bubbles (order, on or off, picture), sections (order, on or off, news fixed), home sponsors (order, on or off, logo upload). Draft saves by itself; Publish updates the live Home | A change is invisible on Home until Publish; after Publish Home shows it within the revalidate window; Preview shows the draft; only roles with home rights can save |
| H.4 | Forms: per event built-in or Google Form switch; questions reorder and required toggles; opens and closes dates; CV company and delete-on date; Google link check (https and docs.google.com/forms or forms.gle only) | Switching to Google shows the Google card with an Open the form button that opens a new tab; built-in shows the three-step form; a bad link is refused |
| H.5 | Register page: event on the cover, three steps (two for Join), review and edit, honeypot, rate limit, consent, optional CV only when a company is set and the person agrees | A valid entry is saved and counted; bad entries show errors on the right step; CV goes to private storage only |
| H.6 | Team login A: invite link, password rules, authenticator set-up with QR and backup codes, sign-in with code, backup code or emailed code, rate limits, sign out | A wrong password and an unknown email give the same message; a backup code works once; the portal is closed to signed-out visitors when sign-in is configured |
| H.7 | Daily job: delete CVs on their set date, then send queued mail within the 80 a day cap | Needs CRON_SECRET; without the right header it answers 401 |
| H.8 | Guards: no prices in committed files; no secrets committed; logos untouched | The price guard test passes; a scan of the diff finds no keys |

What the owner must supply before the real site works: the database address and a signing secret in the host settings, the first admin invite, an email key, the official partner and IEEE logo files, TechTrek IV dates and the CV company.
