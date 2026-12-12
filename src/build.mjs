// Genera el sitio estático en /public.  Uso:  npm run build
import { mkdirSync, writeFileSync as writeRaw } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  site, contact, social, tools, payments, programs, corporate,
  sedesColombia, sedesInternacionales, certifications, sponsors, testimonials,
  painPoints, membership, plans, abroad, allies,
} from './data.mjs';
import { legalPages, updated } from './legal.mjs';
import { icons, logo } from './icons.mjs';
import { page, wa, leadForm, accentVar } from './layout.mjs';
import { evaluation } from './data.mjs';
import { evaluationPage, evaluationSelector } from './evaluacion.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

// BASE_PATH permite publicar el sitio en una subcarpeta, p. ej. GitHub Pages en /BEnglishWeb.
// Sin BASE_PATH (hosting propio) las rutas quedan en la raíz, como siempre.
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
function rebase(html) {
  if (!BASE) return html;
  html = html
    .replace(/\b(href|src|action|poster)="\/(?!\/)/g, `$1="${BASE}/`)
    .replace(/url=\/(?!\/)/g, `url=${BASE}/`);
  // Copia de prueba: que Google no la indexe en lugar del dominio oficial.
  if (!html.includes('name="robots"')) html = html.replace('<head>', '<head><meta name="robots" content="noindex">');
  return html;
}
function writeFileSync(file, data) { writeRaw(file, String(file).endsWith('.html') ? rebase(data) : data); }
const written = [];
function out(path, html) {
  const file = path.endsWith('.html') || path.endsWith('.xml') || path.endsWith('.txt') || path.startsWith('.')
    ? join(root, path)
    : join(root, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  if (!path.includes('.')) written.push(path === '' ? '/' : `/${path}/`);
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: site.brand,
  alternateName: ['Benglish', 'B English America'],
  url: site.url,
  logo: `${site.url}/assets/img/favicon.svg`,
  description: site.description,
  parentOrganization: { '@type': 'Organization', name: site.legalName },
  email: contact.emailSupport,
  telephone: '+57 601 746 0092',
  address: { '@type': 'PostalAddress', streetAddress: contact.headOffice.address, addressLocality: 'Bogotá', addressCountry: 'CO' },
  sameAs: social.map((s) => s.url),
};

const arrow = icons.arrow;
const img = (path, alt = '', cls = '', eager = false) =>
  `<img src="/assets/img/${path}.webp" alt="${alt}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const mapFrame = (src, title, cls = '') =>
  `<iframe class="map-embed ${cls}" src="${src}" title="Mapa: ${title}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;

const programCard = (p) => `
<a class="program-card accent-${p.color} reveal" href="/${p.slug}/">
  <div class="program-card__media">
    ${p.photo ? img(`photos/${p.photo}`, '') : ''}
    ${p.logo ? img(`logos/${p.logo}`, p.name, 'program-card__logo') : `<span class="program-card__logo-text">${p.name}</span>`}
  </div>
  <div class="program-card__body">
    <span class="program-card__age">${p.audience}</span>
    <h3>${p.name}</h3>
    <p>${p.short}</p>
    <span class="program-card__more">Conoce el programa ${arrow}</span>
  </div>
</a>`;

// Banda animada con los logos de los programas
const logoMarquee = () => {
  const logos = [...programs.filter((p) => p.logo).map((p) => [p.logo, p.name]), ['becorp', 'BeCorp']];
  const row = logos.map(([l, n]) => `<a href="/${l === 'becorp' ? 'corporativo' : programs.find((p) => p.logo === l).slug}/">${img(`logos/${l}`, n)}</a>`).join('');
  return `<div class="marquee" aria-label="Nuestros programas"><div class="marquee__track">${row}${row.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"').replace(/<a /g, '<a tabindex="-1" ')}</div></div>`;
};

const sponsorsSection = (title = 'Patrocinadores oficiales del <em>deporte profesional</em>') => `
<section class="section section--dark sponsors" id="patrocinios">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">BeChamps · Patrocinios</span>
      <h2>${title}</h2>
      <p>Acompañamos a clubes del fútbol profesional colombiano dentro y fuera de la cancha. El inglés también se entrena.</p>
    </div>
    <div class="posters">
      ${sponsors.map((s) => `<figure class="poster reveal">${img(`sponsors/${s.img}`, `Pieza de apoyo a ${s.club}`)}<figcaption><strong>${s.club}</strong><span>${s.caption}</span></figcaption></figure>`).join('')}
    </div>
    <p style="margin-top:2rem"><a class="btn btn--neon" href="/bechamps/">Conoce BeChamps ${arrow}</a></p>
  </div>
</section>`;

const testimonialsSection = () => `
<section class="section section--white" id="testimonios">
  <div class="container">
    <div class="section__head section__head--center">
      <span class="eyebrow">Comunidad</span>
      <h2>Una comunidad que <em>sí habla inglés</em></h2>
      <p>Escucha a nuestros miembros contar su experiencia, aquí y en las sedes internacionales.</p>
    </div>
    <div class="grid grid--3">
      ${testimonials.map((t) => `
      <figure class="video-card reveal">
        <button class="video-card__play" data-yt="${t.id}" aria-label="Ver testimonio de ${t.name}">
          <img src="https://i.ytimg.com/vi/${t.id}/hqdefault.jpg" alt="" loading="lazy">
          <span class="video-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        </button>
        <figcaption><strong>${t.name}</strong><span>${t.program}</span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>`;

const sedeCard = (s, withMap = false) => `
<article class="sede${s.format ? ' sede--featured' : ''} reveal">
  ${s.img ? `<div class="sede__img">${img(`sedes/${s.img}`, `Sede ${s.city} ${s.place}`)}${s.format ? `<span class="sede__tag">Nuevo · ${s.format}</span>` : ''}</div>` : ''}
  <div class="sede__body">
    ${!s.img && s.format ? `<span class="sede__tag">Nuevo · ${s.format}</span>` : ''}
    <span class="sede__city">${s.city}</span>
    <span class="sede__place">${s.place}</span>
    ${s.address ? `<address>${icons.pin} ${s.address}</address>` : ''}
    ${s.note ? `<p class="sede__note">${s.note}</p>` : ''}
    ${withMap && s.map ? mapFrame(s.map, `${s.city} ${s.place}`) : ''}
    <div class="sede__actions">
      <a class="btn btn--wa btn--sm" href="${wa(`Hola, quiero información de la sede ${s.city} (${s.place}): horarios y programas.`)}" target="_blank" rel="noopener">${icons.whatsapp} Horarios</a>
      ${s.address ? `<a class="btn btn--outline btn--sm" href="${s.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.place} ${s.address} ${s.city}`)}`}" target="_blank" rel="noopener">${icons.pin} Cómo llegar</a>` : ''}
    </div>
  </div>
</article>`;

const methodSection = (title = '¿Cómo funciona el método?') => `
<section class="section section--dark" id="metodo">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">English Training</span>
      <h2>${title}</h2>
      <p>Aprendes inglés como aprendiste tu primer idioma: por exposición natural y práctica constante, no memorizando reglas. Antes de empezar identificamos tu estilo de aprendizaje (visual, auditivo o kinestésico) para guiarte mejor.</p>
    </div>
    <div class="steps">
      <div class="step reveal"><h3>Ver</h3><p>Contenido visual real que te pone en contexto: escenas, situaciones y personas reales.</p></div>
      <div class="step reveal"><h3>Escuchar</h3><p>Entrenas el oído con acentos nativos hasta que el inglés deja de sonar rápido.</p></div>
      <div class="step reveal"><h3>Repetir</h3><p>Hablas desde la primera clase. La repetición convierte lo que entiendes en lo que dices.</p></div>
    </div>
    <ul class="phases" aria-label="Fases del programa">
      <li>Ice Breaker</li><li>Basic</li><li>Intermediate</li><li>Advanced</li>
    </ul>
    <ul class="skills" aria-label="Habilidades">
      <li>${icons.ear} Escuchar</li><li>${icons.mic} Hablar</li><li>${icons.book} Leer</li><li>${icons.pen} Escribir</li><li>${icons.cap} Gramática en contexto</li>
    </ul>
  </div>
</section>`;

const ctaBand = (title = '¿Listo para ser parte del club?', text = 'Agenda una asesoría: evaluamos tu nivel, te mostramos la sede y te ayudamos a elegir el plan ideal.') => `
<section class="section">
  <div class="container">
    <div class="cta-band reveal">
      <div><span class="eyebrow">Únete ahora</span><h2>${title}</h2><p>${text}</p></div>
      <div class="cta-band__actions">
        <a class="btn btn--neon" href="/contacto/#unete">Quiero unirme</a>
        <a class="btn btn--ghost" href="${wa('Hola, quiero agendar una asesoría y evaluar mi nivel de inglés.')}" target="_blank" rel="noopener">${icons.whatsapp} Escribir por WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;

// ---------------------------------------------------------------- INICIO
function home() {
  const pillars = [
    ['cap', 'English Training', 'Clases presenciales y virtuales con docentes, una ruta clara de niveles y seguimiento semanal.'],
    ['users', 'Community', 'Practicas con otros miembros en clubes de conversación y actividades en inglés.'],
    ['gift', 'Member Benefits', 'Beneficios para miembros activos: campañas, referidos y prioridad en cursos vacacionales.'],
    ['calendar', 'Events & Experience', 'Eventos temáticos, campamentos deportivos y experiencias para usar el inglés de verdad.'],
  ];
  const sedesPreview = sedesColombia.filter((s) => s.img).slice(0, 4).map((s) => sedeCard(s)).join('');

  const body = `
<section class="hero">
  <div class="container">
    <div class="sign" role="img" aria-label="Benglish Training Club. Train. Connect. Belong.">
      <span class="neon-bars" aria-hidden="true"><i></i><i></i></span>
      <div class="sign__brand">${logo()}<span class="sign__name">English Training Club</span></div>
      <span class="sign__divider" aria-hidden="true"></span>
      <span class="sign__tag">Train. Connect. <b>Belong.</b></span>
      <span class="neon-bars" aria-hidden="true"><i></i><i></i></span>
    </div>
    <div class="hero__grid">
      <div>
        <span class="eyebrow">Membresía de inglés · est. ${site.founded}</span>
        <h1>Entrena tu inglés <em>como entrenas en un club.</em></h1>
        <p class="hero__lead">Master Class en vivo con profesores nativos, horarios a tu medida y una comunidad que te impulsa a hablar.</p>
        <div class="hero__actions">
          <a class="btn btn--neon" href="#planes">Elige tu plan ${arrow}</a>
          <a class="btn btn--ghost" href="${wa('Hola, quiero agendar mi primera Master Class.')}" target="_blank" rel="noopener">${icons.whatsapp} Agenda tu Master Class</a>
        </div>
        <ul class="stats">
          <li><strong>+${site.yearsExperience}</strong><span>años de experiencia</span></li>
          <li><strong>+${site.students}</strong><span>estudiantes</span></li>
          <li><strong>2</strong><span>países: Colombia y EE. UU.</span></li>
          <li><strong>MCER</strong><span>Marco Común Europeo</span></li>
        </ul>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <span class="hero-visual__ring"></span>
        <span class="hero-visual__glow"></span>
        ${img('photos/estudiantes', '', 'hero-visual__photo', true)}
        <span class="float-chip float-chip--a">${icons.mic}<span><b>2 Master Class</b> semanales con nativos</span></span>
        <span class="float-chip float-chip--b">${icons.flame}<span><b>Racha semanal</b> entrena con constancia</span></span>
        <span class="float-chip float-chip--c">${icons.laptop}<span><b>Campus 24/7</b> todo el año</span></span>
      </div>
    </div>
  </div>
  <svg class="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40c240 40 480 40 720 20s480-60 720-20v40H0z" fill="#ffffff"/></svg>
</section>

<section class="section section--white" id="te-suena">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">¿Te suena familiar?</span>
      <h2>Estudiaste inglés por años… <em>y aún te cuesta hablarlo</em></h2>
    </div>
    <div class="grid grid--3 pains">
      ${painPoints.map(([k, t, d]) => `<div class="pain reveal"><span>${k}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--lilac" id="club">
  <div class="container club">
    <aside class="panel reveal" aria-label="Lo que incluye ser miembro">
      <p class="panel__title">More than English.<em><span style="color:var(--neon)">You’re a Member.</span></em></p>
      <ul>
        <li>${icons.cap}<span>English Training<small>Clases, niveles y seguimiento</small></span></li>
        <li>${icons.users}<span>Community<small>Practica con otros miembros</small></span></li>
        <li>${icons.gift}<span>Member Benefits<small>Beneficios para miembros activos</small></span></li>
        <li>${icons.calendar}<span>Events &amp; Experience<small>Eventos y campamentos</small></span></li>
      </ul>
      <a class="panel__join" href="#unete">${icons.qr} Únete ahora ${icons.arrow}</a>
      <p class="panel__kids">Moomin club <span>for kids</span></p>
    </aside>
    <div>
      <div class="section__head">
        <span class="eyebrow">La respuesta</span>
        <h2>Un club para entrenar tu inglés, <em>no un curso más</em></h2>
        <p class="lead-big">Como en un gimnasio, <strong>entrenas tu inglés</strong> con constancia, a tu ritmo y con acompañamiento real.</p>
      </div>
      <ul class="answer">
        <li>${icons.calendar}<span><strong>Membresía.</strong> Programas tus clases según tu disponibilidad.</span></li>
        <li>${icons.mic}<span><strong>Master Class con profesores nativos.</strong> Conversación real cada semana, no solo teoría.</span></li>
        <li>${icons.flame}<span><strong>Constancia que se nota.</strong> Tu racha semanal te mantiene en movimiento.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--white" id="membresia">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">Tu membresía incluye</span>
      <h2>Todo lo que necesitas para <em>hablar con confianza</em></h2>
    </div>
    <div class="grid grid--3">
      ${membership.map(([ic, t, d]) => `<div class="card feature reveal"><div class="card__icon">${icons[ic]}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--navy" id="planes">
  <div class="container">
    <div class="section__head section__head--center">
      <span class="eyebrow">Elige tu plan</span>
      <h2>Tres formas de <em>ser socio</em></h2>
      <p>Todos los planes incluyen Master Class con profesores nativos, clases diarias y campus 24/7.</p>
    </div>
    <div class="plans">
      ${plans.map((pl) => `
      <article class="plan${pl.featured ? ' plan--featured' : ''} reveal">
        ${pl.featured ? '<span class="plan__badge">Más elegido</span>' : ''}
        <span class="plan__kicker">Plan</span>
        <h3>${pl.name}</h3>
        <p class="plan__mode">${pl.mode}</p>
        <ul>${pl.items.map((i) => `<li>${icons.check}<span>${i}</span></li>`).join('')}</ul>
        <a class="btn ${pl.featured ? 'btn--light' : 'btn--ghost'}" href="${wa(`Hola, quiero información del plan ${pl.name} de Benglish Training Club.`)}" target="_blank" rel="noopener">Quiero el plan ${pl.name}</a>
      </article>`).join('')}
    </div>
    <p class="plans__note">¿Tu empresa es aliada de Benglish? <a href="/aliados/">Pregunta por tus beneficios exclusivos</a>.</p>
  </div>
</section>

${logoMarquee()}

<section class="section" id="programas">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">Programas</span>
      <h2>Un programa para cada etapa</h2>
      <p>Desde los 3 años hasta adultos mayores, deportistas y empresas. Todos con la misma metodología y el mismo acompañamiento.</p>
    </div>
    <div class="grid grid--4">
      ${programs.map(programCard).join('')}
      <a class="program-card reveal" style="--accent:var(--violet)" href="/corporativo/">
        <div class="program-card__media">${img(`photos/${corporate.photo}`, '')}${img(`logos/${corporate.logo}`, 'BeCorp', 'program-card__logo')}</div>
        <div class="program-card__body">
          <span class="program-card__age">Empresas</span>
          <h3>Corporativo</h3><p>Inglés a la medida de tu organización, presencial, virtual o en inmersión.</p>
          <span class="program-card__more">Solicitar propuesta ${arrow}</span>
        </div>
      </a>
    </div>
  </div>
</section>

${methodSection()}

${sponsorsSection()}

${testimonialsSection()}

<section class="section section--white" id="singit">
  <div class="container split">
    <div class="singit-visual reveal">
      <div class="screen"><div class="screen__inner"><div><div class="screen__logo">${icons.wave} Singit<sup style="font-size:.4em">®</sup></div><div class="screen__sub">Digital English Lab</div></div></div></div>
      ${img('photos/beteens-canta', 'Estudiante cantando en inglés', 'singit-visual__photo')}
    </div>
    <div class="reveal">
      <span class="eyebrow">Singit Digital English Lab</span>
      <h2>Aprende inglés con la música que ya te gusta</h2>
      <p>Nuestras sedes cuentan con un laboratorio digital donde practicas pronunciación, comprensión y vocabulario con canciones reales.</p>
      <ul class="checklist">
        <li>${icons.check}<span>Entiendes letras, expresiones y frases reales del inglés.</span></li>
        <li>${icons.check}<span>Mejoras tu pronunciación cantando y repitiendo.</span></li>
        <li>${icons.check}<span>Sigues practicando desde la app, en casa.</span></li>
      </ul>
      <a class="btn btn--outline" href="/beteens/">Ver BeTeens</a>
    </div>
  </div>
</section>

<section class="section section--lilac" id="autogestion">
  <div class="container split split--reverse">
    <div class="reveal">
      <span class="neon-chip">${icons.touch} Autogestión</span>
      <h2>Tu curso, a tu manera</h2>
      <p>Agenda, consulta y gestiona tu curso sin hacer filas: desde el portal <strong>Agenda tu clase</strong>, el campus virtual o los puntos de autogestión de las sedes Training Club.</p>
      <a class="btn btn--neon" href="${tools.schedule.url}">${icons.calendar} Agenda tu clase</a>
    </div>
    <div class="kiosk reveal">
      <div class="kiosk__item">${icons.calendar}<strong>Agenda y cancela</strong><span>Tus clases de 50 minutos en el horario que prefieras.</span></div>
      <div class="kiosk__item">${icons.award}<strong>Consulta tu avance</strong><span>Unidades, evaluaciones y nivel actual.</span></div>
      <div class="kiosk__item">${icons.clock}<strong>Congela tu curso</strong><span>Pausa hasta 45 días sin perder tu tiempo.</span></div>
      <div class="kiosk__item">${icons.card}<strong>Paga en línea</strong><span>Medios de pago claros, en pesos o dólares.</span></div>
    </div>
  </div>
</section>

<section class="section section--white" id="certificaciones">
  <div class="container">
    <div class="section__head section__head--center">
      <span class="badge-official">${icons.award} Official Test Center</span>
      <h2>Certifica tu inglés internacionalmente</h2>
      <p>Somos centro oficial de exámenes. Presenta tu prueba en nuestras sedes y obtén un certificado reconocido por universidades y empresas.</p>
    </div>
    <div class="grid grid--4">
      ${certifications.map((c) => `<div class="card cert reveal"><strong>${c.name}</strong><span>${c.by}</span>${c.age ? `<small>${c.age}</small>` : ''}</div>`).join('')}
    </div>
    <p style="text-align:center;margin-top:2rem"><a class="btn btn--outline" href="${wa('Hola, quiero información para presentar un examen de certificación internacional.')}" target="_blank" rel="noopener">Quiero certificarme</a></p>
  </div>
</section>

<section class="section section--gradient" id="exterior">
  <div class="container split">
    <div>
      <span class="eyebrow">Lleva tu inglés más lejos</span>
      <h2>Vive el inglés en el exterior</h2>
      <p>Con nuestra red de instituciones aliadas, puedes complementar tu membresía con una experiencia de inmersión total en países de habla inglesa.</p>
      <div class="hero__actions"><a class="btn btn--light" href="/beimmersion/">Conoce BeImmersion ${arrow}</a><a class="btn btn--ghost" href="/sedes-internacionales/">Ver sedes</a></div>
    </div>
    <ul class="countries">${abroad.map((c) => `<li>${c}</li>`).join('')}</ul>
  </div>
</section>

<section class="section" id="sedes">
  <div class="container">
    <div class="section__head">
      <span class="eyebrow">Sedes</span>
      <h2>Encuéntranos en Colombia y en el mundo</h2>
      <p>${sedesColombia.length} sedes en Colombia y ${sedesInternacionales.length} sedes internacionales en Estados Unidos, Canadá, Reino Unido, Malta y Australia.</p>
    </div>
    <div class="grid grid--sedes">${sedesPreview}</div>
    <p style="margin-top:2rem;display:flex;gap:.75rem;flex-wrap:wrap">
      <a class="btn btn--outline" href="/sedes-colombia/">Todas las sedes en Colombia</a>
      <a class="btn btn--outline" href="/sedes-internacionales/">Sedes internacionales</a>
    </p>
  </div>
</section>

<section class="section section--dark">
  <div class="container split">
    <div>
      <span class="eyebrow">Únete ahora</span>
      <h2>Empieza hoy tu membresía</h2>
      <p>Te ayudamos a elegir el programa, evaluamos tu nivel y te contamos los horarios disponibles en tu sede o en modalidad virtual.</p>
      <ul class="checklist">
        <li>${icons.check}<span>Asesoría personalizada para elegir tu plan.</span></li>
        <li>${icons.check}<span>Te respondemos directamente por WhatsApp.</span></li>
        <li>${icons.check}<span>Planes para ti, tus hijos o tu empresa.</span></li>
      </ul>
    </div>
    ${leadForm()}
  </div>
</section>`;
  out('', page({ title: 'Inicio', description: site.description, path: '/', schema: orgSchema }, 'home', body));
}

// ---------------------------------------------------------------- PROGRAMAS
function programPage(p) {
  const accent = `var(${accentVar[p.color]})`;
  const modeLabel = { presencial: [icons.pin, 'Presencial en sede'], virtual: [icons.laptop, 'Virtual en vivo'], exterior: [icons.plane, 'En el exterior'] };
  const others = programs.filter((o) => o.slug !== p.slug).slice(0, 4);
  let extra = '';
  if (p.slug === 'bekids') {
    extra = `
<section class="section section--dark">
  <div class="container split">
    <div><span class="eyebrow">Moomin club for kids</span><h2>Metodología finlandesa, reconocida internacionalmente</h2>
      <p>BeKids trabaja con la metodología de Moomin Language School, desarrollada en Finlandia, uno de los países con mejores resultados educativos del mundo. Los niños aprenden a través del juego, las historias y la música.</p>
      <ul class="checklist"><li>${icons.check}<span>Aprendizaje por juego, sin presión de notas.</span></li><li>${icons.check}<span>Cursos vacacionales y eventos del Moomin Club.</span></li><li>${icons.check}<span>Plataforma para practicar en casa con la familia.</span></li></ul></div>
    <div class="photo-stack">${img('photos/moomin-nina', 'Niña aprendiendo con Moomin', 'photo-stack__a')}${img('photos/moomin-metodo', 'Clase con metodología Moomin', 'photo-stack__b')}</div>
  </div>
  <div class="container"><div class="endorse reveal"><span>Respaldado por organizaciones internacionales</span>${img('logos/respaldo-moomin', 'Organizaciones que respaldan la metodología Moomin')}</div></div>
</section>`;
  }
  if (p.slug === 'beteens') {
    extra = `
<section class="section section--white">
  <div class="container split">
    <div class="singit-visual"><div class="screen"><div class="screen__inner"><div><div class="screen__logo">${icons.wave} Singit<sup style="font-size:.4em">®</sup></div><div class="screen__sub">Digital English Lab</div></div></div></div>${img('photos/beteens-canta', 'Joven cantando en inglés', 'singit-visual__photo')}</div>
    <div><span class="eyebrow">Singit</span><h2>Su música favorita, ahora en inglés</h2><p>Con Singit los jóvenes aprenden con canciones reales: entienden las letras, mejoran la pronunciación y practican desde la app todos los días.</p></div>
  </div>
</section>`;
  }
  if (p.slug === 'bechamps') {
    extra = `
<section class="section section--dark">
  <div class="container split">
    <div><span class="eyebrow">BeChamps Experience</span><h2>Campamentos con clubes internacionales</h2><p>Entrenamientos intensivos con entrenadores oficiales de clubes profesionales, evaluación técnica individual e inglés aplicado al deporte.</p>
      <a class="btn btn--neon" href="/bechamps-experience/">Conocer BeChamps Experience ${arrow}</a></div>
    <div class="photo-stack">${img('photos/bechamps-camp-2', 'Jugador en el campamento BeChamps', 'photo-stack__a')}${img('photos/bechamps-camp-1', 'Entrenamiento BeChamps Experience', 'photo-stack__b')}</div>
  </div>
</section>
${sponsorsSection('Somos patrocinadores oficiales del <em>deporte profesional</em>')}`;
  }
  if (p.slug === 'beimmersion') {
    extra = `
<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Destinos</span><h2>¿A dónde quieres ir?</h2></div>
    <div class="grid grid--3">
      ${[...new Set(sedesInternacionales.map((s) => s.country))].map((c) => {
        const list = sedesInternacionales.filter((s) => s.country === c);
        return `<article class="sede reveal"><div class="sede__img">${img(`intl/${list[0].img}`, c)}</div><div class="sede__body"><span class="sede__city">${list[0].flag} ${c}</span><span class="sede__place">${[...new Set(list.map((s) => s.city))].join(' · ')}</span></div></article>`;
      }).join('')}
    </div>
    <p style="margin-top:2rem"><a class="btn btn--outline" href="/sedes-internacionales/">Ver direcciones de las sedes</a></p>
  </div>
</section>`;
  }

  const body = `
<section class="page-hero" style="--accent:${accent}">
  <div class="container page-hero__grid">
    <div>
      <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/#programas">Programas</a> / ${p.name}</nav>
      <span class="page-hero__meta"><i></i>${p.name} · ${p.audience}</span>
      <h1>${p.heroTitle}</h1>
      <p class="page-hero__lead">${p.heroText}</p>
      <div class="hero__actions">
        <a class="btn btn--neon" href="#unete">Quiero inscribirme ${arrow}</a>
        <a class="btn btn--ghost" href="${wa(`Hola, quiero información sobre ${p.name}.`)}" target="_blank" rel="noopener">${icons.whatsapp} Hablar con un asesor</a>
      </div>
    </div>
    <div class="hero-visual hero-visual--page" aria-hidden="true">
      <span class="hero-visual__ring"></span><span class="hero-visual__glow"></span>
      ${img(`photos/${p.photo}`, '', `hero-visual__photo${p.photoBox ? ' hero-visual__photo--box' : ''}`, true)}
      ${p.logo ? `<span class="float-chip float-chip--logo">${img(`logos/${p.logo}`, '')}</span>` : ''}
      <span class="float-chip float-chip--a">${icons[p.icon]}<span><b>${p.details[0][0]}</b> ${p.details[0][1]}</span></span>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">¿Es para ti?</span><h2>Este programa es para ti si…</h2></div>
    <div class="grid grid--3">
      ${p.forWho.map(([t, d]) => `<div class="card reveal" style="border-top:4px solid ${accent}"><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section" style="--accent:${accent}">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Resultados</span>
      <h2>Lo que vas a lograr</h2>
      <ul class="checklist">${p.outcomes.map((o) => `<li>${icons.check}<span>${o}</span></li>`).join('')}</ul>
      <p><strong>Modalidad:</strong></p>
      <p>${p.modes.map((m) => `<span class="mode-pill">${modeLabel[m][0]} ${modeLabel[m][1]}</span>`).join('')}</p>
    </div>
    <div class="reveal">
      ${p.photo2 ? `<div class="framed-photo">${img(`photos/${p.photo2}`, `Estudiante de ${p.name}`)}</div>` : ''}
      <div class="details details--over${p.photo2 ? '' : ' details--flat'}" style="grid-template-columns:1fr 1fr">${p.details.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
    </div>
  </div>
</section>

${extra}
${p.slug === 'beimmersion' ? '' : methodSection('Así aprendes en ' + p.name)}

<section class="section section--white">
  <div class="container split">
    <div>
      <span class="eyebrow">Inscripción</span>
      <h2>Reserva tu cupo en ${p.name}</h2>
      <p>Un asesor te contactará para evaluar el nivel, mostrarte horarios y explicarte el valor del plan.</p>
      ${p.modes.includes('presencial') ? `<p><strong>Sedes presenciales:</strong> ${sedesColombia.map((s) => `${s.city} (${s.place})`).join(', ')}. <a href="/sedes-colombia/">Ver direcciones y mapas</a>.</p>` : ''}
    </div>
    ${leadForm({ title: `Quiero unirme a ${p.name}`, preset: p.name })}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Otros programas</span><h2>Conoce más programas</h2></div>
    <div class="grid grid--4">${others.map(programCard).join('')}</div>
  </div>
</section>`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Course', name: `${p.name} – ${site.brand}`,
    description: p.heroText, provider: { '@type': 'Organization', name: site.brand, sameAs: site.url },
    inLanguage: 'en', audience: { '@type': 'Audience', audienceType: p.audience },
  };
  out(p.slug, page({ title: `${p.name}: ${p.short.replace(/\.$/, '')}`, description: `${p.name} (${p.audience}). ${p.short}`, path: `/${p.slug}/`, schema }, 'program', body));
}

function bechampsExperience() {
  const body = `
<section class="page-hero" style="--accent:var(--c-green)">
  <div class="container page-hero__grid">
    <div>
      <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/bechamps/">BeChamps</a> / Experience</nav>
      <span class="page-hero__meta"><i></i>BeChamps Experience · Edición Colombia</span>
      <h1>Campamento <em>Estudiantes de La Plata</em></h1>
      <p class="page-hero__lead">Cuatro días intensivos en Bogotá con entrenadores oficiales del club argentino: técnica, táctica e inglés aplicado al deporte.</p>
      <div class="hero__actions">
        <a class="btn btn--neon" href="${wa('Hola, quiero información sobre la próxima edición del campamento BeChamps Experience.')}" target="_blank" rel="noopener">${icons.whatsapp} Reservar cupo</a>
        <a class="btn btn--ghost" href="/bechamps/">Ver programa BeChamps</a>
      </div>
    </div>
    <div class="photo-stack photo-stack--hero">${img('photos/bechamps-camp-2', 'Jugador en el campamento', 'photo-stack__a', true)}${img('photos/bechamps-camp-1', 'Entrenamiento del campamento', 'photo-stack__b')}</div>
  </div>
</section>
<section class="section section--white">
  <div class="container split">
    <aside class="panel" aria-label="Lo que incluye">
      <p class="panel__title">Cupos<em><span style="color:var(--neon)">limitados</span></em></p>
      <ul>
        <li>${icons.calendar}<span>4 días intensivos<small>En Bogotá</small></span></li>
        <li>${icons.users}<span>3 entrenadores oficiales<small>Del club Estudiantes de La Plata</small></span></li>
        <li>${icons.award}<span>Evaluación técnica individual<small>Informe para cada jugador</small></span></li>
        <li>${icons.trophy}<span>Metodología oficial<small>Formación de clubes argentinos</small></span></li>
      </ul>
    </aside>
    <div>
      <span class="eyebrow">Próxima edición</span><h2>Fechas, valor e inscripciones</h2>
      <p>Las fechas y el valor de cada edición se confirman con anticipación. Escríbenos para recibir la información de la próxima convocatoria y asegurar tu cupo.</p>
      <a class="btn btn--neon" href="${wa('Hola, quiero las fechas y el valor del próximo campamento BeChamps Experience.')}" target="_blank" rel="noopener">${icons.whatsapp} Quiero la información</a>
    </div>
  </div>
</section>
${sponsorsSection()}
${ctaBand('Entrena tu inglés como entrenas tu deporte', 'Combina el campamento con el programa BeChamps y prepárate para becas, contratos y escenarios internacionales.')}`;
  out('bechamps-experience', page({ title: 'BeChamps Experience: campamento Estudiantes de La Plata', description: 'Campamento de fútbol de 4 días en Bogotá con entrenadores oficiales de Estudiantes de La Plata e inglés aplicado al deporte.', path: '/bechamps-experience/' }, 'program', body));
}

function corporativo() {
  const c = corporate;
  const body = `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Empresas</nav>
      <span class="page-hero__meta"><i></i>Be English for Business</span>
      <h1>${c.heroTitle}</h1>
      <p class="page-hero__lead">${c.heroText}</p>
      <div class="hero__actions"><a class="btn btn--neon" href="#propuesta">Solicitar propuesta ${arrow}</a>
        <a class="btn btn--ghost" href="${wa('Hola, quiero una propuesta de inglés corporativo para mi empresa.')}" target="_blank" rel="noopener">${icons.whatsapp} Hablar con un asesor</a></div>
    </div>
    <div class="hero-visual hero-visual--page" aria-hidden="true">
      <span class="hero-visual__ring"></span><span class="hero-visual__glow"></span>
      ${img(`photos/${c.photo}`, '', 'hero-visual__photo', true)}
      <span class="float-chip float-chip--logo">${img(`logos/${c.logo}`, '')}</span>
      <span class="float-chip float-chip--a">${icons.building}<span><b>${site.yearsExperience} años</b> formando equipos</span></span>
    </div>
  </div>
</section>
<section class="section section--white">
  <div class="container split">
    <div class="framed-photo">${img(`photos/${c.photo2}`, 'Equipo de trabajo en clase de inglés corporativo')}</div>
    <div><span class="eyebrow">Para quién</span><h2>Programas para <em>organizaciones</em></h2>
      <ul class="checklist">${c.audiences.map((a) => `<li>${icons.check}<span>${a}</span></li>`).join('')}</ul></div>
  </div>
</section>
<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Modalidades</span><h2>Se adapta a la operación de tu empresa</h2></div>
    <div class="grid grid--4">${c.modes.map(([t, d], i) => `<div class="card reveal"><div class="card__icon">${icons[['building', 'laptop', 'repeat', 'plane'][i]]}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Cómo trabajamos</span><h2>De la evaluación a los resultados</h2></div>
    <div class="grid grid--4">
      ${[['Diagnóstico', 'Evaluamos el nivel de cada colaborador y los objetivos del área.'], ['Plan a la medida', 'Grupos por nivel, horarios y contenidos según los cargos.'], ['Formación', 'Clases con docentes, campus 24/7 y seguimiento semanal.'], ['Reportes', 'Informes de asistencia y avance para talento humano.']].map(([t, d], i) => `<div class="card reveal"><strong style="font-size:2rem;color:var(--magenta)">0${i + 1}</strong><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Cursos con propósitos específicos</span><h2>Inglés para <em>tu sector</em></h2>
      <p>Programas in house y cursos diseñados para el día a día de tu equipo.</p></div>
    <div class="grid grid--4">${allies.inHouse.map((c, i) => `<div class="card reveal"><div class="card__icon">${icons[['building', 'chat', 'shield', 'plane'][i]]}</div><h3>${c}</h3></div>`).join('')}</div>
    <div class="ally-teaser reveal">
      <div><strong>¿Prefieres un beneficio sin costo para tu gente?</strong><span>Con el Programa de Aliados tus colaboradores tienen 10% en la inscripción y US$100 en cursos en el exterior.</span></div>
      <a class="btn btn--neon" href="/aliados/">Conoce el Programa de Aliados ${arrow}</a>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="container split">
    <div><span class="eyebrow">Propuesta</span><h2>Solicita una cotización</h2><p>Cuéntanos cuántas personas quieres capacitar y en qué modalidad. Te enviamos una propuesta a la medida.</p>
      <ul class="checklist"><li>${icons.check}<span>Certificación internacional opcional para los colaboradores.</span></li><li>${icons.check}<span>Programas de inmersión en el exterior para equipos.</span></li></ul></div>
    ${leadForm({ id: 'propuesta', title: 'Solicitar propuesta', text: 'Un asesor corporativo te contactará para entender tus necesidades.', corporate: true })}
  </div>
</section>`;
  out('corporativo', page({ title: 'Inglés corporativo para empresas', description: 'Programas de inglés corporativo presenciales, virtuales, mixtos y de inmersión para empresas, entidades públicas, fondos y universidades.', path: '/corporativo/' }, 'corporativo', body));
}

// ---------------------------------------------------------------- ALIADOS
function aliados() {
  const a = allies;
  const body = `
<section class="page-hero page-hero--navy">
  <div class="container page-hero__grid">
    <div>
      <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/corporativo/">Empresas</a> / Programa de Aliados</nav>
      <span class="pill-gradient">Programa de Aliados BENGLISH</span>
      <h1>Tu gente habla inglés. <em>Tu marca gana.</em></h1>
      <p class="page-hero__lead"><strong>BENGLISH Training Club: el beneficio que tu comunidad sí va a usar.</strong> 10% en la inscripción, US$100 de descuento en cursos en el exterior y acceso a una red de aliados para hacer negocios.</p>
      <div class="hero__actions">
        <a class="btn btn--neon" href="#convenio">Quiero ser aliado ${arrow}</a>
        <a class="btn btn--ghost" href="${wa('Hola, quiero agendar 20 minutos para conocer el Programa de Aliados de Benglish.')}" target="_blank" rel="noopener">${icons.whatsapp} Agendar 20 minutos</a>
      </div>
    </div>
    <div class="perks perks--hero">
      ${a.perks.map(([big, t, d]) => `<div class="perk"><strong>${big}</strong><span>${t}</span></div>`).join('')}
      <span class="chevrons-deco" aria-hidden="true">${icons.chevrons}${icons.chevrons}</span>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Por qué ser aliado</span><h2>Una alianza donde gana tu organización, <em>tu gente y tu marca</em></h2></div>
    <div class="grid grid--3 pains">${a.why.map(([k, t, d]) => `<div class="pain reveal"><span>${k}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section section--navy">
  <div class="container">
    <div class="section__head"><span class="eyebrow">El nuevo Benglish</span><h2>Ya no es un curso. <em>Es un club de entrenamiento de idiomas.</em></h2>
      <p>Como en un gimnasio, el socio entrena su inglés con constancia, a su ritmo y con acompañamiento real. Planes CLUB, PLUS y ELITE con Master Class en vivo con nativos, clases diarias y campus 24/7.</p></div>
    <div class="plans">
      ${plans.map((pl) => `<article class="plan${pl.featured ? ' plan--featured' : ''} reveal"><span class="plan__kicker">Plan</span><h3>${pl.name}</h3><p class="plan__mode">${pl.mode}</p><ul>${pl.items.slice(0, 3).map((i) => `<li>${icons.check}<span>${i}</span></li>`).join('')}</ul></article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--gradient">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Beneficios exclusivos para aliados</span><h2>Condiciones que solo tiene tu comunidad</h2></div>
    <div class="grid grid--2">${a.perks.map(([big, t, d]) => `<div class="perk perk--big reveal"><strong>${big}</strong><span>${t}</span><p>${d}</p></div>`).join('')}</div>
    <p class="fineprint">Descuentos sobre tarifas vigentes. Condiciones sujetas al convenio firmado con cada aliado.</p>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Red de Aliados BENGLISH</span><h2>Más que un convenio: <em>una comunidad para hacer negocios</em></h2></div>
    <div class="grid grid--4">${a.network.map(([ic, t, d]) => `<div class="card feature reveal"><div class="card__icon">${icons[ic]}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Cómo funciona</span><h2>Activar la alianza toma <em>cuatro pasos</em></h2></div>
    <ol class="timeline">${a.steps.map(([t, d]) => `<li class="reveal"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
    <p class="fineprint fineprint--dark">También ofrecemos programas in house y cursos con propósitos específicos: ${a.inHouse.join(', ').replace(/, ([^,]*)$/, ' y $1')}. <a href="/corporativo/">Ver inglés corporativo</a>.</p>
  </div>
</section>

<section class="section section--dark" id="convenio">
  <div class="container split">
    <div><span class="eyebrow">Siguiente paso</span><h2>Hagamos que tu comunidad hable inglés <em>a otro nivel</em></h2>
      <p>Agendemos 20 minutos para definir el convenio y lanzar el beneficio a tu gente este mismo mes.</p>
      <ul class="checklist"><li>${icons.check}<span>Sin costo para la organización aliada.</span></li><li>${icons.check}<span>Piezas de comunicación y código de aliado listos para tus canales.</span></li></ul></div>
    ${leadForm({ id: 'aliado', title: 'Quiero ser aliado', text: 'Déjanos tus datos y agendamos una reunión de 20 minutos.', corporate: true, intro: 'Hola, queremos ser aliados de Benglish Training Club.' })}
  </div>
</section>`;
  out('aliados', page({ title: 'Programa de Aliados: tu gente habla inglés, tu marca gana', description: 'Convenio sin costo para empresas: 10% en la inscripción a la membresía Benglish Training Club, US$100 de descuento en cursos en el exterior y red de networking.', path: '/aliados/' }, 'corporativo', body));
}

// ---------------------------------------------------------------- SEDES
function sedes() {
  const col = sedesColombia.map((s) => sedeCard(s, true)).join('');
  out('sedes-colombia', page({ title: 'Sedes en Colombia', description: `Sedes presenciales de ${site.brand} en Bogotá, Madrid, Mosquera, Fusagasugá, Duitama y Medellín.`, path: '/sedes-colombia/' }, 'sedes', `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Sedes en Colombia</nav>
  <h1>Sedes en <em>Colombia</em></h1>
  <p class="page-hero__lead">${sedesColombia.length} sedes presenciales con clases para niños, jóvenes y adultos. Todas son sedes Benglish Training Club: entrenas tu inglés y haces parte de la comunidad del club.</p>
</div></section>
<section class="section"><div class="container"><div class="grid grid--sedes">${col}</div>
  <p style="margin-top:2rem">¿No hay sede en tu ciudad? Estudia con <a href="/bevirtual/">BeVirtual</a>, 100 % online.</p></div></section>
${ctaBand()}`));

  const countries = [...new Set(sedesInternacionales.map((s) => s.country))];
  const intl = countries.map((c) => {
    const list = sedesInternacionales.filter((s) => s.country === c);
    return `<h2 class="country-title"><span class="sede__flag">${list[0].flag}</span> ${c}</h2>
    <div class="grid grid--sedes">${list.map((s) => `
      <article class="sede reveal">
        <div class="sede__img">${img(`intl/${s.img}`, `Sede ${s.city}`)}</div>
        <div class="sede__body">
          <span class="sede__city">${s.city}</span>
          ${s.school ? `<span class="sede__place">${s.school}</span>` : ''}
          <address>${icons.pin} ${s.address}</address>
          ${mapFrame(s.map, s.city)}
        </div>
      </article>`).join('')}</div>`;
  }).join('');
  out('sedes-internacionales', page({ title: 'Sedes internacionales', description: 'Estudia inglés en el exterior: sedes en Estados Unidos (Orlando, Denver, Chicago), Canadá (Vancouver, Toronto), Londres, Malta y Sídney.', path: '/sedes-internacionales/' }, 'sedes', `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Sedes internacionales</nav>
  <h1>Estudia inglés <em>donde se habla</em></h1>
  <p class="page-hero__lead">Sedes y escuelas aliadas en ${countries.length} países para vivir el inglés en contextos reales.</p>
  <div class="hero__actions"><a class="btn btn--neon" href="/beimmersion/">Conocer BeImmersion ${arrow}</a></div>
</div></section>
<section class="section"><div class="container">${intl}</div></section>
${ctaBand('¿Quieres estudiar en el exterior?', 'Te asesoramos para elegir destino, escuela y fechas, y te preparamos antes de viajar.')}`));
}

// ---------------------------------------------------------------- CONTACTO
function contacto() {
  const office = (o) => `<li>${icons.pin}<span><strong>${o.label}</strong>${o.address}<br>${o.city}${o.hours ? `<br>${o.hours}` : ''}${o.phone ? `<br>${o.phone}` : ''}</span></li>`;
  const body = `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Contacto</nav>
  <h1>Hablemos</h1>
  <p class="page-hero__lead">Escoge el canal según lo que necesites: asesoría para inscribirte o servicio si ya eres estudiante.</p>
</div></section>
<section class="section"><div class="container split" style="align-items:start">
  <div>
    <div class="grid grid--2" style="margin-bottom:2rem">
      <div class="card"><div class="card__icon">${icons.whatsapp}</div><h3>Quiero inscribirme</h3><p>Asesoría, precios, horarios y sedes.</p><a class="btn btn--wa btn--sm" href="${wa('Hola, quiero información para inscribirme.')}" target="_blank" rel="noopener">${contact.whatsappSales.label}</a></div>
      <div class="card"><div class="card__icon">${icons.help}</div><h3>Ya soy estudiante</h3><p>Clases, campus, pagos, congelaciones y PQRS.</p><a class="btn btn--outline btn--sm" href="${wa('', contact.whatsappSupport.number)}" target="_blank" rel="noopener">${contact.whatsappSupport.label}</a></div>
    </div>
    <ul class="contact-list">
      <li>${icons.phone}<span><strong>Teléfono</strong><a href="tel:${contact.phone.tel}">${contact.phone.label}</a></span></li>
      <li>${icons.mail}<span><strong>Servicio al estudiante</strong><a href="mailto:${contact.emailSupport}">${contact.emailSupport}</a></span></li>
      <li>${icons.card}<span><strong>Pagos y facturación</strong><a href="mailto:${contact.emailPayments}">${contact.emailPayments}</a></span></li>
      ${office(contact.headOffice)}
      ${office(contact.serviceOffice)}
      ${office(contact.usOffice)}
    </ul>
  </div>
  ${leadForm()}
</div></section>
<section class="section section--white" id="mapa"><div class="container">
  <div class="section__head"><span class="eyebrow">Visítanos</span><h2>${contact.headOffice.label}</h2>
    <p>${contact.headOffice.address}, ${contact.headOffice.city}. <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contact.headOffice.address}, Bogotá`)}" target="_blank" rel="noopener">Abrir en Google Maps</a></p></div>
  <div class="map-big reveal">${mapFrame(contact.headOffice.map, contact.headOffice.label)}</div>
  <p style="margin-top:1.5rem"><a class="btn btn--outline" href="/sedes-colombia/">${icons.pin} Ver todas las sedes con su mapa</a></p>
</div></section>`;
  out('contacto', page({ title: 'Contacto', description: `Contacta a ${site.brand}: WhatsApp de asesoría ${contact.whatsappSales.label}, servicio al estudiante, teléfono y oficinas.`, path: '/contacto/' }, 'contacto', body));
}

// ---------------------------------------------------------------- PAGOS
function pagos() {
  const body = `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Pagos</nav>
  <h1>Pagos en línea</h1>
  <p class="page-hero__lead">Elige el medio según la empresa que aparece en tu contrato y la moneda en la que pagas.</p>
</div></section>
<section class="section"><div class="container">
  <div class="grid grid--3">
    ${payments.map((p) => `<div class="card pay-card reveal"><span class="pay-card__provider">${p.provider}</span><h3>${p.title}</h3><p><strong>${p.entity}</strong><br>${p.detail}</p><a class="btn btn--neon btn--sm" href="${p.url}" target="_blank" rel="noopener">${icons.card} Pagar</a></div>`).join('')}
  </div>
  <div class="prose" style="margin-top:3rem">
    <h2>Antes de pagar</h2>
    <ul>
      <li>Verifica con tu asesor el valor exacto y la empresa de tu contrato.</li>
      <li>Después de pagar, envía el comprobante a <a href="mailto:${contact.emailPayments}">${contact.emailPayments}</a> con tu nombre y documento.</li>
      <li>Nunca te pediremos consignar en cuentas de personas naturales. Si alguien lo hace, repórtalo a <a href="mailto:${contact.emailSupport}">${contact.emailSupport}</a>.</li>
    </ul>
    <p>¿Necesitas revertir un pago? Consulta el <a href="/protocolo-reversion-de-pagos/">protocolo de reversión de pagos</a>.</p>
  </div>
</div></section>`;
  out('pagos', page({ title: 'Pagos en línea', description: 'Paga tu curso en línea en pesos colombianos (Bold) o en dólares (Stripe).', path: '/pagos/' }, 'pagos', body));
}

// ---------------------------------------------------------------- AYUDA + LEGALES
function ayuda() {
  const body = `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / Centro de ayuda</nav>
  <h1>Centro de ayuda</h1>
  <p class="page-hero__lead">Herramientas, procedimientos y políticas para estudiantes y titulares.</p>
</div></section>
<section class="section section--white"><div class="container">
  <div class="section__head"><span class="eyebrow">Herramientas</span><h2>Accesos rápidos</h2></div>
  <div class="grid grid--4">
    <a class="program-card" href="${tools.schedule.url}"><div class="program-card__top"><span class="program-card__icon">${icons.calendar}</span></div><h3>Agenda tu clase</h3><p>Agenda, cancela y consulta tus clases.</p></a>
    <a class="program-card accent-violet" href="${tools.campusAdults.url}"><div class="program-card__top"><span class="program-card__icon">${icons.laptop}</span></div><h3>Campus adultos</h3><p>Práctica 24/7 y material del curso.</p></a>
    <a class="program-card accent-blue" href="${tools.campusKids.url}"><div class="program-card__top"><span class="program-card__icon">${icons.star}</span></div><h3>Campus BeKids · BeTeens</h3><p>Plataforma para niños y jóvenes.</p></a>
    <a class="program-card accent-green" href="/pagos/"><div class="program-card__top"><span class="program-card__icon">${icons.card}</span></div><h3>Pagos</h3><p>Paga en pesos o en dólares.</p></a>
  </div>
</div></section>
<section class="section"><div class="container">
  <div class="section__head"><span class="eyebrow">Procedimientos</span><h2>Políticas y protocolos</h2></div>
  <div class="grid grid--3">
    ${legalPages.map((l) => `<a class="card reveal" style="text-decoration:none;color:inherit" href="/${l.slug}/"><div class="card__icon">${icons[l.icon]}</div><h3>${l.title}</h3><p>${l.summary}</p></a>`).join('')}
  </div>
</div></section>`;
  out('ayuda', page({ title: 'Centro de ayuda', description: 'Manual del estudiante, PQRS, congelación académica, cambio de beneficiario, pagos y políticas.', path: '/ayuda/' }, 'ayuda', body));

  for (const l of legalPages) {
    const side = legalPages.map((o) => `<a href="/${o.slug}/"${o.slug === l.slug ? ' aria-current="page"' : ''}>${o.title}</a>`).join('');
    out(l.slug, page({ title: l.title, description: l.summary, path: `/${l.slug}/` }, 'ayuda', `
<section class="page-hero"><div class="container">
  <nav class="breadcrumbs" aria-label="Ruta"><a href="/">Inicio</a> / <a href="/ayuda/">Centro de ayuda</a> / ${l.title}</nav>
  <h1>${l.title}</h1>
  <p class="page-hero__lead">${l.summary}</p>
</div></section>
<section class="section section--white"><div class="container legal-layout">
  <nav class="legal-nav" aria-label="Procedimientos"><strong>Procedimientos</strong>${side}</nav>
  <article class="prose"><p class="updated">Última actualización: ${updated}</p>${l.body}</article>
</div></section>`));
  }
}

// ---------------------------------------------------------------- 404, SEO
function extras() {
  writeFileSync(join(root, '404.html'), page({ title: 'Página no encontrada', description: 'La página que buscas no existe.', path: '/404.html' }, '', `
<section class="page-hero" style="min-height:60vh;display:grid;place-items:center;text-align:center"><div class="container">
  <h1 style="margin-inline:auto">Esta página <em>no existe</em></h1>
  <p class="page-hero__lead" style="margin-inline:auto">Puede que la hayamos movido con el cambio a Benglish Training Club.</p>
  <div class="hero__actions" style="justify-content:center"><a class="btn btn--neon" href="/">Ir al inicio</a><a class="btn btn--ghost" href="/ayuda/">Centro de ayuda</a></div>
</div></section>`));

  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${written.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : programs.some((x) => p === `/${x.slug}/`) ? '0.9' : '0.6'}</priority></url>`).join('\n')}
</urlset>
`);
  writeFileSync(join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
}

// ---------------------------------------------------------------- EVALUACIÓN PRIVADA
// No usa out(): así no entra al sitemap. La carpeta padre lleva un index que manda al inicio
// para que nadie pueda listar el contenido de /p/.
function evaluacion() {
  const dir = join(root, evaluation.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), evaluationSelector());
  evaluation.tracks.forEach((t) => {
    mkdirSync(join(dir, t.slug), { recursive: true });
    writeFileSync(join(dir, t.slug, 'index.html'), evaluationPage(t));
  });
  writeFileSync(join(root, dirname(evaluation.slug), 'index.html'),
    '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/"><title>Benglish</title></head><body><a href="/">Ir al inicio</a></body></html>');
}

home();
evaluacion();
programs.forEach(programPage);
bechampsExperience();
corporativo();
aliados();
sedes();
contacto();
pagos();
ayuda();
extras();
console.log(`Sitio generado: ${written.length} páginas + 404, sitemap.xml y robots.txt en /public`);
