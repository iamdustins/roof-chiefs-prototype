# Roof Chiefs TX — customer-controlled inspection demo

This is the `prototype-v2` review branch of the existing Next.js App Router prototype. The brand, four service pages, Texas branch pages, comparison slider, reviews, maps and financing calculator remain in place.

## Check coverage without committing to a call or visit

On the home page, type `1100 Cong` and select `1100 Congress Ave, Austin, TX 78701` by tapping or using the arrow keys and Enter. Selecting a suggestion immediately saves the property in the same tab’s demo inbox and shows coverage before asking for personal details. Stop here and open **Business Owner Experience** to see the address alone.

If a property is missing or map search is offline, paste or finish typing a complete address like `181 Example Drive, Apt 7B, Round Rock, TX 78664`. It saves automatically after a short pause. Use **Edit address** to make a correction. A city or neighborhood listed by one of the four branches counts as a demo match. An unlisted city like Dallas stays pending review without an assigned territory. This lookup cannot verify an individual property or calculate driving distance.

Choose **Inspection without a call** to go straight to visit details with the address filled in and **Inspection Without a Meeting** selected. Use **Edit** to change the service, property type or experience. Email is enough for the inspection and digital report. Selecting text allows a number for texts only. Phone calls are excluded from both contact and arrival notices. Safe exterior access still requires explicit authorization. After submission, open **View in Lead Command Center** and look for **No phone calls** in the notification preview and lead row. The CSV includes `noCalls`.

For a separate test, choose **I’d like a call** after checking coverage. Only submitting **Request a callback** with a fictional name and number requests a call. **Cancel callback** removes the callback details. A callback alone never authorizes a visit or promotional contact. The coverage check, callback and inspection for the same saved property update a single row in this tab.

## Try both sides in one tab

1. Choose **Homeowner Experience** on the home page. Choose one of the four cards. For an inspection, enter the property and select a service on the first screen, then set visit and contact preferences on the second. For **Information Only**, stay on the first screen, choose a contact channel and use sample contact details. No visit, property or name is needed.
2. For an inspection, try **Inspection Without a Meeting**. Choose **Use a sample address** or enter a fictional address such as `108 Fictional Trail, Austin, TX 78701`. Only selecting a listed sample counts as demo verification. Manual entries need review.
3. Choose a future date and window in Central Time, presence, arrival notice and access instructions. Authorize safe exterior access. Choose contact and findings channels. Try **Use sample contact details**. Sales follow-up is optional and starts unchecked.
4. Submit and select **View in Lead Command Center**. The request appears first, with a simulated owner notification. Assign a representative, change the stage, reload, filter and export a CSV. The request remains unconfirmed until you explicitly mark it confirmed in the demo.
5. **Business Owner Experience** opens `/admin` directly. Use **Try a homeowner request** to run the flow again. Keep the same tab throughout. Open a fresh private session for a clean demo.

## Privacy and simulation boundaries

- Use fictional details only. No workflow requires credentials. The site still has ordinary public business links, maps and phone links. Clicking them can open real services.
- The home page uses live Esri ArcGIS suggestions. The browser sends a short street prefix to `POST /api/address-lookup`, which forwards the prefix to Esri. The app does not send contact fields or lead records to Esri. Suggestions are limited to Texas and do not establish ownership, access permission or address verification. Confirm licensing, attribution, credential, data storage and privacy requirements before production.
- Lead creation, coverage matching, Chief AI’s built-in advisory replies, assignments and stage updates run in the browser. No real property verification, availability, appointment, financing application, CRM sync, email, SMS or calendar event is created.
- The public dashboard only operates on four fictional samples and the current tab's entries. Changes use `sessionStorage` under `rc_demo_v2`, with in-memory fallback if storage is blocked. A CSV download is a separate local file. This storage is unsuitable for real customer data.
- The four original seed IDs and territories are represented with fictional addresses and new stages. The demo deliberately ignores the legacy shared file, global cache and unmarked browser records. They cannot be assumed to be fictional.
- `GET /api/leads` returns only fixtures. `POST /api/leads` validates a demo payload and returns a transient record to its caller. There is no server-side update route. The browser uses the same validation and creation logic locally. The legacy address GET endpoint returns fixtures and the advisor endpoint uses built-in answers.
- Before collecting real data, implement authenticated, role-based staff access, server-side authorization, durable isolated storage, privacy and retention controls, audit logs, rate limits, and consent handling. Connect approved address validation, scheduling, CRM and messaging services through protected server code. Review advisor content and any external model integration separately. Review public claims and business details before launch.

## Local validation

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm start
```

In another terminal with the app on port 3000, run `node --test tests/demo.test.mjs`. Set `TEST_LIVE_MAPS=1` to include the live Esri suggestion test. Use the walkthrough above for browser checks on desktop and mobile, including a failed lookup, a past date, missing access permission and a separate browser session.

## Preview only

In the existing Vercel project, check **Deployments** for the GitHub commit on `prototype-v2`. If the integration did not run, use **Create Deployment**, select `prototype-v2` or its commit and verify the target is **Preview**. Keep the production branch and domains unchanged. No integration keys are needed.

For a protected preview, use that deployment's **Share** menu to create a shareable link. Verify it in a signed-out private window before sending it to the client. Keep project-wide protection enabled and check the link expiration. Do not promote the preview.
