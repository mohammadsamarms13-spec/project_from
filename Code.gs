/**
 * Group Project Registration Form for the linked Google Sheet.
 * Expected layout: headers on row 4; data starts on row 5.
 * Columns: A Sr. | B Group No. | C Project Title | D Person Name
 *          E Enroll No. | F Class Roll No.
 */

const CONFIG = {
  headerRow: 4,
  firstDataRow: 5,
  firstSheetOnly: true
};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Project Group Registration')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getNextGroupNumber() {
  const sheet = getTargetSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < CONFIG.firstDataRow) return 1;

  const values = sheet.getRange(CONFIG.firstDataRow, 2,
    lastRow - CONFIG.firstDataRow + 1, 1).getDisplayValues().flat();

  let maxGroup = 0;
  values.forEach(value => {
    const match = String(value).match(/\d+/);
    if (match) maxGroup = Math.max(maxGroup, Number(match[0]));
  });
  return maxGroup + 1;
}

function submitGroup(form) {
  const lock = LockService.getDocumentLock();
  lock.waitLock(15000);

  try {
    const sheet = getTargetSheet_();
    const projectTitle = String(form.projectTitle || '').trim();
    if (!projectTitle) throw new Error('Project Title is required.');

    const members = [1, 2, 3].map(i => ({
      name: String(form['name' + i] || '').trim(),
      enroll: String(form['enroll' + i] || '').trim(),
      roll: String(form['roll' + i] || '').trim()
    }));

    if (members.some(m => !m.name || !m.enroll || !m.roll)) {
      throw new Error('Please fill all fields for all 3 group members.');
    }

    const groupNo = getNextGroupNumber();
    const startRow = Math.max(sheet.getLastRow() + 1, CONFIG.firstDataRow);
    const rows = members.map(m => [
      '', groupNo, projectTitle, m.name, m.enroll, m.roll
    ]);

    sheet.getRange(startRow, 1, 3, 6).setValues(rows);

    // Sr. numbers
    sheet.getRange(startRow, 1, 3, 1)
      .setValues([[startRow - CONFIG.firstDataRow + 1],
                  [startRow - CONFIG.firstDataRow + 2],
                  [startRow - CONFIG.firstDataRow + 3]]);

    // Merge Group No. and Project Title across the three member rows,
    // matching the layout in the supplied screenshot.
    sheet.getRange(startRow, 2, 3, 1).merge();
    sheet.getRange(startRow, 3, 3, 1).merge();

    // Basic formatting to match the table layout.
    sheet.getRange(startRow, 1, 3, 6)
      .setVerticalAlignment('middle')
      .setHorizontalAlignment('center')
      .setWrap(true)
      .setBorder(true, true, true, true, true, true, '#b7b7b7',
        SpreadsheetApp.BorderStyle.SOLID);

    sheet.getRange(startRow, 2, 3, 2)
      .setFontWeight('bold')
      .setBackground('#eaf2f8');

    sheet.setRowHeights(startRow, 3, 32);

    return {
      success: true,
      groupNo: groupNo,
      message: 'Group ' + groupNo + ' submitted successfully.'
    };
  } finally {
    lock.releaseLock();
  }
}

function getTargetSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open this Apps Script from the target Google Sheet.');
  const sheet = ss.getSheets()[0];
  if (!sheet) throw new Error('No sheet tab found.');
  return sheet;
}
