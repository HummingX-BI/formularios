# Cuestionario de diagnóstico GbMAX: guía interna

> Documento interno de HummingX BI. **No se comparte con el cliente.**
> Se genera a partir de `GbMAX/index.html`. Si cambian las preguntas, se regenera desde la raíz del repo con:
> `node GbMAX/generar-guia.js GbMAX/index.html > GbMAX/GUIA-INTERNA.md`

## Cómo usar esta guía

Cuando el cliente nos mande su PDF, se le pasan a la IA **este documento completo + el PDF**, con el prompt de abajo.

## Prompt para la IA

```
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
```

## Cómo funciona el formulario

- 5 secciones y 34 preguntas, en pasos con botón "Continuar". Al final hay una pantalla de revisión y el botón "Descargar PDF"; después, el botón "Abrir WhatsApp" lleva al chat de HummingX para que adjunten el PDF.
- Todas las preguntas son obligatorias salvo la de comentarios. En las de opción, cuenta como respondida si marcaron al menos una opción **o** escribieron algo en "Otra idea".
- Varias preguntas de opción tienen debajo un campo de una línea, **"Otra idea (opcional)"**, para escribir algo fuera de la lista. Abajo se indica cuáles.
- La inversión se contesta con un deslizador de $10,000 a $150,000 o más, en saltos de $5,000. También hay una casilla "Preferimos esperar la propuesta" que reemplaza el monto.

## Cómo se arma el PDF que nos envían

- Encabezado: logo de HummingX a la izquierda, logo de GbMAX a la derecha, título "Diagnóstico de proyecto", fecha de llenado.
- Luego, cada sección en una barra negra con su número y nombre, y debajo cada pregunta con su número (1.1, 1.2…) y su respuesta.
- **Lo que el PDF NO muestra** (por eso existe esta guía): el tipo de pregunta, las opciones que no eligieron, ni los ejemplos que vieron en los campos.
- Cómo se ven las respuestas:
  - Abiertas: el texto tal cual lo escribieron.
  - Opción única o múltiple: las opciones elegidas separadas por comas. Si escribieron en "Otra idea", aparece en otra línea como `Comentario: …` (en la de dominio, `Dominio: …`).
  - Deslizador: el monto (ej. "$50,000 MXN") o "Preferimos esperar la propuesta".

## Preguntas y opciones ofrecidas

### 1. Ustedes y GbMAX

**1.1 Su nombre (quien responde)**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "Nombre completo"

**1.2 Su puesto o rol en la empresa**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "Ej. Dirección, administración"

**1.3 Su WhatsApp**

- Tipo: Abierta (teléfono) · obligatoria
- Ejemplo que vio en el campo: "10 dígitos"

**1.4 Su correo**

- Tipo: Abierta (correo) · obligatoria
- Ejemplo que vio en el campo: "correo@dominio.com"

**1.5 Legalmente, GbMAX será:**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Una empresa nueva
  - Parte de Visión ASA
  - Aún no lo definimos
- Sin campo "Otra idea": solo podía elegir de la lista.

**1.6 ¿Cuántos clientes esperan en el primer año?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Menos de 200
  - 200 a 500
  - 500 a 1,000
  - Más de 1,000
  - No lo sabemos
- Sin campo "Otra idea": solo podía elegir de la lista.

**1.7 ¿En qué localidades venderán al arrancar?**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "Ej. Huamantla y Apizaco"

**1.8 ¿A quién quieren venderle?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Hogares
  - Estudiantes y home office
  - Pequeños negocios
  - Zonas sin otra opción de internet
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**1.9 Además del precio, ¿por qué los elegirían a ustedes?**

- Tipo: Abierta (texto largo) · obligatoria
- Ejemplo que vio en el campo: "Ej. contratar sin ir a sucursal, instalación rápida..."

**1.10 ¿Cuándo les gustaría lanzar?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - En 1 mes
  - En 1 a 2 meses
  - En 3 meses o más
  - Sin fecha
- Sin campo "Otra idea": solo podía elegir de la lista.

### 2. El cliente en línea

**2.1 ¿Cómo se imaginan que un cliente nuevo contrata desde la página, paso a paso?**

- Tipo: Abierta (texto largo) · obligatoria
- Ejemplo que vio en el campo: "Ej. revisa cobertura, elige plan, paga, le agendan la instalación..."

**2.2 ¿Cómo revisaría el cliente si hay cobertura?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Con su código postal
  - Eligiendo su localidad
  - Marcando su ubicación en un mapa
  - Lo confirma un asesor
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.3 ¿Cómo se agendaría la instalación?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - El cliente elige fecha en línea
  - Nosotros lo contactamos
  - Por el bot de WhatsApp
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.4 ¿La instalación tiene costo?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Sí, se paga al contratar
  - Sí, se le paga al técnico
  - No, es gratis
  - Depende del plan
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.5 ¿Qué documentos o datos solicitan al contratar?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - INE
  - Comprobante de domicilio
  - Ubicación
  - Solo nombre y teléfono
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.6 En su portal, el cliente podría:**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Ver su plan
  - Pagar su mensualidad
  - Descargar comprobantes
  - Pedir factura
  - Reportar fallas
  - Cambiar de plan
  - Domiciliar su pago
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.7 ¿Cómo quieren recibir pagos?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Tarjeta
  - OXXO
  - Transferencia SPEI
  - Mercado Pago
  - PayPal
  - Cargo automático mensual
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**2.8 ¿Emiten facturas a sus clientes?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Sí
  - Solo a negocios
  - No
- Sin campo "Otra idea": solo podía elegir de la lista.

**2.9 Si un cliente no paga a tiempo:**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Se suspende al vencer
  - Tiene días de tolerancia
  - Alguien lo revisa antes
- Sin campo "Otra idea": solo podía elegir de la lista.

### 3. Su sistema y su red

**3.1 ¿Qué sistema usan hoy para administrar clientes y cobros?**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "Nombre del sistema o "no sé""

**3.2 Para GbMAX prefieren:**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Usar el mismo sistema
  - Que todo viva en el nuevo portal
  - Que nos recomienden
- Sin campo "Otra idea": solo podía elegir de la lista.

**3.3 Hoy, el internet de un cliente se activa o suspende:**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Automático desde el sistema
  - Manual, en el equipo de red
  - No lo sé
- Sin campo "Otra idea": solo podía elegir de la lista.

**3.4 ¿Qué servicios venderá GbMAX?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Internet inalámbrico
  - Fibra óptica
  - Televisión (a futuro)
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**3.5 ¿Quién de su equipo nos puede resolver dudas técnicas sobre su red?**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "Nombre y WhatsApp"

### 4. WhatsApp y página

**4.1 ¿Ya tienen un número exclusivo para el WhatsApp de GbMAX?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Sí
  - Lo vamos a conseguir
  - Necesitamos orientación
- Sin campo "Otra idea": solo podía elegir de la lista.

**4.2 El bot de WhatsApp debería:**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Dar planes y precios
  - Validar cobertura
  - Recibir solicitudes de contratación
  - Recibir comprobantes de pago
  - Enviar recordatorios de pago
  - Levantar reportes de falla
  - Pasar con una persona
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**4.3 Ya intentaron automatizar sus mensajes: ¿qué no funcionó?**

- Tipo: Abierta (texto corto) · obligatoria
- Ejemplo que vio en el campo: "En pocas palabras"

**4.4 La página debería tener:**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Planes y precios
  - Buscador de cobertura
  - Contratar en línea
  - Acceso al portal
  - Botón de WhatsApp
  - Preguntas frecuentes
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**4.5 ¿Ya tienen dominio web?**

- Tipo: Opción única: solo podía elegir una · obligatoria
- Opciones ofrecidas:
  - Sí
  - No
  - No sé qué es
- Tenía campo "Otra idea" (en el PDF sale como "Dominio").

### 5. Para cerrar

**5.1 ¿Con qué personal operará GbMAX?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Personal propio que ya tenemos
  - El mismo equipo de Visión ASA
  - Vamos a contratar personal nuevo
  - Aún no lo definimos
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**5.2 Del lado de GbMAX, ¿quiénes usarían el sistema?**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Dirección
  - Ventas
  - Cobranza
  - Soporte y técnicos
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**5.3 En un tablero del negocio les gustaría ver:**

- Tipo: Opción múltiple: podía elegir varias · obligatoria
- Opciones ofrecidas:
  - Altas por mes
  - Clientes activos y suspendidos
  - Pagos y morosidad
  - Fallas por zona
  - Ingresos del mes
- Tenía campo "Otra idea" (en el PDF sale como "Comentario").

**5.4 Inversión que tienen en mente**

- Tipo: Deslizador de monto · obligatoria
- Rango: $10,000 a $150,000 o más, en saltos de $5,000; valor inicial $40,000. Casilla alterna: "Preferimos esperar la propuesta".

**5.5 ¿Alguna duda, detalle o idea que quieran agregar?**

- Tipo: Abierta (texto largo) · opcional
- Ejemplo que vio en el campo: "Opcional"

