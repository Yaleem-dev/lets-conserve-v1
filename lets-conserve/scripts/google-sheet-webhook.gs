/* Paste this into Extensions > Apps Script on the Google Sheet that should
 * collect sign-ups, then Deploy > New deployment > Web app
 * ("Execute as: me", "Who has access: Anyone"). Copy the /exec URL into
 * Vercel as VITE_SHEETS_WEBHOOK and redeploy.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(['Email', 'Timestamp', 'Source']);
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { body = {}; }
  sheet.appendRow([body.user_email || '', body.timestamp || new Date(), body.source || 'lets-conserve']);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
