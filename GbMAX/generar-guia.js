// Genera GUIA-INTERNA.md a partir de las preguntas definidas en index.html.
// Uso (desde la raíz del repo): node GbMAX/generar-guia.js GbMAX/index.html > GbMAX/GUIA-INTERNA.md
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const src = html.slice(html.indexOf('const SECTIONS = ['), html.indexOf('/* ---------- helpers'));
const SECTIONS = new Function(src + ';return SECTIONS')();
const flat = s => s.qs.flatMap(q => q.row ? q.row : [q]);
const money = n => '$' + Number(n).toLocaleString('es-MX');
const TIPO = {
  text: 'Abierta (texto corto)',
  email: 'Abierta (correo)',
  tel: 'Abierta (teléfono)',
  textarea: 'Abierta (texto largo)',
  radio: 'Opción única: solo podía elegir una',
  checkbox: 'Opción múltiple: podía elegir varias',
  range: 'Deslizador de monto',
};
const total = SECTIONS.reduce((n, s) => n + flat(s).length, 0);

let o = `# Cuestionario de diagnóstico GbMAX: guía interna

> Documento interno de HummingX BI. **No se comparte con el cliente.**
> Se genera a partir de \`GbMAX/index.html\`. Si cambian las preguntas, se regenera desde la raíz del repo con:
> \`node GbMAX/generar-guia.js GbMAX/index.html > GbMAX/GUIA-INTERNA.md\`

## Cómo usar esta guía

Cuando el cliente nos mande su PDF, se le pasan a la IA **este documento completo + el PDF**, con el prompt de abajo.

## Prompt para la IA

\`\`\`
Te paso dos documentos:
1) Esta guía, que explica cómo se armó el cuestionario de diagnóstico de
   GbMAX: cada pregunta, su tipo y TODAS las opciones que se le ofrecieron
   al cliente.
2) El PDF con las respuestas del cliente.

Las preguntas tienen el mismo número en ambos documentos (ej. 2.3). Cruza
cada respuesta del PDF con su pregunta en esta guía antes de interpretarla.

Reglas para interpretar:
- En las preguntas de opción, las opciones las propusimos nosotros
  (HummingX) para que el cuestionario fuera rápido. Que el cliente eligiera
  de la lista no significa que no tenga otras ideas, y que no marcara una
  opción no significa que la descarte: solo no la priorizó.
- Lo que aparece en el PDF como "Comentario" (o "Dominio") es texto que el
  cliente escribió por su cuenta en el campo "Otra idea". Tiene más peso que
  una opción marcada, porque salió de él.
- En opción única el cliente solo podía elegir una; en opción múltiple,
  varias. Tenlo en cuenta al leer cuántas eligió.
- "Sin respuesta" solo puede salir en la pregunta opcional de comentarios.
- Distingue siempre entre lo que el cliente pidió explícitamente y lo que
  tú infieres o recomiendas.

Contexto del prospecto: GbMAX es una marca nueva de los dueños de Visión
ASA (internet y TV en Tlaxcala, ~3,400 clientes, 6 sucursales). Usará la
misma red, venderá solo internet, a precios más bajos y 100% en línea, para
captar clientes nuevos (no migrar a los actuales). En la reunión de
diagnóstico (23 nov 2026) mostraron interés en página web con contratación,
portal de clientes con pagos y bot de WhatsApp. HummingX integra pasarelas
de pago externas (Mercado Pago, PayPal, tarjeta); no desarrolla un método de
cobro propio. El WhatsApp automatizado tiene costo mensual recurrente
(Meta + proveedor), aparte del desarrollo.

Con todo esto: [aquí lo que necesitemos: resumen, paquetes, propuesta...].
\`\`\`

## Cómo funciona el formulario

- ${SECTIONS.length} secciones y ${total} preguntas, en pasos con botón "Continuar". Al final hay una pantalla de revisión y el botón "Descargar PDF"; después, el botón "Abrir WhatsApp" lleva al chat de HummingX para que adjunten el PDF.
- Todas las preguntas son obligatorias salvo la de comentarios. En las de opción, cuenta como respondida si marcaron al menos una opción **o** escribieron algo en "Otra idea".
- Varias preguntas de opción tienen debajo un campo de una línea, **"Otra idea (opcional)"**, para escribir algo fuera de la lista. Abajo se indica cuáles.
- La inversión se contesta con un deslizador de ${money(10000)} a ${money(150000)} o más, en saltos de ${money(5000)}. También hay una casilla "Preferimos esperar la propuesta" que reemplaza el monto.

## Cómo se arma el PDF que nos envían

- Encabezado: logo de HummingX a la izquierda, logo de GbMAX a la derecha, título "Diagnóstico de proyecto", fecha de llenado.
- Luego, cada sección en una barra negra con su número y nombre, y debajo cada pregunta con su número (1.1, 1.2…) y su respuesta.
- **Lo que el PDF NO muestra** (por eso existe esta guía): el tipo de pregunta, las opciones que no eligieron, ni los ejemplos que vieron en los campos.
- Cómo se ven las respuestas:
  - Abiertas: el texto tal cual lo escribieron.
  - Opción única o múltiple: las opciones elegidas separadas por comas. Si escribieron en "Otra idea", aparece en otra línea como \`Comentario: …\` (en la de dominio, \`Dominio: …\`).
  - Deslizador: el monto (ej. "$50,000 MXN") o "Preferimos esperar la propuesta".

## Preguntas y opciones ofrecidas

`;

SECTIONS.forEach((s, si) => {
  o += `### ${si + 1}. ${s.title}\n\n`;
  flat(s).forEach((q, qi) => {
    o += `**${si + 1}.${qi + 1} ${q.label}**\n\n`;
    o += `- Tipo: ${TIPO[q.type]} · ${q.required ? 'obligatoria' : 'opcional'}\n`;
    if (q.hint) o += `- Aclaración que vio el cliente: ${q.hint}\n`;
    if (q.options) o += `- Opciones ofrecidas:\n${q.options.map(x => `  - ${x}`).join('\n')}\n`;
    if (q.otro) o += `- Tenía campo "Otra idea" (en el PDF sale como "${q.otroLabel || 'Comentario'}").\n`;
    else if (q.options) o += `- Sin campo "Otra idea": solo podía elegir de la lista.\n`;
    if (q.type === 'range') o += `- Rango: ${money(q.min)} a ${money(q.max)} o más, en saltos de ${money(q.step)}; valor inicial ${money(q.value)}. Casilla alterna: "${q.skip}".\n`;
    if (q.ph && !q.options && q.type !== 'range') o += `- Ejemplo que vio en el campo: "${q.ph}"\n`;
    o += '\n';
  });
});
process.stdout.write(o);
