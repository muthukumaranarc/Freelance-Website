# Muthu freelance site

## Public journeys

The public site uses React 19, React Router 7 and Vite 8. Firebase Hosting rewrites paths to the built entry page. No deployment is required to preview changes. The public content comes from the frontend source, not MongoDB. The Spring Boot 4 API runs separately.

| Route or anchor | What visitors can do |
| --- | --- |
| / and #hero | Use the skip link, fixed navigation, brand, project enquiry or work shortcut. On narrow screens the same links occupy two rows. |
| #what-i-build | Open Business or Personal plans, compare services or go straight to contact. |
| #projects | Browse six personal projects and design concepts. Pause or play, use previous or next, drag, swipe or tab to site and code links. The previous freelance design links to source because its original demo URL points back to the current site. |
| #about | See Muthu's portrait, role and link to his separate portfolio. |
| #services | Switch between Business, Personal and Custom. Proceed opens the selected plan in setup. The category is preserved in the URL. |
| #reviews | The old link still works. Process explains scope, design and launch. Share feedback opens a private email draft dialog. Escape or Close returns focus to the opener. There is no public posting endpoint. |
| #contact | Prepare a custom enquiry, copy the draft or email address, or follow the published social links. Visitors must send the draft themselves. |
| Footer | Return to the top or jump to a section. |
| /setup | Choose or change a plan. An invalid or missing choice shows the picker. Only the name and email are required for a selected plan. Phone, business, industry, domain, brief, budget with currency and launch target are optional. Compare plans returns to the chosen category. |
| /success | A confirmed API response can show its reference. A direct visit or refresh shows no confirmation. No order, callback or automatic email is implied. |
| /admin/* | Redirects home as before. The legacy editors have no active routes and their API helpers are unavailable. Keep them disabled until separately reviewed. |
| Other paths | A page with a return link appears. Hosting uses a single-page rewrite, so a true HTTP 404 would require host-side routing. |

## Commercial details to verify

| Category | Published prices | Scope |
| --- | --- | --- |
| Business | Starter ₹1,999 · Professional ₹2,999 · Premium ₹3,999 | Domain charges extra. The single-page, multi-section and advanced landing page plans have 8, 9 and 10 listed inclusions. |
| Personal | Starter ₹999 · Professional ₹1,499 · Premium ₹1,999 | Domain charges extra. Each portfolio tier has 8 listed inclusions. |
| Custom | Landing Page and Portfolio both use custom pricing | The four lines on each card are guidance for choosing that service. Confirm scope and cost individually. |

The frontend catalogue in `src/data/servicesData.js` drives both the cards and the enquiry. All eight prices, domain notes, descriptions and Proceed labels were compared with the Java seed data. The six fixed feature lists matched. The wording of the Custom guidance was clarified on the website. The database seed does not update existing records.

- **Payment timing is unresolved.** The services badge promises payment after completion with no advance. The old setup header required payment before work, while its footer said payment after delivery. The published badge remains unchanged. Setup now describes an enquiry and asks visitors to confirm terms with Muthu. Confirm which policy applies to each category and when domain costs are due before publishing.
- **Reviews need evidence.** The original static cards repeated wording and included an unrelated “Feed spring” reference. No project-specific verification or permission was available. Before publishing a testimonial, confirm the client, work, exact quote, permission and attribution. The new dialog only prepares a private email.
- **Contact ownership.** Verify the existing email address, social accounts and public demos. The WhatsApp link uses +91 based on the existing ten-digit number and India location. Confirm the number and country code. No external account, demo availability, email delivery or messaging app was tested.

## How enquiries work

Default builds leave `VITE_API_URL` empty. Contact, setup and feedback prepare drafts. Longer messages use copy and paste to avoid a truncated mail link. Copy failure leaves the text available for manual copying. No contact details are placed in website URLs, router state or browser storage. Name, email and project brief are shared between the two enquiry forms in React memory. Setup-only fields remain separate from the general draft. Reloading clears the form, while the plan in the URL survives.

To enable direct setup submission after owner approval, first configure a protected inbox and an approved API host. Set `app.inbox-path` on Spring to a private, persistent file outside the website and repository. Set `CORS_ALLOWED_ORIGINS` to the intended frontend origins. Port 5174 is absent from the original default list. Review access, retention, monitoring, request limits, credentials and backups before accepting personal information. Set `VITE_API_URL` to the approved HTTPS API base without the trailing `/api/messages` and rebuild. Loopback HTTP is intended only for development. Never put secrets in Vite variables.

The Spring endpoint accepts name, email and message. Plan and optional details are included in the message. It writes plaintext JSON Lines, by default to `contact-messages.jsonl` in the process working directory. It does not send email, create an order, schedule calls or notify the owner. A file on ephemeral hosting can disappear. The owner needs to monitor the inbox or separately approve a delivery integration. The website shows a reference only for HTTP 201 with a valid ID. A timeout or missing confirmation can mean the server saved the message, so check for duplicates before resending.

## Local checks

Run the following from the frontend directory.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
```

Run `mvn.cmd -o -B test` from the backend directory with JAVA_HOME pointing to JDK 25 and dependencies cached. The controller tests use MockMvc and temporary files. The context test replaces MongoClient and the database seeder. No running API, database or email service is needed.

With Vite running, open [the local browser fixture](http://localhost:5174/tests/enquiry.html). It uses the same components with an in-memory router and mock request function. It is excluded from the production build. Use synthetic information only.

| Test email | Expected result |
| --- | --- |
| ok@example.invalid | Disabled send control while pending, then a local test reference |
| fail@example.invalid | HTTP 503 with retry and draft |
| empty@example.invalid | HTTP 201 without an ID, so no receipt |
| slow@example.invalid | Timeout after 12 seconds with preserved details |

Lint, 10 Node tests, the production build and 3 Java tests passed locally. Browser checks covered widths from 320 to 1440 pixels, resizing without reload, gallery wraparound, plan changes, keyboard activation, dialog dismissal and focus, validation, draft contents, mock failures and confirmation, direct URLs and redirects. No real messages were sent. Physical phones, other browser engines and screen readers were not tested.
