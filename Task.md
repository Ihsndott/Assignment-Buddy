# Assignment Buddy — Project Tracking & Roadmap

## Overview
**Assignment Buddy** is a dedicated academic support service platform built primarily for ICBT and ESOFT university students in Sri Lanka, while welcoming students from other educational institutions. The platform allows students to explore services and submit academic assistance requests with clear guidelines.

---

## Stages & Progress

- [x] **Stage 1: Project setup, file structure, navbar**
  - [x] Next.js App Router initialization with JavaScript, JSX, and Tailwind CSS
  - [x] Folder structure (`src/`, `public/images/`, `components/`, `lib/`)
  - [x] Google Fonts configuration (`Poppins` for headings, `Inter` for body)
  - [x] Brand design system & color variables (`#071F50`, `#168B16`, `#EAF4FF`, `#F1F9F1`, etc.)
  - [x] Responsive `Navbar` with official logo asset, navigation links with active underlines, WhatsApp CTA button, and accessible mobile hamburger drawer
  - [x] Shared root layout with minimal placeholder `Footer`
  - [x] Minimal placeholder `Home` page (`/`)
  - [x] Minimal placeholder `Submit Your Request` page (`/submit-request`)
  - [x] Comprehensive documentation (`Task.md` and `README.md`)
  - [x] Production build and route verification

- [x] **Stage 2: Homepage hero section**
  - [x] Main headline ("Get Expert Assignment Support") and supportive subheading
  - [x] Primary action buttons ("Submit Your Request" & "How It Works")
  - [x] Target audience badges (ICBT Students, ESOFT Students, Other University Students)
  - [x] Hero illustration / imagery layout with subtle light-green organic shape
  - [x] Fully responsive spacing, typography, and no-overflow constraints

- [x] **Stage 3: Services and interactive flip cards**
  - [x] Services section header and subtext
  - [x] Interactive flip cards for core offerings:
    - Assignment Guidance
    - ICT Projects
    - Presentations & Slides
    - Other Academic Support
  - [x] Smooth front/back flip animations and responsive grid

- [x] **Stage 4: Why Choose Us, How It Works, CTA, footer**
  - [x] "Why Choose Assignment Buddy?" benefits (Personalized Guidance, Clear Communication, Timely Support, Student-Friendly Experience)
  - [x] "How It Works" step-by-step guidance section
  - [x] Conversion call-to-action banner
  - [x] Complete brand footer with navigation, contact info, and WhatsApp direct contact

- [x] **Stage 5: Student request page UI and form validation**
  - [x] Two-column / responsive submission layout
  - [x] Personal details section (Full Name, Email Address, WhatsApp Number)
  - [x] Academic information section (Institute dropdown, Programme/Course, Module/Subject, Assignment Type)
  - [x] Assignment requirements section (Requirement description, Deadline picker, File upload dropzone)
  - [x] Client-side validation and responsive UX feedback

- [x] **Stage 6: Email-only backend (no database)**
  - [x] Multipart POST API with server validation and basic abuse protection
  - [x] Optional PDF/DOC/DOCX validation and bounded in-memory attachment processing
  - [x] Nodemailer team notifications with SMTP acceptance checks (no student emails or WhatsApp automation)
  - [x] Form integration, SMTP setup documentation, and mocked automated tests

- [ ] **Stage 7: Testing, responsiveness, accessibility, deployment**
  - [ ] Cross-browser and responsive testing (mobile, tablet, desktop)
  - [ ] Keyboard navigation and accessibility (WCAG) checks
  - [ ] Performance and Lighthouse audit optimizations
  - [ ] Production deployment and monitoring setup

---

## Stage 1 Implementation Log

### Completed Features
1. **Next.js & Tailwind Environment**: Configured modern Next.js App Router with Tailwind CSS v4, `@/*` import alias, and Lucide React icons.
2. **Design System & Typography**: Integrated Google Fonts (`Poppins` and `Inter`) and established brand color palette (`#071F50` Primary Navy, `#168B16` Primary Green, `#EAF4FF` Light Blue, `#F1F9F1` Light Green, `#334155` Slate Body Text).
3. **Responsive Navbar**:
   - Left: Assignment Buddy official brand logo asset (`/images/logo/logo.jpg`) with proper aspect ratio and typography.
   - Center: Navigation links to "Home" (`/`) and "Submit Request" (`/submit-request`) with dynamic active underline indicator matching current route.
   - Right: Direct WhatsApp CTA button linking to `https://wa.me/94761015198` with international phone formatting.
   - Mobile: Responsive slide-down navigation menu toggled via hamburger icon, with auto-close on link navigation and Escape key support.
4. **Layout & Routes**:
   - Single root layout providing consistent header and footer across all pages without duplicate navbar instances.
   - Minimal Home page with centered headline.
   - Minimal Submit Request page with centered headline.
   - Minimal brand footer component.

### Files Created & Modified
- `src/app/layout.jsx` — Root layout with font imports, metadata, and shared Navbar/Footer
- `src/app/globals.css` — Brand theme variables, typography, and styling
- `src/app/page.jsx` — Minimal Home page
- `src/app/submit-request/page.jsx` — Minimal Submit Request page
- `src/components/layout/Navbar.jsx` — Responsive navigation bar with mobile menu and WhatsApp CTA
- `src/components/layout/Footer.jsx` — Reusable brand footer placeholder
- `public/images/logo/logo.jpg` — Official brand logo asset
- `public/images/ui-reference.jpg` — Approved UI mockup reference
- `Task.md` — Project roadmap and tracking log
- `README.md` — Project documentation and setup guide

### Test & Build Results
- `npm run build`: Successfully compiled and statically generated all routes (`/`, `/submit-request`, `/_not-found`).
- Route verification: Tested both `/` and `/submit-request` via Next server:
  - `GET /` -> Status 200 OK (Verified Navbar, typography, WhatsApp link with `94761015198`)
  - `GET /submit-request` -> Status 200 OK (Verified Navbar, active underline state, page heading)
- Responsive check: Mobile navigation drawer with hamburger toggle, auto-close on link click, and Esc key handling.
- Asset check: Official logo image placed at `public/images/logo/logo.jpg` with aspect ratio strictly maintained.

---

### Styling & Tailwind CSS v4 Fix (Stage 1 Remediation)
- **Root Cause**:
  1. Tailwind CSS v4 in Next.js requires `@tailwindcss/postcss` and `postcss.config.mjs` when processed via PostCSS/Webpack. In the initial setup, only `@tailwindcss/turbopack` was present and no PostCSS configuration existed, resulting in Webpack serving `@import "tailwindcss";` uncompiled without generating utility classes (`flex`, `hidden`, `items-center`, `max-w-[1200px]`, color classes, etc.).
  2. The WhatsApp SVG icon had no fallback SVG width/height attributes, causing it to render at native viewBox scale when CSS utility classes failed to load.
- **Fixes Completed**:
  - Installed `@tailwindcss/postcss` and `postcss`.
  - Created [`postcss.config.mjs`](file:///c:/Users/Ihsana/Desktop/Apptron/project/My%20Projects/Assignment%20Buddy/postcss.config.mjs) registering `@tailwindcss/postcss`.
  - Added explicit `width="19"` and `height="19"` attributes to the WhatsApp SVG icons in [`Navbar.jsx`](file:///c:/Users/Ihsana/Desktop/Apptron/project/My%20Projects/Assignment%20Buddy/src/components/layout/Navbar.jsx).
  - Centered desktop navigation links precisely using `absolute left-1/2 -translate-x-1/2` within the relative 1200px header container, keeping the logo on the left and WhatsApp button on the right.
- **Verification & Test Results**:
  - `npm run build`: Exit code 0, generated compiled CSS containing all required utility rules (`display:flex`, `align-items:center`, `justify-content:space-between`, `translateX(-50%)`, `max-w-[1200px]`, `rounded-full`, and `min-width:48rem` responsive breakpoints).
  - Both routes (`/` and `/submit-request`) serve verified stylesheets and correctly rendered components.

---

## Stage 2 Implementation Log: Homepage Hero Section

### Completed Features
1. **Hero Section Architecture (`HeroSection.jsx`)**:
   - Clean, professional educational layout matching the approved UI reference.
   - Max-width 1200px centered container with responsive padding (`px-4 sm:px-6 lg:px-8`).
   - Subtle light-blue gradient background accent.
2. **Left Column Content**:
   - Small Badge: "Academic Support for ICBT & ESOFT Students" with light-blue background (`#EAF4FF`) and rounded corners.
   - Main Headline: Bold Poppins font with "Get Expert" in Navy (`#071F50`) and "Assignment Support" in Green (`#168B16`).
   - Description: Dark-slate text (`text-slate-600`) with ~480px max-width matching the exact approved copy.
   - Primary CTA: "Submit Your Request" rounded green button (`bg-[#168B16]`) with Lucide `ArrowRight` icon, navigating to `/submit-request`.
   - Secondary CTA: "How It Works" navy outlined rounded button with Lucide `ArrowDown` icon, linking to `/#how-it-works`.
   - Audience Badges: Green circular checkmark indicators for "ICBT Students", "ESOFT Students", and "Other University Students" separated by subtle vertical dividers.
3. **Right Column Hero Imagery**:
   - Positioned `public/images/hero/student-hero.png` using Next.js `Image` component.
   - Preserved original 3:2 / 4:3 aspect ratio with `object-contain`.
   - Added subtle organic light-green backdrop shape (`bg-gradient-to-tr from-[#EAF8EA] to-[#F1F9F1]`) behind the student.
   - Prioritized loading with `priority` and responsive `sizes` attribute.
4. **Responsive Integrity**:
   - Desktop: 2-column grid (`grid-cols-12`) with vertically centered alignment.
   - Tablet: Fluid scaling and balanced typography.
   - Mobile: Single-column stack (text first, image second), wrapping button cluster, and zero horizontal overflow.

### Files Created & Modified
- `src/components/home/HeroSection.jsx` — Hero section component.
- `src/app/page.jsx` — Rendered `HeroSection` on homepage.
- `public/images/hero/student-hero.png` — Hero image asset.
- `Task.md` — Updated stage tracking and audit log.

### Test & Build Results
- `npm run build`: Exit code 0 (clean static compilation).
- Live server test on port 3015:
  - `GET /` -> HTTP 200 OK (Verified all hero texts, badge, primary and secondary CTAs, audience indicators).
  - `GET /images/hero/student-hero.png` -> HTTP 200 OK (`image/png`).
  - `GET /submit-request` -> HTTP 200 OK (Stage 1 functionality fully intact).
- Remaining issues: None.

---

## Stage 3 Implementation Log: Our Services (2026-11-06)

### Completed Features
- Added the centered navy "Our Services" heading, green underline, and approved subtitle directly below the hero.
- Added Assignment Guidance, ICT Projects, Presentations & Slides, and Other Academic Support with the requested Lucide icons, descriptions, and support options.
- White card fronts and navy backs use independent click toggles and smooth CSS 3D rotation, without additional packages.
- Native buttons support Enter/Space, visible keyboard focus, pressed state, active-face descriptions, and hidden inactive faces for assistive technology. Reduced-motion preferences disable the transition.
- Equal-height cards use one column on mobile, two on tablet, and four on desktop, with flexible content height and no fixed card width.
- Corrected the hero image backdrop stacking context so its existing green shape stays visible. Hero content, image, and layout were preserved.

### Files Created or Modified
- Created `src/components/home/ServicesSection.jsx`.
- Modified `src/app/page.jsx` to render services immediately after the hero.
- Modified `src/components/home/HeroSection.jsx` to isolate image backdrop layering.
- Updated `Task.md` stage checklist and appended this log; previous implementation logs preserved.
- No backend, Navbar, Footer, Submit Request page, dependencies, or README changes.

### Test Results
- `npm.cmd run build`: Passed (exit code 0); generated `/`, `/submit-request`, and `/_not-found`. Used the Windows command shim because PowerShell execution policy blocks `npm.ps1`.
- Production server on port 3015: `/` and `/submit-request` both returned HTTP 200.
- Homepage HTTP response verified hero content, services heading/subtitle, all four service titles, details labels, support text, and initial `aria-pressed="false"` state.
- Confirmed the services section is absent from the Submit Request route.
- Reviewed toggle state, native keyboard activation, responsive grid, equal-height sizing, and reduced-motion handling in source. Browser automation was unavailable; live click/keyboard, visual, and responsive overflow checks remain unverified.

### Remaining Tasks
- Manually check card flips with click, Enter, and Space; responsive layouts/overflow; and reduced-motion behavior in a browser.
- Stages 4-7 remain pending and were not implemented.

---

## Stage 4 Implementation Log: Complete Homepage (2026-11-06)

### Completed Features
- Added "Why Choose Assignment Buddy?" with the approved subtitle and four benefits: Personalized Guidance, Clear Communication, Timely Support, and Student-Friendly Experience. Light-green background, Lucide icons, subtle hover colors, and responsive 4/2/1-column layout.
- Added "How It Works" with three numbered steps, Lucide icons, desktop connecting lines, and a vertical mobile layout. The `how-it-works` section ID resolves the existing hero link; `scroll-mt-24` offsets the sticky navbar.
- Added a compact navy CTA with decorative shapes, approved copy, a green Submit Your Request link, and an outlined WhatsApp link.
- Refined the existing shared footer with the official logo, brand description, Home/Submit Request/How It Works links, WhatsApp contact (+94 76 101 5198), and current-year copyright. No duplicate footer.
- Integrated homepage sections in order: HeroSection, ServicesSection, WhyChooseUs, HowItWorks, CTASection.
- Used semantic headings, benefit/step lists, decorative icons hidden from assistive technology, visible link focus indicators, and safe new-tab WhatsApp links (`noopener noreferrer`). New hover transitions respect reduced-motion preferences.
- Preserved Navbar, HeroSection, ServicesSection, and the Submit Request page source. No backend, dependency, or future-stage changes.

### Files Created or Modified
- Created `src/components/home/WhyChooseUs.jsx`.
- Created `src/components/home/HowItWorks.jsx`.
- Created `src/components/home/CTASection.jsx`.
- Modified `src/components/layout/Footer.jsx`.
- Modified `src/app/page.jsx`.
- Updated `Task.md` checklist and appended this log, preserving previous implementation history.

### Build and Test Results
- `npm.cmd run build`: Passed (exit code 0); statically generated `/`, `/submit-request`, and `/_not-found`. Used `npm.cmd` because PowerShell blocks the `npm.ps1` shim.
- Production HTTP checks on port 3015: homepage and `/submit-request` both returned 200; logo asset returned 200.
- Verified all five homepage sections appear in the required order and exactly one footer renders on each route.
- Verified Home, Submit Request, and How It Works link URLs plus the `how-it-works` anchor target in rendered HTML.
- Verified benefit content, process subtitle, contact number, current year, and all three WhatsApp links (Navbar, CTA, Footer) with the correct URL and safe new-tab attributes.
- Source review confirms responsive grids, flexible widths, contained CTA decorations, and sticky-header anchor offset. Browser testing was unavailable: visual layout, actual navigation/scroll behavior, keyboard interactions, mobile responsiveness, and horizontal overflow remain unverified.

### Remaining Issues and Next Stage
- No build or HTTP verification failures. Complete the browser checks above, including the Stage 3 service-card interactions.
- Next stage: Stage 5 — Student Request Form (page UI and validation). Stages 5-7 remain pending.
- Stopped after Stage 4; README changes were unnecessary.

---

## Stage 5 Implementation Log: Student Request Form (2026-11-06)

### Completed Features
- Replaced the Submit Request placeholder with the approved centered heading, green underline, supporting description, light-blue background, and a white rounded form container capped at 880px.
- Added reusable client-side `RequestForm` with personal information, academic information, assignment details, optional document attachment, and required contact consent. Fields use two columns on desktop and one on mobile with full-width mobile controls and submit button.
- Added controlled name, email, WhatsApp, institute, course/program, module/subject, assignment type, requirements, deadline, and consent inputs. Selecting Other institute displays an additional required institute-name field.
- Added inline required-field errors, email checks, flexible local/international phone formats (7–15 digits), and requirements validation (20 meaningful characters minimum, 3000 maximum) with a character counter.
- Native deadline input uses the browser's local calendar date for its minimum, refreshes while the page is open, and revalidates against the current local date on submit. No UTC conversion is used.
- Optional single-file attachment supports native click selection, drag/drop, filename and size display, removal, replacement, and friendly extension/MIME/10 MB limit checks. Rejected attachments can be cleared to continue without a file.
- Added semantic fieldsets/legends, explicit labels, linked error/help descriptions, invalid states, visible focus styles, first-invalid-field focus after attempted submission, and live status messages. Controls remain disabled until client initialization so the static form cannot accidentally send a native submission without JavaScript.
- Valid input displays only: "Your form is ready. Online submission will be available soon." Values and the attachment remain in memory. Repeat attempts are blocked until input changes. No API calls, uploads, database writes, email, local storage, or false submission-success message were added.

### Files Created or Modified
- Created `src/components/forms/RequestForm.jsx`.
- Created `src/lib/requestValidation.mjs` for shared, independently testable validation and local-date helpers.
- Created `src/lib/requestValidation.test.mjs` using the existing Node test runner; no added dependencies.
- Modified `src/app/submit-request/page.jsx` to render the new header and form.
- Updated `Task.md` stage checklist and appended this log; prior history preserved.

### Build and Test Results
- `npm.cmd run build`: Passed (exit code 0), generating `/`, `/submit-request`, and `/_not-found`. The Windows command shim avoids the PowerShell policy blocking `npm.ps1`.
- `node --test src/lib/requestValidation.test.mjs`: 7 tests passed, 0 failed. Covered required fields/consent; invalid emails; Sri Lankan and international phone formats; conditional institute validation; allowed dropdown values; requirements length boundaries; local calendar dates and past/impossible deadlines; optional PDF/Word attachments; unsupported extensions/MIME mismatch; and the inclusive 10 MB boundary.
- Production HTTP checks on port 3015: `/submit-request` and `/` both returned 200. Verified all 11 initially rendered controls, initially hidden Other institute field, native date/file controls, character limit, no-send notice, homepage section markers, and one shared footer per route.
- SHA-256 comparisons confirmed `src/app/page.jsx`, all homepage components, Navbar, and Footer were unchanged.
- Source review confirmed the exact informational message and absence of submission/storage code. Browser automation was unavailable: actual typing, conditional field appearance, first-invalid focus, inline message announcements, date-picker behavior, file selection/drop/removal/replacement, duplicate-attempt prevention, valid-form informational display, keyboard navigation, visual layout, and responsive overflow remain unverified in a live browser.

### Remaining Limitations and Next Stage
- Complete the live browser checks listed above. Build, validator tests, and HTTP checks have no known failures.
- Form state and attachments exist only in browser memory and are lost on reload/navigation. File checks inspect extension, supplied MIME metadata, and size; content inspection belongs to the backend stage.
- No actual submissions, uploads, persistence, or notifications are available in Stage 5.
- Next stage: Stage 6 — Backend, Database, File Upload, and Notifications. Stages 6-7 remain pending.
- Stopped after Stage 5; no README update was needed.

---

## UI Refinements After Stage 4 (2026-11-06)

### Completed Refinements
1. Changed the shared Navbar link label to "Get Started" for desktop and mobile, retaining `/submit-request`, active styles, and other navigation labels.
2. Changed only the request page heading to "Tell Us What You Need"; supporting description and layout remain intact.
3. Increased the Navbar logo from 44/48px to 52/56px (approximately 18%/17%) while retaining its image, aspect ratio, and 80px navbar height. Desktop image dimensions are 56px for sharp rendering. Tablet navigation uses normal flex spacing; centered absolute positioning remains at large widths to avoid overlap with the larger brand block.
4. Added staggered service-card auto-flips: initial starts at 5 seconds plus 650ms per card, then a five-second cycle with two seconds showing details. Manual clicks and keyboard activation remain available. Hover and focus pause timers independently; hidden tabs and reduced-motion preferences suspend automatic flips. Resume preserves an interrupted automatic back view for two seconds before returning to the front. Timeouts and event listeners are cleaned up on unmount, with no timer-driven React updates between flips.
5. Replaced Clear Communication with "We Contact You Within 2 Hours", the requested aims-to-contact description, and a Lucide Clock icon. The other three benefits and responsive grid remain unchanged.

### Files Modified
- `src/components/layout/Navbar.jsx`
- `src/app/submit-request/page.jsx`
- `src/components/home/ServicesSection.jsx`
- `src/components/home/WhyChooseUs.jsx`
- `Task.md`

### Build and Test Results
- `npm.cmd run build`: Passed, exit code 0; generated `/`, `/submit-request`, and `/_not-found`. Used the Windows command shim because PowerShell blocks `npm.ps1`.
- Production HTTP checks: homepage, request route, and existing logo asset returned 200. Verified navigation label, active request-route link, new page heading, larger responsive logo sizes, and exact two-hour contact copy.
- Source check confirmed desktop and mobile navigation both consume the updated shared link list.
- Executed the actual card effect in a Node VM with simulated browser events and timers. Passed checks for all four stagger offsets, five-second cycles, two-second returns, hover/focus pause and resume, manual toggles, hidden tabs, reduced-motion settings and changes, and timeout/listener cleanup. These checks do not replace browser interaction testing.

### Remaining Issues and Scope
- Browser testing was unavailable. Logo alignment/sharpness, tablet/mobile navigation overlap, responsive overflow, visible flip animation, live hover/focus/manual keyboard behavior, tab visibility transitions, and OS reduced-motion behavior remain unverified in a browser.
- No backend or dependency changes, new form features, or additional stage implementation. The Stage 5 form already existed from the preceding authorized work; it was preserved with only the requested heading change. Earlier Stage 1–4 completion records and all previous logs remain intact.
- Stopped after these five refinements.

---

## Services Card Sequential Flip Fix (2026-11-06)

### Fix
- Replaced independent repeating card timers with one section-level animation controller and one active card index. Automatic flips now run first, second, third, fourth, then repeat.
- Each card rotates to its back over 700ms, holds the fully revealed back for 2 seconds, rotates front over 700ms, and waits 1 second before the next card begins. The first card starts after an initial 1-second pause.
- Preserved aligned front/back grid faces, Y-axis transforms, hidden backfaces (including the WebKit property), equal heights, responsive columns, service text, and icons.
- Hovering or focusing any card pauses the whole sequence while preserving remaining timer time. Native buttons retain click, Enter/Space activation, pressed state, focus styles, and active-face descriptions. Manual selection uses the same controller; after interaction, it closes that card before proceeding to the next.
- Hidden tabs and reduced-motion preferences suspend automatic flips; manual controls remain usable. Unmount removes all listeners and clears the single timeout.

### Files Modified
- `src/components/home/ServicesSection.jsx`
- `Task.md`
- No other homepage sections, global CSS, packages, or backend code changed.

### Verification
- `npm.cmd run build`: Passed, exit code 0; generated `/`, `/submit-request`, and `/_not-found`.
- Executed the controller effect with simulated browser events and a deterministic clock in Node. Passed checks for the complete 1/2/3/4/1 sequence, exact phase timing, a maximum of one scheduled timer, hover pause/resume with remaining time, focus transfer between cards, manual toggles, hidden-tab suspension, reduced-motion startup/settings changes, and timer/listener cleanup.
- Source checks confirmed 700ms transitions, hidden backfaces, pressed-state semantics, and unchanged equal-height 1/2/4-column responsive grid.
- Browser testing was unavailable. Animation behavior remains visually unverified, including smoothness, flicker/mirroring, face alignment during rotation, actual pointer/keyboard interaction, and responsive overflow.

---

## Services Flip Duration Refinement (2026-11-06)

- Changed the service-card transition from 700ms to 400ms.
- Updated automatic and manual-resume timing to 2400ms for rotation plus the 2-second back display, and 1400ms for return rotation plus the 1-second pause.
- Preserved the coordinated first/second/third/fourth sequence, manual clicking, hover/focus pauses, keyboard semantics, hidden-tab suspension, reduced-motion support, and timer cleanup. Card design, content, and other sections were unchanged.
- Files modified: `src/components/home/ServicesSection.jsx`, `Task.md`. Earlier history preserved.
- Verification: `npm.cmd run build` passed (exit code 0); generated `/`, `/submit-request`, and `/_not-found`. Source checks confirmed the new CSS duration and both timer paths. Live browser animation behavior remains visually unverified.

---

## Stage 6 Implementation Log: Email-Only Backend, No Database (2026-11-06)

### Completed Work
- Added the App Router `POST /api/requests` multipart endpoint, using the default Node.js runtime and a 60-second route duration. This Next.js version with Cache Components disallows an explicit runtime override, so no override is exported.
- Reused Stage 5 validation server-side with strict field types, length limits, allowed values, conditional institute name, consent, requirements length, and deadline validation in the submitted browser timezone (Asia/Colombo fallback). Rejects repeated/unexpected fields, malformed multipart data, control/header-injection characters, and cross-origin browser requests with consistent JSON errors and HTTP status codes.
- Added a bounded 11 MiB complete-body reader with declared/actual byte checks and a 15-second timeout. Supports one optional PDF/DOC/DOCX up to 10 MiB, checking size before allocating its attachment Buffer, filename/extension/MIME metadata, PDF markers, legacy Word compound-file markers, and bounded DOCX ZIP/Word-specific content. No permanent or third-party file storage.
- Added Nodemailer team-only notifications with escaped professional HTML, plain-text alternative, all student/request details, UTC submission time, filename, optional attachment, and a random UUID-based request reference. No student auto-email, CC/BCC, database ID claims, or WhatsApp automation.
- Measures the complete compiled MIME message against `SMTP_MAX_MESSAGE_BYTES`, includes its size in the SMTP envelope, and reports provider size rejection without dropping the document. SMTP connection/idle limits and a 30-second overall sending timeout apply; SMTP errors and recipient rejection never produce success.
- Success is returned only after Nodemailer reports the configured team recipient accepted. SMTP acceptance does not guarantee final inbox delivery. The application performs no automatic retries after ambiguous outcomes.
- Connected the existing form through FormData, preserving Stage 5 validation and document selection. Added in-flight loading/disabled controls, a synchronous duplicate-click lock, a honeypot, a 60-second client timeout, inline server errors, and WhatsApp contact on failure. Errors preserve values/documents. Confirmed success alone resets the form and displays the exact requested success text and reference.
- Added bounded process-local rate/concurrency protection: four concurrent requests and a default shared 30 attempts/minute, or five attempts/minute per forwarded client when explicitly configured behind a trusted sanitizing proxy. Documented that this does not provide distributed rate limiting or exactly-once submission across instances.
- Added safe SMTP placeholders and setup instructions. `.env.local` stays ignored; `.env.example` is explicitly allowed. No real credentials were added or printed.

### Created and Modified Files
- Created `src/app/api/requests/route.js`.
- Created `src/lib/mailer.js`.
- Created `src/lib/requestHandler.mjs`, `src/lib/requestDocument.mjs`, and `src/lib/requestErrors.mjs`.
- Created `src/lib/submitRequest.mjs` and `src/lib/requests.test.mjs`.
- Created `.env.example`.
- Modified `src/components/forms/RequestForm.jsx`.
- Modified `package.json` and `package-lock.json` to add Nodemailer (the only new dependency), plus an npm test script.
- Modified `.gitignore`, `README.md`, and `Task.md`.
- SHA-256 comparisons confirmed that the homepage page/components, service animation, Navbar, and Footer are unchanged. No database, accounts, admin screens, or Stage 7 implementation.

### Build and Test Results
- `npm.cmd test`: 20 tests passed, 0 failed (7 existing validation tests plus 13 backend/frontend integration tests). Node emits an informational module-type detection warning for the requested `mailer.js` filename; the tests pass without changing the project's module conventions.
- Focused tests cover valid multipart submission, required/contact/conditional fields, deadlines/timezones, malformed/repeated fields, honeypot/origin checks, declared and actual request caps, unsupported/mismatched/oversized documents, Word ZIP content, process-local abuse limits, HTML escaping, actual MIME compilation, team-only envelope, attachment inclusion, missing SMTP configuration, rejection/failure/timeout, configured/provider email size limits, FormData responses, duplicate clicks, value retention on error, and reset only after confirmed success.
- SMTP transport was mocked in all automated tests; real Nodemailer stream transport compiled MIME locally. No real emails were sent.
- `npm.cmd run build`: Passed, exit code 0. Generated `/`, `/submit-request`, `/_not-found`, and dynamic `/api/requests`.
- Production HTTP checks on port 3015: `/` and `/submit-request` returned 200. API rejected missing fields with JSON 422 and non-multipart data with JSON 415; these invalid test payloads cannot reach SMTP.

### Required Configuration and Remaining Limitations
- Populate `.env.local` or deployment secrets with `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `NOTIFICATION_EMAIL`. Sender and recipient must each be one plain mailbox address. Optional `SMTP_MAX_MESSAGE_BYTES` should match the provider's whole-message limit; `TRUST_PROXY` must remain false unless the ingress sanitizes forwarding headers.
- Live SMTP acceptance/inbox delivery was not tested. Configure the provider and verify it separately; no claim of guaranteed delivery is made.
- Browser testing was unavailable. Actual loading/disabled UI, live keyboard/focus/error announcements, document selection/drop, success/reference display, WhatsApp retry path, and mobile layout remain unverified in a browser; handler/helper behavior is covered by automated mocks.
- No database means failed requests are not retained. Unsent input lives only in the current page. A disconnected client or SMTP timeout can leave the sending outcome uncertain; contact the team before manually retrying.
- File checks are bounded format screening, not antivirus scanning or full document validation. Hosting must permit the intended body size, Node.js runtime, outbound SMTP, memory use, and request duration; provider/platform limits can be lower than application limits.
- In-memory protection resets on restart and is not shared across serverless instances. Add distributed rate limiting or CAPTCHA if the public endpoint receives abuse.
- Next stage: Stage 7 — Final Testing and Deployment. Stopped after Stage 6.

---

## Automatic Student Confirmation Email (2026-11-06)

### Completed Changes
- Added a separate confirmation email with subject "Assignment Buddy — Request Received", the actual student name and request reference, and the approved message. Uses the configured SMTP sender, responsive table-based HTML, escaped user content, and a plain-text alternative. No document or assignment details are attached to the student email; no response time is guaranteed.
- Preserved the existing team email body and optional document attachment. The API awaits team SMTP acceptance first, then attempts the student email using the same SMTP configuration and existing sending checks. The student send is limited to 10 seconds to fit the existing 60-second request budget alongside the team's 30-second sending timeout and body-read budget.
- Team failure retains the existing error response and prevents any student email. Student rejection/failure/timeout after team acceptance returns HTTP 200 with `ok: true`, the actual reference, `confirmationEmail: "unconfirmed"`, and a warning not to submit again. Successful confirmation returns `confirmationEmail: "accepted"`. No automatic retries or duplicate team notifications are introduced.
- The form preserves the accepted-request success/reference display, resets after team acceptance, and displays a separate confirmation warning with WhatsApp contact when needed. It does not treat student-email failure as a complete submission failure.

### Modified Files
- `src/lib/mailer.js`
- `src/lib/requestHandler.mjs`
- `src/app/api/requests/route.js`
- `src/lib/submitRequest.mjs`
- `src/components/forms/RequestForm.jsx`
- `src/lib/requests.test.mjs`
- `README.md` (corrected SMTP workflow and timeout notes)
- `Task.md` (appended history)
- No homepage, animations, database, dependencies, admin features, or WhatsApp automation changed. No credentials were read or printed.

### Test Results
- `npm.cmd test`: 24 passed, 0 failed. SMTP was mocked; no real emails were sent. Tests cover successful ordered team/student sends, the correct student recipient/name/reference, HTML escaping, plain text, confirmation without attachments, preserved team attachments, team rejection, student rejection/failure/timeout, accepted-with-warning frontend handling, resetting after partial success, and no duplicate team sends. Existing validation and failure tests continue passing.
- `npm.cmd run build`: Passed, exit code 0; generated `/`, `/submit-request`, `/_not-found`, and dynamic `/api/requests`.

### Remaining Verification
- Live SMTP acceptance/inbox delivery and email-client rendering remain unverified. SMTP acceptance does not guarantee final delivery; a confirmation timeout may be ambiguous, so the warning deliberately says confirmation could not be confirmed rather than claiming definite non-delivery.
- Browser display/accessibility of the accepted-with-warning state and WhatsApp link remain unverified; helper and form-handler logic were tested with mocks.
- Existing no-database and distributed duplicate/rate-limit limitations still apply. No unrelated work or Stage 7 implementation was performed.
---

## Hero Image and Icon Refinement (2026-11-06)

- Preserved the existing stacked mobile/tablet and two-column desktop layout, vertical centering, backgrounds, rounded corners, text, colors, and links.
- Bounded the image/backdrop together to 560px on smaller screens, avoiding a tablet backdrop wider than the image. Wide desktops use balanced 6/6 grid columns, giving the image more room; smaller desktops retain the existing 7/5 split to preserve text space.
- Removed the fixed mobile aspect-ratio box and used the image's actual 2048x1366 dimensions with full-width/automatic-height containment. This removes added letterboxing without cropping, scaling distortion, or editing the image asset. Updated responsive image sizes and added minimum-width constraints to the grid children.
- Increased both CTA arrows from 16px to 19px (18.75%), audience checkmarks from 10px to 12px (20%), and their circular containers from 16px to 19px. Preserved alignment, colors, strokes, and hover behavior.
- Files modified: `src/components/home/HeroSection.jsx`, `Task.md`. No other sections, global styles, backend, mail, or dependencies changed.
- Verification: `npm.cmd run build` passed (exit code 0), generating the existing pages and API route. Source/sizing checks reviewed the responsive constraints from 320px to 1440px, intrinsic containment, centered alignment, rounded corners, and icon hover classes. These are static checks, not browser layout measurements.
- Browser testing was unavailable. Visual proportions, exact heading wrapping, student visibility/spacing, and overflow at actual desktop/tablet/mobile viewports remain unverified in a browser. Existing whitespace inside the source image is preserved to avoid cropping the student.
---

## Organic Search SEO Optimization (2026-11-06)

### Completed Work
- Added shared App Router Metadata API configuration with the exact requested homepage title/description, a unique request-page title/description, Open Graph site name/type/locale, Twitter cards, indexing/follow rules, and optional Google verification token.
- Added `SITE_URL` configuration for canonical URLs, absolute social image URLs, sitemap entries, and Organization URL/logo fields. No production domain was available or invented. Blank configuration intentionally omits domain-dependent metadata and produces an empty sitemap; a valid actual HTTPS origin must be set before the production build. Invalid origins fail validation. Explicit localhost HTTP is permitted only for local testing.
- Created `/sitemap.xml` for `/` and `/submit-request` only, with no fabricated last-modified dates. Created `/robots.txt` allowing public crawling and excluding `/api/`; no private/submission data is exposed through SEO files.
- Added safely serialized Organization JSON-LD containing only the known brand, independent guidance description, Sri Lanka service area, and existing public contact number. No reviews, ratings, addresses, certifications, or university relationships are claimed.
- Added a short visible homepage note stating that Assignment Buddy provides independent academic guidance in Sri Lanka and is not affiliated with ICBT or ESOFT. Search terms appear naturally in metadata/content; no hidden keyword text or doorway pages were added.
- Reviewed existing semantic sections/headings, accessible navigation, responsive structure, image alt text/optimization, and font loading. Both public pages have one H1 and appropriate section headings. Existing image assets are reused for social metadata with descriptive alt text.
- Documented public deployment, production-origin setup, Search Console DNS/HTML-tag ownership verification, sitemap submission, URL Inspection/indexing requests, and performance/indexing monitoring, with links to Google's official guidance. No Google verification, indexing, or rankings are claimed to be complete.

### Files Created or Modified
- Created `src/lib/seo.mjs` and `src/lib/seo.test.mjs`.
- Created `src/app/sitemap.js` and `src/app/robots.js`.
- Modified metadata in `src/app/layout.jsx`, `src/app/page.jsx`, and `src/app/submit-request/page.jsx`; homepage additionally renders JSON-LD and the visible independence note.
- Updated `.env.example`, `README.md`, and `Task.md`.
- No service-card/hero animations, request-form behavior, SMTP/Nodemailer, API, database, or dependencies changed. No environment secrets were read or printed.

### Verification
- `npm.cmd run build`: Passed (exit code 0), generating the existing public pages/API plus static `/robots.txt` and `/sitemap.xml`.
- `npm.cmd test`: 28 passed, 0 failed. Four SEO tests cover valid/invalid URL configuration, configured canonical/social URLs, absent-origin behavior, public-only sitemap/robots, and verified Organization fields. The reserved test origin is confined to tests and is never an application fallback. Existing form/email tests still pass with mocked SMTP; no emails were sent.
- Production-server HTTP checks: homepage, request page, robots.txt, and sitemap.xml all returned 200. Verified unique rendered titles, OG/Twitter tags, index/follow directives, no noindex meta/header on the public pages, one H1 per page, parseable Organization JSON-LD, and intact form/home content.
- The current build has no configured production origin: canonical/absolute social URLs were correctly absent, sitemap contained no entries, and robots omitted its sitemap declaration. Configured-origin behavior passed helper tests.

### Remaining Deployment and Indexing Steps
- Set `SITE_URL` to the actual production HTTPS origin before rebuilding/deploying; then verify both absolute canonicals, social images, the two public sitemap entries, and robots' sitemap declaration on that origin. Optional `GOOGLE_SITE_VERIFICATION` must contain the actual token supplied by Search Console.
- Deploy publicly, remove unintended hosting-level crawl/index blocks on production, redirect alternate origins, verify Search Console ownership, submit the sitemap, and inspect/request indexing of both public URLs. Monitor indexing and organic search performance afterward. Indexing and ranking are determined by Google and are not guaranteed.
- Live Google crawling/indexing eligibility, rich-result/social preview validation, mobile visual behavior, and Core Web Vitals/Lighthouse performance require deployment/browser checks and remain unverified. No design overhaul or unrelated stage work was performed.
---

## Transparent Hero Image on Light Green (2026-11-06)

- Inspected `HeroSection.jsx`, global styles, and the current `public/images/hero/student-hero.png` visually and through existing Sharp image metadata/pixel inspection (read-only).
- The current image is 612x408 and already has an alpha channel: 183296 pixels have transparency, including all sampled corner pixels (alpha 0). No embedded solid grey background was found; background removal is unnecessary for this asset.
- Set the hero section background to the requested solid `#F1F9F1`, removed its light-blue/white gradient overlay, removed the separate decorative green image backdrop, and made both image wrappers explicitly transparent. Transparent image areas now reveal the section background directly.
- Preserved image source, rendered sizing, positioning, responsive alignment, rounded wrapper, and all text, buttons, icons, navigation, and other sections. No filters, overlays, additional cards, or image edits were used.
- Files modified: `src/components/home/HeroSection.jsx`, `Task.md`. Previous history preserved.
- `npm.cmd run build`: Passed (exit code 0), generating all existing pages, SEO files, and the API route. Browser rendering remains visually unverified; the source image transparency was directly inspected.
---

## Navbar Logo Enlargement (2026-11-06)

- Inspected Navbar, global styling, and the actual square logo artwork, including its internal white margins.
- Increased desktop/tablet logo display from 56px to 78px (+39.3%) and mobile from 52px to 72px (+38.5%). Updated Image dimensions and responsive sizes; retained `object-contain` and the entire original image, without editing artwork, stretching, or cropping its margins/content.
- Adjusted navbar row height from 80px to 88px on mobile and 96px from the small breakpoint. Kept vertical alignment centered, added a small row gap, allowed the brand text to stack below 640px, and prevented the hamburger from shrinking to make space for the larger logo.
- Preserved colors, links, Get Started active styling, WhatsApp button, and mobile toggle/close behavior. No other sections or global styles changed.
- Files modified: `src/components/layout/Navbar.jsx`, `Task.md`. Previous history preserved.
- Verification: `npm.cmd run build` passed (exit code 0), generating all existing pages, SEO files, and API route. Source checks confirmed responsive logo dimensions, aspect-ratio containment, small-screen text wrapping, route labels, and menu handlers.
- Browser testing was unavailable. Actual desktop/tablet/mobile alignment, wrapping, absence of overlap/overflow, perceived logo size, and live menu interactions remain visually unverified.
---

## Further Navbar Logo Enlargement (2026-11-06)

- Inspected the current Navbar, shared styles, and original logo artwork. Preserved the existing user-adjusted brand typography.
- Increased the current desktop/tablet logo from 78px to 108px (+38.5%) and mobile from 72px to 100px (+38.9%). Updated Image dimensions/sizes and retained the original square artwork with `object-contain`; internal margins and all logo content remain uncropped.
- Increased row height to 112px on mobile and 120px from the small breakpoint to accommodate the image. Navigation now stays in normal flex flow instead of absolute positioning, with nonshrinking, nonwrapping desktop links, so the larger brand block can share available space without absolute overlap. Existing minimum-width constraints and small-screen brand wrapping remain.
- Preserved colors, links, active states, WhatsApp contact, hamburger/keyboard/menu handlers, and other website sections.
- Files modified: `src/components/layout/Navbar.jsx`, `Task.md`. Existing history preserved.
- `npm.cmd run build`: Passed (exit code 0), generating all existing pages, SEO files, and API route. Responsive source review confirmed proportional image containment, flexible brand text, centered vertical alignment, and retained mobile/desktop breakpoints.
- Browser testing was unavailable. Actual logo sharpness, alignment, wrapping, absence of overflow across mobile/tablet/desktop, and live navigation interactions remain unverified in a browser.
---

## Reversal of Latest Navbar Logo Enlargement (2026-11-06)

- Reversed only the immediately preceding 108px desktop / 100px mobile enlargement in `src/components/layout/Navbar.jsx`.
- Restored the exact prior logo display dimensions: 78px from the small breakpoint and 72px on mobile, including the 78x78 Image attributes and prior responsive sizes string.
- Restored the prior navbar row classes (`gap-3 h-[88px] sm:h-24`) and desktop navigation classes (`hidden md:flex items-center gap-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2`).
- Preserved the original image, aspect-ratio containment, existing user typography, all other navbar behavior, and all hero/services/animation/form/email/SEO changes. No project-wide rollback or Git reset was used.
- Files modified: `src/components/layout/Navbar.jsx`, `Task.md`. Previous history preserved.
- `npm.cmd run build`: Passed (exit code 0), generating all existing public pages, SEO files, and API route. Browser visual checks were not performed.
---

## Final Pre-Deployment Readiness Audit (2026-11-06)

### Result: NOT READY for the intended public Netlify launch

Audit only: no source/design/configuration/dependency changes were made. This Task.md entry is the only persisted change. Nothing was initialized, committed, pushed, deleted, or deployed. Existing SMTP credentials were checked only for presence/format and secret-leak matching, without printing values or opening an SMTP connection.

### Automated Checks Passed
- `npm.cmd test`: 28 tests passed, 0 failed. Covers required/contact/institute/requirements/deadline validation, optional documents and size/signature checks, request limits, rate/concurrency guard, HTML escaping, team SMTP acceptance, student confirmation, actual references, attachment separation, team failure, partial confirmation failure without duplicate team sends, form reset/error retention, and SEO configuration. SMTP was mocked; no real emails were sent.
- `npm.cmd run build`: Passed, exit code 0. Built `/`, `/submit-request`, `/robots.txt`, `/sitemap.xml`, `/_not-found`, and dynamic `/api/requests` under local Node v24.18.0.
- Production-server HTTP checks: public pages returned 200; checked their internal navigation/How It Works anchor, logo/hero/reference/favicon assets, and the Next image optimizer. All tested local links/assets returned 200.
- Rendered HTML checks passed for one H1 and one footer per page, Open Graph/Twitter metadata, Organization JSON-LD, non-affiliation note, index eligibility in application meta/headers, existing form markup, and green hero background.
- API HTTP tests rejected empty multipart data with JSON 422, unsupported media with 415, and cross-origin browser submissions with 403. Only invalid inputs were sent over HTTP, so real SMTP could not be invoked.
- Ran the actual services controller with mock events and a deterministic clock: first/second/third/fourth/repeat, one timer, 400ms rotations plus 2-second back hold and 1-second front pause, hover/focus pause, manual toggle, hidden-tab/reduced-motion handling, and timer/listener cleanup passed. This does not verify browser rendering.
- SMTP environment variable presence and existing configuration-format validation passed locally; credentials and delivery are not thereby verified.

### Deployment Blockers / Required Decisions
1. **Netlify upload incompatibility:** application/client permit a 10 MiB document and an 11 MiB multipart body. Netlify documents a 6 MB buffered request cap, effectively around 4.5 MB for binary uploads after base64 overhead. Large allowed documents can be rejected before the API's friendly validation executes. Choose a lower file/body allowance with multipart headroom, or hosting that supports the existing 10 MiB requirement. No upload limit or storage architecture was changed during this audit.
2. **Production origin missing:** `SITE_URL` is not configured. The current build correctly emits no canonical/absolute social URLs and an empty sitemap. Set the real public HTTPS origin before building/deploying and verify canonical, sitemap, social URLs, and production headers. No fake URL was configured.
3. **Mobile services discrepancy:** current classes are `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`: one column below 640px, two from 640px, four from 1024px. This does not meet the audit brief's two-column mobile expectation. Decide whether to approve a targeted layout change or accept the existing Stage 3 layout. Preserved the design and animation as instructed.
4. **Public email endpoint abuse protection:** honeypot, same-origin checks, and process-local counters are basic safeguards only. Independent serverless instances/restarts bypass any shared quota, and submitted student addresses receive confirmations. Add production CAPTCHA verification and/or distributed edge rate limiting before unrestricted public traffic. `TRUST_PROXY` must remain false unless the ingress is proven to replace/sanitize forwarding headers. No new service/database/CAPTCHA integration was implemented without approval.
5. **GitHub workflow not established:** Git status/repository discovery returned "not a git repository" for this workspace. No branch, remote, staging area, tracked-file set, or history could be verified. Repository setup and staged/history secret checks require a later authorized Git step; nothing was initialized here.
6. **Manual sign-off pending:** browser responsiveness/accessibility and live SMTP behavior from Netlify remain unverified. Complete the checks below before declaring launch readiness.

### Netlify Compatibility and Runtime Review
- Next.js 16.4.5 App Router builds locally. Netlify's current OpenNext documentation lists Route Handlers and Cache Components as supported. A real Netlify adapter build has not been run; local `next build` is not proof of deployment compatibility.
- Next's installed runtime requirement is Node >=20.9.0; local tests/build used Node 24.18.0. There is no Node version pin or netlify.toml. Use Netlify's Next.js detection/OpenNext deployment path with build command `npm run build` and framework-managed output/functions; do not deploy this as a static-only export or add an SPA catch-all over API routes. Pin a supported matching Node version, such as `NODE_VERSION=24`, in the deployment configuration.
- Nodemailer uses the default Node runtime, TLS/STARTTLS with certificate validation, and environment-provided credentials. SMTP ports/authentication/provider policies, sender authorization, and actual outbound connectivity must be tested from the deployed Netlify environment. No blanket SMTP connectivity guarantee is made.
- Netlify documents a 60-second synchronous function limit and default 1024 MB memory. Existing nominal maxima are 15 seconds reading + 30 seconds team SMTP + 10 seconds student confirmation, with a 60-second API/client budget. This leaves limited allowance for cold start, parsing, MIME compilation, and network overhead; measure and add timeout headroom as appropriate. A Next maxDuration export does not increase platform limits.
- Body chunks, concatenation, multipart parsing, attachment Buffer, and base64 MIME compilation create multiple in-memory copies. They are bounded but peak memory has not been profiled; the per-process concurrency limit is four and is not a global deployment limit. Test memory/timeout behavior after resolving the platform upload cap.
- Sources: [Netlify Next.js support](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/), [function limits/runtime configuration](https://docs.netlify.com/build/functions/configuration/), and [function environment variables](https://docs.netlify.com/build/functions/environment-variables/).

### Security and GitHub Candidate-File Review
- Ignore-rule evaluation passed: `.env.local`, `.env.production`, `node_modules/`, and `.next/` are ignored; `.env.example` is allowed. Because no Git repository exists, this is a rule check, not verification of a tracked/staged index or history.
- Scanned 34 candidate text files for common key patterns and literal SMTP secrets, excluding local secret files/generated/dependency folders. No real credential finding was identified. The only literal-password pattern was the existing clearly synthetic SMTP fixture in `requests.test.mjs`. Compared local SMTP credential values against candidate text and generated client artifacts without printing them; no matches were found. No public-prefixed SMTP key was found in local configuration.
- Source review found no sensitive console logging or permanent upload writes. Documents remain in memory for the team email; student confirmations have no attachments. File checks inspect metadata and bounded format markers, not full document correctness or malware. Untrusted-document malware screening remains a recommended improvement.
- No PDF/Word/PowerPoint/CSV student-document files or obvious temporary/log/backup/upload folders were found among candidate project files. Largest candidate was package-lock.json at about 234 KB; no oversized GitHub candidate files were found. This is not a forensic guarantee that every possible personal-data string is absent.
- `npm.cmd audit --json`: 8 moderate findings in the ESLint/typescript-eslint/minimatch development-tool chain, 0 high and 0 critical. Review a compatible dependency remediation separately; the suggested eslint-config-next version change is major, so no automatic audit fix/downgrade was attempted.
- No database means failed requests are not retained; no persistent idempotency or distributed duplicate prevention exists. The tested partial-email failure path does not resend the team email, but a client disconnection after SMTP acceptance can still cause an ambiguous outcome if the user retries.

### Frontend / Accessibility Review and Recommendations
- Navbar currently uses the restored 72px mobile / 78px desktop logo, 88px/96px row heights, mobile brand wrapping, and absolute-centered large-screen navigation. Current user typography is preserved. Desktop overlap, especially around breakpoints, requires browser measurement.
- Hero retains the flat #F1F9F1 background, transparent wrappers, and transparent 612x408 student PNG. Other image and logo paths are present. Social metadata still declares the old hero image dimensions (2048x1366); update those metadata dimensions to match the current asset in a subsequent focused fix. The hero's old dimension attributes also merit alignment with the current source asset while preserving rendered sizing.
- Why Choose Us, How It Works, CTA, Footer, form sections, labels, error/status associations, focus styles, native keyboard buttons, safe external-link attributes, and responsive utility classes are present. Content retains legitimate academic-support wording and explicit ICBT/ESOFT non-affiliation.
- Recommended accessibility checks: persistent pause/stop control for automatic card motion, screen-reader behavior of flipping content, contrast and focus visibility, mobile menu focus order/scroll behavior, and the conditional `aria-controls` target while the mobile menu is closed. These were not silently changed during an audit.
- README still contains some old placeholder/future-stage folder comments. The existing harmless Node module-type detection warning also remains; neither caused test/build failures. Clean these up in a focused maintenance change if desired.

### Required Netlify Environment Variables
- **Functions/runtime:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `NOTIFICATION_EMAIL`. Use Netlify UI/API secret variables available to Functions; `.env.local` will not be committed or automatically provision remote runtime secrets. Never use `NEXT_PUBLIC_` for SMTP values.
- **Build-time SEO:** `SITE_URL` must be the actual HTTPS production origin; optional `GOOGLE_SITE_VERIFICATION` is the real Search Console token. Rebuild after changing either. Use the same SITE_URL at runtime if provided there; build and runtime origins must agree.
- **Optional runtime settings:** `SMTP_MAX_MESSAGE_BYTES` for the provider's whole-message limit; `TRUST_PROXY=false` unless trusted-proxy handling has been verified.
- **Runtime selection:** configure `NODE_VERSION=24` for a reproducible build/runtime. If explicitly overriding function runtime, use a supported matching `AWS_LAMBDA_JS_RUNTIME` value through Netlify's environment settings, not a secret committed in netlify.toml. See [Netlify dependency management](https://docs.netlify.com/build/configure-builds/manage-dependencies/).
- Where variable scopes are available, SMTP settings must include Functions and SEO/Node build settings must include Builds. A variable set only inside netlify.toml is not automatically a Functions runtime variable. Netlify credentials and deployment settings were not changed.

### Remaining Manual Browser and Live SMTP Checks
- Browser: 320/375px phones, tablets around 640/768px, desktops around 1024/1280px and wider; check actual overflow, logo/navigation overlap, hero fit, intended services columns, all card faces/timing/manual interactions, reduced-motion preference, background-tab pause/resume, menu Escape/close behavior, form focus/errors/loading/reset/partial warning, and WhatsApp links. No browser-control tool was available, so visual and interaction sign-off remains pending.
- Live SMTP: authorized sender and team inbox acceptance; student recipient confirmation; same real reference in both messages; team attachment and attachment-free student mail; HTML/plain-text rendering; inbox/spam placement; provider size cap; credentials/TLS/Netlify egress; and controlled team/confirmation failure behavior. Obtain explicit live-test authorization and use test addresses/documents; this audit sent no real emails.
- Deployment: resolve blockers, configure the actual production URL/secrets, perform a Netlify adapter build and deployment smoke test when authorized, verify production metadata/robots/sitemap and redirects, then verify Search Console ownership and request indexing. Google indexing/ranking has not been completed or guaranteed.

### Changes Made
- Appended this audit to `Task.md` only. No application fixes, dependency changes, new tests/files, Git mutations, or deployment actions were made. Final recommendation remains **NOT READY** until the documented blockers and sign-off checks are resolved.
---

## Pre-Deployment Fixes — Part 1 (2026-11-06)

### Completed Fixes
- Reduced the optional PDF/DOC/DOCX attachment allowance to 4 MiB (4,194,304 bytes, displayed as 4 MB), using one shared constant across frontend validation and backend document validation. Updated form instructions and all relevant size errors.
- Reduced the complete request cap to the file allowance plus 64 KiB for fields/multipart overhead: 4,259,840 bytes total. Both declared and actual streamed sizes are checked before multipart parsing. This leaves headroom below Netlify's effective binary payload cap instead of allowing the previous 11 MiB body. File metadata remains checked before allocating the attachment Buffer, and existing MIME/signature checks remain in place.
- Updated README upload/size-limit documentation, preserving the email workflow and SMTP configuration.
- Services now uses two columns on mobile/tablet and four on desktop (`grid-cols-2 lg:grid-cols-4`). Kept equal-height rows/faces, and adjusted only mobile spacing/titles: smaller gaps, 12px face padding, 14px titles, and safe long-word wrapping. Existing larger-screen styling, service copy/icons/colors, 3D face transforms, 400ms transitions, and sequential/manual/keyboard/hover/reduced-motion logic remain unchanged.

### Files Modified
- `src/lib/requestValidation.mjs`
- `src/lib/requestDocument.mjs`
- `src/lib/requestHandler.mjs`
- `src/components/forms/RequestForm.jsx`
- `src/components/home/ServicesSection.jsx`
- `src/lib/requestValidation.test.mjs`
- `src/lib/requests.test.mjs`
- `README.md`
- `Task.md`

### Verification
- `npm.cmd test`: 29 passed, 0 failed. Updated frontend size-boundary checks and added an API test accepting an exact 4 MiB document, rejecting one byte over with 413, and confirming no extra notification occurs for the rejected upload. Existing declared/streamed request-cap, unsupported-file, signature, SMTP/confirmation, partial-failure, and SEO tests passed. SMTP was mocked; no real emails were sent.
- `npm.cmd run build`: Passed, exit code 0. Generated all existing pages, SEO endpoints, and API route.
- Production-server HTTP checks: `/`, `/submit-request`, `/robots.txt`, and `/sitemap.xml` returned 200. Verified four rendered cards, two/four-column classes, equal-height layout markup, preserved 400ms transitions, mobile padding, and the 4 MB instruction. Empty API multipart data still returned JSON 422 without reaching SMTP.
- Source search found no obsolete 10 MB attachment or 11 MB request allowances in current source/README; earlier Task.md records remain unchanged as history.
- Browser testing was unavailable. Actual two-column mobile readability/heights/overflow, visual rotation, hover/focus/manual interactions, and mobile file selection remain unverified in a browser. Actual Netlify adapter upload boundary behavior still requires deployment verification when authorized.

### Remaining Deployment Blockers / Scope
- Configure the real production `SITE_URL`, complete GitHub repository setup/staged secret checks when authorized, and add suitable production CAPTCHA and/or distributed rate limiting for the public email endpoint.
- Complete the prior audit's manual browser, live SMTP/Netlify egress, deployment-adapter, timing/memory, and indexing setup checks. Development dependency findings and stale social-image dimensions remain for a separate focused change.
- No Navbar/hero, SEO, Nodemailer/SMTP configuration, database/admin, Git initialization, push, or deployment changes were made. The two requested implementation fixes are complete; overall deployment readiness still depends on the outstanding audit items.
---

## Pre-Deployment Security — Part 2 (2026-11-06)

### Completed Implementation
- Added a compact, explicitly rendered Cloudflare Turnstile widget to the existing request form. Only `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is referenced by client code. Load/error/expiry messages are accessible, retry and WhatsApp options remain available, missing public configuration disables submission, and missing verification focuses the security group. Existing fields/design remain intact.
- FormData now includes `turnstileToken`. Every server submission attempt clears the token and resets the widget, whether accepted or failed; client-only field errors do not consume/reset an otherwise valid token. Existing value retention, loading, success/reference, partial-confirmation warning, and attachment behavior remain.
- Added server Siteverify validation before document allocation/reference generation/emails. Requires a successful result, exact configured hostname, `student-request` action, and a fresh challenge timestamp. Missing, invalid, expired, oversized, and reused tokens fail verification. Siteverify enforces single use; success is never cached and tokens are never automatically retried. Provider/network/configuration failures fail closed with a generic 503; invalid verification returns 422 with a linked captcha error.
- Added an atomic Upstash Redis REST/Lua limiter: five attempts per normalized client identity per ten minutes, shared across instances. Counters expire without rejected attempts renewing their TTL. Excess returns 429 plus remaining Retry-After seconds. No provider dependency package or application database was added; Redis stores rate counters only.
- Production identity uses Netlify's connecting-IP metadata only in production mode with automatic SITE_ID present; rejects missing/malformed metadata and Netlify dev mode. Arbitrary forwarded headers and the old TRUST_PROXY setting are ignored. IPv6 privacy addresses are grouped by /64; IPv4-mapped IPv6 is normalized consistently. Redis keys use HMAC-SHA256, not raw IP/email values.
- Both providers/configuration are mandatory and fail closed in every mode; public testing-key prefixes and local-platform mode are rejected in production. A strictly local `next dev` mode ignores all supplied IP headers and still requires real development provider configuration. Existing in-memory concurrency/load protection is supplemental only, never a fallback for shared verification.
- Provider calls have bounded timeouts (Redis 2s, Turnstile 3s); body reading was tightened from 15s to 10s to preserve nominal processing headroom inside the unchanged 60s API/client budget and unchanged team/student email timeouts.
- Preserved 4 MB attachments, team/student message content, attachment separation, UUID references, partial SMTP handling, homepage/hero/services animations, Navbar/Footer, and SEO. No SMTP configuration or mailer changes, database/admin features, Git initialization/push, or deployment.

### Files Created or Modified
- Created `src/lib/requestSecurity.mjs` and `src/lib/requestSecurity.test.mjs`.
- Created `src/components/forms/TurnstileVerification.jsx`.
- Modified `src/lib/requestHandler.mjs` (mandatory security defaults on the existing API path), `src/lib/submitRequest.mjs`, `src/components/forms/RequestForm.jsx`, and `src/lib/requests.test.mjs`.
- Updated `.env.example`, `README.md`, and `Task.md`; no new packages or real secrets were added.

### Verification
- `npm.cmd test`: 37 passed, 0 failed. Eight new security tests cover valid/missing/invalid/expired/reused tokens; provider failures/malformed results; hostname/action/freshness; shared quotas across independent handlers; 429/Retry-After; missing mandatory production settings; rejected production testing keys; no email after verification rejection; trusted metadata/header spoofing resistance; IP normalization; and no memory-only fallback. Existing form tests now verify token propagation, missing-token focus, and widget reset after success/failure. Existing 4 MB, email/partial-failure, and SEO tests pass.
- All Cloudflare, Upstash, and SMTP calls were mocked in automated tests; no real services or inboxes were contacted.
- `npm.cmd run build`: Passed (exit code 0), generating existing pages/SEO files/API route.
- Production HTTP checks: `/`, `/submit-request`, `/robots.txt`, `/sitemap.xml` returned 200; form includes security verification and 4 MB guidance. Plain local production POST failed closed with JSON 503/SECURITY_UNAVAILABLE before provider/email calls, as expected without trusted Netlify runtime metadata.
- Scanned 26 generated client JS/JSON/map assets: no `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_TOKEN`, or `RATE_LIMIT_HMAC_SECRET` identifiers were present. No server secret references were found in inspected client components/submission helper. No secret values were printed.

### Required Configuration Before Deployment
- Obtain a managed Turnstile widget and real site/secret keys from Cloudflare; authorize the actual production hostname. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
- Create a dedicated Upstash Redis rate-counter instance and set its `UPSTASH_REDIS_REST_URL` and read/write `UPSTASH_REDIS_REST_TOKEN`. EVAL/INCR/EXPIRE/TTL must be permitted.
- Generate a random `RATE_LIMIT_HMAC_SECRET` of at least 32 characters, shared by production instances; set `RATE_LIMIT_PLATFORM=netlify`. Do not manually set SITE_ID or trust arbitrary forwarding headers.
- Set the actual HTTPS `SITE_URL`; its hostname is validated against Turnstile. Public site key and SITE_URL require Netlify Builds AND Functions scopes. Secret/Redis/HMAC/platform settings require Functions scope. Existing SMTP runtime settings remain mandatory. Rebuild after changing public key/origin.
- README documents dashboard setup, local development, key handling, hostname/action validation, privacy/pseudonymization, short retention, provider costs/outages, NAT/shared-campus and IPv6 quota tradeoffs, and platform metadata verification.

### Remaining Checks / Limitations
- Real Turnstile rendering, keyboard/expiry/reset, real Siteverify and Upstash atomic quotas, spoofed-header overwrite behavior through the Netlify adapter, Netlify 4 MB/time/memory limits, and live email acceptance remain unverified. Browser control was unavailable; no live providers or emails were tested.
- Verify trusted metadata and isolated production/preview host/key configuration before launch. If deploying elsewhere, add a separately reviewed trusted metadata adapter rather than enabling forwarded-header trust. Plain local production requests intentionally remain blocked.
- Quotas can affect shared campus networks and are not a guarantee against distributed attacks, unlimited provider costs, or duplicate delivery after ambiguous SMTP outcomes. Monitor availability, legitimate-user blocking, billing, and provider retention/privacy controls. HMAC identifiers are pseudonymous, not guaranteed anonymous. No student fields/documents are stored in Redis.
- GitHub setup, remaining audit maintenance findings, production-origin/SEO verification, manual browser checks, and live provider/deployment sign-off still require authorized follow-up. Nothing was pushed or deployed.
---

## Local Request Verification Failure Diagnosis (2026-11-07)

### Confirmed Root Cause
- The live localhost API returned HTTP 503 with `SECURITY_UNAVAILABLE` before the fix.
- Safe environment preflight found every provider credential present, but SITE_URL missing. `securityConfiguration()` therefore rejected the request before any Upstash request or Cloudflare verification.
- RATE_LIMIT_PLATFORM was also set to netlify while running localhost development without trusted Netlify metadata. Even after supplying SITE_URL, that mode intentionally rejects development/no-SITE_ID client identity. These were local configuration errors, not evidence of failed Turnstile generation, invalid provider credentials, or an incorrect provider endpoint.

### Focused Fix
- Updated only the local configuration values to `RATE_LIMIT_PLATFORM=local` and `SITE_URL=http://localhost:3000`, matching the already running Assignment Buddy development server.
- Preserved all credential values. `.env.local` remains ignored and must not be committed. Production must independently configure RATE_LIMIT_PLATFORM=netlify and the actual HTTPS SITE_URL; local mode still cannot run in production.
- Added a regression test for fully verified localhost development without Netlify metadata, including token/provider calls and mocked team/student messages, while asserting production and missing-origin rejection. No runtime security checks, rate limits, email logic, form behavior, or production fallback were weakened or changed.
- Files modified: `.env.local` (two non-secret settings), `src/lib/requestSecurity.test.mjs`, and `Task.md`. No push or deployment.

### Verification and Findings
- Local configuration/client identity preflight now passes without Netlify headers.
- Reviewed the frontend token callback and FormData `turnstileToken` propagation/reset; existing tests verify both. Server uses the correct Cloudflare `https://challenges.cloudflare.com/turnstile/v0/siteverify` endpoint with secret/response fields, hostname/action/freshness checks, and single-use semantics.
- Reviewed Upstash's HTTPS root REST endpoint, JSON command format, Bearer authentication, and atomic EVAL quota script. Read-only live PING returned HTTP 200/PONG after network access was authorized. Credentials and response bodies containing sensitive information were not printed.
- After the fix, an empty-form POST to the running localhost API returned HTTP 422/VALIDATION_FAILED instead of 503. Because the shared quota runs before form validation, this confirms the real local Redis rate-limit evaluation completed successfully. It consumed one development quota attempt but could not reach Cloudflare verification or email because all required fields were absent.
- Inspected the available Next development log through a sanitized summary; no matching request-status entries were present there. Direct HTTP responses and targeted preflight results supplied the actionable diagnostics. No raw logs, credential values, full tokens, or student data were printed, and no persistent verbose logger was added.
- `npm.cmd test`: 38 passed, 0 failed, with external services/email mocked. `npm.cmd run build`: Passed, exit code 0, with existing pages/SEO/API generated.

### Remaining Manual Checks
- A real complete local submission has NOT been verified. No browser-generated fresh Turnstile token was available to this session, and no real emails were sent. Live Cloudflare Siteverify acceptance and the full team/student email workflow remain unverified here.
- Refresh the browser (restart `npm run dev` if its environment did not reload), ensure the development widget permits localhost, complete a fresh security check, and perform an authorized controlled submission with test details. Confirm both emails and partial-failure behavior separately.
- Keep real production/preview hostnames and keys isolated; restore production settings through the Netlify environment rather than copying localhost values into production. Fail-closed production behavior remains intact.
---

## Unconfirmed Request Submission — SMTP Diagnosis (2026-11-07)

### Confirmed Findings and Limits of Evidence
- Traced the user's exact message to the mailer's generic team-send catch, which maps to HTTP 502 / EMAIL_FAILED. That path is reached after local/shared rate limiting, multipart parsing, field validation, Turnstile verification, document validation and reference generation, during the team SMTP send. It is not the student-confirmation warning path or frontend network-only message.
- Available Next development logs contained no retained matching original request-status entries or SMTP error codes. Consequently the exact historical provider error (authentication, envelope rejection, connection interruption, or lost final acknowledgement) cannot be recovered from this session. The original HTTP response code is inferred from the exact source message, not captured from the original browser request.
- SMTP variables load and pass configuration validation. Port 587 uses required STARTTLS with certificate checks; configured sender matches the login mailbox. No address, password, token, raw SMTP response, or student information was printed.
- A no-message Nodemailer verify() diagnostic initially encountered sandbox DNS restrictions. The authorized unsandboxed check then succeeded: SMTP connection, TLS, and authentication pass currently. verify() does not send MAIL FROM/DATA or prove sender permission, recipient acceptance, prior message acceptance, or inbox delivery.
- No additional real team/student email was sent. Whether the original team email was accepted/delivered remains UNKNOWN: a send interruption can occur before or after server acceptance. Team inbox/provider delivery logs must be checked before resubmitting. Student confirmation is attempted only after the team send returns accepted.

### Confirmed Error-Handling Fixes
- Previously all generic SMTP failures were presented alike, obscuring definite pre-send rejection versus uncertain transmission. Added `not_sent` versus `unknown` outcomes through mailer, API and frontend.
- Authentication/DNS failures, pre-DATA command failures, explicit SMTP 4xx/5xx rejection, configuration/recipient/size rejection, and MIME preparation failures are classified as not sent. Connection loss during DATA or unqualified timeouts remain unknown; no false success or claim of definite non-delivery is made.
- Preserved confirmed success/reference behavior and the accepted-with-warning student-confirmation failure path. A confirmation failure never triggers a duplicate team send.
- Unknown network, malformed-response or SMTP outcomes now lock resubmission in the current mounted form, retaining its data and WhatsApp fallback. The visible warning advises against reloading/resubmitting until the team checks the original outcome. Confirmed pre-email failures remain retryable with the existing fresh CAPTCHA flow.
- Added development-only `[request-mail]` diagnostic events containing only stage, sanitized error code/command category, numeric SMTP status and outcome. No SMTP debug mode, credentials, full tokens, raw error messages, email addresses, reference IDs or form/attachment contents are logged. Production diagnostic logging remains off.
- No provider configuration was changed; no security check, 4 MB limit, email content, hero/services animation, SEO, or other website functionality was disabled or redesigned.

### Files Modified
- `src/lib/mailer.js`
- `src/lib/requestHandler.mjs`
- `src/lib/submitRequest.mjs`
- `src/components/forms/RequestForm.jsx`
- `src/lib/requests.test.mjs`
- Created `src/lib/mailOutcome.test.mjs`
- `Task.md`

### Tests and Build
- `npm.cmd test`: 41 passed, 0 failed. New tests cover definite pre-send versus unknown DATA failures, client outcome propagation/network uncertainty, and API pre-email rejection status. Existing form-handler tests confirm that unknown failures lock another click; existing team/student acceptance, partial failure, security, 4 MB and SEO tests continue passing. Automated services/email are mocked.
- `npm.cmd run build`: Passed (exit code 0), generating existing pages, SEO files and request API.
- Safe live diagnostic: SMTP verify() passed without sending a message. Full browser submission, sender/envelope acceptance and real email delivery were not tested.

### Remaining Duplicate Risk and Proposed Follow-Up (Not Implemented)
- The new lock applies only to the mounted browser form. Reloads, another tab/device, concurrent submissions and process restarts can still repeat an uncertain request with a new CAPTCHA token. No exactly-once delivery guarantee is claimed.
- Proposed approval-dependent solution: retain a random submission ID in the browser; atomically reserve that ID in existing Redis before team SMTP, associate a short-lived generated reference/status (pending/accepted/failed/unknown), and return an existing accepted reference without resending. Unknown attempts must remain blocked for manual/provider-log reconciliation rather than automatically retrying. Bind and expire these records appropriately without storing student content. This is a larger persistence/API change and was deliberately not introduced without approval.
- To determine the historical delivery outcome, check the team inbox/spam and provider delivery logs around the original submission. Only after reconciliation and explicit live-test approval should a controlled fresh-token submission be performed to collect the new safe stage/code diagnostics if needed.
- Nothing was pushed or deployed. Previous Task.md history is preserved.
---

## SMTP Rejection Investigation — Confirmed Connection Timeout (2026-11-07)

### Exact Evidence and Root Cause
- The user supplied the surviving server diagnostic: stage `team_notification`, code `ETIMEDOUT`, command `CONN`, smtpStatus undefined, outcome `not_sent`, followed by POST /api/requests HTTP 502 in approximately 21 seconds.
- This identifies a timeout establishing the SMTP connection/session, not an explicit SMTP rejection. There was no SMTP response code or SMTP rejection text to capture. Sanitized response for this case is "No SMTP response received". The logged attempt never reached sender/recipient/DATA handling, so no team email was transmitted for that specific attempt and no student confirmation was attempted.
- The lower-level reason for intermittent connection establishment (network/firewall/VPN/DNS/provider availability) is not established by the log. Current probes succeeded, so no credential or provider setting was changed speculatively. Other historical attempts without diagnostics remain unverified.

### Safe Diagnostics Performed (No Email Sent)
- SMTP configuration is syntactically valid: port 587 with required STARTTLS/certificate checks; sender equals the login mailbox; the team recipient is configured and equals that mailbox. No addresses, passwords, tokens, or student data were printed.
- Authorized connection/TLS/authentication succeeded. A sender/recipient envelope-only check returned MAIL FROM: 250 2.1.0 and RCPT TO: 250 2.1.5. RSET cancelled the transaction; no DATA command or message body was sent. These results confirm current envelope acceptance, not acceptance of every later header/content policy.
- Locally compiled a synthetic notification with Nodemailer stream transport only. From, To, Date, Message-ID, MIME-Version, HTML and plain-text parts were present and the message was below the configured MIME size cap. Existing mocked attachment tests continue passing. The actual student attachment/HTML was not transmitted or blamed: this CONN timeout occurs before either reaches the provider. Live DATA/content/attachment acceptance remains unverified.
- Existing Next development log capture retained `[request-mail] {}` rather than the structured fields. The user's terminal diagnostic supplied the actual code/stage; no additional real submission was generated to reproduce it.

### Focused Fixes
- Added explicit `EMAIL_CONNECTION_FAILED` handling for definite pre-send connection/DNS failures, including the observed ETIMEDOUT/CONN. The UI now accurately says it could not connect and no request email was sent, rather than asserting provider rejection.
- Preserved uncertain DATA/network outcomes as unknown; unqualified timeouts are not incorrectly marked as definite non-delivery. Existing uncertain-submission click lock and WhatsApp fallback remain unchanged.
- Changed development diagnostics to one serialized JSON string so capture does not reduce objects to `{}`. Diagnostics retain stage, whitelisted Nodemailer code/command, numeric/enhanced SMTP status, safe response category, phase and outcome.
- Sanitized responses emit only numeric SMTP codes and fixed response categories, never arbitrary provider text that could echo student addresses, secrets or message contents. An unknown textual reason is withheld rather than guessed. Production logging remains disabled.
- No Turnstile, Redis, upload limits, email message contents, SMTP credentials/timeouts, website design, duplicate handling, or deployment settings were disabled or redesigned.

### Files Modified
- `src/lib/mailer.js`
- Created `src/lib/smtpDiagnostics.mjs`
- Created `src/lib/smtpDiagnostics.test.mjs`
- `src/lib/mailOutcome.test.mjs`
- `Task.md`

### Verification and Remaining Action
- `npm.cmd test`: 46 passed, 0 failed. Added regression checks for the actual ETIMEDOUT/CONN signature, preserving unknown DATA/unqualified timeout behavior, safe response categorization, one-string diagnostic capture, privacy redaction, and the actual mailer connection-error response. External provider/email behavior is mocked in automated tests.
- `npm.cmd run build`: Passed (exit code 0), generating all existing pages/SEO/API routes.
- No real message was sent during diagnosis; only authentication/envelope cancellation and local MIME compilation occurred. No push or deployment.
- Investigate SMTP port 587 connection reliability from the same local Node environment (firewall/VPN/network/provider connectivity) if the timeout recurs. A single successful diagnostic does not establish continuous availability. No sender, recipient, attachment or HTML correction is justified by this logged timeout.
- A controlled full send requires explicit permission. If a different rejection occurs during an authorized attempt, capture the new sanitized JSON diagnostic and inspect provider delivery logs before changing SMTP policy/content settings. Check earlier uncertain attempts separately before resubmitting to avoid duplicates.
---

## PDF Attachment Email Failure Investigation (2026-11-07)

### Evidence and Confirmed Findings
- User reports a real no-attachment request successfully delivered team and student emails, followed by a PDF request showing EMAIL_CONNECTION_FAILED wording. This successful delivery was reported by the user, not generated or independently monitored by this session.
- The retained sanitized development event shows stage team_notification, code ETIMEDOUT, command CONN, outcome not_sent, connection_or_auth phase, and no SMTP response code. It matches the reported connection-error message, but the log does not label attachment presence or correlate the event to a specific PDF request. Requested the PDF attempt's own sanitized diagnostic if still available; no additional submission was sent to reproduce it.
- The connection-specific message is generated only for definite pre-send connection/DNS failures. On this path, multipart parsing, form/security validation, document validation, Buffer conversion, MIME compilation, and message-size checking have already completed. A CONN timeout occurs before sender/recipient/DATA transmission: the provider has not received the PDF content, and no team or student message is transmitted for that logged attempt.
- This establishes an SMTP connection failure for the recorded event, not a proven PDF rejection. There is no recorded SMTP DATA/content rejection or SMTP response code linking the actual PDF to failure. The underlying intermittent network/provider connection cause remains unconfirmed.

### Attachment Review
- PDF, DOC and DOCX support remains intact; extension and MIME checks precede format screening. PDF screening requires a PDF header and EOF marker; Word compound/ZIP checks remain unchanged. Screening is not full PDF parsing or malware analysis.
- Shared attachment maximum remains 4 MiB (4,194,304 bytes). Complete request cap remains 4 MiB + 64 KiB (4,259,840 bytes); declared and streamed sizes are bounded before multipart parsing. File size is checked before its additional arrayBuffer/Buffer allocation.
- Validated documents are converted using Buffer.from(await file.arrayBuffer()), checked against the declared size, and passed to Nodemailer as filename/content/contentType with attachment disposition. Filenames are path-stripped and sanitized; no local file path or remote URL is used for attachment content.
- Nodemailer compiles HTML/text plus the attachment locally into MIME, including base64 and line-break overhead. The complete compiled byte length is checked against SMTP_MAX_MESSAGE_BYTES and passed to the SMTP envelope. It is not silently detached or truncated. Current configured cap is 20 MiB; maximum 4 MiB binary data becomes approximately 5.48 MiB in base64 MIME before other message parts, which are also included in the actual measured limit.
- No permanent document storage or third-party file storage exists. Student confirmations still receive no attachment.

### SMTP Comparison
- Current safe configuration review: port 587, connection timeout 8000ms, socket timeout 15000ms, DNS timeout 8000ms, 30-second overall team timeout. No ports/timeouts/credentials were changed.
- Each non-pooled send opens a new SMTP connection. A previous successful no-attachment submission does not prove the next connection will establish. Attachment size or content should not be blamed for an error at CONN; a different DATA-stage result would require its own diagnostic evidence.
- A connection failure is definitely not sent. A socket interruption during DATA without acknowledgement is unknown and retains duplicate-submission protection. An explicit SMTP negative DATA response is rejected/not accepted. Existing frontend outcome handling and WhatsApp fallback preserve these distinctions.

### Focused Tests Added
- Created `src/lib/pdfMail.test.mjs`, using a synthetic small PDF with catalog/pages/xref/trailer, without real student data or provider calls.
- Verified valid PDF bytes survive conversion unchanged; invalid PDF and oversized PDF are rejected, with oversized metadata rejected before Buffer conversion. Confirmed the 4 MiB and total-body boundaries and safe filename handling.
- Used real Nodemailer stream-only MIME compilation to verify PDF MIME type, filename/disposition, base64 encoding, byte-for-byte decoded recovery, HTML/text parts, and overhead. No SMTP transport was used by this test.
- Tested PDF multipart submission through actual API/frontend helpers with mocked security/SMTP: ETIMEDOUT/CONN produces EMAIL_CONNECTION_FAILED/not_sent; socket loss during DATA produces unknown; explicit SMTP 554 DATA rejection produces not_sent. Each case makes one mocked team attempt and no student attempt; no automatic retry.
- Tested that a too-small configured whole-message cap rejects the MIME message before SMTP rather than removing the PDF. Existing DOC/DOCX, exact 4 MiB API boundary, and frontend uncertain-outcome lock tests continue passing.

### Results and Scope
- `npm.cmd test`: 50 passed, 0 failed. `npm.cmd run build`: Passed (exit code 0), generating existing pages/SEO/API route.
- Persisted modifications: only `src/lib/pdfMail.test.mjs` and this appended Task.md history. No runtime defect was confirmed, so production code, SMTP configuration, Turnstile, Redis, confirmation messages, upload limits, fallback, design, animations, and SEO were left unchanged.
- No real emails, live SMTP probes, external CAPTCHA/Redis calls, push, or deployment were performed during this investigation.

### Remaining Issues / Manual Verification
- Live PDF acceptance and browser behavior remain unverified. The actual uploaded PDF was not available to inspect and is not permanently stored; synthetic tests cannot establish provider policy for that specific document.
- If the PDF attempt has a different/latest event, use its sanitized code/command/status to identify the actual stage. A captured ETIMEDOUT/CONN means connection failure; a DATA-stage negative reply would justify separate attachment/content/provider-policy investigation.
- The physical reason for intermittent connection establishment is not established. Check the same Node environment's network/firewall/VPN/provider connectivity when it recurs; do not change ports, timeouts, HTML, or PDF processing on speculation. Any real controlled email test requires explicit approval. Older uncertain attempts should be reconciled before retrying.
### PDF Investigation Follow-up � Browser Console Evidence (2026-11-07)
- Reviewed the supplied browser console and rechecked retained development mail diagnostics. The browser records HTTP 502 but provides no SMTP command/status or attachment correlation. Cloudflare iframe/CSP messages alone do not establish that server-side verification failed or that the PDF caused the email failure.
- No newer identifiable PDF-specific SMTP event was found in the retained log; the available sanitized event remains ETIMEDOUT at CONN, outcome not_sent, without an SMTP response. No code, SMTP settings, or security changes are justified by this additional evidence.
- Previous verification remains 50 tests passing and production build passing; documentation-only follow-up did not require repeating those checks. No real email was sent. To resolve the actual PDF attempt conclusively, capture its server terminal [request-mail] JSON (code, command, SMTP status, outcome only) and the matching POST response code/outcome, without tokens or personal data.

## Gmail SMTP Port 465 Verification (2026-11-07)
- Inspected the existing Nodemailer transport. Current local configuration selects port 465 with secure:true (implicit TLS from connection establishment); requireTLS:false does not disable implicit TLS. Default certificate validation remains enabled. No transport changes were necessary.
- Ran Nodemailer verify() using the existing loaded configuration, without sendMail, envelope/message submission, or real email delivery. The restricted-environment attempt failed with EDNS/CONN; retry with network access succeeded in 2045ms, confirming connection, implicit TLS, and SMTP authentication at the time of this check. Credentials and mailbox addresses were not printed.
- No connection problem was detected in the network-enabled check. One successful check cannot establish that earlier intermittent ETIMEDOUT/CONN failures are permanently resolved. Provider message/PDF acceptance and full team/student delivery on port 465 remain unverified by this connection-only check.
- Verification: npm.cmd test � 50 passed, 0 failed. npm.cmd run build � passed. Existing Node module-type warning remains non-blocking.
- Only Task.md updated; templates, attachments, security, form, SMTP settings, and other source files unchanged. No email sent, push, or deployment.

## Delivered PDF / HTTP 502 Correlation Investigation (2026-11-07)
- User reports receiving a team notification with PDF despite a connection-error UI. Supplied received reference: AB-4585bfea-08b3-4e24-92ae-d119bc34b49c. This reference has zero matches in the retained development log. The email submission UTC timestamp and matching failed-POST time were not supplied, so earlier versus same browser submission cannot be established.
- The retained log contains one mail failure: team_notification, ETIMEDOUT, CONN, not_sent, without request ID/reference. Log timestamps are relative development-server times, not sufficient on their own for comparison with received email times. No retained complete POST access history is available to count all attempts. Previously pasted terminal output showed multiple POST failures across the investigation, without IDs establishing which corresponds to the received email.
- Code review: each POST generates a fresh AB reference, calls the team mailer once, then sends student confirmation only after team acceptance. No application automatic retry exists. The reviewed non-pooled Nodemailer SMTP transport creates one connection for a send and suppresses repeated error/completion callbacks; no resend loop was found in that path. The frontend makes one fetch per handler call with an in-flight guard, and blocks further sends for unknown outcomes. Reloads, other tabs, and manual retries remain separate potential submissions; persistent cross-request idempotency has not been added.
- Team acceptance returns HTTP 200 even if student confirmation fails. The connection-specific 502 comes from a definite pre-send connection failure. No proven frontend/backend disagreement or wrong-request error association was found; the confirmed diagnostic gap is missing correlation. A received message cannot be attributed to the retained failed connection from existing evidence. Separate attempts remain a possibility, not an established cause.
- Added minimal development-only correlation rather than changing delivery behavior: server-generated UUID per POST; X-Request-ID response header on success/error; UTC received/attempt/accepted/response events with generated request reference, stage and outcome; attachment presence boolean only. Both mailers receive the same UUID; sanitized mail errors include that UUID and UTC timestamp. Caller-supplied IDs are ignored. No names, addresses, requirements, filenames, document contents, tokens, or credentials logged. No log persistence service or production student-data logging added.
- Future correlation: match Network POST response X-Request-ID to [request-flow] and [request-mail] events, then match the flow reference to the received email. Count distinct received IDs and team_attempt events to identify separate POSTs versus mail attempts. Do not send extra submissions solely to create diagnostics without permission.
- Files modified: src/lib/requestHandler.mjs, src/lib/mailer.js, src/lib/smtpDiagnostics.test.mjs; created src/lib/requestCorrelation.test.mjs; appended Task.md.
- Tests: 51 passed, 0 failed, including concurrent accepted/failed request isolation, one team attempt per request, shared mailer IDs, error/response linkage, and privacy checks. npm.cmd run build passed. No real emails, SMTP/provider calls, security bypasses, design changes, push, or deployment.
- Remaining: actual delivered-email origin is unresolved. Need the email's Submission date/time (UTC), failed browser request time, and any matching response ID/log events. Existing historic missing IDs cannot be reconstructed. No substantial retry/idempotency changes were made; any such proposal requires separate review after evidence.

## Email Delivery / HTTP 502 Timestamp Follow-up (2026-11-07)

### Confirmed From Code, Logs, and Supplied Evidence
- User supplied team reference AB-4585bfea-08b3-4e24-92ae-d119bc34b49c and email submission timestamp 2026-11-07T05:58:08.320Z, equivalent to 11:28:08.320 AM Asia/Colombo; the browser 502 was approximately 11:28 AM. These times are compatible with one activity window but do not uniquely identify one POST. The email's submission timestamp is captured before CAPTCHA completion and SMTP, not SMTP acceptance or inbox receipt time.
- The retained log still has one uncorrelated team_notification ETIMEDOUT/CONN event at relative log time 00:03:01.517, with no absolute UTC timestamp, request reference or request ID. The supplied reference is absent. A reliable conversion of that relative time to 05:58 UTC cannot be established from retained evidence; no complete POST history is present.
- Team and student mailers create separate non-pooled SMTP transports/connections. A team message can succeed and the subsequent student connection can fail. Missing student delivery alone also does not establish a connection failure: recipient filtering/delay or an earlier team-side uncertain outcome can leave it absent.
- Diagnostic stage comes from the specific message-builder identity: the exported student notifier explicitly uses studentConfirmationMessage and logs student_confirmation. The team notifier logs team_notification. No mismatch in this mapping was found. Each diagnostic outcome describes that individual email attempt, not all emails belonging to the submission.
- After team success, a student failure is caught locally: API returns HTTP 200, ok:true, original reference, confirmationEmail:unconfirmed and a do-not-resubmit warning. The frontend treats this as accepted with a warning. Therefore a student-only CONN failure does not explain an application-generated 502 under the inspected implementation.
- Conversely the retained team_notification CONN failure is a pre-DATA failure for that SMTP connection; it cannot by itself explain the delivered PDF. HTTP 502 alone is not proof of non-delivery across other attempts or infrastructure failures. Current source behavior cannot prove what code/version handled a historical request.

### Unresolved / Next Evidence
- Same request versus separate attempts remains unconfirmed. Similar timestamps are insufficient; no definitive code defect, mislabeled student failure, or duplicate SMTP attempt has been established. Separate nearby POSTs, a different historical server/code instance, or an infrastructure-level HTTP failure remain possibilities rather than findings.
- Existing sanitized correlation supports future reconciliation without sending another email: use the original Network response X-Request-ID (if retained), reference-linked request-flow events, matching request-mail stage, and response event. Historical missing correlation cannot be recreated. Gmail original Date/Received headers can further bound delivery timing if shared with addresses/message contents redacted, but do not independently identify the failed HTTP request.
- Do not resend the received reference. Check the existing student inbox/spam/provider delivery history separately; no automatic resend or live message was performed.

### Verification and Scope
- Re-ran npm.cmd test: 51 passed, 0 failed, including team acceptance followed by student failure/rejection/timeout returning accepted status and preserving the reference, frontend warning handling, and concurrent request isolation.
- Only appended Task.md during this follow-up; no runtime/configuration/security/attachment/design changes. Prior production build passed; not repeated for documentation-only work. No SMTP/provider calls, email sending, push, or deployment.

## Request Form Dedicated Success Screen (2026-11-07)
- Confirmed accepted API responses now replace the entire request form in place with a dedicated navy/green/white success screen; no navigation or success message beneath the form. Added green check-circle, requested heading/description, optional reference and Back to Home link.
- Partial success uses the same screen with the existing small confirmation-email warning. Existing API/submitRequest handling continues to require confirmed team acceptance; student failure does not become total failure.
- Definite failures and uncertain outcomes retain the form, entered information, existing errors, WhatsApp fallback and uncertain-outcome duplicate-submission lock. Security, SMTP, PDF/Word validation, attachment limits, SEO and other website sections unchanged.
- Success region is labelled by its H2 and receives programmatic focus when mounted; icon is decorative. Responsive padding/button width and wrapping reference prevent fixed-width overflow. No extra dependencies added.
- Modified: src/components/forms/RequestForm.jsx. Created: src/lib/requestSuccessScreen.test.mjs. Documentation: appended Task.md.
- Added four focused tests running the actual JSX component through existing Next Babel tooling and a state/ref harness, real submission-response helper and React server rendering: confirmed full success removes form; partial success removes form and shows warning; definite failure retains values/errors/fallback; uncertain failure retains values/warning and prevents resubmission. Also checked success focus target, reference and home link. All external responses mocked.
- Verification: npm.cmd test � 55 passed, 0 failed. npm.cmd run build � passed with existing homepage, request, API and SEO routes. Browser visual/responsive and assistive-technology checks remain unverified because interactive browser testing was unavailable; markup and focus callback tested automatically.
- No real email sent, live external security requests, push, or deployment. No remaining implementation issue identified for this change; live SMTP reliability remains a separate previously documented concern.

## Final UI and Responsive Browser Verification (2026-11-07)

### Actual Browser Coverage
- Used real headless Chrome through its DevTools interface against a local production build on port 3100, with a separate temporary profile. No browser automation packages or production testing switches were installed. Captured full-page homepage/form screenshots at 375, 430, 768, 1024 and 1440 CSS pixels and inspected screenshots across the requested sizes. Repeated layout and mocked-outcome tests with the actual Inter/Poppins web fonts loaded; also exercised fallback-font rendering.
- Homepage: Navbar/logo and desktop/mobile links fit without overlap; hero image remains contained and proportionate; all homepage sections, CTA and Footer render; internal link destinations and How It Works anchor work; WhatsApp URLs and safe external-link attributes verified without opening conversations. No horizontal overflow at any requested width. Services retain two mobile/tablet columns, four desktop columns, and equal card dimensions (including content-driven height at the smallest width).
- Service animation observed through 1,2,3,4,1 with at most one back showing. Measured approximately 2400ms open-to-close and 1400ms close-to-next-open, including the existing 400ms rotations. Verified preserve-3d, aligned front/back dimensions, hidden backfaces, readable non-mirrored back content, manual toggling, native Enter activation, keyboard focus outlines, hover/focus pause, resume, hidden-tab pause, and reduced-motion disabling automatic flipping/transitions while preserving manual toggling. Animation controller/content untouched.
- Form: tested required fields, label associations, first-invalid focus, email/WhatsApp/past-deadline errors, browser-local deadline minimum, Other institute conditional field, PDF/DOC/DOCX file selection, invalid extension, exactly 4 MiB accepted and 4 MiB + 1 byte rejected. No document was transmitted to the backend.
- Tested mock verification expiry/load-error messages, retry UI and live-region attributes. Live Cloudflare script was replaced only inside the isolated browser; its production implementation/configuration were not changed. Actual live Turnstile iframe appearance/challenge is not covered by this mock.
- Tested four outcomes at all five widths (20 intercepted mock POST responses): full success replaces the entire form, partial success shows confirmation warning, definite failure preserves values/error/WhatsApp fallback, and uncertain outcome preserves values/warning and blocks duplicate submission. Loading/disabled state, success icon/heading/reference, focus, header clearance, responsive wrapping and Back to Home navigation passed. The real /api/requests handler was never invoked by these submissions.
- Browser accessibility checks included native Tab/Enter/Escape, visible focus, mobile menu navigation, accessible-tree invalid field label/description, error/live-region markup, and computed text contrast. These are not a claim of complete WCAG certification or actual screen-reader speech testing.

### Confirmed Issues Fixed
- Default unlayered heading CSS overrode white utilities, making CTA/footer headings navy on navy. Moved heading defaults into Tailwind's base layer; existing white-heading utilities now work.
- Small white text on #168B16 measured 4.43:1 against its button background, below 4.5:1. Reused existing darker #137513 for those buttons and small service/mobile-navigation green text, with a darker hover shade. Decorative/brand green and the navy/green/white identity remain intact.
- Input placeholder text measured 2.63:1 on white. Updated slate-400 placeholders to slate-500; browser-measured contrast is now 4.76:1. Brand/logo text is exempt from the text-contrast scan; decorative icons are not treated as small text.
- Success focus scrolling could place the check icon behind the sticky navbar. Focus now prevents implicit scrolling, then explicitly scrolls to the success region using scroll-mt-28. Browser verified header clearance at every requested width; focused regression test updated.
- Escape while a mobile menu link was focused closed the menu and lost focus. Added a toggle-button ref and explicitly restored focus on Escape; native browser regression check passed.

### Modified Files
- src/app/globals.css
- src/components/layout/Navbar.jsx
- src/components/home/HeroSection.jsx
- src/components/home/CTASection.jsx
- src/components/home/ServicesSection.jsx (small label contrast only)
- src/components/forms/RequestForm.jsx
- src/lib/requestSuccessScreen.test.mjs
- Task.md (appended history)

### Final Results and Remaining Checks
- Real-browser assertions: 138 passed across layout/font checks (46), form/outcome interactions (69), animation/keyboard checks (13), contrast scans (4) and additional focus/attachment/accessibility checks (6). Final suites recorded no unexpected JavaScript exceptions. Expected mocked HTTP 502 responses were used only for failure/uncertain cases.
- npm.cmd test: 55 passed, 0 failed. npm.cmd run build: passed, including existing homepage/request/API/SEO routes. An earlier build was blocked by temporary browser-profile file locks inside .next; moved audit profiles/artifacts into the OS temporary directory and subsequent builds passed. No remaining build lock or application dependency added.
- Temporary browser scripts, JSON results and screenshots are outside the repository at %TEMP%/assignment-buddy-browser-audit-20261107. Existing development server and personal browser profiles were not stopped; only the isolated audit server/browser were closed.
- Remaining manual checks: actual Cloudflare iframe/challenge with production hostname, deployed HTTPS behavior, Safari/Firefox and physical touch devices, real screen-reader announcements, native OS file/date picker visuals, and live SMTP/delivery reliability. WhatsApp destination URLs were verified; opening WhatsApp and sending messages was not tested. These checks were not claimed as passed.
- Preserved all backend/email logic, Turnstile/Upstash configuration, attachment processing/limits, SEO, service animation behavior and website content/layout. No real requests/emails, push, Git initialization, or deployment performed.

## Modern Homepage Scroll Entrance Animations (2026-11-07)

### Completed
- Added Framer Motion 14.10.1, previously absent, with its two runtime dependencies. Added a reusable ScrollReveal client component that retains each existing semantic HTML element and accepts server-rendered children; homepage metadata and Organization JSON-LD remain server-side and unchanged.
- Hero: heading enters from the left, description from the right, and buttons rise/fade with staggered delays. Preserved the current student image, its container, all text, colors and existing layout.
- Services: heading enters from the left; outer card articles rise with gentle duration-based springs and index-based stagger. Inner 400ms CSS Y-axis flip, automatic sequence/timers, pause behavior, manual and keyboard controls are unchanged and run independently of the entrance transforms.
- Why Choose Us: subtle alternating left/right benefit entrances with staggered timing. How It Works: heading enters from the right and steps rise sequentially with gentle springs. Final CTA: small heading zoom plus supporting text/button fades. Footer: subtle fade enabled only on the homepage; the request route's footer remains static.
- All entrances use whileInView with viewport once:true, small 20�24px offsets (or scale 0.96) and short 0.6�0.7s transitions. Added homepage-only overflow-x-clip containment without altering body/request-page overflow behavior.
- SSR and initial hydration remain visible; entrance states are armed only after mounting, so content remains readable with JavaScript disabled and when IntersectionObserver is unavailable. Keyboard focus reveals content immediately. A cleaned-up useSyncExternalStore media-query subscription handles both initial and live reduced-motion changes, snaps to static visible content, and does not re-hide revealed content when the preference changes back. No per-frame React state or custom scroll-event loop added.

### Files Created / Modified
- Created src/components/ui/ScrollReveal.jsx
- Created src/lib/scrollReveal.test.mjs
- Modified src/components/home/HeroSection.jsx
- Modified src/components/home/ServicesSection.jsx
- Modified src/components/home/WhyChooseUs.jsx
- Modified src/components/home/HowItWorks.jsx
- Modified src/components/home/CTASection.jsx
- Modified src/components/layout/Footer.jsx (homepage-only fade)
- Modified src/app/page.jsx (homepage horizontal-animation containment)
- Modified package.json and package-lock.json (Framer Motion dependency)
- Appended Task.md; previous history preserved.

### Verification
- npm.cmd test: 57 passed, 0 failed. New tests use real React server rendering to verify semantic, visible SSR content and an exactly static disabled reveal for the shared request-page footer. Existing form, security, attachment, SMTP outcome and success-screen tests continue passing with external services mocked.
- npm.cmd run build: passed, generating all existing homepage/request/API/SEO routes.
- Actual headless Chrome against a local production server: 42 entrance checks passed across 375, 430, 768, 1024 and 1440px. Observed real intermediate left/right/up transforms and opacity changes, verified all 21 entrance targets finish visible, no replay on scrolling back, no horizontal overflow during scrolling/entrances, equal card heights and existing 2/4-column layout. Captured screenshots and inspected mobile/desktop results.
- Browser verified initial reduced motion, changing the preference during an entrance, changing it back, JavaScript-disabled readability with all content/links server-rendered, and zero entrance targets on /submit-request with its form present. A live-preference edge case found during development was corrected and these checks re-run successfully.
- Re-ran 13 actual-browser service-flip/navigation checks: 1?2?3?4?1, only one automatic back at a time, approximately 2400ms back phase / 1400ms front phase including rotations, 400ms CSS transition, hidden/aligned 3D faces, manual/Enter toggles, focus outlines, hover/focus/hidden-tab pause, resume and reduced-motion manual support all passed.
- Total final browser assertions: 55 passed, no unexpected JavaScript exceptions and no API submissions. Temporary scripts/results/screenshots are at %TEMP%/assignment-buddy-browser-audit-20261107 (entrances.json, animations.json, entrances-home-*.png, entrances-no-javascript.png). Isolated test browser/server closed after verification; personal browser and existing development server left alone.

### Scope / Remaining Checks
- Submit Request source/form, API, SMTP, Turnstile, Redis, attachments, Navbar, website content, images and SEO were not changed. No real requests/emails, Git initialization, push or deployment performed.
- Safari/Firefox, physical touch devices and real assistive-technology checks remain manual; verified viewport results are Chrome-based. No remaining issue identified in the tested entrance/flip behavior.
- npm install reported 8 moderate dependency advisories. Their remediation was not evaluated or applied as part of this focused animation change; no automatic audit fixes or unrelated dependency upgrades were performed.
- Implementation reference: https://motion.dev/docs/react-scroll-animations (whileInView and once-only viewport entrances).
