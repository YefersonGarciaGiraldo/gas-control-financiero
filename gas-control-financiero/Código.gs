// ==========================================
//   Configuración de Seguridad y Backend
// ==========================================

const SPREADSHEET_ID = 'AQUI_EL_ID_DE_TU_HOJA';
const SHEET_NAME = 'AQUI_EL_NOMBRE_DE_TU_HOJA';


// Diccionario de acceso: Correo : Rol
const USUARIOS_AUTORIZADOS = {
    'AQUI_USUARIO_ADMIN@CORREO.COM': 'ADMIN',
    'AQUI_USUARIO_AUTORIZADO1@CORREO.COM': 'USER',
};


//Funcion para verificar el rol del usuario activo
function verificarRolUsuario(rolRequerido){
  const email = Session.getActiveUser().getEmail();
  const rolUsuario = USUARIOS_AUTORIZADOS[email];

  if(!rolUsuario){
    throw new Error("Acceso denegado: No estas registrado en el sistema");
  }

  const jerarquia = {'ADMIN' : 2 , 'USER' : 1};

  const nivelUsuario = jerarquia[rolUsuario];
  const nivelRequerido = jerarquia[rolRequerido];

  if(nivelUsuario < nivelRequerido){
    throw new Error("Acción denegada: Necesitas un rol de mayor acceso para realizar esta acción");
  }
  return true;
}

// Get para obtener el rol del usuario activo
function getRolUsuario() {
  const email = Session.getActiveUser().getEmail();
  return USUARIOS_AUTORIZADOS[email] || 'GUEST';
}

/**
 * Función de entrada
 */
function doGet(e) {
  const email = Session.getActiveUser().getEmail();
  
  // Verificación de Identidad (Capa de Seguridad Frontal)
  if (!USUARIOS_AUTORIZADOS[email]) {
    return HtmlService.createHtmlOutput(
      `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding-top: 100px; background: #000; color: #fff; height: 100vh;">
        <h1 style="color: #D4AF37; letter-spacing: 3px; font-size: 2.5rem;">ACCESO DENEGADO</h1>
        <p style="color: #888; font-size: 1.1rem;">La cuenta <b>${email}</b> no tiene permisos para entrar.</p>
        <div style="width: 60px; height: 2px; background: #D4AF37; margin: 30px auto;"></div>
        <p style="text-transform: uppercase; letter-spacing: 5px; font-size: 0.7rem; color: #444;">YEFF System v1.1</p>
      </div>`
    ).setTitle("Acceso Denegado");
  }

  // Preparación de la Interfaz
  const tmp = HtmlService.createTemplateFromFile('Index');
  tmp.userRole = USUARIOS_AUTORIZADOS[email]; 
  tmp.userEmail = email;

  // Renderizado de salida
  const output = tmp.evaluate()
      .setTitle('Aeternum Studio | Management')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  
  // XFrameOptionsMode.ALLOWALL es necesario para que el Web App se cargue sin errores de "nulo"
  return output.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Incluye archivos externos (CSS/JS) en el HTML principal
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * REGISTRAR NUEVA PERFORACIÓN O VENTA
 */
function registrarPerforacion(datos) {
  verificarRolUsuario('ADMIN');

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME);
  const cantidad = parseInt(datos.cantidad) || 1;
  const precioUnitario = parseFloat(datos.precioUnitario) || 0;
  const comisionUnitaria = precioUnitario * 0.30;
  const fechaHoy = Utilities.formatDate(new Date(), "GMT-5", "dd/MM/yyyy");

  // Validación de seguridad lógica/ No se puede vender cantidad 0 de algo
  if (precioUnitario < 0) throw new Error("Precio no válido");
  //añadir las filas segun cantidad
  for (let i = 0; i < cantidad; i++) {
    let lastRow = sheet.getLastRow();
    let nuevoId = 1;
    if (lastRow > 1) {
      const ultimoId = sheet.getRange(lastRow, 1).getValue();
      nuevoId = isNaN(ultimoId) ? 1 : Number(ultimoId) + 1;
    }
    // Estructura: ID | Fecha | Cliente | Detalle | Categoría | Precio | Método | Liquidado | Fecha_Liq | Comisión
    sheet.appendRow([
      nuevoId,
      fechaHoy,
      datos.cliente,
      datos.detalle,
      datos.categoria,
      precioUnitario,
      datos.metodoPago,
      'No',
      '',
      comisionUnitaria
    ]);
  }
  return {success: true};
}

/**
 * OBTENER TODOS LOS REGISTROS PARA LA TABLA
 */
function obtenerRegistros() {
  verificarRolUsuario('USER');
  
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    const valores = sheet.getDataRange().getValues();
    
    if (valores.length <= 1) return []; 
    valores.shift();
    return valores.map(fila => {
      return fila.map(celda => {
        if (celda instanceof Date) {
          return Utilities.formatDate(celda, "GMT-5", "dd/MM/yyyy");
        }
        return (celda === "" || celda === undefined) ? null : celda;
      });
    });
  } catch(e) {
    console.log("Error en obtenerRegistros: " + e.message);
    return null;
  }
}

/**
 * LIQUIDAR UN TRABAJO ESPECÍFICO
 */
function liquidarTrabajo(idRegistro) {
  verificarRolUsuario('ADMIN');
  
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == idRegistro) {
      const fechaHoy = Utilities.formatDate(new Date(), "GMT-5", "dd/MM/yyyy");
      sheet.getRange(i + 1, 8).setValue('Si');      // Columna H (Liquidado)
      sheet.getRange(i + 1, 9).setValue(fechaHoy); // Columna I (Fecha Liquidación)
      return true;
    }
  }
  return false;
}