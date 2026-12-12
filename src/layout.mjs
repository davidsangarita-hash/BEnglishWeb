// Piezas compartidas: <head>, header, footer, formularios y utilidades.
import { site, contact, social, tools, programs, sedesColombia } from './data.mjs';
import { icons, logo } from './icons.mjs';
import { legalPages } from './legal.mjs';

export const wa = (text = '', number = contact.whatsappSales.number) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const accentVar = { magenta: '--c-magenta', violet: '--c-violet', blue: '--c-blue', cyan: '--c-cyan', gold: '--c-gold', green: '--c-green', red: '--c-red' };

const nav = (current) => {
  const progLinks = programs
    .map((p) => `<a href="/${p.slug}/"><span class="dot" style="background:var(${accentVar[p.color]})">${icons[p.icon]}</span><span><strong>${p.name}</strong><span>${p.audience}</span></span></a>`)
    .join('');
  const link = (href, label, key) =>
    `<li><a class="nav__link" href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a></li>`;
  return `
<nav class="nav" id="menu" aria-label="Principal">
  <ul class="nav__list">
    <li class="nav__item">
      <button class="nav__toggle" aria-expanded="false" aria-controls="dd-programas"${current === 'program' ? ' style="box-shadow: inset 0 -2px 0 var(--neon)"' : ''}>Programas ${icons.chevron}</button>
      <div class="dropdown" id="dd-programas">${progLinks}
        <a href="/corporativo/"><span class="dot" style="background:var(--plum)">${icons.building}</span><span><strong>Empresas</strong><span>Inglés corporativo a la medida</span></span></a>
      </div>
    </li>
    ${link('/#planes', 'Membresía', 'club')}
    <li class="nav__item">
      <button class="nav__toggle" aria-expanded="false" aria-controls="dd-sedes"${current === 'sedes' ? ' style="box-shadow: inset 0 -2px 0 var(--neon)"' : ''}>Sedes ${icons.chevron}</button>
      <div class="dropdown" id="dd-sedes" style="min-width:360px;grid-template-columns:1fr">
        <a href="/sedes-colombia/"><span class="dot" style="background:var(--magenta)">${icons.pin}</span><span><strong>Sedes en Colombia</strong><span>${sedesColombia.length} sedes presenciales</span></span></a>
        <a href="/sedes-internacionales/"><span class="dot" style="background:var(--violet)">${icons.globe}</span><span><strong>Sedes internacionales</strong><span>Estudia inglés en el exterior</span></span></a>
      </div>
    </li>
    <li class="nav__item">
      <button class="nav__toggle" aria-expanded="false" aria-controls="dd-empresas"${current === 'corporativo' ? ' style="box-shadow: inset 0 -2px 0 var(--neon)"' : ''}>Empresas ${icons.chevron}</button>
      <div class="dropdown" id="dd-empresas" style="min-width:360px;grid-template-columns:1fr">
        <a href="/corporativo/"><span class="dot" style="background:var(--plum)">${icons.building}</span><span><strong>Inglés corporativo</strong><span>In house, virtual, mixto e inmersión</span></span></a>
        <a href="/aliados/"><span class="dot" style="background:linear-gradient(135deg,var(--magenta),#3b6fd8)">${icons.gift}</span><span><strong>Programa de Aliados</strong><span>Beneficios para tu gente, sin costo</span></span></a>
      </div>
    </li>
    <li class="nav__item">
      <button class="nav__toggle" aria-expanded="false" aria-controls="dd-proc"${current === 'ayuda' || current === 'pagos' ? ' style="box-shadow: inset 0 -2px 0 var(--neon)"' : ''}>Procedimientos ${icons.chevron}</button>
      <div class="dropdown dropdown--right" id="dd-proc">
        ${legalPages.map((l) => `<a href="/${l.slug}/"><span class="dot" style="background:var(--violet)">${icons[l.icon]}</span><span><strong>${l.title}</strong><span>${l.summary}</span></span></a>`).join('')}
        <a href="/pagos/"><span class="dot" style="background:var(--c-green)">${icons.card}</span><span><strong>Pagos en línea</strong><span>Paga en pesos o en dólares</span></span></a>
        <a href="/ayuda/"><span class="dot" style="background:var(--magenta)">${icons.help}</span><span><strong>Centro de ayuda</strong><span>Todos los procedimientos y herramientas</span></span></a>
      </div>
    </li>
    ${link('/contacto/', 'Contacto', 'contacto')}
  </ul>
  <div class="header__cta">
    <a class="btn btn--ghost btn--sm" href="${tools.schedule.url}">${icons.calendar} Agenda tu clase</a>
    <a class="btn btn--neon btn--sm" href="/contacto/#unete">Únete ahora</a>
  </div>
  <div class="nav__extra">
    <a href="${tools.campusAdults.url}">Campus adultos</a>
    <a href="${tools.campusKids.url}">Campus BeKids · BeTeens</a>
    <a href="/pagos/">Pagos</a>
    <a href="/ayuda/">Procedimientos</a>
  </div>
</nav>`;
};

export function head({ title, description, path, schema, private: isPrivate = false, css = [], js = [] }) {
  const fullTitle = path === '/' ? `${site.brand} | Cursos de inglés · Train. Connect. Belong.` : `${title} | ${site.brand}`;
  const url = site.url + path;
  // Páginas privadas: sin canonical ni Open Graph con la URL, fuera de buscadores y sin enviar la URL como Referer.
  const meta = isPrivate
    ? `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
<meta name="referrer" content="no-referrer">`
    : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${site.locale}">
<meta property="og:site_name" content="${site.brand}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">`;
  return `<!DOCTYPE html>
<html lang="es" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
${meta}
<meta name="theme-color" content="#1f0b45">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/assets/css/styles.css">
${css.map((c) => `<link rel="stylesheet" href="${c}">`).join('\n')}
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
<script defer src="/assets/js/main.js"></script>
${js.map((s) => `<script defer src="${s}"></script>`).join('\n')}
</head>
<body>
<a class="skip-link" href="#contenido">Saltar al contenido</a>`;
}

export function header(current) {
  return `
<div class="topbar">
  <div class="container">
    <span>Educación informal · ${site.yearsExperience} años enseñando inglés</span>
    <div class="topbar__links">
      <a href="${tools.campusAdults.url}">${icons.laptop} Campus adultos</a>
      <a href="${tools.campusKids.url}">${icons.star} Campus BeKids · BeTeens</a>
      <a href="/pagos/">${icons.card} Pagos</a>
      <a href="/ayuda/">${icons.help} Procedimientos</a>
    </div>
  </div>
</div>
<header class="header">
  <div class="container">
    <a class="brand" href="/" aria-label="${site.brand}, inicio">
      ${logo('brand__logo')}
      <span class="brand__text"><span class="brand__name">English Training Club</span><span class="brand__by">by ${site.parent}</span></span>
    </a>
    ${nav(current)}
    <div class="header__cta">
      <a class="btn btn--ghost btn--sm" href="${tools.schedule.url}">${icons.calendar} Agenda tu clase</a>
      <a class="btn btn--neon btn--sm" href="/contacto/#unete">Únete ahora</a>
    </div>
    <button class="menu-btn" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu">${icons.menu}</button>
  </div>
</header>
<main id="contenido">`;
}

export function footer() {
  const prog = programs.map((p) => `<li><a href="/${p.slug}/">${p.name}</a></li>`).join('');
  const soc = social.map((s) => `<a href="${s.url}" aria-label="${s.name}" rel="noopener" target="_blank">${icons[s.icon]}</a>`).join('');
  return `
</main>
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="brand" href="/">${logo('brand__logo')}<span class="brand__text"><span class="brand__name">English Training Club</span><span class="brand__by">by ${site.parent}</span></span></a>
        <p class="footer__tag">Train. Connect. <b>Belong.</b></p>
        <p>${site.claim}</p>
        <div class="social">${soc}</div>
      </div>
      <div>
        <h4>Programas</h4>
        <ul>${prog}<li><a href="/corporativo/">Empresas</a></li></ul>
      </div>
      <div>
        <h4>Estudiantes</h4>
        <ul>
          <li><a href="${tools.schedule.url}">Agenda tu clase</a></li>
          <li><a href="${tools.campusAdults.url}">${tools.campusAdults.label}</a></li>
          <li><a href="${tools.campusKids.url}">${tools.campusKids.label}</a></li>
          <li><a href="/pagos/">Pagos en línea</a></li>
          <li><a href="/manual-del-estudiante/">Manual del estudiante</a></li>
          <li><a href="/ayuda/">Centro de ayuda</a></li>
          <li><a href="/protocolo-pqrs/">PQRS</a></li>
        </ul>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul class="contact-list">
          <li>${icons.whatsapp}<span><strong>${contact.whatsappSales.role}</strong><a href="${wa()}">${contact.whatsappSales.label}</a></span></li>
          <li>${icons.whatsapp}<span><strong>${contact.whatsappSupport.role}</strong><a href="${wa('', contact.whatsappSupport.number)}">${contact.whatsappSupport.label}</a></span></li>
          <li>${icons.phone}<span><a href="tel:${contact.phone.tel}">${contact.phone.label}</a></span></li>
          <li>${icons.mail}<span><a href="mailto:${contact.emailSupport}">${contact.emailSupport}</a></span></li>
          <li>${icons.pin}<span><strong>${contact.headOffice.label}</strong>${contact.headOffice.address}<br>${contact.headOffice.city}</span></li>
        </ul>
        <div class="footer__map"><iframe class="map-embed" src="${contact.headOffice.map}" title="Mapa: ${contact.headOffice.label}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__legal">© <span data-year>2026</span> ${site.legalName} · ${site.usEntity}. ${site.brand} es una institución de educación informal (Decreto 1075 de 2015, art. 2.6.6.8); entrega constancia de asistencia, no títulos académicos.</p>
      <div class="footer__seals">
        <a href="https://sedeelectronica.sic.gov.co/" rel="noopener" target="_blank"><img src="/assets/img/logos/sic.webp" alt="Superintendencia de Industria y Comercio" loading="lazy"></a>
        <p style="margin:0"><a href="/politica-de-proteccion-de-datos/">Datos personales</a> · <a href="/tc-campanas-publicitarias/">Términos</a> · <a href="/protocolo-pqrs/">PQRS</a></p>
      </div>
    </div>
  </div>
</footer>
<a class="wa-float" href="${wa('Hola, quiero información sobre los cursos de Benglish Training Club.')}" aria-label="Escríbenos por WhatsApp" target="_blank" rel="noopener">${icons.whatsapp}</a>
</body>
</html>`;
}

// Formulario de inscripción / información (se envía a WhatsApp).
export function leadForm({ id = 'unete', title = '¡Únete al club!', text, preset = '', corporate = false, intro: customIntro = '' } = {}) {
  const intro = customIntro || (corporate ? 'Hola, quiero una propuesta de inglés corporativo.' : 'Hola, quiero información para unirme a Benglish Training Club.');
  const progOptions = programs
    .map((p) => `<option value="${p.name}"${p.name === preset ? ' selected' : ''}>${p.name} · ${p.audience}</option>`)
    .join('');
  const sedeOptions = [...new Set(sedesColombia.map((s) => `${s.city}${s.place && s.city === 'Bogotá' ? ` · ${s.place}` : ''}`))]
    .map((s) => `<option>${s}</option>`).join('');
  const fields = corporate
    ? `
    <div class="field"><label for="${id}-empresa">Empresa *</label><input id="${id}-empresa" name="empresa" required autocomplete="organization"></div>
    <div class="field"><label for="${id}-nombre">Nombre y cargo *</label><input id="${id}-nombre" name="nombre" required autocomplete="name"></div>
    <div class="field"><label for="${id}-telefono">Teléfono *</label><input id="${id}-telefono" name="telefono" type="tel" required autocomplete="tel"></div>
    <div class="field"><label for="${id}-email">Correo corporativo *</label><input id="${id}-email" name="email" type="email" required autocomplete="email"></div>
    <div class="field field--full"><label for="${id}-empleados">Personas a capacitar</label>
      <select id="${id}-empleados" name="empleados"><option value="">Selecciona</option><option>1 a 10</option><option>11 a 50</option><option>51 a 200</option><option>Más de 200</option></select></div>`
    : `
    <div class="field"><label for="${id}-nombre">Nombre *</label><input id="${id}-nombre" name="nombre" required autocomplete="name"></div>
    <div class="field"><label for="${id}-telefono">Celular *</label><input id="${id}-telefono" name="telefono" type="tel" required autocomplete="tel" placeholder="+57"></div>
    <div class="field field--full"><label for="${id}-email">Correo *</label><input id="${id}-email" name="email" type="email" required autocomplete="email"></div>
    <div class="field"><label for="${id}-programa">Programa</label>
      <select id="${id}-programa" name="programa"><option value="">Aún no sé, quiero asesoría</option>${progOptions}</select></div>
    <div class="field"><label for="${id}-sede">Sede o modalidad</label>
      <select id="${id}-sede" name="sede"><option value="">Selecciona</option><option>Virtual</option>${sedeOptions}<option>En el exterior</option></select></div>`;
  return `
<div class="form-card" id="${id}">
  <h2>${title}</h2>
  <p>${text || 'Déjanos tus datos y un asesor te escribe por WhatsApp con horarios, la sede más cercana y el valor de tu plan.'}</p>
  <form class="form" data-whatsapp="${contact.whatsappSales.number}" data-intro="${intro}" novalidate>
    ${fields}
    <div class="field field--full"><label for="${id}-mensaje">Mensaje</label><textarea id="${id}-mensaje" name="mensaje" placeholder="Cuéntanos qué necesitas"></textarea></div>
    <label class="field field--check field--full"><input type="checkbox" name="consentimiento" required> <span>Autorizo a ${site.legalName} a tratar mis datos según la <a href="/politica-de-proteccion-de-datos/">política de tratamiento de datos</a>. *</span></label>
    <p class="form__error" role="alert"></p>
    <button class="btn btn--neon" type="submit">${icons.whatsapp} Enviar por WhatsApp</button>
    <p class="form__note form__ok" hidden>¡Listo! Abrimos WhatsApp con tu mensaje. Si no se abrió, escríbenos al <a href="${wa()}">${contact.whatsappSales.label}</a>.</p>
  </form>
</div>`;
}

export const page = (meta, current, body) => head(meta) + header(current) + body + footer();
