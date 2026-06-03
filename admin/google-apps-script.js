// ============================================================
// Google Apps Script — Concreta Desarrollos Leads
// Pega este código en Google Apps Script de tu hoja de cálculo
// ============================================================

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data  = JSON.parse(e.postData.contents);

    // Crear encabezados si la hoja está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Nombre', 'Correo', 'Fecha']);
      sheet.getRange('1:1').setFontWeight('bold').setBackground('#C03568').setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.nombre || '',
      data.email  || '',
      new Date().toLocaleString('es-MX', { timeZone: 'America/Monterrey' })
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Responde a solicitudes GET (prueba de conexión)
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', app: 'Concreta Leads API' }))
    .setMimeType(ContentService.MimeType.JSON);
}
