GROUP PROJECT REGISTRATION FORM — SETUP

This package creates a form that writes to the Google Sheet and formats each group
as three member rows, with Group No. and Project Title merged vertically.

IMPORTANT
I could not directly access or edit your shared Google Sheet from this chat because
a Google Sheets/Drive editing connection is not available here. You can install this
script in your sheet by following the steps below.

SETUP
1. Open your Google Sheet:
   https://docs.google.com/spreadsheets/d/1VODoPEjJw9Gu5wHSHZJImASvufoeE_qrhqzO0z61yHw/edit
2. Confirm the first tab is the tab where you want registrations saved.
3. Click Extensions > Apps Script.
4. Open Code.gs in this package and copy its complete contents into the Apps Script editor.
5. Click + next to Files > HTML. Name the file exactly: Index
6. Paste the complete contents of Index.html into that file.
7. Save the project.
8. Select doGet is not needed to run manually. Click Deploy > New deployment.
9. Click the gear icon / Select type > Web app.
10. Set "Execute as" to Me. Set access to the audience you intend to allow
    (for example, anyone with the link only if your institution permits it).
11. Click Deploy, authorize the requested Google permissions, and copy the Web app URL.
12. Share that Web app URL with students. Do not share the Apps Script editor link.

SHEET LAYOUT
The script expects headers on row 4 and records starting on row 5, matching your
screenshot. It writes:
A Sr. | B Group No. | C Project Title | D Person Name | E Enroll No. | F Class Roll No.

Each form submission contains one project title and exactly 3 members. Group No.
is generated automatically on submission. Group No. and Project Title cells are
merged across the 3 member rows.

NOTES
- The script uses the first sheet tab in the spreadsheet.
- Make sure the first tab has the six columns in the order shown above.
- If your header/data rows differ, edit CONFIG in Code.gs before deploying.
- Anyone who can access the deployed form may submit data according to the
  deployment access setting. Restrict access appropriately.
