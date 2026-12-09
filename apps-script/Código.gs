/**
 * Control de matrimonio — servidor (Google Apps Script)
 * Muestra la página y guarda los datos en una planilla de Google Sheets.
 * Si el script está dentro de una planilla, usa esa planilla.
 * Si es un script suelto, crea "Control de matrimonio · datos" en tu Drive la primera vez.
 */

const HOJAS = {
  Boda:        ['clave', 'valor'],
  Familias:    ['id', 'nombre', 'lado', 'mesaFija'],
  Invitados:   ['id', 'nombre', 'celular', 'lado', 'familiaId', 'familia', 'relacion', 'tipo', 'menu', 'notas', 'acompananteDe', 'estado', 'fechaRespuesta', 'mesa', 'orden'],
  Mesas:       ['id', 'nombre', 'capacidad'],
  Proveedores: ['clave', 'item', 'proveedor', 'costo', 'abonado'],
  Regalos:     ['id', 'invitadoId', 'invitado', 'tipo', 'estado', 'monto', 'descripcion']
};
const ESTADO = { C: 'Confirmado', P: 'Pendiente', R: 'No asiste' };
const ESTADO_INV = { 'Confirmado': 'C', 'Pendiente': 'P', 'No asiste': 'R' };

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Control de matrimonio')
    .setFaviconUrl('https://kristhofer-0105.github.io/control-matrimonio/icons/favicon-32.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Inserta estilos.html y app.html dentro de index.html */
function include(nombre) {
  return HtmlService.createHtmlOutputFromFile(nombre).getContent();
}

function libro_() {
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (ss) return ss;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SHEET_ID');
  if (id) { try { return SpreadsheetApp.openById(id); } catch (e) {} }
  ss = SpreadsheetApp.create('Control de matrimonio · datos');
  ss.getSheets()[0].setName('Boda');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function leer_(ss, nombre) {
  const h = ss.getSheetByName(nombre);
  if (!h || h.getLastRow() < 2) return [];
  return h.getRange(2, 1, h.getLastRow() - 1, HOJAS[nombre].length).getDisplayValues();
}

function escribir_(ss, nombre, filas) {
  const h = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
  const cols = HOJAS[nombre].length;
  const todo = [HOJAS[nombre]].concat(filas.map(f => f.map(v => (v === null || v === undefined) ? '' : String(v))));
  h.clearContents();
  const rango = h.getRange(1, 1, todo.length, cols);
  rango.setNumberFormat('@');           // todo como texto: fechas y celulares no se transforman
  rango.setValues(todo);
  h.getRange(1, 1, 1, cols).setFontWeight('bold').setBackground('#efe6fa');
  h.setFrozenRows(1);
}

/** La página lo llama al abrir: devuelve todos los datos (o null si la planilla está vacía) */
function cargar() {
  const ss = libro_();
  const b = leer_(ss, 'Boda');
  if (!b.length) return null;
  const kv = {};
  b.forEach(r => kv[r[0]] = r[1]);
  const n = x => Number(String(x).replace(/[^\d.-]/g, '')) || 0;
  const datos = {
    v: 2, seq: n(kv.seq), tseq: n(kv.tseq), rseq: n(kv.rseq), defCap: n(kv.defCap) || 10,
    boda: { novia: kv.novia || '', novio: kv.novio || '', fecha: kv.fecha || '', hora: kv.hora || '', lugar: kv.lugar || '' },
    fams: leer_(ss, 'Familias').map(r => ({ id: r[0], n: r[1], lado: r[2], fija: r[3] })),
    guests: leer_(ss, 'Invitados').map(r => ({
      id: r[0], nom: r[1], cel: r[2], lado: r[3], fam: r[4], par: r[6], tipo: r[7], menu: r[8], nota: r[9],
      de: r[10], est: ESTADO_INV[r[11]] || r[11] || 'P', resp: r[12], mesa: r[13], ts: n(r[14])
    })),
    tables: leer_(ss, 'Mesas').map(r => ({ id: r[0], n: r[1], cap: n(r[2]) || 10 })),
    prov: leer_(ss, 'Proveedores').map(r => ({ k: r[0], l: r[1], prov: r[2], costo: n(r[3]), pag: n(r[4]) })),
    gifts: leer_(ss, 'Regalos').map(r => ({ id: r[0], g: r[1], tipo: r[3], est: r[4], monto: n(r[5]), desc: r[6] }))
  };
  return JSON.stringify(datos);
}

/** La página lo llama después de cada cambio */
function guardar(json) {
  const d = JSON.parse(json);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = libro_();
    const fam = {}; d.fams.forEach(f => fam[f.id] = f.n);
    const nom = {}; d.guests.forEach(g => nom[g.id] = g.nom);
    escribir_(ss, 'Boda', [
      ['novia', d.boda.novia], ['novio', d.boda.novio], ['fecha', d.boda.fecha], ['hora', d.boda.hora], ['lugar', d.boda.lugar],
      ['seq', d.seq], ['tseq', d.tseq], ['rseq', d.rseq], ['defCap', d.defCap]
    ]);
    escribir_(ss, 'Familias', d.fams.map(f => [f.id, f.n, f.lado, f.fija]));
    escribir_(ss, 'Invitados', d.guests.map(g => [
      g.id, g.nom, g.cel, g.lado, g.fam, fam[g.fam] || '', g.par, g.tipo, g.menu, g.nota, g.de,
      ESTADO[g.est] || g.est, g.resp, g.mesa, g.ts
    ]));
    escribir_(ss, 'Mesas', d.tables.map(t => [t.id, t.n, t.cap]));
    escribir_(ss, 'Proveedores', d.prov.map(p => [p.k, p.l, p.prov, p.costo, p.pag]));
    escribir_(ss, 'Regalos', d.gifts.map(r => [r.id, r.g, nom[r.g] || '', r.tipo, r.est, r.monto, r.desc]));
    return new Date().toISOString();
  } finally {
    lock.releaseLock();
  }
}

/** Ejecútala una vez desde el editor para dar permisos y ver dónde quedó la planilla */
function probarPlanilla() {
  const ss = libro_();
  Logger.log('Planilla de datos: ' + ss.getUrl());
}
