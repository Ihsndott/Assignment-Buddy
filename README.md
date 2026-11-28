# Assignment Buddy

Professional academic support platform designed to guide university students through their academic assignments, ICT projects, and presentations with clarity, timeliness, and academic rigor.

---

## Purpose & Target Audience

**Assignment Buddy** primarily serves university students studying at **ICBT Campus** and **ESOFT Metro Campus** in Sri Lanka, as well as students from other higher-education institutions who require reliable, confidential, and quality academic guidance.

---

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, JavaScript & JSX)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Google Fonts — **Poppins** (Headings) & **Inter** (Body text)
- **Image Optimization**: `next/image`

---

## Website Pages

1. **Home (`/`)**: Main landing page presenting the value proposition, service offerings, benefits, and how the service works.
2. **Submit Your Request (`/submit-request`)**: Clean, comprehensive student intake form for uploading assignment guidelines, deadlines, and project details.

---

## Folder Structure

```text
assignment-buddy/
├── public/
│   └── images/
│       ├── logo/            # Official logo assets
│       ├── hero/            # Hero illustrations and graphics
│       ├── institutions/    # Partner and campus emblems
│       └── ui-reference.webp # Approved UI reference design
├── src/
│   ├── app/
│   │   ├── layout.jsx       # Root layout (shared Navbar and Footer)
│   │   ├── page.jsx         # Home page placeholder
│   │   ├── globals.css      # Design system variables & global CSS
│   │   └── submit-request/
│   │       └── page.jsx     # Submit Request placeholder page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx   # Responsive navigation bar
│   │   │   └── Footer.jsx   # Reusable brand footer
│   │   ├── home/            # Homepage component sections (Future stages)
│   │   └── forms/           # Request forms and inputs (Future stages)
│   └── lib/                 # Reusable utility functions
├── Task.md                  # Project tracking & roadmap log
├── README.md                # Project documentation
└── package.json
```

---

## Brand Design System

| Color Token | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Primary Navy** | `#071F50` | Primary brand headers, logo text, dark accents |
| **Primary Green** | `#168B16` | Brand accent, active states, WhatsApp CTA buttons |
| **Brand White** | `#FFFFFF` | Background and clean surfaces |
| **Light Blue** | `#EAF4FF` | Subtle card backgrounds and badges |
| **Light Green** | `#F1F9F1` | Subtle badges and feedback cards |
| **Body Text** | `#334155` | High-contrast, accessible body copy |

---

## Installation & Local Development

### Prerequisites
- Node.js 20.9+ or later (use an actively supported Node.js release)
- npm or pnpm

### Getting Started

1. **Clone or navigate to the workspace directory**:
   ```bash
   cd "Assignment Buddy"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Build for production**:
   ```bash
   npm run build
   npm run start
   ```

---

## Development Stages & Current Status

- [x] **Stage 1: Project Setup, File Structure, and Navbar** *(Completed)*
- [x] **Stage 2: Homepage Hero Section**
- [x] **Stage 3: Services & Interactive Flip Cards**
- [x] **Stage 4: Why Choose Us, How It Works, CTA, Footer**
- [x] **Stage 5: Student Request Page UI & Validation**
- [x] **Stage 6: Email-Only Backend (No Database)**
- [ ] **Stage 7: Testing, Accessibility, Deployment**

---

## Contact & Direct Support

- **WhatsApp Support**: `+94 76 101 5198` (`076 101 5198`)
- **Direct Chat**: [https://wa.me/94761015198](https://wa.me/94761015198)

---

## Legacy SMTP setup (retired)

The live homepage uses the WhatsApp quick request form. `POST /api/requests` returns HTTP 410 without parsing the body or calling SMTP, Turnstile, or Upstash. The notes below document the retained implementation for a future reactivation. The legacy form and its provider configuration are dormant.

Requests are sent by Nodemailer to the configured team mailbox. After SMTP accepts the team notification, the student receives a separate confirmation with their name and request reference, without attachments. There is no application database, permanent upload storage, or WhatsApp automation. A student confirmation failure does not undo team acceptance: the form shows the reference and a warning not to submit again, with WhatsApp contact available. Neither email is automatically retried.

1. Copy `.env.example` to `.env.local` and fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `NOTIFICATION_EMAIL`. Never commit `.env.local`; only `.env.example` is tracked. Configure the same variables as server-side secrets on your hosting platform; do not use `NEXT_PUBLIC_` names.
2. Use one plain mailbox address for `SMTP_FROM` and one for `NOTIFICATION_EMAIL` (no display names, lists, CC, or BCC). Your provider must authorize the sender. Use provider-issued SMTP credentials or an app password where required.
3. Typical settings are port `587` with `SMTP_SECURE=false` (STARTTLS is required), or port `465` with `SMTP_SECURE=true`. TLS certificate validation remains enabled. See [Nodemailer's SMTP documentation](https://nodemailer.com/smtp).
4. Set `SMTP_MAX_MESSAGE_BYTES` to your provider's documented **whole-message** limit in bytes (default 20971520 / 20 MiB). The application measures the compiled HTML/plain-text MIME email including base64 overhead, passes its size to SMTP, and reports an error if the configured limit or provider rejects it. Documents are never silently omitted.
5. Restart `npm run dev` after changing credentials. For production use `npm run build` then `npm run start`. Windows PowerShell users may need `npm.cmd` when execution policy blocks `npm.ps1`.

The retired form was designed to send multipart data to `POST /api/requests`. The retained handler reports success only after SMTP accepts the team message. **SMTP acceptance does not guarantee final inbox delivery.** References use random UUIDs and are not persisted.

### Limits and failure behavior

- One optional PDF/DOC/DOCX, maximum 4 MiB (4,194,304 bytes, shown as 4 MB in the form). The complete multipart body is limited to 4 MiB plus 64 KiB for fields and multipart overhead (4,259,840 bytes total), leaving headroom below Netlify's effective binary request cap. Both declared and actual streamed body size are checked before multipart parsing; attachment metadata is checked before allocating its additional Buffer. Documents are kept in memory for validation/email only, never written to disk or third-party storage. Verify upload limits through the deployed Netlify adapter before launch.
- Extension/MIME checks plus PDF markers, legacy Word compound-file markers, and bounded DOCX ZIP/Word-content checks detect common mismatches. These checks are not antivirus scanning or a full document parser; malformed or unusually large expanded DOCX content may be rejected. Add malware scanning if your operating environment requires it.
- Server field limits: name/institute name/course/module 200 characters; email 254; phone 50; requirements 20–3000; fixed dropdown values; required consent. Deadlines are checked using the browser-reported IANA timezone, defaulting to Asia/Colombo for non-browser clients.
- Body read timeout: 10 seconds; shared rate-limit lookup: 2 seconds; Turnstile lookup: 3 seconds. Team SMTP timeout: 30 seconds; subsequent student confirmation timeout: 10 seconds. Both emails use the existing SMTP configuration and connection/idle limits. The form/API allow up to 60 seconds, leaving nominal headroom for processing. Verify the full flow and upload limits through the production adapter.
- Protection includes strict validation, safe HTML, same-origin browser checks, a honeypot, Cloudflare Turnstile server verification, and an atomic Upstash Redis quota of 5 attempts per client per 10 minutes, shared across instances. The existing 4-active/30-attempts-per-minute process-local guard remains an additional load safeguard only. Arbitrary forwarded IP headers and the old `TRUST_PROXY` setting are ignored.
- The form's in-flight lock blocks duplicate clicks in that mounted form only. Distributed quotas and single-use CAPTCHA tokens do not provide exactly-once email delivery after ambiguous network/SMTP outcomes. Monitor provider quotas/costs and abuse; additional edge protections may be appropriate for distributed attacks.
- Errors retain the student's values and offer WhatsApp contact at [ +94 76 101 5198](https://wa.me/94761015198). There are no automatic retries. A timeout/disconnection can occur after SMTP accepted an email; contact the team before manually retrying an ambiguous outcome to avoid duplicates.
- Without a database, unsuccessful requests are not retained. Refreshing/navigating away loses unsent form values and attachments. Confirmed success resets the form and displays the generated reference.

### Tests

```bash
npm test
npm run build
```

Tests mock SMTP transport; they never send real emails. They cover server validation, attachments, request limits, missing configuration, SMTP rejection/failure/timeout, MIME message size, and frontend success/error/reset handling. Live SMTP delivery and browser interaction checks require a separate configured environment and remain unverified in this stage.

---

## Production SEO and Google Search Console

1. In Netlify's production context, set `SITE_URL=https://assignment-buddy.netlify.app` with **Builds** scope before running `npm run build`. Rebuild after changing this value because metadata, sitemap, and robots are generated at build time. Use `SITE_URL=http://localhost:3000` in the ignored `.env.local` for local development. Keep preview and staging deployments outside search results through hosting controls.
2. Without `SITE_URL`, local builds still work, but canonical URLs, absolute social image URLs, domain-dependent Organization fields, and the sitemap declaration are omitted; `/sitemap.xml` contains no URLs. There is no invented domain or localhost canonical. A malformed configured URL stops the build. Localhost HTTP is accepted only for explicit local testing.
3. Verify the homepage, robots, sitemap, and social/logo assets after deployment. The sitemap lists only the homepage, and `/submit-request` redirects to `/#contact`. Robots allows public crawling and disallows `/api/`. Check production hosting settings for accidental `noindex`, password protection, or crawl blocks.
4. Add the production website in [Google Search Console](https://search.google.com/search-console). For URL-prefix HTML-tag verification, set the optional `GOOGLE_SITE_VERIFICATION` variable with **Builds** scope to the content value Google supplies, rebuild, and verify. Leave it unset until you have the real token. Follow [Google's ownership verification instructions](https://support.google.com/webmasters/answer/9008080).
5. In Search Console's Sitemaps report, submit the deployed `/sitemap.xml`. Inspect the homepage using URL Inspection and request indexing if eligible. See [Google's URL Inspection guide](https://support.google.com/webmasters/answer/9012289/) and [recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
6. Monitor the Page indexing and Performance reports for crawl issues, impressions, clicks, queries, and click-through rate. Review searches relevant to academic guidance, ICT mentoring, and presentation support in Sri Lanka. Validate structured data and social previews against the deployed pages; the Organization schema does not claim university affiliation, ratings, reviews, addresses, or certifications.

The implementation preserves the existing semantic headings, accessible navigation, responsive layout, optimized `next/image` usage, and font loading. Live mobile rendering, Core Web Vitals, Google indexing, and rankings still need deployment/browser verification; they have not been completed or guaranteed. `npm test` covers URL configuration, canonical/social metadata, public sitemap/robots rules, and verified structured data without contacting Google.

### Production security headers

Next.js defines headers for application responses and `netlify.toml` applies the same production policy to CDN files. Verify the effective headers on the HTTPS homepage, an optimized image, and the retired API after the approved deployment. HSTS uses a one-year policy for the current host. The CSP limits scripts and connections to the same origin, permits inline scripts for the prerendered Next.js hydration payload and inline styles for animations, and blocks framing and plug-ins. Inter and Poppins are self-hosted Google Fonts assets with their OFL notices in `public/fonts`.

WhatsApp requires no provider environment variables. Retain existing SMTP, Turnstile and Upstash settings in the hosting environment if needed for future reactivation. The current application does not require them to serve the homepage or return the 410 response.

---

## Production anti-spam setup (Pre-deployment Part 2)

The request API fails closed when verification/rate-limit configuration is missing, trusted client metadata is unavailable, or either provider fails. This applies to development too: there is no security-off environment flag. A successful build does not mean remote services have been configured.

### Cloudflare Turnstile

1. Open your Cloudflare dashboard, choose **Turnstile**, add a widget, and select Managed mode. Add the actual website hostname to the allowed hostnames. Use separate widgets/credentials for production and development/preview as appropriate. The website does not need to use Cloudflare DNS.
2. Copy the **site key** to `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the **secret key** to `TURNSTILE_SECRET_KEY`. Never put the secret into a public variable or client source. Set `SITE_URL` to the real public HTTPS origin; its hostname must match the widget and returned Siteverify hostname.
3. On Netlify, make `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `SITE_URL` available to **Builds and Functions**; make `TURNSTILE_SECRET_KEY` available to **Functions** only. Rebuild after changing the public key/origin. Keep all keys in `.env.local` for local work or the hosting environment, never in Git.
4. The widget uses action `student-request`. The API verifies the token using Cloudflare Siteverify and checks success, expected hostname/action, and challenge age. It never caches successful verification or retries a token. Missing/invalid/expired/reused tokens are rejected before emails; outages return 503 rather than bypassing checks. Known public testing-key prefixes are rejected in production.
5. The compact widget fits narrow form widths. Expiry/load/provider errors are announced and offer retry/WhatsApp contact. Every server submission attempt clears the token and resets the widget, including SMTP errors; correcting client-side field errors does not consume a token. If an ad blocker/CSP blocks the widget, reload/allow the official challenge origin or use WhatsApp. When setting a CSP, follow Cloudflare's documented script/frame requirements.

Official setup and validation: [Turnstile getting started](https://developers.cloudflare.com/turnstile/get-started/), [server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

### Upstash shared rate-limit counters

1. Create a dedicated Upstash Redis instance and copy its HTTPS REST URL to `UPSTASH_REDIS_REST_URL` and read/write REST token to `UPSTASH_REDIS_REST_TOKEN`. The token must allow EVAL, INCR, EXPIRE, and TTL. Keep these values server-side (Netlify Functions scope). This Redis instance stores security counters only, not student requests/documents or application records.
2. Generate at least 32 cryptographically random characters for `RATE_LIMIT_HMAC_SECRET`, for example with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Save it securely; use the same value on every production instance and separate values/instances for development and previews. The command should be run privately, not pasted into logs or source.
3. Set `RATE_LIMIT_PLATFORM=netlify` on Netlify Functions. The implementation requires Netlify's automatic `SITE_ID` and validates the platform's `x-nf-client-connection-ip` as a single IP. Do not set SITE_ID manually or use this mode on a plain Node server. It never uses `X-Forwarded-For`, `X-Real-IP`, or arbitrary client-selected identities. `netlify dev` metadata is not trusted in this production mode.
4. An atomic Redis Lua command increments a counter and sets a 10-minute expiration on the first attempt. Six or more attempts in that window return HTTP 429 with remaining `Retry-After` seconds. Quotas apply before body parsing/CAPTCHA/email, including invalid submissions; failed provider lookups fail closed. There is no in-memory fallback.
5. Before launch, verify the Netlify adapter preserves trusted connecting-IP metadata and overwrites spoofed inbound copies. Missing or malformed metadata returns 503; different platforms require a separately reviewed trusted metadata adapter. For local `next dev`, use `RATE_LIMIT_PLATFORM=local`, `SITE_URL=http://localhost:3000`, a development widget that permits localhost, and separate real development provider configuration. Local mode ignores all IP headers and shares one development quota; it cannot run with NODE_ENV=production. Unit tests mock providers instead of requiring credentials or a development bypass.

Provider references: [Upstash REST API](https://upstash.com/docs/redis/features/restapi), [Netlify's connecting-IP header guidance](https://answers.netlify.com/t/upcoming-change-stripping-exposed-netlify-headers-from-function-and-proxy-requests/52665).

### Privacy, operations, and remaining verification

- Redis keys contain an HMAC of normalized client IP identity (IPv4 or IPv6 /64), plus a count and short TTL; raw IPs, email addresses, references, documents, and form fields are not stored there. HMAC keys remain pseudonymous data, not guaranteed anonymous data. Protect/rotate the HMAC secret; rotation resets effective quotas.
- Cloudflare receives the widget interaction/token; Siteverify sends only the secret and token, without the optional remoteip. The providers still receive network/account metadata. Review their privacy terms, regions, retention/logging settings and applicable notice requirements. No provider credentials or sensitive form contents are logged by this application.
- Five attempts/10 minutes can affect campus/shared-network users; IPv6 /64 grouping reduces easy address rotation. A distributed attacker can rotate networks, and providers have cost/availability limits. Monitor legitimate blocking, provider quotas, errors and billing. Rate limits are not durable submission storage or an exactly-once delivery guarantee.
- Outages/configuration failures intentionally block online requests and preserve entered values with WhatsApp fallback. Add no automatic retries. Keep preview credentials/hosts isolated and never use Cloudflare's public test keys on production.
- No live provider calls or emails are sent by automated tests. Before deployment approval, configure the real keys and production origin, then verify real widget rendering/keyboard/expiry/reset behavior, provider rejection/outage responses, shared quotas across Netlify instances, trusted header handling, 4 MB uploads and total execution time, email acceptance and partial-confirmation behavior. These live checks remain pending.
