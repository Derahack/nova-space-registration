# Nova Space Registration Site — Setup Guide

You got three files:
- `index.html` — the registration form students fill out
- `admin.html` — the dashboard where you view registrations
- `Code.gs` — the backend script that connects both pages to a Google Sheet

The two HTML pages are already fully designed and working — you only need to
connect them to a Google Sheet. This takes about 5 minutes.

## Step 1 — Create the Google Sheet
1. Go to https://sheets.google.com and create a new blank spreadsheet.
2. Name it something like **Nova Space Registrations**.
3. Leave it empty — the script will create the right columns automatically.

## Step 2 — Add the backend script
1. In the Sheet, click **Extensions > Apps Script**.
2. Delete any starter code in the editor.
3. Open `Code.gs` (included with this delivery) and paste its entire contents in.
4. Click the **Save** icon (or Ctrl/Cmd+S).

## Step 3 — Deploy it as a Web App
1. Click **Deploy > New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**.
5. The first time, Google will ask you to authorize the script — click through
   and allow it (it's your own script, so this is expected).
6. Copy the **Web app URL** it gives you — it looks like:
   `https://script.google.com/macros/s/XXXXXXXXXXXXXXX/exec`

## Step 4 — Connect the HTML pages
1. Open `index.html` in a text editor.
2. Find this line near the bottom:
   ```js
   const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
   ```
3. Replace the placeholder with the URL you copied, so it looks like:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/XXXXXXXXXXXXXXX/exec";
   ```
4. Do the exact same thing in `admin.html`.
5. Save both files.

## Step 5 — Host it
Put `index.html` and `admin.html` in the same folder and host them anywhere —
GitHub Pages, Netlify, Vercel, or even just open `index.html` locally in a
browser to test. Because they link to each other by filename (`admin.html`,
`index.html`), keep them together.

## Step 6 — Test it
1. Open `index.html`, fill the form out, select a few skill tracks, and submit.
2. Open your Google Sheet — a new tab called **Registrations** should appear
   with the entry.
3. Open `admin.html` — you should see the entry in the dashboard, with stats
   and filters working.

## Notes
- Every time you update `Code.gs` in Apps Script, you need to create a
  **new deployment** (or use "Manage deployments > Edit > New version") for
  the changes to take effect — updating the code alone doesn't update a live
  Web App URL.
- The Web App URL stays the same across versions as long as you edit the
  same deployment rather than creating a brand new one.
- Because "Who has access" is set to **Anyone**, anyone with the link can
  submit the form and anyone with the admin link can view registrations.
  If you want the admin page private, consider adding a simple shared
  password prompt, or hosting `admin.html` somewhere not linked publicly.
