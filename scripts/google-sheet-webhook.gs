// Paste this into the "Study Plus Leads" sheet: Extensions → Apps Script.
// 1. Replace CHANGE_ME with a long random password (letters + numbers).
// 2. Deploy → New deployment → Type: Web app → Execute as: Me → Who has access: Anyone → Deploy.
// 3. Copy the Web app URL. In Vercel add: SHEET_WEBHOOK_URL = that URL, SHEET_WEBHOOK_SECRET = the same password.
const SECRET = "CHANGE_ME";

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    d.parentName, d.phone, d.email, d.grade, d.program, d.message, new Date(),
  ]);
  return ContentService.createTextOutput("ok");
}
