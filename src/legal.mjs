// Páginas del Centro de ayuda / procedimientos.
// Textos reescritos a partir del sitio anterior: se corrigieron contradicciones,
// errores de digitación y restos de borradores. Deben ser revisados por el área legal.
import { site, contact } from './data.mjs';

const mail = `<a href="mailto:${contact.emailSupport}">${contact.emailSupport}</a>`;
const updated = 'Diciembre de 2026';
const entity = `${site.legalName}${site.nit ? `, NIT ${site.nit}` : ''}`;

export const legalPages = [
  {
    slug: 'manual-del-estudiante',
    title: 'Manual del estudiante',
    summary: 'Cómo funciona tu programa: matrícula, niveles, evaluaciones y normas de clase.',
    icon: 'book',
    body: `
<p>Este manual explica cómo funciona tu programa en ${site.brand}, marca de ${entity}. Léelo al iniciar: te ahorrará dudas durante el curso.</p>

<h2>1. Proceso de matrícula</h2>
<ol>
  <li><strong>Firma del contrato</strong> con tu asesor.</li>
  <li><strong>Llamada de verificación</strong> para confirmar tus datos y condiciones.</li>
  <li><strong>Código de acceso</strong>: lo recibes por correo electrónico junto con las instrucciones del campus virtual y del portal <em>Agenda tu clase</em>.</li>
  <li><strong>Welcome Advisory</strong>: asesoría de bienvenida en la que conoces la metodología y agendas tus primeras clases.</li>
</ol>

<h2>2. Duración y estructura</h2>
<table>
  <tr><th>Duración</th><td>8 meses de programa, más 4 meses adicionales opcionales para terminar a tu ritmo.</td></tr>
  <tr><th>Intensidad</th><td>133 horas en total. Recomendamos de 3 a 5 horas por semana.</td></tr>
  <tr><th>Contenido</th><td>24 unidades organizadas en 4 fases: <strong>Ice Breaker, Basic, Intermediate y Advanced</strong>.</td></tr>
  <tr><th>Ritmo sugerido</th><td>Una unidad por semana. Así terminas las 24 unidades con margen dentro de los 8 meses.</td></tr>
  <tr><th>Sesiones</th><td>Clases de 50 minutos que agendas tú mismo en el portal <em>Agenda tu clase</em>.</td></tr>
</table>

<h2>3. Acompañamiento</h2>
<ul>
  <li><strong>B Check</strong>: una asesoría semanal de seguimiento con un docente, además de tus clases.</li>
  <li><strong>Campus virtual</strong>: práctica disponible las 24 horas.</li>
</ul>

<h2>4. Evaluaciones</h2>
<ul>
  <li><strong>Check Out</strong>: prueba escrita cada 2 unidades.</li>
  <li><strong>Oral Test</strong>: prueba oral cada 4 unidades.</li>
</ul>

<h2>5. Certificación</h2>
<p>Somos una institución de <strong>educación informal</strong> (Ley 115 de 1994 y Decreto 1075 de 2015, art. 2.6.6.8). Al terminar recibes una <strong>constancia de asistencia</strong>; no otorgamos títulos académicos.</p>
<p>Si quieres un certificado internacional de tu nivel, puedes presentar en nuestras sedes los exámenes de los que somos centro oficial (Linguaskill de Cambridge desde los 16 años; ELASH y CAL-EPT desde los 15 años; TOEFL ITP).</p>

<h2>6. Normas de clase</h2>
<ul>
  <li>Cada sesión dura 50 minutos. Puedes ingresar hasta <strong>10 minutos</strong> después de la hora de inicio; pasado ese tiempo la sesión se pierde.</li>
  <li>Si no puedes asistir, cancela la sesión desde el portal con anticipación para liberar el cupo.</li>
  <li>Si acumulas <strong>3 sesiones agendadas sin asistir ni cancelar</strong>, el sistema puede bloquear temporalmente tu agenda. Escríbenos para reactivarla.</li>
  <li>Para pausar tu curso, consulta el <a href="/instructivo-de-congelacion-academica/">instructivo de congelación académica</a>.</li>
</ul>
`,
  },
  {
    slug: 'politica-de-proteccion-de-datos',
    title: 'Política de tratamiento de datos personales',
    summary: 'Cómo recolectamos, usamos y protegemos tus datos, y cómo ejercer tus derechos.',
    icon: 'shield',
    body: `
<p>En cumplimiento de la Ley 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y los artículos 15 y 20 de la Constitución Política, ${entity} adopta la presente política.</p>

<h2>1. Responsable del tratamiento</h2>
<table>
  <tr><th>Razón social</th><td>${entity}</td></tr>
  <tr><th>Marca</th><td>${site.brand}</td></tr>
  <tr><th>Domicilio</th><td>${contact.headOffice.address}, ${contact.headOffice.city}</td></tr>
  <tr><th>Correo</th><td>${mail}</td></tr>
  <tr><th>Teléfono</th><td>${contact.phone.label}</td></tr>
</table>

<h2>2. Datos que tratamos y para qué</h2>
<p>Tratamos datos de identificación y contacto, datos académicos y de pago de estudiantes, titulares de contratos, acudientes, aspirantes y clientes corporativos, con estas finalidades:</p>
<ul>
  <li>Responder solicitudes de información y enviar propuestas comerciales.</li>
  <li>Gestionar matrículas, contratos, pagos, agendamiento de clases y acceso al campus virtual.</li>
  <li>Hacer seguimiento académico y emitir constancias.</li>
  <li>Inscribir a los estudiantes en exámenes internacionales cuando lo soliciten.</li>
  <li>Enviar información de eventos, campañas y beneficios del club, si el titular lo autoriza.</li>
  <li>Cumplir obligaciones legales, contables y tributarias.</li>
</ul>
<p>Los datos de niñas, niños y adolescentes se tratan respetando su interés superior y con autorización de su representante legal.</p>

<h2>3. Derechos del titular</h2>
<p>Puedes conocer, actualizar, rectificar y suprimir tus datos; solicitar prueba de la autorización; ser informado sobre el uso de tus datos; revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio.</p>

<h2>4. Cómo ejercer tus derechos</h2>
<p>Escribe a ${mail} indicando tu nombre, documento, la solicitud y un medio de respuesta.</p>
<table>
  <tr><th>Consultas</th><td>Respuesta en máximo <strong>10 días hábiles</strong>. Puedes consultar gratis al menos una vez al mes.</td></tr>
  <tr><th>Reclamos</th><td>Respuesta en máximo <strong>15 días hábiles</strong>. Si el reclamo está incompleto, te pediremos completarlo dentro de los 5 días hábiles siguientes.</td></tr>
</table>

<h2>5. Cookies</h2>
<p>Este sitio usa cookies técnicas necesarias para su funcionamiento y puede usar cookies de analítica para medir el uso del sitio de forma agregada. Puedes bloquearlas o eliminarlas desde la configuración de tu navegador.</p>

<h2>6. Seguridad y vigencia</h2>
<p>Aplicamos medidas técnicas y administrativas para proteger tus datos. Los conservamos mientras sean necesarios para las finalidades descritas y para cumplir obligaciones legales.</p>
<p>Esta versión de la política rige desde su publicación. Cualquier cambio sustancial se informará en este sitio.</p>
`,
  },
  {
    slug: 'protocolo-pqrs',
    title: 'Peticiones, quejas, reclamos y sugerencias (PQRS)',
    summary: 'Canales de atención y tiempos de respuesta.',
    icon: 'help',
    body: `
<h2>Canales de atención</h2>
<table>
  <tr><th>Correo</th><td>${mail}</td></tr>
  <tr><th>WhatsApp servicio al estudiante</th><td><a href="https://wa.me/${contact.whatsappSupport.number}">${contact.whatsappSupport.label}</a></td></tr>
  <tr><th>Teléfono</th><td>${contact.phone.label}</td></tr>
  <tr><th>Presencial</th><td>${contact.serviceOffice.address}, ${contact.serviceOffice.city}. ${contact.serviceOffice.hours}</td></tr>
</table>

<h2>Cómo se tramita</h2>
<ol>
  <li>Recibimos tu PQRS y te enviamos un número de radicado.</li>
  <li>Si se relaciona con el servicio académico, la revisa la Coordinación del Training Center y, cuando se requiere, el área jurídica.</li>
  <li>Si se relaciona con temas administrativos o de pagos, pasa directamente al área jurídica.</li>
  <li>Te enviamos una respuesta por escrito.</li>
</ol>

<div class="callout"><p><strong>Tiempo de respuesta:</strong> máximo 15 días hábiles desde la recepción, según el artículo 58 de la Ley 1480 de 2011.</p></div>
`,
  },
  {
    slug: 'protocolo-reversion-de-pagos',
    title: 'Reversión de pagos',
    summary: 'Cuándo y cómo solicitar la reversión de un pago electrónico.',
    icon: 'card',
    body: `
<p>De acuerdo con el artículo 51 de la Ley 1480 de 2011 y el Decreto 587 de 2016, puedes solicitar la reversión de un pago hecho con tarjeta de crédito, débito o cualquier instrumento de pago electrónico en estos casos:</p>
<ul>
  <li>Fuiste objeto de fraude.</li>
  <li>La operación no fue solicitada.</li>
  <li>El producto o servicio no fue recibido.</li>
  <li>El producto no corresponde a lo solicitado o es defectuoso.</li>
</ul>

<h2>Plazo</h2>
<p>Tienes <strong>5 días hábiles</strong> contados desde que conociste el fraude u operación no solicitada, o desde que debiste recibir el producto o servicio, o desde que lo recibiste defectuoso o diferente a lo pedido.</p>

<h2>Cómo solicitarla</h2>
<ol>
  <li>Envía tu solicitud por escrito a ${mail} con: nombre y documento, motivo, valor exacto a reversar (puede ser parcial) y el medio de pago usado.</li>
  <li>Dentro del mismo plazo, informa también a la entidad financiera emisora del medio de pago.</li>
  <li>Te confirmaremos la recepción y el trámite de la solicitud.</li>
</ol>
`,
  },
  {
    slug: 'protocolo-de-derecho-de-retracto',
    title: 'Derecho de retracto',
    summary: 'Cómo retractarte de una compra hecha a distancia.',
    icon: 'repeat',
    body: `
<p>Según el artículo 47 de la Ley 1480 de 2011, en las ventas a distancia, no tradicionales o con financiación, puedes retractarte de la compra.</p>

<h2>Plazo</h2>
<p>Tienes <strong>5 días hábiles</strong> contados desde la firma del contrato (servicios) o desde la entrega del bien. El retracto aplica siempre que el servicio no haya comenzado a ejecutarse.</p>

<h2>Cómo ejercerlo</h2>
<ol>
  <li>Escribe a ${mail} indicando tu nombre, documento, número de contrato y tu decisión de retractarte.</li>
  <li>Si recibiste material o equipos (por ejemplo, tablets), debes devolverlos por el mismo medio y en las mismas condiciones en que los recibiste. Los costos de devolución corren por tu cuenta.</li>
  <li>Te reintegraremos el dinero pagado dentro de los 30 días calendario siguientes al ejercicio del derecho.</li>
</ol>
`,
  },
  {
    slug: 'instructivo-de-congelacion-academica',
    title: 'Congelación académica',
    summary: 'Pausa tu curso sin perder el tiempo que pagaste.',
    icon: 'clock',
    body: `
<p>Si vas a dejar de asistir por un tiempo, puedes congelar tu curso para no perder ese tiempo.</p>

<div class="callout"><p><strong>Importante:</strong> el tiempo en que no asistas y que no hayas congelado previamente <strong>no se repone</strong>.</p></div>

<h2>Condiciones</h2>
<ul>
  <li>Aplica para planes que incluyen tiempo académico de congelación.</li>
  <li>Puedes congelar hasta <strong>45 días</strong> y el periodo debe estar dentro de la vigencia de tu curso.</li>
  <li>Solo se congelan periodos futuros: no aplica de forma retroactiva.</li>
  <li>Debes estar al día en tus pagos. La congelación no suspende las cuotas pactadas.</li>
  <li>El tiempo congelado se suma al final del curso y este se reactiva automáticamente.</li>
  <li>No es transferible entre titulares ni beneficiarios, y no aplica si hay un cambio de beneficiario.</li>
</ul>

<h2>Cómo solicitarla</h2>
<ol>
  <li>Ingresa a <a href="https://beprogrammer.benglishamerica.com/">Agenda tu clase</a> con tu correo o documento y tu contraseña.</li>
  <li>Abre tu perfil y elige la opción <strong>Congelamiento</strong>.</li>
  <li>Selecciona la fecha de inicio (hoy o una fecha posterior) y la fecha de fin.</li>
  <li>Confirma la solicitud. Verás un mensaje indicando que la congelación quedó registrada.</li>
</ol>
<p>¿Problemas con el portal? Escríbenos al WhatsApp de servicio al estudiante <a href="https://wa.me/${contact.whatsappSupport.number}">${contact.whatsappSupport.label}</a>.</p>
`,
  },
  {
    slug: 'requisitos-cambio-de-beneficiario',
    title: 'Cambio de beneficiario',
    summary: 'Requisitos para ceder el tiempo restante de tu curso a un familiar.',
    icon: 'users',
    body: `
<p>Aplica para los programas BeEnglish y BeKids.</p>
<h2>Requisitos</h2>
<ul>
  <li>Solo el <strong>titular del contrato</strong> puede solicitarlo, por correo a ${mail}.</li>
  <li>La solicitud debe hacerse cuando falten <strong>al menos 6 meses</strong> para terminar el curso (incluido el tiempo congelado).</li>
  <li>Se permite un solo cambio por contrato y el titular debe estar al día en sus pagos.</li>
  <li>El nuevo beneficiario debe ser familiar hasta segundo grado de consanguinidad.</li>
  <li>Si es menor de edad, debe saber leer y escribir en español.</li>
</ul>
<h2>Qué pasa después</h2>
<ul>
  <li>El nuevo beneficiario usa el tiempo restante del curso, en modalidad virtual.</li>
  <li>El titular sigue siendo responsable de las obligaciones económicas y el contrato no cambia.</li>
  <li>No incluye material adicional ni permite congelar el curso.</li>
</ul>
`,
  },
  {
    slug: 'politica-de-garantia-dispositivo-tablet',
    title: 'Garantía de tablets',
    summary: 'Cobertura y proceso de garantía de los dispositivos entregados a estudiantes.',
    icon: 'laptop',
    body: `
<h2>Cobertura</h2>
<p>Las tablets entregadas a estudiantes tienen garantía de <strong>6 meses</strong> desde la entrega, por defectos de fabricación y fallas internas de hardware o software.</p>
<h2>No cubre</h2>
<ul>
  <li>Golpes, pantallas rotas u otros daños físicos.</li>
  <li>Contacto con líquidos, mal uso o daños por variaciones eléctricas.</li>
  <li>Apertura del equipo, <em>root</em> o <em>jailbreak</em> no autorizados.</li>
  <li>Desgaste normal por uso.</li>
</ul>
<h2>Cómo solicitarla</h2>
<ol>
  <li>Descarga y diligencia el <a href="https://benglishamerica.com/wp-content/uploads/2026/09/FORMATO-SOLICITUD-GARANTIA-FABRICANTE-TABLETS-KIDS.pdf">formato de solicitud de garantía (PDF)</a>.</li>
  <li>Prepara una foto del número de serie (S/N) y modelo, una foto o video de la falla y una descripción escrita.</li>
  <li>Entrega el equipo completo, con cargador y cable si la falla es de carga, en ${contact.serviceOffice.address}, ${contact.serviceOffice.city}. Horario: ${contact.serviceOffice.hours} (no festivos).</li>
  <li>Hacemos el diagnóstico y te informamos el resultado. Si procede, gestionamos la reparación con el fabricante; los tiempos dependen de él.</li>
</ol>
`,
  },
  {
    slug: 'tc-campanas-publicitarias',
    title: 'Términos y condiciones de campañas',
    summary: 'Reglas generales de promociones, concursos y referidos.',
    icon: 'gift',
    body: `
<ul>
  <li>Cada campaña publica sus condiciones particulares (fechas, requisitos y premios), que prevalecen sobre estos términos generales.</li>
  <li>Los bonos y beneficios no son canjeables por dinero, no son transferibles y no son acumulables con otras promociones, salvo que la campaña lo indique.</li>
  <li>Los valores y tarifas pueden variar según la campaña y el plan elegido.</li>
  <li>${site.brand} puede modificar o terminar una campaña, informándolo por los mismos medios en que se publicó, sin afectar beneficios ya otorgados.</li>
  <li>Los datos personales se tratan según nuestra <a href="/politica-de-proteccion-de-datos/">política de tratamiento de datos</a>.</li>
  <li>Dudas: ${mail} o ${contact.phone.label}.</li>
</ul>
<h2>Campañas vigentes</h2>
<p>En este momento no hay campañas activas publicadas. Las campañas finalizadas se retiran de este sitio al terminar.</p>
`,
  },
];

export { updated };
