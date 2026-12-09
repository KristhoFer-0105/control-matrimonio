/**
 * Control de matrimonio — servidor (Google Apps Script)
 * Guarda los datos en una planilla de Google Sheets.
 * La usan las dos versiones de la app: la de este enlace (/exec) y la instalada desde GitHub.
 * Cada cambio se guarda por registro (un invitado, una mesa, un regalo), así dos personas
 * pueden editar a la vez sin borrarse lo que hizo la otra.
 * Una clave de acceso protege los datos (se crea la primera vez que se abre la app).
 */

const HOJAS = {
  Boda:        ['clave', 'valor'],
  Familias:    ['id', 'nombre', 'lado', 'mesaFija'],
  Invitados:   ['id', 'nombre', 'celular', 'lado', 'familiaId', 'familia', 'relacion', 'distincion', 'tipo', 'menu', 'notas', 'acompananteDe', 'estado', 'fechaRespuesta', 'mesa', 'orden'],
  Mesas:       ['id', 'nombre', 'capacidad'],
  Proveedores: ['clave', 'item', 'proveedor', 'costo', 'abonado'],
  Regalos:     ['id', 'invitadoId', 'invitado', 'tipo', 'estado', 'monto', 'descripcion'],
  Ahorro:      ['id', 'monto', 'quien', 'origen', 'fecha', 'orden']
};
const BODA = ['novia', 'novio', 'fecha', 'hora', 'lugar', 'ofic', 'ofTipo', 'ofCel'];
const ESTADO = { C: 'Confirmado', P: 'Pendiente', R: 'No asiste' };
const ESTADO_INV = { 'Confirmado': 'C', 'Pendiente': 'P', 'No asiste': 'R' };
const ROL = { directa: 'Familia directa', dama: 'Dama de honor', caballero: 'Caballero de honor' };
const ROL_INV = { 'Familia directa': 'directa', 'Dama de honor': 'dama', 'Caballero de honor': 'caballero' };
const TABLAS = { fams: 'id', guests: 'id', tables: 'id', prov: 'k', gifts: 'id', ahorros: 'id' };

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Control de matrimonio')
    .setFaviconUrl('https://kristhofer-0105.github.io/control-matrimonio/icons/favicon-32.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    // Permite que la app instalada (GitHub) muestre esta misma página dentro de ella
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** La app instalada (GitHub) se conecta por aquí */
function doPost(e) {
  const out = rpc(e && e.postData ? e.postData.contents : '{}');
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

/** Inserta estilos.html y app.html dentro de index.html */
function include(nombre) {
  return HtmlService.createHtmlOutputFromFile(nombre).getContent();
}

/** Punto de entrada único: revisa la clave y ejecuta la acción */
function rpc(json) {
  try {
    const req = JSON.parse(json || '{}');
    const props = PropertiesService.getScriptProperties();
    const clave = props.getProperty('CLAVE');
    if (req.accion === 'crearClave') {
      if (clave) return r_(false, 'clave');
      const nueva = String(req.k || '').trim();
      if (nueva.length < 4) return r_(false, 'corta');
      props.setProperty('CLAVE', nueva);
      return r_(true, datos_(libro_()));
    }
    if (!clave) return r_(false, 'sin-clave');
    if (String(req.k || '') !== clave) return r_(false, 'clave');
    if (req.accion === 'cargar') return r_(true, datos_(libro_()));
    if (req.accion === 'aplicar') return r_(true, aplicar_(req.ops || []));
    if (req.accion === 'info') return r_(true, { url: ScriptApp.getService().getUrl() });
    return r_(false, 'accion');
  } catch (err) {
    return r_(false, 'servidor', String(err && err.message || err));
  }
}
function r_(ok, x, msg) {
  return JSON.stringify(ok ? { ok: true, data: x } : { ok: false, error: x, message: msg || '' });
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

/** Lee una hoja por nombre de columna (sirve aunque la hoja tenga columnas antiguas) */
function leer_(ss, nombre) {
  const h = ss.getSheetByName(nombre);
  if (!h || h.getLastRow() < 2) return [];
  const v = h.getRange(1, 1, h.getLastRow(), h.getLastColumn()).getDisplayValues();
  const cab = v[0];
  return v.slice(1).filter(f => f.some(x => x !== '')).map(f => {
    const o = {}; cab.forEach((c, i) => o[c] = f[i]); return o;
  });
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

const n_ = x => Number(String(x || '').replace(/[^\d.-]/g, '')) || 0;

/** Todos los datos de la planilla (o null si está vacía) */
function datos_(ss) {
  const b = leer_(ss, 'Boda');
  if (!b.length) return null;
  const kv = {};
  b.forEach(r => kv[r.clave] = r.valor);
  const boda = {};
  BODA.forEach(k => boda[k] = kv[k] || '');
  return {
    v: 2,
    boda: boda,
    meta: { defCap: n_(kv.defCap) || 10 },
    fams: leer_(ss, 'Familias').map(r => ({ id: r.id, n: r.nombre, lado: r.lado, fija: r.mesaFija || '' })),
    guests: leer_(ss, 'Invitados').map(r => ({
      id: r.id, nom: r.nombre, fam: r.familiaId, lado: r.lado, par: r.relacion,
      rol: ROL_INV[r.distincion] || r.distincion || '', tipo: r.tipo, menu: r.menu, nota: r.notas,
      est: ESTADO_INV[r.estado] || r.estado || 'P', mesa: r.mesa, de: r.acompananteDe,
      cel: r.celular, resp: r.fechaRespuesta, ts: n_(r.orden)
    })),
    tables: leer_(ss, 'Mesas').map(r => ({ id: r.id, n: r.nombre, cap: n_(r.capacidad) || 10 })),
    prov: leer_(ss, 'Proveedores').map(r => ({ k: r.clave, l: r.item, prov: r.proveedor, costo: n_(r.costo), pag: n_(r.abonado) })),
    gifts: leer_(ss, 'Regalos').map(r => ({ id: r.id, g: r.invitadoId, tipo: r.tipo, est: r.estado, monto: n_(r.monto), desc: r.descripcion })),
    ahorros: leer_(ss, 'Ahorro').map(r => ({ id: r.id, monto: n_(r.monto), quien: r.quien, origen: r.origen, fecha: r.fecha, ts: n_(r.orden) }))
  };
}

/** Aplica solo los cambios recibidos sobre lo que hay en la planilla y devuelve todo actualizado */
function aplicar_(ops) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = libro_();
    const d = datos_(ss) || { v: 2, boda: {}, meta: { defCap: 10 }, fams: [], guests: [], tables: [], prov: [], gifts: [], ahorros: [] };
    const tocadas = {};
    ops.forEach(o => {
      if (o.t === 'boda') { Object.assign(d.boda, o.v); tocadas.boda = 1; return; }
      if (o.t === 'meta') { Object.assign(d.meta, o.v); tocadas.boda = 1; return; }
      const key = TABLAS[o.t];
      if (!key) return;
      const arr = d[o.t];
      tocadas[o.t] = 1;
      if (o.del != null) {
        const i = arr.findIndex(r => r[key] === o.del);
        if (i >= 0) arr.splice(i, 1);
      } else if (o.put) {
        const i = arr.findIndex(r => r[key] === o.put[key]);
        if (i >= 0) arr[i] = o.put; else arr.push(o.put);
      }
    });
    if (!ss.getSheetByName('Boda') || ss.getSheetByName('Boda').getLastRow() < 2) tocadas.boda = 1;
    const fam = {}; d.fams.forEach(f => fam[f.id] = f.n);
    const nom = {}; d.guests.forEach(g => nom[g.id] = g.nom || 'Acompañante');
    if (tocadas.boda) escribir_(ss, 'Boda', BODA.map(k => [k, d.boda[k] || '']).concat([['defCap', d.meta.defCap || 10]]));
    if (tocadas.fams) escribir_(ss, 'Familias', d.fams.map(f => [f.id, f.n, f.lado, f.fija]));
    if (tocadas.guests || tocadas.fams) escribir_(ss, 'Invitados', d.guests.map(g => [
      g.id, g.nom, g.cel, g.lado, g.fam, fam[g.fam] || '', g.par, ROL[g.rol] || '', g.tipo, g.menu, g.nota, g.de,
      ESTADO[g.est] || g.est, g.resp, g.mesa, g.ts
    ]));
    if (tocadas.tables) escribir_(ss, 'Mesas', d.tables.map(t => [t.id, t.n, t.cap]));
    if (tocadas.prov) escribir_(ss, 'Proveedores', d.prov.map(p => [p.k, p.l, p.prov, p.costo, p.pag]));
    if (tocadas.gifts || tocadas.guests) escribir_(ss, 'Regalos', d.gifts.map(r => [r.id, r.g, nom[r.g] || '', r.tipo, r.est, r.monto, r.desc]));
    if (tocadas.ahorros) escribir_(ss, 'Ahorro', d.ahorros.map(a => [a.id, a.monto, a.quien, a.origen, a.fecha, a.ts]));
    SpreadsheetApp.flush();
    return datos_(ss);
  } finally {
    lock.releaseLock();
  }
}

/** Ejecútala una vez desde el editor para dar permisos y ver dónde quedó la planilla */
function probarPlanilla() {
  const ss = libro_();
  Logger.log('Planilla de datos: ' + ss.getUrl());
  Logger.log(PropertiesService.getScriptProperties().getProperty('CLAVE')
    ? 'La clave de acceso ya está creada.'
    : 'Aún no hay clave: se crea la primera vez que abras la app.');
}

/** Si olvidas la clave: ejecútala y vuelve a abrir la app para crear una nueva */
function borrarClave() {
  PropertiesService.getScriptProperties().deleteProperty('CLAVE');
  Logger.log('Clave borrada. Abre la app y crea una nueva.');
}
