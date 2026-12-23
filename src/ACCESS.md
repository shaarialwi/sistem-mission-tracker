# SISTEM access rollout

Keep this branch separate from main until the Worker and Google login are tested. The existing Pages URL stays the same. This change uses Google Identity Services with the existing web client, and a separate Worker named sistem-access. Leave the Mission Playbook Worker unchanged.

## 1. Prepare Google access

- In the MRANTI Google Cloud project with Google Sheets API enabled, create a dedicated service account named sistem-access. Give it no project roles and no domain-wide delegation. Share only the MRANTI SISTEM Mission Tracker database with its email as Editor. Check the existing Admin in Users and keep that account active.
- Review direct workbook permissions with the administrator. Remove direct access for ordinary dashboard users at cutover, including group or link access and old write integrations. Direct editors can change roles or records outside the audit log. Make a restricted backup before cutover.
- Use an organisation-approved service account JSON key only if permitted. Store it outside the repository. Never paste the key in chat, GitHub, .env.production or the dashboard. If key creation is blocked, stop and request a keyless deployment from IT. Do not disable the organisation policy.
- In the existing Google OAuth web client keep https://shaarialwi.github.io as an authorised JavaScript origin. The app uses an ID token and no longer requests spreadsheet permissions from staff.

## 2. Deploy the API

Use Node 22 or newer and a clean checkout of this branch. From the repository root on macOS or Linux run

```sh
npm install --no-package-lock
node --test src/policy.test.mjs
npm install --no-save --package-lock=false jose@6 wrangler@4
cd src
npx wrangler login
npx wrangler deploy
npx wrangler secret put SHEET_ID
# Enter the spreadsheet ID from between /d/ and /edit in the database URL.
npx wrangler secret put SERVICE_ACCOUNT < /absolute/private/path/to/key.json
cd ..
```

Verify that Wrangler selected the intended Cloudflare account. The Worker initially refuses requests without the two secrets. It uses one Durable Object for the workbook to serialize dashboard changes. Configure the exact HTTPS Worker URL printed by Wrangler in a new repository root file named .env.production on this branch. Only this public URL goes in that file.

```dotenv
VITE_SISTEM_API=https://sistem-access.YOUR-SUBDOMAIN.workers.dev
```

## 3. Verify and publish

Run npm run build. For a pre-release login test use an approved staging origin in both Google and the Worker origin setting, and a restricted copy of the workbook with test users. Restore the production origin and production workbook ID before rollout. Merge after testing. GitHub Pages builds the dashboard from main. If login fails, revert the frontend release and review workbook permissions before reopening legacy access.

- Sign in as Admin. Open User management. Add each MRANTI email once with Owner or Management and Active status. Select a mission, tick all its leads together and save. Repeat per mission. Existing ownerId and missionOwner fields do not grant access.
- Sign in as each of two Owners assigned to the same test mission. Check My missions, update the same pod in turn after refreshing, and verify restricted missions have no editing controls. New Owner-created missions assign the creator automatically. Admin-created missions require assignment.
- Verify that Management can view the portfolio without editing, an inactive user cannot reload, and only Admin can record a stage decision. Check Recent activity and AuditLog after each successful write. Direct sheet edits and sign-ins are outside this log. Recheck assignments before reactivating a user.
- The existing delete operation removes linked data. Test on a copy only. AuditLog records actions and field names, not backups. A stale save is refused. Reload using Sheets Live. Access changes take effect on the next request and cannot retract data already displayed.

References [Google service accounts](https://developers.google.com/identity/protocols/oauth2/service-account), [Google identity verification](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token), [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
