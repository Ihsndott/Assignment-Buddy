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

## Homepage Hero Redesign (2026-11-26)

- Rebuilt the hero in `src/components/home/HeroSection.jsx` with a curved navy diagonal, academic line art, the requested copy and supporting labels, and a green WhatsApp Now link. Added responsive styling in `src/components/home/HeroSection.module.css`.
- Reused the existing 1600 × 872 student photo at its original aspect ratio. Its opaque background is contained in a shaped frame. A true subject cutout would require a transparent-background asset.
- Reused the existing Framer Motion entrances and reduced-motion handling. Hero content is present and visible in server-rendered HTML.
- All 57 automated tests passed. The production build and targeted ESLint check passed.
- Verified 375, 430, 768, 1024, and 1440px layouts in headless Chrome, including image sizing, horizontal overflow, reduced motion, and visibility with JavaScript disabled. The browser used fallback fonts because the sandbox blocked Google Fonts.
- Verified the hero links to https://wa.me/94761015198 in a new tab and the existing Submit Request route returns HTTP 200. Live WhatsApp handoff was outside the local browser check.
- Changes were limited to the hero and this history entry. Awaiting visual approval before any further changes.

## Homepage Hero Refinement (2026-11-27)

- Refined the hero heading to 44–50px on desktop with lighter weight and looser tracking. At 1440px, the navy heading and green location occupy two lines.
- Aligned the copy and student photo in a shared desktop row. The desktop hero measures 580–620px across the checked widths. Reduced the image to a 570px maximum and softened the frame while preserving its aspect ratio.
- Extended the curved navy field to the right edge, lowered the contrast of academic line art, and reduced the WhatsApp button padding. Existing content, animation behavior, navbar, and request flow were preserved.
- All 57 automated tests passed. The production build and targeted ESLint check passed. Chrome checks at 375, 430, 768, 1024, and 1440px found no horizontal overflow. The CTA appeared within the initial 768px-high desktop viewport. Link attributes, reduced motion, and server-rendered visibility passed. Browser screenshots use fallback fonts because Google Fonts was blocked by the sandbox.
- Awaiting visual approval. No push or deployment.

## Unified Homepage Navbar and Hero (2026-11-27)

- Integrated the compact homepage navbar with the hero's continuous curved navy and white background. Kept the Assignment Buddy logo, tagline, active Home indicator, Get Started link, and both WhatsApp links.
- Kept the homepage copy and motion behavior, tightened the hero spacing, and reduced the photo's maximum width and corner rounding while preserving its proportions.
- Added a connected right-edge navy treatment for tablet and mobile. The mobile drawer still uses its existing keyboard and focus handling. The Submit Request route continues to use the standard sticky header.
- All 57 automated tests passed, along with the production build and targeted ESLint. Chrome checks at 375, 430, 768, 1024, and 1440px passed with no horizontal overflow. Verified the mobile menu, Escape and focus return, navigation to Submit Request, the white sticky header on that route, both WhatsApp destinations and new-tab attributes, and reduced motion.
- Preview screenshots use fallback fonts because the browser sandbox blocked Google Fonts. Live WhatsApp handoff was outside the browser check. Awaiting visual approval. No push or deployment.

## Homepage Background and Fixed Navbar (2026-11-27)

- Applied the light-green theme background to the homepage, including the hero and the spaces between sections. Removed white section fills while retaining the service card backgrounds, navy accents, and footer.
- Fixed the homepage navbar to the viewport and reserved its original space in the hero. At 50px, it transitions over 300ms to a solid light-green background with a subtle shadow, navy navigation text, and a green WhatsApp button with white text. Returning to the top restores the integrated state. Reduced-motion preferences disable the transition.
- Verified the threshold, return to top, pinned header through the footer, and unchanged hero position at 375, 430, 768, 1024, and 1440px in Chrome. Verified the mobile menu and the original Submit Request header. Scrolled text contrast is 14.8:1 for navigation and 5.9:1 for the WhatsApp button.
- All 57 automated tests, the production build, and targeted ESLint passed. Browser previews use fallback fonts because Google Fonts was blocked in the sandbox. Awaiting visual approval. No push or deployment.

## About Assignment Buddy (2026-11-27)

- Added the About section between the hero and Our Services with the requested heading, academic support copy, highlights, and independent-service disclaimer. The light-green editorial layout uses the headline as the left column until a suitable photograph is available.
- Reviewed the project images. The hero photo is reserved for the hero, and the remaining assets are a logo and a composite design reference. Recommended asset: a 1440 × 1080px (4:3) WebP photograph of students discussing coursework or studying with laptops at public/images/about/students-studying.webp.
- Reused ScrollReveal and added the Explore Our Services fragment link with a fixed-header offset, keyboard focus at the destination, and reduced-motion handling. The native link and section content work without JavaScript.
- All 57 automated tests, the production build, and targeted ESLint passed. Chrome verified the layout without horizontal overflow at 375, 430, 768, 1024, and 1440px, including keyboard-triggered smooth scrolling, fixed-navbar clearance, reduced motion, and server-rendered visibility. Preview typography uses fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## About Assignment Buddy Copy and Layout Refinement (2026-11-27)

- Updated the About heading to “Your Assignment Support Partner” and adapted the reference’s message about overlapping deadlines and structured academic and technical guidance. [Reference About content](https://www.assignmentshelps.works/#home)
- Set up four responsive highlight positions for experience, student count, availability, and specialist services. They currently describe coursework guidance, support across Sri Lanka, WhatsApp enquiries, and academic and technical project support. The reference’s experience, student count, and availability claims remain unconfirmed.
- The About section will use public/images/about/students-studying.webp on the left after the asset is added and the homepage is rebuilt. The file is currently absent, so the text layout remains in use. The photo uses the existing left entrance animation when present.
- All 57 automated tests, the production build, and targeted ESLint passed. Chrome checked 375, 430, 768, 1024, and 1440px, keyboard scrolling, reduced motion, and no-JavaScript visibility. The photo-present layout awaits the actual image. No push or deployment.

## About Assignment Buddy Visual Polish (2026-11-27)

- Vertically centered the supplied study photograph beside the desktop copy and preserved its 4:3 frame, rounded corners, and left entrance.
- Reduced the heading scale by 10 percent, set the section label to brand green, and used bold 19px type for contrast on light green. Tightened the section and paragraph spacing, aligned the four highlight icons, and set the disclaimer in smaller muted navy type.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified photo loading, desktop centering, 4:3 framing, mobile stacking, and no horizontal overflow at 375, 430, 768, 1024, and 1440px. The Services link, reduced motion, and no-JavaScript visibility passed. Previews use fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## Our Services Redesign (2026-11-27)

- Adapted the six reference categories as University Assignment Guidance, ICT Project Support, Final-Year Project Guidance, Academic Presentation Slides, Web Development Mentoring, and Mobile App Development Mentoring. The copy focuses on students' own coursework and technical mentoring. [Reference services](https://www.assignmentshelps.works/#home)
- Updated the section to a one-, two-, or three-column grid. Kept the 3D deck, 400ms rotations, two-second back hold, one-second front pause, and manual flips. Added a pause/resume control and retained hover, focus, page visibility and reduced-motion handling.
- Kept the Services anchor and fixed-navbar offset. All six full descriptions are visible in the static fallback.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome checks passed at 375, 430, 768, 1024, and 1440px with equal card heights and no clipping or horizontal overflow. Verified the sequential six-card cycle and loop, timing, keyboard and touch flips, pause/resume, reduced motion, and JavaScript-disabled descriptions. Browser previews use fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## Our Services UI Refinement (2026-11-27)

- Matched the About section's heading hierarchy with the green OUR SERVICES label and navy Academic & Technical Support heading. Removed the underline, retained the section description, and tightened the spacing above the grid.
- Reduced the card minimum height from 260px to 221px. Increased icon size from 25px to 28px and made the pause/resume control visually smaller while keeping its 44px target and keyboard focus treatment. Service copy, card colors, breakpoints, and flip logic were preserved.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified equal card heights of 221–223px with no clipping or horizontal overflow at 375, 430, 768, 1024, and 1440px. The full timed sequence, keyboard and touch flips, pause/resume, reduced motion, and JavaScript-disabled descriptions passed.
- Awaiting visual approval. No push or deployment.

## Institutions We Support (2026-11-27)

- Added the Institutions We Support section immediately after Our Services. Adapted the reference guidance for ICBT higher diploma and degree coursework, ESOFT Metro Campus modules, and OTHM Level 3–7 qualifications. Identified OTHM as a qualifications awarding organisation and included the independent-service disclaimer. [Reference institution guidance](https://www.assignmentshelps.works/#home)
- Used academic icons because the project contains no authorized logos for these organizations. The section shows three blocks on tablet and desktop and stacks on mobile. Reused ScrollReveal for the heading, staggered blocks, and WhatsApp call-to-action.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified 375, 430, 768, 1024, and 1440px with no clipping or horizontal overflow, and confirmed that keyboard activation opens the correct WhatsApp URL in a new tab. Reduced motion and JavaScript-disabled rendering passed. Preview fonts use sandbox fallbacks.
- Awaiting visual approval. No push or deployment.

## Institutions Section Navy Treatment (2026-11-27)

- Applied a full-width solid navy background to Institutions We Support. Changed the label to light green, headings to white, supporting text and disclaimer to soft white, and the divider to translucent white. Preserved the existing cards, content, spacing, and animation.
- Changed the WhatsApp button to brand green with white text. Used bold 19px lettering because this color pair measures 4.43:1 and meets the large-text contrast threshold. Other changed text pairs measure 9.37:1 or higher.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified full-width rendering, contrast, no clipping or overflow at 375, 430, 768, 1024, and 1440px, WhatsApp new-tab behavior, reduced motion, and JavaScript-disabled content.
- Awaiting visual approval. No push or deployment.

## Institutions We Support Card Redesign (2026-11-27)

- Rebuilt the section as a white panel with SVG corner curves and dots. Added equal-height desktop cards, highlighted ESOFT in brand green, and organized the existing institution guidance into three highlights per card.
- Reworked the light-green CTA banner and placed the independent-service disclaimer below it. Retained the WhatsApp link and ScrollReveal entrances. The reference image was unavailable, so the implementation followed the written specification.
- Used bold 19px text on brand green to meet the large-text contrast threshold at 4.43:1. Chrome verified equal row heights, responsive stacking, and no clipping or horizontal overflow at 375, 430, 768, 1024, and 1440px. WhatsApp keyboard activation, reduced motion, and JavaScript-disabled rendering passed.
- All 57 automated tests, targeted ESLint, and the production build passed. Awaiting visual approval. No push or deployment.

## Institutions Card Compact Layout (2026-11-27)

- Aligned each institution icon beside its heading and matched heading, description, and highlight typography across all three cards. Used bold 19px card copy to retain accessible white text on brand green at 4.43:1. Navy on white measures 15.90:1.
- Broadened the layered corner curves, enlarged the academic outline icons, and tightened the CTA banner. Kept the card copy clear of the artwork.
- At 1440px, the cards measured 297px, about 22 percent shorter than the preceding 379px design. Chrome verified equal card heights, mobile stacking, and no clipping or horizontal overflow at 375, 430, 768, 1024, and 1440px. WhatsApp keyboard activation, reduced motion, and JavaScript-disabled rendering passed.
- All 57 automated tests, targeted ESLint, and the production build passed. The reference image remained unavailable, so the refinement follows the written specifications. Awaiting visual approval. No push or deployment.

## Institutions Typography Refinement (2026-11-27)

- Set descriptions to 16px/400 and highlights to 15px/500, both with 1.5 line height. Retained the bold 20px institution headings and preserved the previously measured card heights using responsive minimum heights.
- Changed the ESOFT surface to #147D14, which provides 5.29:1 contrast with white. Matched the WhatsApp button's 14px type to the navbar and reused the navbar's #137513 green to provide 5.86:1 contrast with white.
- All 57 tests, targeted ESLint, and the production build passed. Chrome confirmed typography, equal card heights, and no overflow at 375, 430, 768, 1024, and 1440px. WhatsApp activation, reduced motion, and JavaScript-disabled rendering passed.
- No push or deployment.

## Institutions Navy Panel and Hover States (2026-11-27)

- Set the Institutions section in a rounded navy panel with a 16px outer margin on all sides. The surrounding light-green homepage, institution content, disclaimer, and WhatsApp action were preserved. Removed the panel's corner flourishes and tightened its spacing.
- Unified the three equal-height cards with white resting surfaces and a dark-green #147D14 hover treatment. White hover text measures 5.29:1. Each card transitions in 300ms with a 4px lift, with movement and transitions disabled under reduced motion.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified the panel and responsive cards at 375, 430, 768, 1024, and 1440px, all three hover and reset states, WhatsApp keyboard activation, reduced motion, and JavaScript-disabled content.
- Awaiting visual approval. No push or deployment.

## Institutions Container Refinement (2026-11-27)

- Changed the navy panel to an 8px radius, widened its outer margins responsively, and centered it at a maximum width of 1216px on wide screens. Set 32px vertical padding and 12–40px responsive horizontal content padding.
- Kept the light-green label, removed the heading underline, and tightened the card, CTA, and disclaimer spacing. The cards are 8px shorter at 1440px. At 1024px the narrower cards grow to fit wrapped content.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, equal card heights and no overflow, all three hover and reset states, WhatsApp keyboard activation, reduced motion, and JavaScript-disabled content.
- Awaiting visual approval. No push or deployment.

## ICT & Final-Year Project Support (2026-11-28)

- Added the new section immediately after Institutions We Support. Adapted the reference's web, mobile, database, ICT, and capstone guidance to focus on students planning, building, testing, and documenting their own work. [Reference technical mentoring](https://www.assignmentshelps.works/#home)
- Built a code-editor illustration with CSS and paired it with four divider-separated mentoring rows. Reused ScrollReveal and the existing WhatsApp destination for Discuss Your Project. The editor's hover caret animation is finite and respects reduced motion.
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified 375, 430, 768, 1024, and 1440px, no clipping or overflow, the editor caret hover and reduced-motion behavior, keyboard activation of the WhatsApp new tab, and server-rendered content with JavaScript disabled. Previews use fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## Technologies We Support (2026-11-28)

- Added three technology categories immediately after ICT & Final-Year Project Support. The reference lists the languages, React, Next.js, MongoDB, and MySQL, and mentions Node.js in its web mentoring copy. Flutter was not listed, so it remains pending confirmation. [Service reference](https://www.assignmentshelps.works/#home)
- Added ten local SVGs and their license from Devicon v2.17.0. The section uses visible names, accessible image alternatives, centered category headings, equal-height containers, staggered entrances, and reduced-motion-aware hover styling. [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0)
- All 57 automated tests, targeted ESLint, and the production build passed. Chrome verified 375, 430, 768, 1024, and 1440px, equal heights, no clipping or overflow, all ten local SVGs, hover scaling and border reset, reduced motion, and JavaScript-disabled rendering. Previews use fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## Technologies Section Visual Refinement (2026-11-28)

- Matched the section to the light-green homepage background and removed the bottom wave. Increased all ten logos from 40px to 46px and centered them on shadow-free 56px white circles.
- Kept the navy category pills, thin green borders, existing content, and hover effects. The logo holders add 16px to the equal-height category containers at the tested widths.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified 375, 430, 768, 1024, and 1440px, all ten logo assets, no clipping or overflow, hover and reset, reduced motion, and JavaScript-disabled rendering.
- Awaiting visual approval. No push or deployment.

## Technologies Two-Row Layout (2026-11-28)

- Moved Programming Languages and Frameworks & Tools into an equal-height first row with a wider language panel. Centered the narrower Databases panel below. On mobile all three panels stack.
- Replaced navy pills with light-green bordered pills, navy titles, and green icons. Increased desktop logo holders to 84px with proportionally sized 56px marks and a subtle shadow. Kept all ten technologies and existing hover and entrance behavior.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified 375, 430, 768, 1024, and 1440px, including layout, logo loading, hover and reset, reduced motion, and JavaScript-disabled rendering.
- The reference image was unavailable, so the implementation followed the written layout. Awaiting visual approval. No push or deployment.

## Why Choose Assignment Buddy Redesign (2026-11-28)

- Redesigned the existing section immediately after Technologies We Support using the supplied visual reference. Added the centered header and six benefit cards with green curved accents, Lucide icons, and staggered entrances. The benefits reflect the reference's tailored guidance, technical mentoring, WhatsApp communication, and project process. [Service reference](https://www.assignmentshelps.works/#home)
- Prepared the center image slot and fade for public/images/why-choose-us/academic-support.webp. The asset is absent. Recommended: a 1200 × 1000px transparent WebP with a realistic laptop, graduation cap, and academic books. The current fallback shows two benefit columns on larger screens and one on mobile without an empty frame.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, equal card heights, no clipping or overflow, directional entrances, hover and reset, reduced motion, and JavaScript-disabled rendering. The actual image layout awaits the supplied asset. Previews use fallback fonts.
- Awaiting visual approval. No push or deployment.

## Why Choose Us Center Image (2026-11-28)

- Rebuilt with the supplied public/images/why-choose-us/academic-support.webp. The existing image detection now renders the approved three-column desktop layout with three benefits on each side. The image sits above the benefits on tablet and mobile.
- All 57 tests and the production build passed. Chrome verified image loading, desktop centering, responsive placement at 375, 430, 768, 1024, and 1440px, equal card heights, directional entrances, hover, reduced motion, and JavaScript-disabled rendering.
- No component edits were needed. No push or deployment.

## Interactive How It Works (2026-11-28)

- Replaced the existing three-card layout with four step tabs, a selected-step panel, and the existing request route. The condensed process follows the reference's requirements intake, discussion, guidance, and feedback stages. [Process reference](https://www.assignmentshelps.works/#home)
- Added Framer Motion transitions and a four-second progress timer. Autoplay loops, pauses during card interaction and when offscreen or in a hidden browser tab, and supports a dedicated pause/resume button. Manual selection resets progress. Reduced-motion users retain manual controls.
- Kept the existing section anchor and server-rendered all four descriptions. The no-JavaScript layout displays the complete process with a working Get Started link.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, stable panel heights, all manual steps, keyboard navigation, hover and focus pause, reset, offscreen suspension, the complete four-second autoplay loop, reduced motion, and JavaScript-disabled descriptions. Previews use fallback fonts in the sandbox.
- Awaiting visual approval. No push or deployment.

## Frequently Asked Questions (2026-11-28)

- Added the FAQ after How It Works using the supplied student WebP, a 35/65 desktop split, and a WhatsApp link. The section follows the written layout specification. The answers use the reference and current site services without promising prices, delivery times, academic results, or confidentiality. [Service reference](https://www.assignmentshelps.works/#home)
- Added a keyboard-accessible accordion with ten server-rendered questions and answers. The first opens by default, only one can remain open, and the active question can collapse. Height, opacity, and icon transitions respect reduced motion. All answers remain readable with JavaScript disabled.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified layouts at 375, 430, 768, 1024, and 1440px, image loading, exclusive expansion, collapse, intermediate animation, keyboard navigation, WhatsApp new-tab activation, reduced motion, and no-JavaScript rendering.
- Awaiting visual approval. No push or deployment.

## Why Choose Us Section Frame (2026-11-28)

- Wrapped the heading, description, center image, and six benefit cards in a responsive 2px navy frame with 12px corners. Added screen-edge gutters and balanced inner padding while retaining the light-green surface. The frame has no shadow or gradient.
- All 57 tests, targeted ESLint, and the production build passed. Chrome checked the frame at 375, 430, 768, 1024, and 1440px and confirmed the existing card layout, image placement, hover, reduced motion, and JavaScript-disabled rendering.
- Awaiting visual approval. No push or deployment.

## Why Choose Us Frame Color (2026-11-28)

- Changed only the outer 2px border color from #071F50 to #527BB5. No push or deployment.

## Homepage WhatsApp Request CTA (2026-11-28)

- Replaced the existing CTA with a compact navy panel, a desktop divider, three service highlights, and a white WhatsApp request form. The form stacks on mobile and shows the required Institution Name field only when Other is selected.
- The browser trims and validates the fields, encodes the formatted request with encodeURIComponent, and opens WhatsApp at +94761015198 in a new tab. The student sends the message there. The CTA makes no email API calls and writes no form data to logs, analytics, or local storage. The existing Submit Request page and backend were preserved.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, required and email validation, the Other field, exact message formatting and encoding of punctuation and Unicode, reduced motion, and the no-JavaScript WhatsApp link. The handoff was intercepted locally to verify the URL without sending a message.
- Awaiting visual approval. No push or deployment.

## Footer Redesign (2026-11-28)

- Rebuilt the shared footer as a full-width navy section with the existing logo, four desktop columns, desktop-only dividers, and the independent-service disclaimer. The copyright year is derived from the date and refreshed on hydration.
- Added Quick Links to Home, About Us, Our Services, FAQ, and Get Started. The six service links lead to the existing Services section. Added scroll clearance to the existing About and FAQ anchors for the fixed navbar.
- Added the public contact email from the Assignment Buddy reference and kept the existing WhatsApp number. No additional social accounts or policy links were verified. [Public contact reference](https://www.assignmentshelps.works/#home)
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, all footer link destinations, fixed-navbar clearance, navigation from Submit Request back to FAQ, keyboard activation of WhatsApp, and the year in the JavaScript-disabled footer. The email link was verified without sending an email.
- Awaiting visual approval. No push or deployment.

## Single-Page Homepage Navigation (2026-11-28)

- Shared one set of five homepage anchor links between the navbar, mobile menu, and footer. Added unique section IDs, fixed-header clearance, reduced-motion-aware smooth scrolling, and a green current-section indicator that follows the scroll position. Mobile selection closes and unlocks the menu.
- Changed the How It Works button destination to Contact Us, permanently redirected /submit-request to /#contact, and removed the old route from the sitemap. Updated the two FAQ answers that referred to the old request workflow. The WhatsApp quick request form, request handling code, and security configuration were preserved.
- All 57 tests, targeted ESLint, and the production build passed. Chrome verified all five viewport widths, smooth and reduced-motion scrolling, active-link tracking, mobile menu closure, Back/Forward, direct anchor URLs, the 308 redirect, and the updated sitemap. Reverified the WhatsApp form with intercepted handoffs, including validation and message encoding, with no requests to the email API.
- Awaiting visual approval. No push or deployment.

## Desktop Navbar Alignment (2026-11-28)

- Decoupled the desktop navbar's horizontal layout from the hero. Moved the logo and brand 66–77px left at the tested desktop widths, placed the five links closer to the brand, and preserved the WhatsApp button's right edge.
- Chrome verified matching initial and scrolled geometry at 375, 430, 768, 1024, 1280, 1440, and 1920px. Mobile layout, active underline, logo size, and horizontal fit passed. Targeted ESLint and the production build passed.
- No push or deployment.

## Desktop Navbar Link Spacing (2026-11-28)

- Moved the desktop link group 90px right on wide screens and used a smaller shift at compact desktop widths so the links fit comfortably on the light side of the hero. Increased the gaps between links by 2px. The logo, WhatsApp button, and mobile layout retain their positions.
- Verified placement at 375, 430, 768, 1024, 1280, 1440, and 1920px in Chrome. Initial and scrolled layouts matched, with the 1024px link group moving 56px right. Targeted ESLint and the production build passed. No push or deployment.

## Footer Width and Transparent Logo (2026-11-28)

- Increased the footer content maximum width to 1600px, set 48–64px desktop gutters, and distributed the four columns evenly. Kept the mobile and tablet stacking, existing link destinations, vertical dividers, and footer typography.
- Reused the navbar's transparent PNG and removed the footer logo's white backing. Removed only the duplicate disclaimer above the footer and kept the bottom footer disclaimer.
- Chrome verified the footer at 375, 430, 768, 1024, 1440, and 1920px, including column widths, gutters, transparency, disclaimer placement, link destinations, and no overflow. Targeted ESLint and the production build passed. No push or deployment.

## Stage 5 Homepage SEO (2026-11-28)

- Set the homepage title and description as specified. Canonical, Open Graph, Twitter, and sitemap URLs use the configured public HTTPS SITE_URL. Production builds omit origin-dependent metadata for a blank or loopback origin. The social image uses the existing 1600 × 872 hero image with accurate descriptive alt text, and the favicon remains in place.
- Added a linked Organization, WebSite, and Service JSON-LD graph using the verified logo, contact details, and Sri Lanka service area. Retained the visible FAQ without FAQPage markup because Google retired FAQ rich results. [Google Search documentation updates](https://developers.google.com/search/updates)
- Refined copy about online support, ICBT and ESOFT assignment help, ICT projects, final-year projects, and programming mentoring. Kept the existing heading hierarchy, image layouts, and animations. Restored the small white backing behind the footer logo.
- Kept optional GOOGLE_SITE_VERIFICATION support. The local environment has a loopback SITE_URL and no verification token. The real public HTTPS origin and Search Console token still need to be configured for deployment.
- All 58 tests and production builds passed. Targeted ESLint passed with the existing Google Fonts warning. Inspected rendered production HTML with both a reserved HTTPS test origin and the normal local configuration. Verified canonical and social metadata, JSON-LD provider references, the favicon, the homepage-only sitemap when configured, robots directives, and the 308 redirect to /#contact.
- Chrome verified all five viewport widths, exactly one H1 and the existing H2/H3 hierarchy, valid internal anchors, image loadability and alt attributes, and crawlable animated content with JavaScript disabled. Restored the normal local build after testing. Search Console verification and indexing were not performed.
- Awaiting approval. No push or deployment.

## Stage 6 Image Loading and Performance (2026-11-28)

- Next.js 16.4.5 already preloaded the hero. The cold-browser trace showed the decoded image becoming transparent when its ScrollReveal wrapper armed after hydration, then fading back in. Removed only the image reveal and added a 10 × 5px WebP blur generated from the actual photograph using Sharp 0.35.5. Its measured dominant color, #F8F8F8, is the CSS fallback.
- Kept a single non-lazy hero preload with no competing loading or fetchPriority prop, and matched the responsive sizes to the existing frame. Removed the navbar logo preload. Below-the-fold images remain lazy, with reserved dimensions or aspect ratio. The approved image geometry and all other animations were preserved.
- Converted the hero (114,570 → 99,242 bytes), transparent logo (220,346 → 134,094 bytes), and archived UI reference (123,785 → 82,870 bytes) to WebP without changing their dimensions. The original hero had JPEG bytes despite its PNG filename. The logo conversion is lossless for visible pixels and alpha.
- Updated live image references, sharing metadata, Organization logo, tests, and the README asset path. Removed the superseded originals and the unused 159,533-byte legacy JPEG logo after checking references. Kept the already-WebP About, Why Choose Us, and FAQ images, SVG technology marks and icons, and the ICO favicon.
- Kept the default Next.js image loader. Verified the local optimizer serves WebP. Netlify's OpenNext adapter documents Image CDN support, but this build was not deployed or measured on Netlify. [Netlify Next.js documentation](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
- Lighthouse 13.6.0 and Chrome 157 measured one matched cold-browser run per device before and after, using DevTools network throttling with unavailable Google Fonts hosts blocked in both runs. Mobile used 150ms latency, 1.6/0.75Mbps down/up, and 2× CPU slowdown. Desktop used 40ms latency, 10/3Mbps, and 1× CPU. An exploratory mobile run with unavailable fonts and 4× CPU timed out and was excluded from the matched results.

| Metric | Mobile before → after | Desktop before → after |
| --- | ---: | ---: |
| Lighthouse performance | 75 → 82 | 98 → 98 |
| FCP | 2,177 → 1,577 ms | 745 → 764 ms |
| LCP | 2,244 → 1,602 ms | 745 → 822 ms |
| CLS | 0 → 0 | 0 → 0 |
| TBT | 948 → 703 ms | 87 → 103 ms |
| All image transfer | 53,726 → 51,088 bytes | 39,504 → 38,380 bytes |
| Hero transfer | 19,244 → 18,116 bytes | 14,928 → 14,422 bytes |
| Hero request start | 376 → 300 ms | 104 → 113 ms |
| Hero response end | 952 → 934 ms | 169 → 240 ms |

- The separate throttled paint trace showed the baseline image decoded around 920 ms and hidden at 2,437 ms. The updated hero showed its blur before decoding and stayed at opacity 1. The flash fix is distinct from Lighthouse LCP. Mobile improved in this sample; desktop scored the same and had slower paint timings in this sample.
- All 58 tests, targeted ESLint, and the final production build passed. Chrome verified 375, 430, 768, 1024, and 1440px, image routes, the local WebP optimizer, one hero preload, lazy secondary images, no unexpected console errors, reduced motion, and JavaScript-disabled rendering. Mobile DPR 2 chose 750w and 828w variants at 375px and 430px.
- Awaiting approval. No push or deployment.

## Stage 7 Final Functionality and Security Testing (2026-11-28)

| ID | Feature | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| NAV-01 | Homepage navigation | Five links, smooth scroll, visible targets, active state, mobile closure, history | Chrome verified in-page navigation, direct URLs, active scroll tracking, and Back/Forward after the anchor fix | Pass |
| NAV-02 | Footer, redirect, and 404 | Valid internal targets, legacy 308 to /#contact, missing route returns 404 | Targets resolved, redirect and 404 verified. WhatsApp links used the configured number | Pass |
| UI-01 | Responsive homepage | Ten sections and no horizontal overflow at 375, 430, 768, 1024, 1440, and 1920px | Chrome and Edge smoke checks passed, including institution, technology, and benefit hover states | Pass |
| UI-02 | Services | Six sequential flips, manual keyboard and touch controls, pause/resume, accessible fallbacks | Chrome verified the full rotation and reduced-motion and JavaScript-disabled states | Pass |
| UI-03 | How It Works | Four-second rotation, working controls, accessible fallbacks | Chrome verified loop, keyboard selection, progress reset, pause/resume, offscreen suspension, reduced motion, and JavaScript-disabled descriptions | Pass |
| UI-04 | FAQ | Ten usable questions, one answer at a time, keyboard and motion support | Chrome verified five widths, entrance and accordion animations, default open and collapse states, keyboard controls, the WhatsApp destination, reduced motion, and JavaScript-disabled content | Pass |
| UI-05 | Floating WhatsApp button | Floating contact control available | The existing homepage has inline WhatsApp links throughout. A floating control is absent | Fail |
| FORM-01 | Quick request validation | Reject empty fields, invalid email, whitespace-only values, incomplete Other selection, and excessive input | Chrome verified validation and the encoded length limit | Pass |
| FORM-02 | WhatsApp handoff | Exact encoded multiline template, destination +94761015198 on desktop and mobile, no false delivery confirmation | Captured the new-tab URL, round-tripped Unicode and reserved characters, and observed no form API request or success message. No messages were sent | Pass |
| SEC-01 | Legacy API | Restrict method, validate input and origin signals, enforce CAPTCHA and shared rate limit, protect mail transport | GET returned 405. Mocked tests passed for Turnstile, Upstash, origins, attachment restrictions, mail escaping and envelope checks. No emails were sent | Pass |
| SEC-02 | Secret exposure and unsafe links | Keep secrets server-side, bound destinations, escape output | Six configured sensitive values absent from 27 client bundles. The local env file was ignored, and only the example env file was tracked. Reviewed redirect targets, external link attributes, JSON-LD, and safe API errors | Pass |
| SEC-03 | Security response headers | Verify production HTTPS policy | Local HTTP lacked the reviewed defense-in-depth headers. Public Netlify HTTPS headers were unavailable | Not Tested |
| SEC-04 | Dependency audit | Document all flagged dependencies | npm audit reported seven moderate findings in the dev dependency tree, including one underlying minimatch advisory and six dependent packages. Zero high or critical findings | Fail |
| A11Y-01 | Accessibility | Semantic headings, alternative text, labels, keyboard controls, motion preferences | Scoped browser checks passed. Navy on light green measured 14.81:1 and white on dark green #147D14 measured 5.29:1. No formal WCAG conformance audit | Pass |
| PERF-01 | Hero and responsive images | One preload, blur fallback, WebP, lazy secondary images, clean console | Cold Chrome image checks passed across five widths. Local image optimizer returned WebP. No unexpected console or network errors in the image run | Pass |
| PERF-02 | Lighthouse repeat | Record matched cold-cache mobile and desktop runs | Mobile scored 80 and desktop scored 98. CLS was 0 on both | Pass |
| SEO-01 | Metadata and crawlability | Valid local HTML, one H1, valid anchors, JSON-LD, robots, and sitemap with legacy route excluded | Production HTML and no-JavaScript checks passed with loopback fallback. Public canonical, social URLs, and sitemap origin require a real HTTPS SITE_URL | Pass |
| BROWSER-01 | Firefox and Safari/WebKit | Supplemental browser coverage | Neither browser engine was installed. Mobile checks used emulation | Not Tested |
| BUILD-01 | Automated tests and production build | Both complete successfully | 58 of 58 tests passed and the Next.js production build succeeded | Pass |
| LINT-01 | ESLint | Targeted and full lint both pass | Targeted lint passed. Full lint reported seven inherited errors in retired request-form code and test helpers, plus one Google Fonts warning | Fail |

- Medium, fixed. Some direct section URLs landed under the fixed header as server-rendered content changed height. Navbar briefly restores only the initial anchor and stops on user input or history navigation.
- Low, fixed. The WhatsApp form could generate an impractically long URL. It now rejects encoded message drafts over 6,000 characters with an inline alert. Stage 7 changed Navbar.jsx, WhatsAppRequestForm.jsx, and this log.
- Low, open. The requested floating WhatsApp button is absent from the approved layout. The inline contact controls were kept pending a design decision.
- The retired POST /api/requests route still accepts public traffic. Confirm any consumers and disable the public route if unused while retaining its implementation. Review CSP, frame protection, content-type protection, referrer policy, permissions policy, and HTTPS HSTS on the production host.
- The moderate npm advisories are confined to development tooling in this lockfile. No dependency upgrades were applied. [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249)
- Git status and diff were reviewed, and git diff --check passed. Prior working-tree changes were kept.
- Production approval remains pending. Set the real HTTPS SITE_URL and verify the production sitemap, metadata, and headers. Search Console verification and indexing were outside this test run. No push, merge, or deployment.

Lighthouse 13.6.0 used the same local cold-cache throttle settings as Stage 6 and blocked unavailable Google Fonts hosts in both stages. Each result is a single run.

| Metric | Mobile Stage 6 to 7 | Desktop Stage 6 to 7 |
| --- | ---: | ---: |
| Performance score | 82 to 80 | 98 to 98 |
| FCP | 1,577 to 1,689 ms | 764 to 782 ms |
| LCP | 1,602 to 1,738 ms | 822 to 782 ms |
| CLS | 0 to 0 | 0 to 0 |
| TBT | 703 to 774 ms | 103 to 103 ms |
| All image transfer | 51,088 to 51,092 bytes | 38,380 to 38,380 bytes |
| Hero transfer | 18,116 to 18,118 bytes | 14,422 to 14,422 bytes |
| Hero request start | 300 to 228 ms | 113 to 121 ms |
| Hero response end | 934 to 1,518 ms | 240 to 235 ms |

## Stage 7.1 Pre-Deployment Fixes (2026-11-28)

- Restored the bottom-right WhatsApp link with the branded icon, visible keyboard focus, reduced-motion handling, safe-area spacing, and a collision check that hides the button when it would cover another control. The mobile menu also takes precedence. Inline contact links remain available without JavaScript.
- Repository inspection found only the retired form and test fixtures using the old email endpoint. POST /api/requests now responds with a non-cacheable HTTP 410 without reading input or importing the email handler. The legacy form, request validation, attachment handling, Turnstile, Upstash, SMTP implementation, and environment settings are retained.
- Added Next.js and Netlify security headers for application responses and CDN files. The CSP limits scripts, fonts, and connections to the same origin, blocks inline event handlers, frames, and objects, and allows Next.js prerendered inline scripts, inline animation styles, and image blur data URLs. Production omits eval. Next.js applies HSTS to forwarded HTTPS, and the Netlify CDN policy includes HSTS.
- Fixed the ESLint diagnostics by binding legacy field handlers in JSX, remounting the Turnstile widget when its reset key changes, and correcting the test fixtures. Self-hosted the existing Inter and Poppins WOFF2 subsets with their OFL notices to resolve the Google Fonts warning and remove the external font requests.
- Updated the development-only TypeScript ESLint dependency family from 8.72.1 to 8.74.0 through its existing compatible range. Its typescript-estree dependency now resolves minimatch 11.0.9. The seven moderate audit entries were minimatch and six dependent packages. The underlying issue concerned denial of service in glob processing, and the affected path was development tooling. Both the complete and production-only audits now report zero vulnerabilities. [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249)
- Built locally with SITE_URL=https://assignment-buddy.netlify.app. Verified canonical, sitemap, robots, Open Graph, Twitter and JSON-LD in the production build. Documented Netlify's Builds scope and the optional Google verification token. The live site responded to a read-only HTTPS check on its existing deployment. Netlify settings were not changed, and headers for this new build still require a live check after deployment.
- Automated tests passed 59 of 59, including a test that fails if the retired handler reads any request property. Repository-wide ESLint passed with zero errors or warnings. The production build and git diff --check passed. Only .env.example is tracked and .env.local remains ignored.
- Chrome and Edge passed responsive smoke tests at 375, 430, 768, 1024, 1440, and 1920px. Chrome verified floating-button placement at all six widths and collision handling at the three mobile-menu widths, keyboard focus, reduced motion, hosted fonts, and a 410 response over HTTP. Local production headers passed, including HSTS when a forwarded HTTPS protocol was supplied. The cold-cache Chrome image check passed with a single hero preload, no broken images, no hydration or console errors, and working optimized WebP responses. WhatsApp quick request tests continued to pass.
- Stage 7.1 files: .env.example, README.md, Task.md, netlify.toml, next.config.mjs, package-lock.json, public/fonts/, src/app/api/requests/route.js, src/app/fonts.css, src/app/layout.jsx, src/app/page.jsx, src/components/forms/RequestForm.jsx, src/components/forms/TurnstileVerification.jsx, src/components/home/FloatingWhatsApp.jsx, src/lib/requestSuccessScreen.test.mjs, src/lib/retiredRequests.test.mjs, and src/lib/scrollReveal.test.mjs.
- Awaiting deployment approval. No push, merge, deployment, email, or WhatsApp message.

## Favicon Optimization (2026-11-28)

- Replaced the default Next.js favicon with a crop of the original Assignment Buddy illustration from public/images/logo/logo.webp. Removed the wordmark and tagline, tightened the crop, and centered the artwork on transparent square canvases without recoloring or distorting it. The source logo and its navbar and footer uses were unchanged.
- Added src/app/icon.png (96 × 96) and src/app/apple-icon.png (180 × 180) and replaced src/app/favicon.ico with transparent 16 × 16, 32 × 32, and 48 × 48 frames. Next.js file-based metadata emits the icon and apple-touch-icon links. No manual or duplicate legacy references were found.
- Verified HTTP 200, matching asset bytes, appropriate image content types, and dimensions for all three plain and metadata-generated URLs. The homepage exposes the links in its HTML and robots.txt permits crawling the icons. The square 96px PNG meets Google's recommended size. Search appearance remains at Google's discretion. [Google Search favicon guidelines](https://developers.google.com/search/docs/appearance/favicon-in-search)
- Fresh Chrome and Edge profiles both selected the new favicon.ico and stored its 16px and 32px tab icon bitmaps. All 59 tests, repository-wide ESLint, the production build, and git diff --check passed.
- Awaiting approval. No push or deployment.

## Hero Statistics Panel (2026-11-29)

- Added the project-manager-supplied statistics directly below WhatsApp Now and above Supporting Your Academic Journey. Rendered the four items as an accessible server-rendered list with decorative Lucide icons. Used the existing fonts, light green background, navy text and thin dividers, with no new dependency or animation.
- Verified equal-width columns, divider layout, text visibility, image separation and no horizontal overflow in Chrome at 375, 430, 768, 1024, 1440 and 1920px. Verified the two-column mobile layout and four-column tablet and desktop layout. Navy text measured 14.81:1 against light green. The requested icon colors are decorative and the text conveys every statistic.
- All four statistics rendered with JavaScript disabled. The production browser run reported no hydration or console errors. It recorded one minor horizontal shift at 375px with a score of 0.000125 and no hero shifts at the other five widths. Verified the hero WebP loaded with a single image preload.
- All 59 tests, repository-wide ESLint, the production build with the configured HTTPS origin and git diff --check passed. Awaiting UI approval. No commit, push, merge or deployment.

## Hero Statistics Panel Clearance (2026-11-29)

- Reduced the panel width by about 14–15% at the requested mobile, tablet, and wider desktop sizes. Applied a tighter cap at compact desktop sizes to clear the leftmost part of the existing SVG curve. Retained left alignment and equal columns, reduced horizontal padding, and tightened value tracking only where cell widths required it. No hero markup or other styling was changed.
- Checked all six requested widths in Chrome. The panel stayed on light green, aligned with the heading and button, and had no horizontal overflow or text crossing column boundaries. Measured desktop clearance was approximately 22px at 1024px, 52px at 1440px, and 31px at 1920px with the browser scrollbar present.
- All 59 tests, repository-wide ESLint, the production build and git diff --check passed. Awaiting UI approval. No commit, push or deployment.

## Hero Top Spacing (2026-11-29)

- Increased hero top padding by 36px on desktop, with a responsive increase below 1024px. Only the hero's outer top padding changed.
- Verified all six requested widths in Chrome. The added space measured 12px at 375px and 430px, 19px at 768px, and 36px at 1024px, 1440px and 1920px. The statistics panel kept the same width and left alignment at every size. The desktop gap to the navy curve remained approximately 22px, 52px and 31px, respectively. No overflow or clipping was observed.
- All 59 tests, repository-wide ESLint, the production build and git diff --check passed. Awaiting UI approval. No commit, push or deployment.

## Footer Alignment and Copy (2026-11-29)

- Matched the homepage footer gutters to the navbar, aligned the desktop column headings, and shifted grid space from Quick Links to Our Services. Kept the full-width navy background and desktop dividers. Added the requested description and disclaimer, with a single vertically aligned copyright row on desktop.
- Extended the floating WhatsApp collision check to footer text with 12px clearance. The button keeps its existing appearance and returns when clear.
- Chrome verified the footer at 375, 430, 768, 1024, 1440 and 1920px with no clipping or horizontal overflow. The disclaimer fit on one line at all three desktop widths. Verified the WhatsApp and mailto destinations without sending a message. The existing support@assignmentshelps.works mailbox remains pending client confirmation.
- All 59 tests, repository-wide ESLint, the production build and git diff --check passed. Awaiting UI approval. No commit, push, merge or deployment.

- Footer UI approved on 2026-11-29. The support@assignmentshelps.works mailbox remains pending client confirmation. Commit, push, merge and deployment remain on hold.

## SEO Content Implementation (2026-11-29)

- Refined homepage copy while retaining the approved footer, hero spacing, statistics, images, interactive layouts, and technical SEO configuration. Used natural variations of Sri Lanka assignment help, online academic support, university coursework guidance, ICBT, ESOFT and OTHM assignment help, programming and ICT mentoring, academic reports, Harvard and APA referencing, database guidance and final-year projects.
- Technology recommendation for client review: add HTML and CSS under Languages & Web Fundamentals, Laravel under Frameworks & Tools, and Firebase under Databases & Backend Services if current mentoring support is confirmed. The current technology list remains unchanged.
- Client confirmation remains pending for support@assignmentshelps.works and the evidence behind the existing hero claims about experience, student satisfaction, affordability and staffed 24/7 support. The approved panel and footer wording remain unchanged.

### Before and after copy

| Placement | Before | After |
| --- | --- | --- |
| Hero description | Get personalized academic guidance for university assignments, ICT projects, programming, research and final-year projects. Supporting ICBT, ESOFT and other higher education students across Sri Lanka. | Get help with university and ICT assignments, programming and final-year projects in Sri Lanka. We guide ICBT, ESOFT and other higher education students as they improve their own work. |
| About highlight 1 | Coursework and assignment guidance | Understand assignment requirements |
| About highlight 2 | Support for students across Sri Lanka | Plan reports and literature reviews |
| About highlight 3 | Enquiries via WhatsApp | Get feedback on academic drafts |
| About highlight 4 | Academic and technical project support | Work through technical and programming questions |
| About lead | When assignment deadlines, projects and presentations pile up, it can be hard to know where to start. Assignment Buddy provides structured online academic support for university and higher education students across Sri Lanka. | Assignment Buddy provides online academic support for university and higher education students across Sri Lanka. Bring an assignment brief, a draft or a code sample, and we’ll help you work out what to tackle next. |
| About detail | We help you interpret assignment briefs, plan your coursework and use feedback to improve your own work. Our guidance covers academic writing, ICT and programming assignments, presentations, research and final-year projects. | Get guidance on structuring an academic report, organising a literature review or improving a presentation. We also mentor students working through programming assignments, ICT projects and final-year coursework. |
| Services introduction | Academic support tailored to your university needs. | Find university assignment guidance, presentation feedback and technical mentoring for your coursework. |
| University assignment card intro | Understand your assignment brief and plan your coursework. | Make sense of your assignment brief and plan your academic report. |
| University assignment card detail | Work through your course requirements, structure a literature review, and get feedback on the organization and formatting of your own draft. | Structure a literature review and get feedback on report formatting and Harvard or APA referencing in your own draft. |
| ICT card intro | Get technical guidance for university software and database projects. | Get programming and database guidance for university ICT assignments. |
| ICT card detail | Review your approach to software modules, database design and SQL queries. Use flowcharts to map technical decisions and explain how your system works. | Bring your software brief or database design. We’ll help you understand the requirements and explain your technical decisions. |
| Final-year card intro | Plan your capstone from initial scope to project documentation. | Plan your final-year project from proposal to documentation. |
| Final-year card detail | Define a manageable scope, break the work into milestones, and get feedback on your code architecture and project documentation. | Set a realistic project scope and milestones, then ask for feedback on how you explain your design and results. |
| Presentation card intro | Prepare clear slides for coursework presentations and project defenses. | Prepare clear coursework slides in PowerPoint or Canva. |
| Presentation card detail | Get feedback on slide structure, visual hierarchy, and layout in PowerPoint or Canva so you can explain your findings and decisions clearly. | Get feedback on slide order and layout so you can explain your findings clearly in a presentation or project defence. |
| Web mentoring card intro | Build confidence with frontend, backend, and full-stack coursework. | Get mentoring on frontend, backend and full-stack web assignments. |
| Web mentoring card detail | Walk through your own web application code, trace bugs, and discuss how the interface, server logic, and data layer fit together. | Walk through your web application and learn how the interface, server logic and data layer fit together. |
| Mobile mentoring card intro | Work through native or cross-platform app development assignments. | Get mentoring on native or cross-platform mobile app coursework. |
| Mobile mentoring card detail | Review your mobile interface, connect it to app data, and get guidance on debugging the logic behind screens and interactions. | Review how users move between screens, how the app handles input, and how your mobile interface works with its data. |
| ICBT card | ICBT assignment help for higher diploma and degree students. | ICBT assignment help for higher diploma and degree students who need coursework or project feedback. |
| ESOFT card | ESOFT assignment help and technical tutoring for Metro Campus coursework. | ESOFT assignment help for Metro Campus students working through computing, IT, software engineering or business modules. |
| OTHM card | Assignment guidance for Levels 3 to 7 from OTHM, a qualifications awarding organisation. | OTHM assignment help for students working toward Levels 3–7 qualifications. OTHM is the awarding organisation. |
| Software & web development | Work through web development assignments with software mentoring on frontend interfaces, backend logic, and debugging your code. | Build responsive websites and work through frontend and backend development or API integration. Bring your own code for review and debugging. |
| Database & ICT projects | Review database schemas, normalization, and SQL queries. Use diagrams to explain how your ICT project works. | Review your database design, normalization and SQL queries. Use entity–relationship diagrams (ERDs) and flowcharts to explain how your ICT project works. |
| Final-year project mentoring | Define a manageable scope, plan milestones, and get feedback on your architecture, test cases, and project documentation. | Get feedback on your final-year project proposal, scope and milestones. Review software architecture, test cases and project documentation as you build. |
| Personalized guidance | Academic support tailored to your individual learning requirements. | Bring your marking rubric and identify what your assignment needs to cover. |
| Flexible support | Online guidance that fits your learning needs. | Send a draft or code sample online and tell us what you want to work through. |
| Student-focused approach | Build your knowledge, skills and academic confidence. | Use feedback to revise your own work and explain the choices you made. |
| Technical expertise | Practical guidance for programming and ICT projects. | Trace a bug, review a SQL query or work through how your application handles data. |
| Clear communication | Discuss your requirements directly through WhatsApp. | Share your deadline and questions on WhatsApp so we can clarify the brief. |
| Structured project guidance | Support from initial planning to project documentation. | Break a project into milestones and review how you document each stage. |
| Submit your requirements | Share your assignment or project details through our online form or WhatsApp. | Share your brief, marking rubric, deadline and the areas where you need guidance through the form or WhatsApp. |
| Discuss your needs | Discuss your academic requirements, expectations and available guidance. | Discuss the scope of the guidance, timing and pricing before deciding whether to proceed. |
| Receive academic guidance | Work through your assignment or project with personalized academic and technical support. | Get feedback on your draft, work through technical questions or review your code with a mentor. |
| Review & improve | Review your work, clarify doubts and apply feedback to improve your understanding. | Use the feedback to revise your own work, improve your documentation and clarify anything you still don’t understand. |
| Final-year FAQ | Yes. We can help you define your project scope, plan milestones, and review your approach to architecture, testing, and documentation. | Yes. We can review your proposal and help you plan the scope and milestones. As your project develops, ask for feedback on architecture, test cases or documentation. |
| Programming FAQ | For programming assignment help, we offer technical mentoring in Python, Java, JavaScript, C#, PHP, React, Next.js, Node.js, MongoDB, and MySQL. Share your project brief so we can discuss the guidance you need. | Our programming assignment help covers Python, Java, JavaScript, C#, PHP, React, Next.js, Node.js, MongoDB and MySQL. Share your brief and the code you’ve tried so we can discuss reviewing or debugging it with you. |
| Pricing FAQ | We do not list a fixed price on the site. Share your assignment brief or project requirements on WhatsApp to ask about the cost before deciding whether to proceed. | Share your brief, deadline and the areas where you need guidance on WhatsApp. Ask about the scope and cost before deciding whether to proceed. |
| Deadline FAQ | Yes. Include your deadline and what you need help with when you contact us. We can then discuss what guidance is available in the time you have. | Include the submission date and the part you’re stuck on. We can discuss what guidance may be available before your deadline. |
| Requirements FAQ | Use the quick request form in Contact Us to prepare a WhatsApp message, or send your requirements directly through WhatsApp. Include your assignment brief, deadline, and the areas where you need guidance. | Use the contact form to prepare a WhatsApp message or message us directly. Include your brief, marking rubric if available, deadline and the areas where you need help. |
| WhatsApp privacy FAQ question | Is my personal information kept confidential? | What information does the WhatsApp form share? |
| WhatsApp privacy FAQ answer | The quick request form prepares a WhatsApp message from the details you enter. You can review the message in WhatsApp before sending it to the Assignment Buddy team. Share only information relevant to your request and leave out passwords or sensitive personal details. | The form prepares a draft with the details you enter. You can review, edit or discard it in WhatsApp before sending. Leave out passwords, sensitive documents and personal details unrelated to your request. |
| Online guidance FAQ | Yes. You can submit your requirements online or contact us through WhatsApp to discuss your coursework and the guidance you need. | Yes. We offer online assignment guidance to students across Sri Lanka. Share your brief through WhatsApp to discuss how we can review your work remotely. |
| Academic integrity FAQ | No academic-integrity FAQ | Can you give feedback on work I’ve already started? Yes. Bring your own draft, slides or code. We can explain what to improve and help you understand the feedback. You remain responsible for the work you submit. |
| WhatsApp message field | No message-field hint | Include your deadline, the type of assignment or project, and the part you want help with. |
| WhatsApp handoff note | You will be redirected to WhatsApp to send your request. | This opens a draft in WhatsApp. Review it there and send it when you're ready. |

### Scope and verification

- Updated HeroSection.jsx, AboutSection.jsx, ServicesSection.jsx, InstitutionsSection.jsx, ProjectSupportSection.jsx, WhyChooseUs.jsx, HowItWorks.jsx, FAQSection.jsx and WhatsAppRequestForm.jsx in src/components/home, plus this log. The approved footer, technology list, metadata, security settings and application styles were left as supplied.
- Tested the six service cards through their timed rotation, keyboard and manual interactions, pause/resume, and reduced-motion and JavaScript-disabled fallbacks. Verified the four-step autoplay and controls, all 11 FAQ items and keyboard interactions, all navigation targets, and the WhatsApp form's encoding and validation with the draft handoff intercepted.
- The final production build passed. Chrome verified 375, 430, 768, 1024, 1440 and 1920px without clipping, overlap or horizontal overflow in the checked content. The footer stayed aligned and the statistics panel retained its width, position and at least 22px of measured desktop clearance. Verified the new copy in prerendered HTML, the existing title and single H1, and no hydration or console errors in the layout run.
- All 59 tests, repository-wide ESLint and git diff --check passed. No commit, push, merge or deployment. Awaiting approval.
