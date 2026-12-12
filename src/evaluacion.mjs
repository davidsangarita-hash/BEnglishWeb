// Evaluación comercial privada (guion visual del asesor en la entrevista).
// Reemplaza la presentación de Canva "Web Benglish Adultos 2026".
// Portada: el asesor elige para qué programa es la asesoría (evaluationSelector).
// Cada programa tiene su evaluación en /<slug>/<track>/ (evaluationPage).
// Todo va en una URL aleatoria (data.mjs → evaluation.slug), con noindex y fuera del sitemap.
import {
  site, contact, sedesColombia, sedesInternacionales, abroad, sponsors, testimonials,
  certifications, membership, plans, planPrices, allies, programs, corporate, trackPrices, evaluation as ev,
} from './data.mjs';
import { icons, logo } from './icons.mjs';
import { head, accentVar } from './layout.mjs';

const img = (path, alt = '', cls = '') =>
  `<img src="/assets/img/${path}.webp" alt="${alt}"${cls ? ` class="${cls}"` : ''} loading="lazy" decoding="async">`;
const money = (n) => `$${(n / 1e6).toFixed(1).replace('.', ',')} M`;
const range = (a, b) => (a === b ? money(a) : `${money(a)} – ${money(b)}`);
const base = `/${ev.slug}/`;

// Programa (o Empresas) de cada evaluación
const corpProgram = { ...corporate, slug: 'corporativo', name: 'Empresas', audience: 'Empresas y organizaciones', color: 'violet', icon: 'building', short: 'Inglés a la medida de tu organización: presencial, virtual, mixto o en inmersión.' };
const programOf = (t) => (t.program === 'corporativo' ? corpProgram : programs.find((p) => p.slug === t.program));

// Muro de logos: el nombre aparece al pasar el mouse o al tocar el logo (tabletas).
const logoWall = (list, cls = '') => `
    <ul class="ev-logos ${cls}">
      ${list.map(([name, file, role]) => `<li tabindex="0">${img(`convenios/${file}`, name)}<span class="ev-logos__name">${name}${role ? `<small>${role}</small>` : ''}</span></li>`).join('')}
    </ul>`;

const stepLabels = {
  nosotros: 'Nosotros', presencia: 'Presencia', destinos: 'Destinos', diagnostico: 'Diagnóstico', metodo: 'Método',
  membresia: 'Membresía', programa: 'Programa', certificacion: 'Certificación', mercado: 'Mercado', plan: 'Tu plan', cierre: 'Cierre',
};

const footer = `
</main>
<footer class="ev-foot"><div class="container">© ${new Date().getFullYear()} ${site.legalName} · ${site.usEntity}. Presentación de uso exclusivo de los asesores de ${site.brand}.</div></footer>
</body>
</html>`;

const sign = `
    <div class="sign" role="img" aria-label="Benglish Training Club. Train. Connect. Belong.">
      <span class="neon-bars" aria-hidden="true"><i></i><i></i></span>
      <div class="sign__brand">${logo()}<span class="sign__name">English Training Club</span></div>
      <span class="sign__divider" aria-hidden="true"></span>
      <span class="sign__tag">Train. Connect. <b>Belong.</b></span>
      <span class="neon-bars" aria-hidden="true"><i></i><i></i></span>
    </div>`;

const noteBox = (label, text) => (text ? `<aside class="ev-note" aria-label="Guion del asesor">${icons.chat}<p><strong>Guion · ${label}</strong>${text}</p></aside>` : '');
const guideBtn = `<button class="ev-guide" type="button" aria-pressed="false" title="Mostrar u ocultar el guion del asesor (tecla G)">${icons.chat}<span>Guion</span></button>`;

const pageHead = (title) => head({
  title, description: 'Presentación privada de Benglish Training Club.', path: base, private: true,
  css: ['/assets/css/evaluacion.css'], js: ['/assets/js/evaluacion.js'],
});

// ============================================================ PORTADA: ELEGIR PROGRAMA
export function evaluationSelector() {
  const cards = ev.tracks.map((t) => {
    const p = programOf(t);
    return `
      <a class="program-card accent-${p.color} ev-track-card" href="${base}${t.slug}/">
        <div class="program-card__media">
          ${p.photo ? img(`photos/${p.photo}`, '') : ''}
          ${p.logo ? img(`logos/${p.logo}`, p.name, 'program-card__logo') : `<span class="program-card__logo-text">${p.name}</span>`}
        </div>
        <div class="program-card__body">
          <span class="program-card__age">${t.label}</span>
          <h3>${p.name}</h3>
          <p>${p.short}</p>
          <span class="program-card__more">Iniciar evaluación ${icons.arrow}</span>
        </div>
      </a>`;
  }).join('');

  return pageHead('Evaluación comercial 2026') + `
<header class="ev-bar">
  <div class="container ev-bar__in">
    <a class="brand" href="${base}" aria-label="Elegir programa">${logo('brand__logo')}<span class="brand__text"><span class="brand__name">English Training Club</span><span class="brand__by">Evaluación comercial 2026</span></span></a>
    ${guideBtn}
  </div>
</header>
<main id="contenido">
<section class="hero ev-hero ev-hero--select">
  <div class="container">
    ${sign}
    ${noteBox('inicio', 'Pregúntale al cliente para quién es el curso: para él, para su hijo, para su equipo o para estudiar afuera. Abre la evaluación de ese programa.')}
    <div class="section__head section__head--center">
      <span class="eyebrow">Evaluación comercial 2026</span>
      <h1>¿Para quién es <em>la asesoría de hoy?</em></h1>
      <p class="hero__lead">Elige el programa y la presentación se ajusta: diagnóstico, método, contenido y cierre.</p>
    </div>
  </div>
</section>
<section class="section ev-select">
  <div class="container">
    <div class="grid grid--4 ev-tracks">${cards}
    </div>
  </div>
</section>` + footer;
}

// ============================================================ EVALUACIÓN POR PROGRAMA
export function evaluationPage(t) {
  const p = programOf(t);
  const steps = t.steps;
  const accent = `var(${accentVar[p.color] || '--magenta'})`;
  const n = (id) => steps.indexOf(id) + 1;
  const noteText = (id) => (ev.notesBy[t.slug] && ev.notesBy[t.slug][id]) || ev.stepNotes[id];
  const note = (id) => noteBox(`paso ${n(id)}`, noteText(id));
  const stepHead = (id, eyebrow, title, text = '') => `
    ${note(id)}
    <div class="section__head">
      <span class="ev-step">Paso ${n(id)} de ${steps.length}</span>
      <span class="eyebrow">${eyebrow}</span>
      <h2>${title}</h2>
      ${text ? `<p>${text}</p>` : ''}
    </div>`;
  const hasPlans = steps.includes('plan');
  const isKid = t.slug === 'kids' || t.slug === 'teens';
  const countries = [...new Set(sedesInternacionales.map((s) => s.country))];
  const programChip = `<span class="ev-for">${p.logo ? img(`logos/${p.logo}`, p.name) : `<strong>${p.name}</strong>`}<span>Evaluación para <b>${t.label}</b></span></span>`;

  const S = {};

  // ---------------------------------------------------------------- NOSOTROS
  S.nosotros = () => `
<section class="hero ev-hero" id="nosotros">
  <div class="container">
    ${sign}
    <div class="ev-hero__grid">
      <div>
        ${note('nosotros')}
        ${programChip}
        <span class="ev-step ev-step--light">Paso 1 de ${steps.length}</span>
        <span class="eyebrow">Somos Benglish · est. ${site.founded}</span>
        <h1>Más que inglés. <em>${t.slug === 'empresas' ? 'Su equipo es parte del club.' : t.slug === 'kids' || t.slug === 'teens' ? 'Tu familia es parte del club.' : 'Eres parte del club.'}</em></h1>
        <p class="hero__lead">Somos una compañía con sede en Orlando, Florida, y presencia en Colombia. Llevamos más de ${site.yearsExperience} años enseñando inglés con metodología propia y alianzas en ${abroad.length} países.</p>
        <p class="hero__lead">Programas presenciales y virtuales para adultos, niños, jóvenes, deportistas y empresas, además de experiencias de inmersión en el exterior.</p>
        <ul class="stats">
          <li><strong>+${site.yearsExperience}</strong><span>años de experiencia</span></li>
          <li><strong>+${site.students}</strong><span>estudiantes</span></li>
          <li><strong>2</strong><span>países: Colombia y EE. UU.</span></li>
          <li><strong>${sedesColombia.length + sedesInternacionales.length}</strong><span>sedes en el mundo</span></li>
        </ul>
      </div>
      <aside class="panel ev-award">
        <span class="ev-award__icon">${icons.award}</span>
        <p class="panel__title">Reconocimiento<em><span style="color:var(--neon)">${ev.recognition.title}</span></em></p>
        <p class="ev-award__by">Otorgado por el ${ev.recognition.by}</p>
        <p>${ev.recognition.text}</p>
      </aside>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Respaldo</span><h2>Patrocinadores oficiales del <em>deporte profesional</em></h2>
      <p>Acompañamos a clubes del fútbol profesional colombiano y a deportistas que son embajadores de la marca.</p></div>
    <div class="posters ev-posters">
      ${sponsors.map((s) => `<figure class="poster">${img(`sponsors/${s.img}`, `Pieza de apoyo a ${s.club}`)}<figcaption><strong>${s.club}</strong><span>${s.caption}</span></figcaption></figure>`).join('')}
    </div>
    ${logoWall(ev.sportsAllies, 'ev-logos--sports')}
    <ul class="ev-chips ev-chips--center">${ev.ambassadors.map(([nm, r]) => `<li><strong>${nm}</strong> · ${r}</li>`).join('')}</ul>

    <div class="ev-allies">
      <h3 class="ev-subtitle">${icons.handshake} Convenios nacionales</h3>
      ${logoWall(ev.nationalAllies)}
      <h3 class="ev-subtitle">${icons.globe} Aliados y acreditaciones internacionales</h3>
      ${logoWall(ev.internationalAllies)}
    </div>
  </div>
</section>`;

  // ---------------------------------------------------------------- PRESENCIA
  const clubHouse = `
<section class="section section--dark">
  <div class="container split">
    <div>
      <span class="eyebrow">Club House</span>
      <h2>Un espacio para <em>conectar</em></h2>
      <p>En nuestras sedes Training Club entrenas tu inglés y también haces comunidad: charlas, networking con empresas aliadas y conversaciones en inglés y español.</p>
      <ul class="checklist">
        <li>${icons.check}<span>Singit Digital English Lab y zona de autogestión.</span></li>
        <li>${icons.check}<span>Encuentros de networking con la red de aliados.</span></li>
        <li>${icons.check}<span>Eventos, experiencias y clubes de conversación.</span></li>
      </ul>
    </div>
    <div class="photo-stack">${img('photos/profesionales', 'Profesionales conversando en inglés', 'photo-stack__a')}${img('photos/estudiantes', 'Estudiantes del club', 'photo-stack__b')}</div>
  </div>
</section>`;
  const destGrid = (all) => `
    <div class="ev-dest">
      ${all
    ? sedesInternacionales.map((s) => `<figure class="ev-sede">${img(`intl/${s.img}`, `${s.city}, ${s.country}`)}<figcaption><strong>${s.city}</strong><span>${s.country}</span></figcaption></figure>`).join('')
    : countries.map((c) => { const s = sedesInternacionales.find((x) => x.country === c); return `<figure class="ev-sede">${img(`intl/${s.img}`, c)}<figcaption><strong>${c}</strong><span>${[...new Set(sedesInternacionales.filter((x) => x.country === c).map((x) => x.city))].join(' · ')}</span></figcaption></figure>`; }).join('')}
    </div>`;
  S.presencia = () => `
<section class="section" id="presencia">
  <div class="container">
    ${stepHead('presencia', 'Learning Experience Center', 'Estamos donde <em>estás tú</em>', `${sedesColombia.length} sedes en Colombia, ${sedesInternacionales.length} sedes internacionales y clases virtuales para estudiar desde cualquier lugar.`)}
    <div class="ev-sedes">
      ${sedesColombia.map((s) => `<figure class="ev-sede">${s.img ? img(`sedes/${s.img}`, `Sede ${s.city} ${s.place}`) : `<span class="ev-sede__ph">${icons.pin}</span>`}<figcaption><strong>${s.city}</strong><span>${s.place}</span></figcaption></figure>`).join('')}
    </div>
    <h3 class="ev-subtitle">${icons.plane} Destinos en el exterior</h3>
    ${destGrid(false)}
  </div>
</section>
${['adultos', 'virtual', 'empresas'].includes(t.slug) ? clubHouse : ''}`;

  // ---------------------------------------------------------------- DESTINOS (BeImmersion)
  S.destinos = () => `
<section class="section" id="destinos">
  <div class="container">
    ${stepHead('destinos', 'Sedes y escuelas aliadas', 'Elige tu <em>destino</em>', `${sedesInternacionales.length} sedes internacionales en ${countries.length} países, con preparación previa en Colombia y acompañamiento antes, durante y después del viaje.`)}
    ${destGrid(true)}
    <h3 class="ev-subtitle">${icons.pin} Te preparamos en Colombia antes de viajar</h3>
    <div class="ev-sedes ev-sedes--compact">
      ${sedesColombia.filter((s) => s.img).map((s) => `<figure class="ev-sede">${img(`sedes/${s.img}`, `Sede ${s.city} ${s.place}`)}<figcaption><strong>${s.city}</strong><span>${s.place}</span></figcaption></figure>`).join('')}
    </div>
  </div>
</section>`;

  // ---------------------------------------------------------------- DIAGNÓSTICO
  S.diagnostico = () => {
    const d = t.diag;
    let q = 0;
    const qh = (text, first = false) => `<h3${first ? '' : ' style="margin-top:1.5rem"'}>${++q}. ${text}</h3>`;
    const toggle = (opts, label) => `<div class="ev-toggle" role="group" aria-label="${label}">${opts.map((o) => `<button type="button" aria-pressed="false">${o}</button>`).join('')}</div>`;
    const left = [
      d.rating ? `${qh(`Del 1 al 10, ${d.ratingQ.replace(/^¿(.)/, (m, c) => `¿${c.toLowerCase()}`)}`, true)}${d.rating.map((s, i) => `<label class="ev-range"><span>${s}</span><input type="range" min="1" max="10" value="5" data-rate="${i}" aria-label="${s}, del 1 al 10"><output>5</output></label>`).join('')}` : '',
      `${qh(d.expQ, !d.rating)}${toggle(d.expOptions, d.expQ)}${d.expHint && !d.exp2Q ? `<p class="ev-hint">${d.expHint}</p>` : ''}`,
      d.exp2Q ? `${qh(d.exp2Q)}${toggle(['Sí', 'No'], d.exp2Q)}<p class="ev-hint">${d.exp2Hint}</p>` : '',
    ].join('');
    const right = `
        ${qh(d.obstaclesQ, true)}
        <p class="ev-hint">Marca todo lo que aplique.</p>
        <div class="ev-pick" data-group="obstacles">
          ${d.obstacles.map(([k, label, ic]) => `<button type="button" aria-pressed="false" data-key="${k}">${icons[ic]} ${label}</button>`).join('')}
        </div>
        ${qh(d.benefitsQ)}
        <div class="ev-pick">
          ${d.benefits.map((b) => `<button type="button" aria-pressed="false">${b}</button>`).join('')}
        </div>`;
    // La numeración de la derecha sigue a la de la izquierda
    return `
<section class="section section--white" id="diagnostico">
  <div class="container">
    ${stepHead('diagnostico', 'Diagnóstico', d.title, `${d.intro ? `${d.intro} ` : ''}Respondamos juntos estas preguntas. Nada de lo que marques aquí se guarda ni se envía.`)}
    <div class="ev-diag">
      <div class="card">${left}</div>
      <div class="card">${right}</div>
    </div>

    <div class="ev-solutions" aria-live="polite">
      <h3>${t.slug === 'empresas' ? 'Así resolvemos esos retos' : 'Así lo resolvemos'}</h3>
      <div class="grid grid--3">
        ${d.obstacles.map(([k, label, ic, sol]) => `<div class="ev-solution" data-solution="${k}"><span class="card__icon">${icons[ic]}</span><div><strong>${label}</strong><p>${sol}</p></div></div>`).join('')}
      </div>
    </div>

    <div class="ev-question"><p>${d.question}</p></div>
    ${d.profile ? `
    <div class="split ev-commit">
      <div>
        <span class="eyebrow">Perfil del socio</span>
        <h2>Lo que pide <em>el club</em></h2>
        <p>Para que el método funcione, revisamos contigo que tengas este perfil.</p>
        <div class="grid grid--2">${ev.profile.map(([a, b]) => `<div class="ev-profile">${icons.check}<div><strong>${a}</strong><span>${b}</span></div></div>`).join('')}</div>
      </div>
      <div class="details ev-details">${ev.commitment.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
    </div>` : ''}
  </div>
</section>`;
  };

  // ---------------------------------------------------------------- MÉTODO
  const moomin = `
<section class="section section--white">
  <div class="container split">
    <div>
      <span class="eyebrow">Moomin club for kids</span>
      <h2>Metodología finlandesa, <em>reconocida internacionalmente</em></h2>
      <p>BeKids trabaja con la metodología de Moomin Language School, desarrollada en Finlandia, uno de los países con mejores resultados educativos del mundo. Los niños aprenden a través del juego, las historias y la música.</p>
      <ul class="checklist"><li>${icons.check}<span>Aprendizaje por juego, sin presión de notas.</span></li><li>${icons.check}<span>Cursos vacacionales y eventos del Moomin Club.</span></li><li>${icons.check}<span>Plataforma para practicar en casa con la familia.</span></li></ul>
    </div>
    <div class="photo-stack">${img('photos/moomin-nina', 'Niña aprendiendo con Moomin', 'photo-stack__a')}${img('photos/moomin-metodo', 'Clase con metodología Moomin', 'photo-stack__b')}</div>
  </div>
  <div class="container"><div class="endorse"><span>Respaldado por organizaciones internacionales</span>${img('logos/respaldo-moomin', 'Organizaciones que respaldan la metodología Moomin')}</div></div>
</section>`;
  const singit = `
<section class="section section--white">
  <div class="container split">
    <div class="singit-visual"><div class="screen"><div class="screen__inner"><div><div class="screen__logo">${icons.wave} Singit<sup style="font-size:.4em">®</sup></div><div class="screen__sub">Digital English Lab</div></div></div></div>${img('photos/beteens-canta', 'Joven cantando en inglés', 'singit-visual__photo')}</div>
    <div><span class="eyebrow">Singit Digital English Lab</span><h2>Su música favorita, <em>ahora en inglés</em></h2><p>Con Singit los jóvenes aprenden con canciones reales: entienden las letras, mejoran la pronunciación y practican desde la app todos los días.</p></div>
  </div>
</section>`;
  S.metodo = () => `
<section class="section section--lilac" id="metodo">
  <div class="container">
    ${stepHead('metodo', 'Nuestro método', isKid ? 'Primero, conoce <em>cómo aprende</em>' : 'Primero, conoce <em>cómo aprendes</em>', isKid
    ? 'Identificamos si aprende mejor de forma visual, auditiva o kinestésica para guiarlo mejor.'
    : 'Con el test de estilos de aprendizaje identificamos si eres más visual, auditivo o kinestésico para guiarte mejor. *El test se realiza de manera autónoma en el campus virtual.')}
    <div class="grid grid--3">
      ${ev.learningStyles.map(([ic, a, b]) => `<div class="card ev-style"><span class="card__icon">${icons[ic]}</span><h3>${a}</h3><p>${isKid ? b.replace('Aprendes', 'Aprende') : b}</p></div>`).join('')}
    </div>
  </div>
</section>
${t.slug === 'kids' ? moomin : ''}
<section class="section section--dark">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Sistema natural de aprendizaje</span><h2>${isKid ? 'Aprende inglés como aprendió' : 'Aprendes inglés como aprendiste'} <em>${isKid ? 'su' : 'tu'} primer idioma</em></h2></div>
    <div class="ev-compare">
      <div class="ev-system ev-system--old">
        <span class="ev-system__tag">Sistema tradicional</span>
        <ol>${ev.traditional.map((x) => `<li>${x}</li>`).join('')}</ol>
        <p>Se empieza por reglas y textos; hablar queda para el final… y casi nunca llega.</p>
      </div>
      <div class="ev-system ev-system--new">
        <span class="ev-system__tag">Sistema natural Benglish</span>
        <ol>${ev.natural.map((x) => `<li>${x}</li>`).join('')}</ol>
        <p>Primero se entrena el oído y la conversación. Leer y escribir llegan sobre una base que ya se entiende.</p>
      </div>
    </div>
    <div class="steps" style="margin-top:2.5rem">
      <div class="step"><h3>Ver</h3><p>Contenido visual real que pone en contexto.</p></div>
      <div class="step"><h3>Escuchar</h3><p>Acentos nativos hasta que el inglés deja de sonar rápido.</p></div>
      <div class="step"><h3>Repetir</h3><p>Se habla desde la primera clase; la repetición convierte lo que se entiende en lo que se dice.</p></div>
    </div>
    ${t.slug === 'kids' ? '' : `<h3 class="ev-subtitle ev-subtitle--light">¿Cómo lo logramos? · Skills</h3>
    <div class="ev-bskills">${ev.bSkills.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>`}
  </div>
</section>
${t.slug === 'teens' ? singit : ''}`;

  // ---------------------------------------------------------------- MEMBRESÍA (adultos)
  S.membresia = () => `
<section class="section section--white" id="membresia">
  <div class="container">
    ${stepHead('membresia', 'Fórmula Benglish', 'Tu membresía <em>incluye</em>', 'Como en un gimnasio: entrenas tu inglés con constancia, a tu ritmo y con acompañamiento real.')}
    <div class="grid grid--3">
      ${membership.map(([ic, a, b]) => `<div class="card feature"><div class="card__icon">${icons[ic]}</div><h3>${a}</h3><p>${b}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section__head"><span class="eyebrow">Estructura de las sesiones</span><h2>Cada clase sigue el método <em>B·E</em></h2></div>
    <div class="ev-flow">${ev.sessionFlow.map(([a, b]) => `<div><b>${a[0]}</b><strong>${a}</strong><p>${b}</p></div>`).join('')}</div>
    <div class="grid grid--2" style="margin-top:2rem">
      <div class="card"><span class="card__icon">${icons.cap}</span><h3>B Check</h3><p>${ev.bCheck}</p></div>
      <div class="card"><span class="card__icon">${icons.mic}</span><h3>Oral Test</h3><p>${ev.oralTest}</p></div>
    </div>
    <div class="ev-pills">
      <span>${icons.check} Prácticas</span><span>${icons.check} Vivenciales</span><span>${icons.check} Conversacionales</span>
    </div>
  </div>
</section>

<section class="section section--navy">
  <div class="container split">
    <div>
      <span class="eyebrow">Duración del programa</span>
      <h2>8 meses · <em>32 semanas</em></h2>
      <p>133 horas de formación en 24 unidades, con 4 meses opcionales para reforzar.${ev.cefrTarget ? ` Al terminar alcanzas el nivel <strong>${ev.cefrTarget}</strong> del Marco Común Europeo.` : ''} Al finalizar recibes una constancia de asistencia.</p>
      <ul class="phases" aria-label="Fases del programa"><li>Ice Breaker</li><li>Basic</li><li>Intermediate</li><li>Advanced</li></ul>
    </div>
    <div class="card ev-material">
      <h3>Material incluido</h3>
      <ul class="checklist">${ev.material.map((m) => `<li>${icons.check}<span>${m}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>
${testimonialsBlock(testimonials)}`;

  // ---------------------------------------------------------------- PROGRAMA (resto de programas)
  const modeLabel = { presencial: [icons.pin, 'Presencial en sede'], virtual: [icons.laptop, 'Virtual en vivo'], exterior: [icons.plane, 'En el exterior'] };
  const programExtra = {
    bechamps: `
<section class="section section--dark">
  <div class="container split">
    <div><span class="eyebrow">BeChamps Experience</span><h2>Campamentos con <em>clubes internacionales</em></h2><p>Entrenamientos intensivos con entrenadores oficiales de clubes profesionales, evaluación técnica individual e inglés aplicado al deporte.</p></div>
    <div class="photo-stack">${img('photos/bechamps-camp-2', 'Jugador en el campamento BeChamps', 'photo-stack__a')}${img('photos/bechamps-camp-1', 'Entrenamiento BeChamps Experience', 'photo-stack__b')}</div>
  </div>
</section>`,
    beimmersion: testimonialsBlock(testimonials.filter((x) => /Immersion/.test(x.program))),
  };
  S.programa = () => {
    if (t.slug === 'empresas') {
      return `
<section class="section section--white" id="programa">
  <div class="container">
    ${stepHead('programa', 'Inglés corporativo', 'Un programa <em>a la medida</em>', corporate.heroText)}
    <div class="split" style="align-items:start">
      <div class="card"><h3>${icons.building} Para quién</h3><ul class="checklist">${corporate.audiences.map((a) => `<li>${icons.check}<span>${a}</span></li>`).join('')}</ul></div>
      <div class="grid grid--2">${corporate.modes.map(([a, b]) => `<div class="card"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
    </div>
  </div>
</section>
<section class="section section--dark">
  <div class="container split">
    <div>
      <span class="eyebrow">Programa de Aliados</span>
      <h2>${allies.heroTitle || 'Tu gente habla inglés. <em>Tu marca gana.</em>'}</h2>
      <p>Convenio sin costo para la organización: su comunidad accede a beneficios exclusivos en la membresía Benglish Training Club.</p>
      <ul class="checklist">${allies.perks.map(([a, b]) => `<li>${icons.check}<span><strong>${a}</strong> ${b}</span></li>`).join('')}</ul>
    </div>
    <div class="photo-stack">${img(`photos/${corporate.photo}`, 'Equipo en clase de inglés corporativo', 'photo-stack__a')}${img(`photos/${corporate.photo2}`, 'Equipo de trabajo', 'photo-stack__b')}</div>
  </div>
</section>`;
    }
    return `
<section class="section section--white" id="programa" style="--accent:${accent}">
  <div class="container">
    ${stepHead('programa', `${p.name} · ${p.audience}`, p.heroTitle, p.heroText)}
    <div class="grid grid--3">
      ${p.forWho.map(([a, b]) => `<div class="card" style="border-top:4px solid ${accent}"><h3>${a}</h3><p>${b}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section" style="--accent:${accent}">
  <div class="container split">
    <div>
      <span class="eyebrow">Resultados</span>
      <h2>${isKid ? 'Lo que va a lograr' : 'Lo que vas a lograr'}</h2>
      <ul class="checklist">${p.outcomes.map((o) => `<li>${icons.check}<span>${o}</span></li>`).join('')}</ul>
      <p>${p.modes.map((m) => `<span class="mode-pill">${modeLabel[m][0]} ${modeLabel[m][1]}</span>`).join('')}</p>
    </div>
    <div class="photo-stack">${img(`photos/${p.photo}`, `Estudiante de ${p.name}`, `photo-stack__a${p.photoBox ? ' ev-photo--box' : ''}`)}${p.photo2 && p.slug !== 'bekids' ? img(`photos/${p.photo2}`, `Clase de ${p.name}`, 'photo-stack__b') : ''}</div>
  </div>
</section>
${programExtra[p.slug] || ''}`;
  };

  // ---------------------------------------------------------------- CERTIFICACIÓN
  S.certificacion = () => `
<section class="section section--dark" id="certificacion">
  <div class="container">
    ${stepHead('certificacion', 'Preparación para pruebas internacionales', 'Hoy el inglés no solo se estudia: <em>se certifica</em>', `Un certificado internacional valida el nivel ante universidades, es requisito para becas e intercambios y marca la diferencia en procesos laborales.${hasPlans ? ' La preparación y la prueba están incluidas en el plan ELITE.' : ''}`)}
    <div class="grid grid--2">
      <div class="card">
        <h3>El error más común</h3>
        <p>Muchas personas tienen buen nivel, pero no conocen la estructura de la prueba ni manejan los tiempos y criterios de evaluación. Resultado: puntajes por debajo de su nivel real.</p>
        <p><strong>Si ya se tiene el nivel, la solución no es estudiar más inglés: es prepararse con estrategia.</strong></p>
      </div>
      <div class="card">
        <h3>Curso de preparación</h3>
        <div class="details ev-details ev-details--dark">
          <div><strong>${ev.testPrep.duration}</strong><span>duración</span></div>
          <div><strong>${ev.testPrep.intensity.split(' ')[0]} h</strong><span>${ev.testPrep.intensity.replace(/^\S+\s/, '')}</span></div>
        </div>
        <p style="margin-top:1rem">${ev.testPrep.includes} y ${ev.testPrep.method.toLowerCase()}, con Learning Coaches que acompañan cada etapa.</p>
      </div>
    </div>
    <h3 class="ev-subtitle ev-subtitle--light">Las 5 competencias que se entrenan</h3>
    <div class="ev-bskills ev-bskills--5">${ev.competencies.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
    <h3 class="ev-subtitle ev-subtitle--light">Somos centro oficial de exámenes</h3>
    <div class="grid grid--4">
      ${certifications.map((c) => `<div class="card cert"><strong>${c.name}</strong><span>${c.by}</span>${c.age ? `<small>${c.age}</small>` : ''}</div>`).join('')}
    </div>
  </div>
</section>`;

  // ---------------------------------------------------------------- MERCADO
  S.mercado = () => `
<section class="section section--white" id="mercado">
  <div class="container">
    ${stepHead('mercado', 'Costos de cursos en Colombia · 2026', 'Compara antes de <em>decidir</em>', 'Tarifas de referencia del mercado para un programa de inglés de nivel básico a intermedio-alto. Cada total muestra su cálculo para que lo puedas verificar.')}
    <div class="ev-table-wrap">
      <table class="ev-table">
        <thead><tr><th scope="col">Institución</th><th scope="col">Modalidad</th><th scope="col">Duración</th><th scope="col">Tarifa de referencia</th><th scope="col">Cálculo</th><th scope="col">Costo estimado</th><th scope="col">Metodología</th></tr></thead>
        <tbody>
          ${ev.market.map((r) => `<tr><th scope="row">${r.name}</th><td>${r.mode}</td><td>${r.duration}</td><td>${r.ref}</td><td>${r.calc}</td><td class="ev-num">${range(r.min, r.max)}</td><td>${r.method}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="ev-average"><span>Promedio del mercado</span><strong>${money(ev.marketAverage)}</strong></div>
    <p class="ev-fine">Tarifas de referencia publicadas o cotizadas por cada institución, recopiladas por Benglish (${ev.marketChecked}). Los valores en dólares se convierten a una TRM de $${ev.usdRate.toLocaleString('es-CO')}. Pueden cambiar sin previo aviso; verifícalas directamente con cada institución. Las marcas mencionadas pertenecen a sus titulares.</p>
    <div class="ev-question"><p><strong>Siempre queremos lo mejor al menor costo.</strong> Por método, ¿en cuál curso quieres estar? Y por inversión, ¿cuál se ajusta mejor a ti?</p></div>
  </div>
</section>`;

  // ---------------------------------------------------------------- CIERRE COMÚN
  const beforeSign = `
      <h3>${icons.shield} Antes de firmar</h3>
      <ul class="checklist">
        <li>${icons.check}<span>Recibes el contrato y las condiciones por escrito.</span></li>
        <li>${icons.check}<span>Conoces tu <a href="/protocolo-de-derecho-de-retracto/" target="_blank" rel="noopener">derecho de retracto</a> cuando aplica.</span></li>
        <li>${icons.check}<span>Pagas solo por los <a href="/pagos/" target="_blank" rel="noopener">medios oficiales</a>; nunca a cuentas personales.</span></li>
        <li>${icons.check}<span>Puedes congelar tu curso hasta 45 días si lo necesitas.</span></li>
      </ul>
      <p class="ev-fine" style="margin-top:1rem">Servicio al estudiante: ${contact.whatsappSupport.label} · ${contact.emailSupport}<br>${site.brand} es una institución de educación informal; entrega constancia de asistencia, no títulos académicos.</p>`;
  const closing = (questions, card) => `
<section class="section section--white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="eyebrow">Para cerrar</span>
      <h2>Tu opinión <em>cuenta</em></h2>
      <ol class="ev-close">${questions.map((x) => `<li>${x}</li>`).join('')}</ol>
    </div>
    <div class="card">${card}</div>
  </div>
</section>`;

  // ---------------------------------------------------------------- TU PLAN (adultos)
  S.plan = () => `
<section class="section section--navy" id="plan">
  <div class="container">
    ${stepHead('plan', 'Elige tu plan', 'Welcome to <em>Benglish Training Club</em>', 'Todos los planes incluyen Master Class con profesores nativos, clases diarias y campus 24/7.')}
    <div class="plans">
      ${plans.map((pl) => {
    const star = t.recommend ? pl.name === t.recommend : pl.featured;
    return `
      <article class="plan${star ? ' plan--featured' : ''}">
        ${star ? `<span class="plan__badge">${t.recommend ? `Recomendado para ${p.name}` : 'Más elegido'}</span>` : ''}
        <span class="plan__kicker">Plan</span>
        <h3>${pl.name}</h3>
        <p class="plan__mode">${pl.mode}</p>
        ${planPrices[pl.name] ? `<p class="ev-price"><strong>${planPrices[pl.name]}</strong></p>` : ''}
        <ul>${pl.items.map((i) => `<li>${icons.check}<span>${i}</span></li>`).join('')}</ul>
        <button type="button" class="btn ${star ? 'btn--light' : 'btn--ghost'} ev-choose" aria-pressed="false">Elegir ${pl.name}</button>
      </article>`;
  }).join('')}
    </div>
    <p class="plans__note">¿Tu empresa es aliada de Benglish? Tienes ${allies.perks[0][0]} ${allies.perks[0][1]} y ${allies.perks[1][0]} ${allies.perks[1][1]}.</p>
  </div>
</section>
${closing(ev.closingQuestions, beforeSign)}`;

  // ---------------------------------------------------------------- CIERRE (resto de programas)
  S.cierre = () => {
    const price = trackPrices[t.slug];
    const company = t.slug === 'empresas';
    const summary = `
<section class="section section--navy" id="cierre">
  <div class="container split">
    <div>
      ${note('cierre')}
      <span class="ev-step ev-step--light">Paso ${n('cierre')} de ${steps.length}</span>
      <span class="eyebrow">${company ? 'Siguiente paso' : 'Tu inscripción'}</span>
      <h2>${company ? 'Diseñemos el programa <em>de su equipo</em>' : `Welcome to <em>${p.name}</em>`}</h2>
      <p>${company ? 'Con lo que conversamos preparamos una propuesta formal: modalidad, niveles, horarios y reportes de avance.' : p.short}</p>
      ${price ? `<p class="ev-price"><strong>${price}</strong></p>` : ''}
      <p>${(company ? [] : p.modes).map((m) => `<span class="mode-pill">${modeLabel[m][0]} ${modeLabel[m][1]}</span>`).join('')}</p>
    </div>
    <div class="details ev-details">${company
    ? [['Propuesta', 'formal por escrito'], ['Por niveles', 'y por cargos'], ['Reportes', 'de avance para talento humano'], ['Aliados', 'convenio sin costo']].map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')
    : p.details.map(([a, b]) => `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>
  </div>
</section>`;
    const card = company ? `
      <h3>${icons.handshake} Lo que sigue</h3>
      <ul class="checklist">
        <li>${icons.check}<span>Propuesta formal por escrito con modalidad, niveles y horarios.</span></li>
        <li>${icons.check}<span>Reunión con talento humano para ajustar el programa.</span></li>
        <li>${icons.check}<span>Convenio de aliados sin costo para la comunidad de la organización.</span></li>
      </ul>
      <p class="ev-fine" style="margin-top:1rem">${contact.whatsappSales ? `Asesoría: ${contact.whatsappSales.label} · ` : ''}${contact.emailSupport}</p>` : beforeSign;
    return summary + closing(ev.closingBy[t.slug] || ev.closingQuestions, card);
  };

  const navItems = steps.map((id, i) => `<a href="#${id}"><b>${i + 1}</b>${stepLabels[id]}</a>`).join('');
  return pageHead(`Evaluación ${p.name} · 2026`) + `
<header class="ev-bar">
  <div class="container ev-bar__in">
    <a class="brand" href="${base}" aria-label="Volver a elegir programa">${logo('brand__logo')}<span class="brand__text"><span class="brand__name">English Training Club</span><span class="brand__by">Evaluación ${p.name}</span></span></a>
    <nav class="ev-nav" aria-label="Pasos de la evaluación">${navItems}</nav>
    <a class="ev-change" href="${base}" title="Volver a elegir el programa">${icons.chevrons}<span>Programa</span></a>
    ${guideBtn}
  </div>
</header>
<main id="contenido">
${steps.map((id) => S[id]()).join('\n')}` + footer;
}

function testimonialsBlock(list) {
  if (!list.length) return '';
  return `
<section class="section section--white">
  <div class="container">
    <div class="section__head section__head--center"><span class="eyebrow">Comunidad</span><h2>Lo que dicen <em>nuestros socios</em></h2></div>
    <div class="grid grid--3">
      ${list.map((x) => `
      <figure class="video-card">
        <button class="video-card__play" data-yt="${x.id}" aria-label="Ver testimonio de ${x.name}">
          <img src="https://i.ytimg.com/vi/${x.id}/hqdefault.jpg" alt="" loading="lazy">
          <span class="video-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        </button>
        <figcaption><strong>${x.name}</strong><span>${x.program}</span></figcaption>
      </figure>`).join('')}
    </div>
  </div>
</section>`;
}
