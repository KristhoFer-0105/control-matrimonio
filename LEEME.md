# Control de matrimonio

Plataforma web de 5 módulos: Panel, Ingreso, Mesas, Invitados y Planificación (con regalos), más Ajustes de pantalla.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | La estructura de la página (menú, formularios, secciones) |
| `css/estilos.css` | Colores, letras, diseño de celular y computador, paletas (morado, rosa, salvia, azul noche) |
| `js/app.js` | Toda la lógica: datos, ilustraciones, módulos, distribución de mesas, WhatsApp |

Las tres piezas deben quedar con esta misma estructura de carpetas.

## Versión Google Apps Script (carpeta `apps-script`)

| Archivo en Apps Script | Qué es |
|---|---|
| `Código.gs` | El "servidor": abre la página y lee/guarda los datos en Google Sheets |
| `index.html` | La página; incluye `estilos` y `app` con `<?!= include('...'); ?>` |
| `estilos.html` | Lo mismo que `css/estilos.css`, dentro de `<style>` |
| `app.html` | Lo mismo que `js/app.js`, dentro de `<script>` |

Los datos quedan en la hoja de cálculo vinculada al script, una pestaña por tabla: Boda, Familias, Invitados, Mesas, Proveedores y Regalos. La primera vez que se abre, se cargan los datos de ejemplo; en Ajustes → "Empezar en blanco" se borran.

Si cambias `js/app.js` o `css/estilos.css`, copia el cambio también a `app.html` o `estilos.html`.

## Cómo abrirla

- **En tu computador:** doble clic en `index.html`.
- **En GitHub Pages:** sube la carpeta completa (con `css` y `js`) a un repositorio y activa Pages en *Settings → Pages*.

## Dónde cambiar cosas en `js/app.js`

- **Datos de ejemplo** (invitados, familias, mesas, proveedores, regalos): función `seed()`.
- **Menús disponibles:** constante `MENUS`.
- **Iniciales del sello de lacre ("C&T"):** busca `C&amp;T` dentro del bloque de ilustraciones.
- **Mensaje de WhatsApp para pedir confirmación:** variable `msg` dentro de `renderInv()`.
- **Reglas de distribución automática:** función `auto()`.

## Importante

- Los datos se guardan en el navegador (localStorage), con la clave `boda-preview-v2`. Cada celular o computador tiene su propia copia: lo que ingresa una persona no lo ve la otra.
- Para borrar los datos de ejemplo y empezar desde cero, en Ajustes usa "Restablecer ejemplo" o vacía la función `seed()`.
- Las fuentes (Cormorant Garamond y Manrope) se cargan desde Google Fonts: sin internet se ven con una letra de respaldo.
