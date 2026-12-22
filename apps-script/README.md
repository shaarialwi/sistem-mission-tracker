# MRANTI SISTEM • restricted pilot

Use this version in a NEW Apps Script project. Keep the current tracker intact during testing. GitHub can store this folder for version control. Apps Script serves the React UI and handles requests through google.script.run. The new URL returns HTML, so never enter it in the old JSON settings.

1. Make a private copy of the tracker spreadsheet for testing. Retain all five tabs and their original headers. Use numeric cells for amounts and progress (0–100), unique nonblank IDs and no extra columns.
2. Sign in at https://script.google.com with your MRANTI account. Create a new project. Paste Code.gs into Code.gs. Click + next to Files, select HTML, name it Dashboard and paste Dashboard.html in full using a text editor. The HTML is already compiled.
3. Project Settings → Script properties → Add script property. Name it SHEET_ID. Paste only the test spreadsheet ID between /d/ and /edit. Save.
4. Editor → Services → + → Google Sheets API → v4 → Add. Keep the identifier Sheets. For a standard Google Cloud project also enable Google Sheets API in that project.
5. Deploy → New deployment → Web app. Execute as User accessing the web app. Restrict access to your MRANTI organisation. Do not use owner execution. Users authorise the app and require their own spreadsheet permissions. If unavailable, consult your Workspace administrator.
6. Open the new /exec link directly. Confirm all three missions and reconcile totals against the copy. Edit one progress value, wait for Sheets Live and reload. Confirm the one cell changed. Test a second stale session and a view-only account. A failed save requires reload and re-entry. Sheets Live means last request succeeded. Click it to refresh after another person edits.
7. Before production, back up the original. Switch SHEET_ID to the original only after successful tests. Limit sheet editors to trusted operators. Avoid simultaneous manual edits during saves. Do not use both trackers to write. Review and retire the old deployment once migration is complete.
8. Keep these files in a private GitHub folder. To preserve the GitHub Pages entry point, link to the authenticated web app from the existing site. Do not replace the public Vite entry point with Dashboard.html.

## Boundaries
The original persona switcher is a demo interface. It provides no approval enforcement. Anyone with sheet edit rights can change data including gates. New gate entries record the signed-in email. Establish server-side role checks before relying on formal approvals. Removed records clear their mapped cells. Last mission deletion and formula replacement are blocked. The script checks for stale data before submitting a single Sheets batch. Manual edits outside its lock can race. Review authorisation scopes with IT.

## Developer files
App.jsx is the adapted source. In a separate folder install react@19.2.6 react-dom@19.2.6 lucide-react@1.31.0 esbuild@0.27.3 tailwindcss@4.2.1 with npm. Run node build.cjs to regenerate Dashboard.html. Run node test.cjs then node render.cjs for mock tests. Never commit live records. No npm steps are required for the supplied build.
