/**
 * SHOTHOUSE WEDDINGS — Google Sheets Booking Webhook (Apps Script)
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Select type: Web app.
 * 4. Execute as: Me | Who has access: Anyone.
 * 5. Copy the Web App URL into backend/.env as GOOGLE_APPS_SCRIPT_WEBHOOK_URL.
 */
function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || '{}');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Bookings') || ss.getSheets()[0];

    var headers = payload.headers || [
      'Reference Code',
      'Created At',
      'Booking Type',
      'Client Name',
      'Partner Name',
      'Phone',
      'Email',
      'Purpose',
      'Selected Package',
      'Event Location',
      'Start Date',
      'End Date',
      'Notes',
      'Status',
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }

    var b = payload.booking || {};
    var row = payload.row || [
      b.referenceCode || '',
      b.createdAt || new Date().toISOString(),
      b.bookingType || 'date_reservation',
      b.clientName || '',
      b.partnerName || '',
      b.phone || '',
      b.email || '',
      b.purpose || '',
      b.selectedPackage || '',
      b.eventLocation || '',
      b.startDate || '',
      b.endDate || '',
      b.notes || '',
      b.status || 'pending',
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true, referenceCode: b.referenceCode || '' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, message: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
