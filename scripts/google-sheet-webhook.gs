// Paste this into the "Study Plus Leads" sheet: Extensions → Apps Script.
// Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone → Deploy.
// Put the Web app URL in Vercel as SHEET_WEBHOOK_URL. Keep that URL private (it acts as the password).
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (!d.parentName || !d.email) return ContentService.createTextOutput("missing");
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
    d.parentName, d.phone, d.email, d.grade, d.program, d.message, new Date(),
  ]);
  return ContentService.createTextOutput("ok");
}
