/**
 * Nova Space — Registration backend
 * Deploy this inside the Google Sheet that will store registrations:
 * Extensions > Apps Script, paste this file in as Code.gs, then deploy as a Web App.
 * See SETUP_INSTRUCTIONS.md for the full step-by-step.
 */

const SHEET_NAME = 'Registrations';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet();
    sheet.appendRow([
      new Date(),
      data.fullName || '',
      data.email || '',
      data.phone || '',
      data.age || '',
      data.guardianPhone || '',
      data.school || '',
      data.classLevel || '',
      (data.skills || []).join(', ')
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const sheet = getSheet();
  const values = sheet.getDataRange().getValues();
  const headers = values.shift();
  const rows = values.map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
  return ContentService
    .createTextOutput(JSON.stringify(rows))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Timestamp', 'Full Name', 'Email', 'Phone', 'Age',
      'Guardian Phone', 'School', 'Class Level', 'Skills'
    ]);
  }
  return sheet;
}
