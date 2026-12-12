// ============================================================================
//  FUENTE ÚNICA DE DATOS DEL SITIO
//  Todo dato de contacto, enlace, programa o sede se edita AQUÍ y se propaga
//  a todas las páginas al ejecutar `npm run build`.
//  Los campos marcados con  // CONFIRMAR  no se pudieron verificar en el sitio
//  anterior (había versiones contradictorias) y deben validarse con la empresa.
// ============================================================================

export const site = {
  url: 'https://benglishamerica.com',
  brand: 'Benglish Training Club',
  shortBrand: 'Be',
  parent: 'Grupo Prime',
  legalName: 'PRIME GROUP LA S.A.S.',
  nit: '', // CONFIRMAR: NIT de PRIME GROUP LA S.A.S. (requerido en la política de datos)
  usEntity: 'PRIME GROUP OF AMERICA LLC',
  tagline: ['Train.', 'Connect.', 'Belong.'],
  claim: 'More than English. You’re a Member.',
  description:
    'Benglish Training Club: membresía de inglés con Master Class en vivo con profesores nativos, clases diarias, campus 24/7 y comunidad. Planes CLUB, PLUS y ELITE para adultos, niños, jóvenes, deportistas y empresas.',
  founded: 2010,
  yearsExperience: 17, // Presentación Comercial y Propuesta para Aliados: "+17 años"
  students: '1.500', // Presentaciones oficiales: "+1.500 estudiantes"
  countries: 'Colombia y Estados Unidos',
  slogan: 'Entrena tu inglés como entrenas en un club.',
  locale: 'es_CO',
};

// Un solo juego de datos de contacto, cada uno con un rol claro.
export const contact = {
  whatsappSales: { number: '573025656009', label: '+57 302 565 6009', role: 'Asesoría e inscripciones' },
  whatsappSupport: { number: '573006259246', label: '+57 300 625 9246', role: 'Servicio al estudiante' }, // CONFIRMAR
  phone: { tel: '+576017460092,1701', label: '(601) 746 0092 Ext. 1701' }, // CONFIRMAR extensión (había 120, 1101, 1132 y 1701)
  emailSupport: 'bsupport@benglishamerica.com',
  emailPayments: 'payments@benglishamerica.com',
  headOffice: {
    label: 'Sede administrativa',
    address: 'Calle 174A # 54C-28', // Igual que en la página de contacto del sitio anterior
    city: 'Bogotá, Colombia',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.0745870392084!2d-74.05653952418666!3d4.757055041164716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f85bd5c129e97%3A0xf7e87f79901c3e7c!2sCl.%20174a%20%2354C-28%2C%20Bogot%C3%A1!5e0!3m2!1sen!2sco!4v1770746017339!5m2!1sen!2sco',
  },
  serviceOffice: {
    label: 'Atención al estudiante y garantías',
    address: 'Carrera 16 # 76-55, Edificio Patricia, Oficina 204',
    city: 'Bogotá, Colombia',
    hours: 'Lunes a viernes, 9:00 a.m. – 12:00 m. y 1:00 – 4:00 p.m.',
  },
  usOffice: {
    label: 'Oficina en Estados Unidos',
    address: '3338 Robert Trent Jones Dr.',
    city: 'Orlando, FL 32835, USA', // CONFIRMAR ciudad (el sitio anterior solo decía "Florida")
    phone: '+1 321 444 5862',
  },
};

export const social = [
  { name: 'Instagram', url: 'https://www.instagram.com/benglishamerica', icon: 'instagram' },
  { name: 'Facebook', url: 'https://www.facebook.com/benglishamerica', icon: 'facebook' },
  { name: 'TikTok', url: 'https://vm.tiktok.com/ZMepwgnYv', icon: 'tiktok' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UCRWA3ECxSo-wQ_CZFiMgt3Q', icon: 'youtube' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/b-english-america', icon: 'linkedin' },
  { name: 'X', url: 'https://x.com/benglishamerica', icon: 'x' },
];

// Herramientas del estudiante. Se eliminaron los enlaces rotos:
//  - beprogrammer.com.co (redirige a un sitio ajeno)
//  - cursosbenglishamerica.com/pagoslinea (404)
//  - bvirtualenglish.com/paypal-tarjetasv2 (formulario sin configurar)
export const tools = {
  campusAdults: { label: 'Campus virtual adultos', url: 'https://www.benglishvirtual.online/' },
  campusKids: { label: 'Campus virtual BeKids · BeTeens', url: 'https://www.benglishvirtual.online/kids/' },
  schedule: { label: 'Agenda tu clase', url: 'https://beprogrammer.benglishamerica.com/' },
};

// Opciones de pago con nombres claros (antes: "Prime La.", "PG LATAM", "Prime Of america").
export const payments = [
  {
    title: 'Pago en Colombia',
    entity: 'Prime Group LA S.A.S.',
    detail: 'Pesos colombianos. Tarjeta débito o crédito, PSE y otros medios disponibles en Bold.',
    provider: 'Bold',
    url: 'https://checkout.bold.co/payment/LNK_75313752HC',
  },
  {
    title: 'Pago Colombia · PG LATAM',
    entity: 'PG LATAM', // CONFIRMAR qué contratos se pagan por este link
    detail: 'Pesos colombianos. Úsalo solo si tu contrato indica PG LATAM como empresa.',
    provider: 'Bold',
    url: 'https://checkout.bold.co/payment/LNK_VKRQIJCFYQ',
  },
  {
    title: 'Pago internacional',
    entity: 'Prime Group of America LLC',
    detail: 'Dólares estadounidenses (USD) con tarjeta internacional.',
    provider: 'Stripe',
    url: 'https://buy.stripe.com/00g7tX6Pj6DqeVG000',
  },
];

// ----------------------------------------------------------------------------
//  PROGRAMAS
//  Se mantienen los slugs del sitio anterior para no perder posicionamiento.
// ----------------------------------------------------------------------------
export const programs = [
  {
    slug: 'benglish',
    name: 'BeEnglish',
    audience: '16 años en adelante',
    color: 'magenta',
    icon: 'cap',
    short: 'Inglés fluido dedicando de 3 a 5 horas a la semana.',
    heroTitle: 'Alcanza un inglés fluido con <em>3 a 5 horas</em> a la semana',
    heroText:
      'Nuestro programa insignia para jóvenes desde los 16 años y adultos. Aprendes como aprendiste tu primer idioma: viendo, escuchando y repitiendo, con acompañamiento de un docente en cada etapa.',
    forWho: [
      ['Entiendes, pero no te atreves a hablar', 'Te bloqueas cuando tienes que responder en inglés, aunque reconoces muchas palabras.'],
      ['Necesitas inglés para crecer', 'Una oferta laboral, un ascenso, un viaje o una beca te están esperando.'],
      ['Ya lo intentaste y lo dejaste', 'Buscas un método con horarios flexibles y alguien que te acompañe hasta terminar.'],
    ],
    outcomes: [
      'Avanzas de nivel básico a avanzado en cuatro fases: Ice Breaker, Basic, Intermediate y Advanced.',
      'Ganas seguridad para conversar en situaciones reales.',
      'Entiendes a hablantes nativos en series, música y reuniones.',
      'Lees y escribes con fluidez para estudiar o trabajar.',
    ],
    details: [
      ['133 horas', 'de formación en 24 unidades'],
      ['8 meses', 'de programa + 4 meses opcionales'],
      ['50 min', 'por sesión, agendadas por ti'],
      ['B Check', 'asesoría semanal de seguimiento'],
    ],
    modes: ['presencial', 'virtual'],
  },
  {
    slug: 'bekids',
    name: 'BeKids',
    audience: 'Niños de 3 a 8 años',
    color: 'violet',
    icon: 'star',
    short: 'Metodología finlandesa Moomin: el inglés nunca fue tan divertido.',
    heroTitle: 'El inglés nunca fue <em>tan divertido</em>',
    heroText:
      'BeKids es nuestro programa para niños de 3 a 8 años, basado en la metodología finlandesa de Moomin Language School: aprenden jugando, cantando y explorando, en grupos pequeños y con docentes especializados en primera infancia.',
    forWho: [
      ['Primer contacto con el inglés', 'Tu hijo aprende el idioma de forma natural, sin presión y a su ritmo.'],
      ['Quieres reforzar lo del colegio', 'Complementamos su proceso escolar con práctica oral y juego.'],
      ['Buscas algo más que clases', 'Hace parte del Moomin Club: eventos, cursos vacacionales y comunidad.'],
    ],
    outcomes: [
      'Comprende instrucciones, canciones y cuentos en inglés.',
      'Pierde el miedo a hablar y repite expresiones con naturalidad.',
      'Desarrolla las cuatro habilidades: escuchar, hablar, leer y escribir.',
      'Aprende con material lúdico y plataforma digital para casa.',
    ],
    details: [
      ['Moomin', 'Language School, metodología finlandesa'],
      ['Grupos', 'pequeños por edad'],
      ['Campus', 'virtual para practicar en casa'],
      ['Moomin Club', 'eventos y cursos vacacionales'],
    ],
    modes: ['presencial', 'virtual'],
  },
  {
    slug: 'beteens',
    name: 'BeTeens',
    audience: 'Jóvenes de 9 a 15 años',
    color: 'blue',
    icon: 'music',
    short: 'Inglés que se habla, se escucha y se vive, con Singit.',
    heroTitle: 'Inglés que se <em>habla, se escucha</em> y se vive',
    heroText:
      'BeTeens conecta el inglés con lo que a los jóvenes de 9 a 15 años ya les gusta: música, series, videojuegos y redes. Con Singit Digital English Lab aprenden con canciones reales y practican todos los días.',
    forWho: [
      ['Le cuesta el inglés del colegio', 'Lo convertimos en algo que quiere practicar, no en una tarea más.'],
      ['Ya tiene buen nivel', 'Lo llevamos a hablar con fluidez y a prepararse para certificarse.'],
      ['Piensa en estudiar afuera', 'Le damos bases para intercambios, becas y exámenes internacionales.'],
    ],
    outcomes: [
      'Entiende letras, expresiones y frases reales del inglés.',
      'Mejora su pronunciación cantando y repitiendo.',
      'Gana confianza para hablar frente a otros.',
      'Se prepara para certificaciones internacionales desde los 15 años.',
    ],
    details: [
      ['Singit', 'Digital English Lab con música real'],
      ['Docentes', 'especializados en adolescentes'],
      ['Campus', 'virtual BeTeens'],
      ['Eventos', 'y experiencias del club'],
    ],
    modes: ['presencial', 'virtual'],
  },
  {
    slug: 'bevirtual',
    name: 'BeVirtual',
    audience: 'Adultos · 100 % online',
    color: 'cyan',
    icon: 'screen',
    short: 'Clases en vivo y campus 24/7 desde cualquier lugar.',
    heroTitle: 'Inglés <em>100 % online</em>, a tu ritmo',
    heroText:
      'Clases en vivo con docentes, campus virtual disponible las 24 horas y horarios para cada agenda. Estudia desde casa, la oficina o cualquier país, con el mismo acompañamiento que en sede.',
    forWho: [
      ['Tu agenda no da para desplazarte', 'Ahorras el tiempo del trayecto y estudias donde estés.'],
      ['Vives fuera de nuestras ciudades', 'Accedes al programa completo desde cualquier lugar del mundo.'],
      ['Prefieres la tecnología', 'Plataforma interactiva, app y clases en vivo en un solo lugar.'],
    ],
    outcomes: [
      'Clases en vivo con docentes, no solo videos grabados.',
      'Práctica diaria en la plataforma interactiva.',
      'Seguimiento profesional de tu avance.',
      'La misma ruta de niveles y certificación que el programa presencial.',
    ],
    details: [
      ['24/7', 'acceso al campus virtual'],
      ['En vivo', 'clases con docentes'],
      ['Flexible', 'amplia variedad de horarios'],
      ['Global', 'estudia desde cualquier país'],
    ],
    modes: ['virtual'],
  },
  {
    slug: 'besenior',
    name: 'BeSenior',
    audience: 'Adultos mayores',
    color: 'gold',
    icon: 'chat',
    short: 'Inglés para la vida diaria, sin afán y en buena compañía.',
    heroTitle: 'Inglés para la <em>vida diaria</em>',
    heroText:
      'Un programa conversacional, paciente y práctico. Aprende a presentarte, viajar, pedir en un restaurante o hablar con tu familia en el exterior, a tu ritmo y en un grupo que te acompaña.',
    forWho: [
      ['Quieres viajar con confianza', 'Aeropuertos, hoteles, restaurantes y direcciones sin depender de nadie.'],
      ['Tienes familia en el exterior', 'Habla con tus nietos y tu familia en su idioma.'],
      ['Buscas mantener la mente activa', 'Aprender un idioma en comunidad es uno de los mejores ejercicios.'],
    ],
    outcomes: [
      'Presentarte y hablar de tu familia, tu rutina y tus pasatiempos.',
      'Desenvolverte en restaurantes, compras y viajes.',
      'Pedir y dar direcciones con seguridad.',
      'Contar experiencias pasadas en conversaciones sencillas.',
    ],
    details: [
      ['Presencial', 'en sede'],
      ['Conversación', 'como eje de cada clase'],
      ['Guiadas', 'paso a paso por el docente'],
      ['Acompañadas', 'con seguimiento personal'],
    ],
    modes: ['presencial', 'virtual'],
  },
  {
    slug: 'bechamps',
    name: 'BeChamps',
    audience: 'Deportistas',
    color: 'green',
    icon: 'trophy',
    short: 'El inglés de los campeones: becas, contratos y escenarios internacionales.',
    heroTitle: 'El inglés de los <em>campeones</em>',
    heroText:
      'BeChamps es el programa de inglés con enfoque 100 % deportivo. Prepara a deportistas para becas, contratos, patrocinios, ruedas de prensa y la vida en el exterior. Somos patrocinadores oficiales del deporte profesional colombiano.',
    forWho: [
      ['Sueñas con una beca deportiva', 'Te preparas para entrevistas, exámenes y la vida universitaria afuera.'],
      ['Te están viendo los scouts', 'Te comunicas con entrenadores, agentes y compañeros con autoridad.'],
      ['Ya compites a nivel profesional', 'Manejas ruedas de prensa, contratos y patrocinadores en inglés.'],
    ],
    outcomes: [
      'Vocabulario técnico de tu deporte y del mundo deportivo.',
      'Preparación para escenarios internacionales: prensa, scouts y vestuario.',
      'Comunicación con seguridad frente a cámaras y entrenadores.',
      'Bases para certificaciones exigidas por universidades extranjeras.',
    ],
    details: [
      ['100 %', 'enfoque deportivo'],
      ['Clubes', 'profesionales aliados'],
      ['Becas', 'preparación para aplicar'],
      ['Experience', 'campamentos con clubes internacionales'],
    ],
    modes: ['presencial', 'virtual'],
  },
  {
    slug: 'beimmersion',
    name: 'BeImmersion',
    audience: 'Estudiar inglés en el exterior',
    color: 'red',
    icon: 'plane',
    short: 'Vive el inglés en Estados Unidos, Canadá, Reino Unido, Malta o Australia.',
    heroTitle: 'Vive el inglés <em>donde se habla</em>',
    heroText:
      'Programas de inmersión en nuestras sedes y escuelas aliadas en Estados Unidos, Canadá, Reino Unido, Malta y Australia. Estudia, convive y habla inglés en contextos reales, con acompañamiento desde Colombia.',
    forWho: [
      ['Quieres acelerar tu nivel', 'Nada reemplaza semanas hablando inglés todo el día.'],
      ['Vas a estudiar o trabajar afuera', 'Llegas preparado al ritmo y la cultura del país.'],
      ['Tu empresa necesita resultados rápidos', 'Programas de inmersión corporativa para equipos.'],
    ],
    outcomes: [
      'Clases en escuelas e instituciones aliadas en el exterior.',
      'Práctica diaria del idioma en situaciones reales.',
      'Preparación previa en Colombia antes de viajar.',
      'Acompañamiento en la elección de destino y programa.',
    ],
    details: [
      ['9', 'sedes internacionales'],
      ['5', 'países de destino'],
      ['Previa', 'preparación antes del viaje'],
      ['Empresas', 'programas corporativos de inmersión'],
    ],
    modes: ['exterior'],
  },
];

export const corporate = {
  slug: 'corporativo',
  name: 'Empresas',
  heroTitle: 'Inglés corporativo para empresas que <em>quieren crecer</em>',
  heroText: `Con más de ${site.yearsExperience} años de experiencia, diseñamos programas de inglés a la medida de cada organización: por niveles, por cargos y con reportes de avance para talento humano.`,
  audiences: [
    'Empresas privadas',
    'Entidades públicas',
    'Fondos de empleados y cooperativas',
    'Universidades',
    'Organizaciones con proyección internacional',
  ],
  modes: [
    ['Presencial', 'En tu empresa o en nuestras sedes.'],
    ['Virtual', 'Clases en vivo y campus 24/7 para equipos distribuidos.'],
    ['Mixta', 'Lo mejor de ambos formatos según los horarios del equipo.'],
    ['Inmersión', 'Programas en Estados Unidos, Canadá o Reino Unido.'],
  ],
};

// ----------------------------------------------------------------------------
//  SEDES
// ----------------------------------------------------------------------------
// Direcciones y mapas tomados del sitio anterior (fotos de fachada y mapas de /sedes-colombia/).
const gmap = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
export const sedesColombia = [
  {
    city: 'Madrid', place: 'C.C. Hacienda Casablanca', address: 'Local 85-86, 2.º piso', img: 'madrid',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.2491297235497!2d-74.25950752418665!3d4.726734441429611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f7836c22928ef%3A0x1458d363dfbe086b!2sC.C.Casablanca%2C%20Madrid%2C%20Cundinamarca!5e0!3m2!1sen!2sco!4v1768233410271!5m2!1sen!2sco',
  },
  {
    city: 'Bogotá', place: 'Villa del Prado', address: 'Calle 174A # 54C-28', img: 'villa-del-prado',
    map: contact.headOffice.map,
  },
  {
    city: 'Bogotá', place: 'C.C. Unicentro de Occidente', address: 'Carrera 111C # 86-05, Local 2-01', img: 'unicentro-occidente',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.2684158820566!2d-74.11700192418671!3d4.723372241458874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f84a36dfde1f1%3A0x79e1b6f518dfe580!2sCC%20Unicentro%20de%20Occidente!5e0!3m2!1sen!2sco!4v1768232897395!5m2!1sen!2sco',
  },
  {
    city: 'Mosquera', place: 'C.C. Ecoplaza', address: 'Local 240', img: 'mosquera',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.3317001331434!2d-74.22427962418665!3d4.712322941554959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f7801081bfef7%3A0x19fe5e58b776dff8!2sEcoplaza%20Centro%20Comercial!5e0!3m2!1sen!2sco!4v1768233616460!5m2!1sen!2sco',
  },
  {
    city: 'Fusagasugá', place: 'C.C. Avenida Las Palmas', address: 'Local 147', img: 'fusagasuga',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.3572464273775!2d-74.37632312418692!3d4.343879244645824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f0550200e6583%3A0x31e0b3ed5fd34a75!2sLas%20Palmas%20Centro%20Comercial!5e0!3m2!1sen!2sco!4v1768233267205!5m2!1sen!2sco',
  },
  {
    city: 'Duitama', place: 'C.C. Innovo Plaza', address: 'Calle 18 # 12-53, Local 201, 2.º piso', img: 'duitama',
    map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.1652006838367!2d-73.03471792418502!3d5.832321030807515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e6a3f09315dc3d5%3A0x74955b318332f60b!2sInnovo%20Plaza%20-%20Mall!5e0!3m2!1sen!2sco!4v1768233098587!5m2!1sen!2sco',
  },
  {
    city: 'Medellín', place: 'Cerca al Estadio Atanasio Girardot', address: 'Carrera 74 # 49-87', img: 'medellin', // CONFIRMAR que siga activa
    map: gmap('Carrera 74 # 49-87, Medellín, Antioquia'),
  },
  {
    city: 'Bogotá', place: 'Ciudad Montes', address: 'Calle 8 Sur # 38A-10', img: 'ciudad-montes',
    map: gmap('Calle 8 Sur # 38A-10, Ciudad Montes, Bogotá'), mapsUrl: 'https://share.google/7qNYYO9WyYnZ3cK9d',
  },
];

export const sedesInternacionales = [
  { country: 'Estados Unidos', flag: '🇺🇸', city: 'Orlando', school: 'Valencia College', address: '1800 S Kirkman Rd, Orlando, FL 32811', img: 'orlando' },
  { country: 'Estados Unidos', flag: '🇺🇸', city: 'Denver', school: '', address: '1888 N Sherman St, Ste 200, Denver, CO 80203', img: 'denver' },
  { country: 'Estados Unidos', flag: '🇺🇸', city: 'Chicago', school: 'GT Chicago', address: '816 S Michigan Ave, Chicago, IL 60605', img: 'chicago' },
  { country: 'Estados Unidos', flag: '🇺🇸', city: 'Chicago', school: 'Midwestern Career College', address: '100 S Wacker Dr, LL1-50, Chicago, IL 60606', img: 'chicago-2' },
  { country: 'Canadá', flag: '🇨🇦', city: 'Vancouver', school: '', address: '549 Howe St, 6th Floor, Vancouver, BC V6C 2C2', img: 'vancouver' },
  { country: 'Canadá', flag: '🇨🇦', city: 'Toronto', school: '', address: '5 Park Home Ave, North York, ON M2N 6L4', img: 'toronto' },
  { country: 'Reino Unido', flag: '🇬🇧', city: 'Londres', school: '', address: '167 Queensway, London W2 4SB', img: 'london' },
  { country: 'Malta', flag: '🇲🇹', city: 'Swieqi', school: '', address: '128 Triq is-Sirk, Swieqi SWQ 3211', img: 'malta' },
  { country: 'Australia', flag: '🇦🇺', city: 'Sídney', school: '', address: '208 Clarence Street, Sydney NSW 2000', img: 'sidney' },
].map((s) => ({ ...s, map: gmap(s.address) }));

// Patrocinios del deporte profesional (piezas publicadas en /bechamps/ del sitio anterior).
export const sponsors = [
  { img: 'fortaleza', club: 'Fortaleza', caption: 'Fight with passion' },
  { img: 'llaneros', club: 'Llaneros', caption: 'No limits, just goals' },
  { img: 'fortaleza-vs-llaneros', club: 'Fortaleza vs. Llaneros', caption: 'Respect, effort and heart' },
  { img: 'real-cudi', club: 'Real Cudi', caption: 'Be brave, play strong' },
  { img: 'envigado', club: 'Envigado', caption: 'Never stop fighting' },
];

// Testimonios en video (los mismos del inicio del sitio anterior).
export const testimonials = [
  { id: 'zjEU54wjfjQ', name: 'Nicolás Rueda', program: 'BeEnglish' },
  { id: '1hWNax7f-fE', name: 'Jorge Quintero', program: 'BeImmersion Orlando' },
  { id: 'J6nfbgGUFXs', name: 'Sergio', program: 'BeImmersion Orlando' },
];

export const certifications = [
  { name: 'Linguaskill', by: 'Cambridge English', age: 'Desde 16 años' },
  { name: 'TOEFL ITP', by: 'ETS', age: '' },
  { name: 'ELASH', by: 'College Board', age: 'Desde 15 años' },
  { name: 'CAL-EPT', by: 'Center for Applied Linguistics', age: 'Desde 15 años' },
];

// Imágenes de cada programa (logo blanco + foto), traídas del sitio anterior.
const media = {
  benglish: { logo: 'benglish', photo: 'estudiantes', photo2: 'benglish-aspiracional' },
  bekids: { logo: 'bekids', photo: 'sofi-moomin', photo2: 'moomin-metodo', photoBox: true },
  beteens: { logo: 'beteens', photo: 'beteens-jovenes', photo2: 'beteens-canta' },
  bevirtual: { logo: 'bevirtual', photo: 'bevirtual', photo2: 'beteens-singit' },
  besenior: { logo: 'besenior', photo: 'besenior', photo2: 'besenior-pareja' },
  bechamps: { logo: 'bechamps', photo: 'bechamps-nino', photo2: 'bechamps-camp-2' },
  beimmersion: { logo: '', photo: 'estudiante-portatil', photo2: '' },
};
programs.forEach((p) => Object.assign(p, media[p.slug]));
corporate.logo = 'becorp';
corporate.photo = 'corporativo';
corporate.photo2 = 'corporativo-equipo';

// ----------------------------------------------------------------------------
//  MEMBRESÍA (fuente: "BENGLISH Training Club – Presentación Comercial")
// ----------------------------------------------------------------------------
export const painPoints = [
  ['Poca práctica', 'Mucha teoría, poca conversación', 'Sabes la gramática, pero te bloqueas cuando toca hablar con alguien de verdad.'],
  ['Horarios', 'Tu agenda no da', 'Trabajo, estudio, familia: los cursos tradicionales no se adaptan a tu vida.'],
  ['Constancia', 'Empiezas y lo dejas', 'Sin acompañamiento ni metas cortas, la motivación se pierde a las pocas semanas.'],
];

export const membership = [
  ['mic', '2 Master Class semanales', 'En vivo con profesor nativo, enfocadas en práctica y conversación.'],
  ['calendar', 'Clases diarias', 'Múltiples horarios que agendas según tu disponibilidad.'],
  ['laptop', 'Campus virtual 24/7', 'Material, ejercicios y videos por unidad, disponibles todo el año.'],
  ['flame', 'Racha semanal', 'Un reto de constancia que te mantiene entrenando.'],
  ['music', 'Apps de práctica', 'B Singit para pronunciación y oído con música.'],
  ['gift', 'Beneficios de aliados', 'Descuentos y ventajas con la red de aliados del club.'],
];

export const plans = [
  {
    name: 'CLUB', mode: '100 % online',
    items: ['2 Master Class semanales con profesores nativos', 'Clases diarias y campus 24/7', 'Beneficios de aliados'],
  },
  {
    name: 'PLUS', mode: 'Online + presencial', featured: true,
    items: ['Todo lo del plan CLUB', 'Sesiones presenciales en el Club House', 'Combina ambas modalidades'],
  },
  {
    name: 'ELITE', mode: 'Certificación internacional',
    items: ['Todo lo del plan PLUS', 'Preparación y prueba de certificación internacional', '<b>Membresía Bonus:</b> una membresía adicional de regalo', '<b>Power Hour:</b> 1 hora personalizada con profesor nativo para un objetivo puntual, como una entrevista de trabajo (una vez en todo el curso)'],
  },
];

// Tarifas 2026 de cada plan para la evaluación comercial privada.
// Mientras esté vacío, la presentación muestra "Tarifa 2026 vigente: te la presenta tu asesor".
export const planPrices = { CLUB: '', PLUS: '', ELITE: '' }; // CONFIRMAR tarifas 2026 (formato: '$0.000.000')

export const abroad = ['Estados Unidos', 'Canadá', 'Inglaterra', 'Australia', 'Nueva Zelanda', 'Malta'];

// ----------------------------------------------------------------------------
//  EVALUACIÓN COMERCIAL PRIVADA (reemplaza la presentación de Canva
//  "Web Benglish Adultos 2026"). Se publica en una URL aleatoria que NO se
//  enlaza desde el sitio, NO va al sitemap y lleva noindex. Para cambiar el
//  enlace, cambia `slug` y vuelve a compartirlo.
// ----------------------------------------------------------------------------
export const evaluation = {
  slug: 'p/lgh6spehg6fl',
  recognition: {
    title: 'Nota de Estilo',
    by: 'Concejo de Bogotá',
    text: 'Recibimos con orgullo este reconocimiento a nuestro compromiso con la excelencia. Es posible gracias a nuestros docentes, estudiantes y aliados.',
  },
  // Logos en /assets/img/convenios/<archivo>.webp (tomados de la presentación anterior de Canva).
  // [nombre, archivo, rol]
  sportsAllies: [
    ['Real Cundinamarca', 'real-cundinamarca', 'Patrocinador oficial'],
    ['Fortaleza C.E.I.F.', 'fortaleza', 'Patrocinador oficial'],
    ['Envigado F.C.', 'envigado', 'Aliado oficial'],
    ['Llaneros F.C.', 'llaneros', 'Patrocinador oficial'],
    ['Julifreestyle', 'julifreestyle', 'Embajadora de marca'],
  ],
  ambassadors: [ // Sin logo disponible
    ['Hermanas Villegas', 'Patrocinio oficial'],
    ['Machine_fs', 'Embajador de marca'],
  ],
  // CONFIRMAR que estos convenios sigan vigentes.
  nationalAllies: [
    ['Universidad Externado de Colombia', 'u-externado'], ['Universidad del Rosario', 'u-rosario'], ['Universidad de América', 'u-america'],
    ['Biomax', 'biomax'], ['Fondeponal', 'fondeponal'], ['Cooperbase', 'cooperbase'], ['FEPEP · Fondo de Empleados Grupo EPM', 'fepep'],
    ['Comfacundi', 'comfacundi'], ['Grupo Recordar', 'grupo-recordar'], ['Coopetrol', 'coopetrol'], ['Cavipetrol', 'cavipetrol'],
    ['Coasmedas', 'coasmedas'], ['PTG Colombia · Grupo Protegemos', 'ptg-colombia'],
  ],
  internationalAllies: [
    ['Hispanic Chamber of Commerce Metro Orlando', 'hispanic-orlando'], ['The Volusia Hispanic Chamber of Commerce', 'hispanic-volusia'],
    ['Webster University Saint Louis', 'webster'], ['Colorado School of English', 'colorado-school'], ['GT Chicago', 'gt'],
    ['MSU Denver', 'msu-denver'], ['Valencia College', 'valencia'], ['Bayswater', 'bayswater'],
    ['Life USA Orlando', 'life-usa'], ['Midwestern Career College', 'midwestern'], ['International House Malta', 'ih-malta'],
    ['Community College of Denver', 'ccd'], ['CEA · Commission on English Language Program Accreditation', 'cea'], ['ELASH · College Board', 'elash'],
    ['ACCET', 'accet'], ['Linguaskill · Cambridge', 'linguaskill'],
  ],

  // Paso 3 · Diagnóstico (lo diligencia el asesor con el prospecto; no se guarda nada).
  selfRating: ['Lectura', 'Escritura', 'Conversación'],
  obstacles: [
    ['motivacion', 'Motivación', 'flame', 'Racha semanal, comunidad del club y B Check semanal con tu coach: siempre sabes qué sigue.'],
    ['metodos', 'Métodos', 'repeat', 'Sistema natural (ver, escuchar, repetir) y 2 Master Class semanales con profesores nativos.'],
    ['horarios', 'Horarios', 'calendar', 'Clases diarias que agendas tú: lunes a viernes de 8:00 a.m. a 10:00 p.m. y sábados de 9:00 a.m. a 7:00 p.m.'],
    ['desplazamientos', 'Desplazamientos', 'pin', 'Plan CLUB 100 % online o la sede más cercana. Puedes combinar ambas con PLUS.'],
    ['tiempo', 'Tiempo', 'clock', 'De 3 a 5 sesiones de 50 minutos a la semana y campus 24/7 para avanzar cuando puedas.'],
  ],
  benefits: ['Profesión', 'Estudios', 'Negocios', 'Viajes', 'Crecimiento laboral'],
  commitment: [
    ['3 a 5', 'sesiones semanales de 50 minutos'],
    ['L–V', '8:00 a.m. – 10:00 p.m.'],
    ['Sáb.', '9:00 a.m. – 7:00 p.m.'],
    ['8 meses', 'de programa + 4 opcionales'],
  ],
  profile: [
    ['Interés', 'Quieres aprender y tienes una razón clara para hacerlo.'],
    ['Tiempo', 'Puedes reservar de 3 a 5 sesiones por semana.'],
    ['Permanencia', 'Te comprometes con los 8 meses del programa.'],
    ['Autonomía', 'Practicas en el campus y en las apps entre clases.'],
  ],

  // Paso 4 · Método
  learningStyles: [
    ['eye', 'Visual', 'Aprendes mejor con imágenes, video y esquemas.'],
    ['ear', 'Auditivo', 'Aprendes mejor escuchando, conversando y repitiendo.'],
    ['touch', 'Kinestésico', 'Aprendes mejor haciendo: juegos de rol, movimiento y práctica.'],
  ],
  traditional: ['Leer', 'Escribir', 'Gramática'],
  natural: ['Escuchar', 'Entender', 'Hablar', 'Leer', 'Escribir'],
  bSkills: [
    ['B Conversation', 'Conversación guiada en situaciones reales.'],
    ['B Grammar', 'Gramática en contexto, sin memorizar listas.'],
    ['B Pronunciation', 'Pronunciación con el Alfabeto Fonético Internacional (IPA).'],
    ['B Listening', 'Oído entrenado con acentos nativos.'],
    ['B Read & Write', 'Lectura y escritura para estudiar y trabajar.'],
    ['B Culture', 'Expresiones, costumbres y cultura de los países de habla inglesa.'],
    ['B Singit', 'Pronunciación y oído con música real, en la app y en el Digital English Lab.'],
  ],

  // Paso 5 · Membresía
  sessionFlow: [
    ['Begin', 'El coach rompe el hielo con preguntas y ejemplos y presenta el tema de forma clara y divertida.'],
    ['Build', 'Con ejemplos, el coach te lleva al eje central de la clase.'],
    ['Explain', 'El coach explica lo clave para que todo quede fácil y claro.'],
    ['Explore', 'Cierras con una actividad que muestra lo que aprendiste y resuelves tus dudas.'],
  ],
  bCheck: 'Es la clase principal de cada unidad: tu coach explica la gramática y los temas clave de forma clara y sencilla. Después practicas en el campus virtual para reforzar lo aprendido.',
  oralTest: 'Cada 4 unidades tu coach te hace preguntas en inglés sobre una situación real (role-play). Respondes con lo que aprendiste; apruebas con mínimo el 70 %.',
  cefrTarget: '', // CONFIRMAR nivel MCER que se alcanza al terminar (p. ej. 'A1 a B2'). Si está vacío no se muestra.
  material: ['Campus virtual 24/7', 'Libros digitales 24/7', 'App B Singit', 'Portal Agenda tu clase'],

  // Paso 6 · Certificación internacional (incluida en ELITE)
  // La presentación anterior se contradecía (8 semanas × 4 h vs. 2 veces por semana × 3 meses). Se dejó una sola versión.
  testPrep: { duration: '8 semanas', intensity: '4 horas por semana', includes: 'Material virtual de apoyo', method: 'Práctica real tipo examen' }, // CONFIRMAR
  competencies: [
    ['Speaking', 'Respuestas claras y bien estructuradas.'],
    ['Writing', 'Textos alineados a los criterios de evaluación.'],
    ['Use of Language', 'Gramática y vocabulario aplicados correctamente.'],
    ['Reading', 'Comprensión y análisis de textos académicos.'],
    ['Listening', 'Identificación precisa de ideas clave.'],
  ],

  // Paso 7 · Comparativo de mercado.
  // Cada total se CALCULA aquí (tarifa de referencia × cantidad) para que cualquier persona pueda verificarlo.
  // CONFIRMAR todas las tarifas y la fecha de consulta antes de usar la presentación.
  marketChecked: '2026', // CONFIRMAR mes de consulta, p. ej. 'enero de 2026'
  usdRate: 4000, // TRM usada para convertir tarifas en dólares. CONFIRMAR
  market: [
    { name: 'Colombo Americano', mode: 'Presencial (lun.–jue.)', duration: '12 a 16 meses', ref: '$6,0 M – $7,0 M por año, con materiales', calc: '× 1 a 1,33 años', min: 6000000, max: 7000000 * 16 / 12, method: 'Tradicional' },
    { name: 'Colombo Americano', mode: 'Virtual sincrónica', duration: '12 a 16 meses', ref: '$5,5 M – $6,5 M por año, con materiales', calc: '× 1 a 1,33 años', min: 5500000, max: 6500000 * 16 / 12, method: 'Tradicional' },
    { name: 'Smart', mode: 'Presencial y semipresencial', duration: '24 a 32 meses', ref: '$5,0 M – $6,0 M de contado', calc: 'Pago único', min: 5000000, max: 6000000, method: 'Mixta' },
    { name: 'American School Way', mode: 'Presencial', duration: '12 meses', ref: '$350.000 – $450.000 mensuales', calc: '× 12 meses', min: 350000 * 12, max: 450000 * 12, method: 'Mixta' },
    { name: 'Open English', mode: '100 % online', duration: '10 a 12 meses', ref: 'USD 80 – 100 mensuales', calc: '× 10 a 12 meses', usd: [80 * 10, 100 * 12], method: 'Autodidacta' },
    { name: 'Wall Street English', mode: 'Mixta (presencial + online)', duration: '10 a 12 meses', ref: '$3,5 M – $4,5 M por nivel', calc: '× 4 niveles', min: 3500000 * 4, max: 4500000 * 4, method: 'Mixta' },
    { name: 'Berlitz', mode: 'Online', duration: '8 a 10 meses', ref: '$4,8 M por nivel', calc: '× 4 niveles', min: 4800000 * 4, max: 4800000 * 4, method: 'Mixta' },
    { name: 'British Council', mode: 'Presencial', duration: '10 a 12 meses', ref: '$800.000 – $1,3 M mensuales + $400.000 de materiales cada 2 niveles', calc: '× 10 a 12 meses + 2 × $400.000', min: 800000 * 10 + 800000, max: 1300000 * 12 + 800000, method: 'Mixta' },
  ],

  // Guion del asesor: notas por paso, ocultas por defecto. El asesor las muestra con el botón
  // "Guion" de la barra o la tecla G, y el cliente no las ve mientras estén ocultas.
  advisorNotes: [
    'Preséntate y pregúntale su nombre, a qué se dedica y para qué quiere el inglés. Resalta el respaldo: años, estudiantes y el reconocimiento del Concejo de Bogotá.',
    'Pregúntale dónde vive o trabaja y muéstrale la sede más cercana. Si no hay una cerca, menciona la opción 100 % online.',
    'Haz las preguntas en orden y marca sus respuestas en pantalla: cada obstáculo que marques resalta su solución. Confirma el perfil del socio antes de seguir.',
    'Pregúntale cómo estudió antes y compáralo con el sistema natural. El test de estilos se hace después, en el campus virtual.',
    'Conecta cada beneficio con un obstáculo que marcó en el diagnóstico. Explica B Check y Oral Test con ejemplos.',
    'Úsalo solo si certificarse le sirve (estudios, trabajo o viajes). Es el argumento del plan ELITE.',
    'Déjalo comparar con calma y pregúntale: por método, ¿en cuál curso quieres estar? Y por inversión, ¿cuál se ajusta mejor?',
    'Recomienda el plan según el diagnóstico y haz las preguntas de cierre. Antes de firmar, explica el contrato, el derecho de retracto y los medios de pago oficiales.',
  ],

  // Paso 8 · Cierre
  closingQuestions: [
    'Menciona dos características que te hayan gustado de nuestro método.',
    '¿Consideras que con la Fórmula Benglish vas a lograr hablar inglés?',
    '¿Tienes alguna pregunta hasta el momento?',
    'Por metodología, ¿te sientes parte del club a partir de este momento?',
    'Por método, ¿qué plan quieres? Y por inversión, ¿cuál se ajusta mejor a ti?',
  ],
};
evaluation.market.forEach((r) => {
  if (r.usd) { r.min = r.usd[0] * evaluation.usdRate; r.max = r.usd[1] * evaluation.usdRate; }
  r.min = Math.round(r.min / 100000) * 100000;
  r.max = Math.round(r.max / 100000) * 100000;
});
evaluation.marketAverage = Math.round(
  evaluation.market.reduce((t, r) => t + (r.min + r.max) / 2, 0) / evaluation.market.length / 100000,
) * 100000;

// ----------------------------------------------------------------------------
//  EVALUACIÓN POR PROGRAMA. La portada privada (/p/<slug>/) pregunta para qué
//  programa es la asesoría y cada opción abre su propia evaluación en
//  /p/<slug>/<track>/. Los pasos, el diagnóstico y el cierre cambian según el programa.
//  Pasos disponibles: nosotros, presencia, destinos, diagnostico, metodo,
//  membresia, programa, certificacion, mercado, plan, cierre.
// ----------------------------------------------------------------------------
// Tarifas 2026 de los programas que no usan los planes CLUB/PLUS/ELITE. Vacío = no se muestra.
export const trackPrices = { kids: '', teens: '', senior: '', champs: '', immersion: '', empresas: '' }; // CONFIRMAR

const adultObstacles = evaluation.obstacles;
evaluation.tracks = [
  {
    slug: 'adultos', program: 'benglish', label: 'Adultos y jóvenes desde 16 años',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'membresia', 'certificacion', 'mercado', 'plan'],
    diag: {
      title: 'Cuéntanos de <em>ti</em>', ratingQ: '¿Cómo calificas tu inglés?', rating: evaluation.selfRating,
      expQ: '¿Has tenido alguna experiencia con el idioma?', expOptions: ['Sí', 'No'], expHint: 'Si la respuesta es sí: ¿dónde estudiaste y por qué no continuaste?',
      obstaclesQ: '¿Qué te ha impedido aprender inglés?', obstacles: adultObstacles,
      benefitsQ: 'Si hablaras inglés con fluidez, ¿en qué te beneficiaría?', benefits: evaluation.benefits,
      question: 'Si encuentras una metodología que te guste y resuelva esos obstáculos, <strong>¿la aprovechas?</strong>', profile: true,
    },
  },
  {
    slug: 'virtual', program: 'bevirtual', label: 'Adultos · 100 % online', recommend: 'CLUB',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'membresia', 'certificacion', 'mercado', 'plan'],
    diag: null, // usa el diagnóstico de adultos
  },
  {
    slug: 'kids', program: 'bekids', label: 'Niños de 3 a 8 años',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'programa', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>tu hijo</em>', intro: 'Estas preguntas son para la mamá, el papá o el acudiente.',
      expQ: '¿Qué edad tiene?', expOptions: ['3 a 4 años', '5 a 6 años', '7 a 8 años'],
      exp2Q: '¿Ha tenido contacto con el inglés?', exp2Hint: 'Si la respuesta es sí: ¿en el colegio, en casa o con apps?',
      obstaclesQ: '¿Qué te preocupa hoy?', obstacles: [
        ['aburre', 'Se aburre con el inglés', 'star', 'Aprende jugando, cantando y explorando con la metodología finlandesa de Moomin Language School.'],
        ['colegio', 'Lo del colegio no alcanza', 'cap', 'Complementamos su proceso escolar con práctica oral y juego.'],
        ['casa', 'No practica en casa', 'laptop', 'Material lúdico y plataforma digital para practicar en casa.'],
        ['atencion', 'Necesita atención personal', 'users', 'Grupos pequeños por edad y docentes especializados en primera infancia.'],
        ['desplazamientos', 'Desplazamientos', 'pin', 'Clases en la sede más cercana o de forma virtual.'],
      ],
      benefitsQ: '¿Qué esperas para tu hijo?', benefits: ['Que pierda el miedo a hablar', 'Apoyo para el colegio', 'Bilingüismo desde pequeño', 'Viajes en familia', 'Comunidad y eventos'],
      question: 'Si tu hijo aprende jugando, con una metodología que le guste, <strong>¿lo aprovechamos?</strong>',
    },
  },
  {
    slug: 'teens', program: 'beteens', label: 'Jóvenes de 9 a 15 años',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'programa', 'certificacion', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>tu hijo</em>', intro: 'Estas preguntas son para el joven y su acudiente.',
      ratingQ: '¿Cómo califica su inglés?', rating: evaluation.selfRating,
      expQ: '¿Ha estudiado inglés fuera del colegio?', expOptions: ['Sí', 'No'], expHint: 'Si la respuesta es sí: ¿dónde y por qué no continuó?',
      obstaclesQ: '¿Qué le ha impedido avanzar?', obstacles: [
        ['aburre', 'Le aburre el inglés del colegio', 'music', 'Lo conectamos con lo que ya le gusta: música, series y videojuegos, con Singit Digital English Lab.'],
        ['hablar', 'Le da pena hablar', 'mic', 'Practica cantando y repitiendo hasta ganar confianza para hablar frente a otros.'],
        ['practica', 'No practica entre clases', 'laptop', 'Campus virtual BeTeens y Singit para practicar todos los días.'],
        ['futuro', 'Quiere estudiar afuera', 'plane', 'Bases para intercambios, becas y exámenes internacionales desde los 15 años.'],
        ['desplazamientos', 'Desplazamientos', 'pin', 'Clases en la sede más cercana o de forma virtual.'],
      ],
      benefitsQ: 'Si hablara inglés con fluidez, ¿en qué le beneficiaría?', benefits: ['Colegio', 'Universidad', 'Intercambio o beca', 'Viajes', 'Certificarse'],
      question: 'Si encuentra una forma de aprender que de verdad le guste, <strong>¿la aprovechamos?</strong>',
    },
  },
  {
    slug: 'senior', program: 'besenior', label: 'Adultos mayores',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'programa', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>ti</em>', ratingQ: '¿Cómo calificas tu inglés?', rating: evaluation.selfRating,
      expQ: '¿Has tenido alguna experiencia con el idioma?', expOptions: ['Sí', 'No'], expHint: 'Si la respuesta es sí: ¿dónde estudiaste y por qué no continuaste?',
      obstaclesQ: '¿Qué te ha impedido aprender inglés?', obstacles: [
        ['miedo', 'Miedo a equivocarme', 'shield', 'Clases sin afán, guiadas paso a paso por el docente y en un grupo que te acompaña.'],
        ['metodos', 'Métodos difíciles', 'repeat', 'La conversación es el eje de cada clase: aprendes lo que vas a usar en la vida diaria.'],
        ['motivacion', 'Motivación', 'flame', 'Seguimiento personal y una comunidad que te impulsa a seguir.'],
        ['desplazamientos', 'Desplazamientos', 'pin', 'Clases en la sede más cercana o de forma virtual.'],
      ],
      benefitsQ: 'Si hablaras inglés, ¿para qué lo usarías?', benefits: ['Viajar', 'Hablar con mi familia en el exterior', 'Mantener la mente activa', 'Gusto personal'],
      question: 'Si encuentras un método paciente y práctico, <strong>¿lo aprovechas?</strong>',
    },
  },
  {
    slug: 'champs', program: 'bechamps', label: 'Deportistas',
    steps: ['nosotros', 'presencia', 'diagnostico', 'metodo', 'programa', 'certificacion', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>tu carrera</em>', ratingQ: '¿Cómo calificas tu inglés?', rating: evaluation.selfRating,
      expQ: '¿Has tenido alguna experiencia con el idioma?', expOptions: ['Sí', 'No'], expHint: '¿Qué deporte practicas y en qué nivel compites?',
      obstaclesQ: '¿Qué te ha impedido aprender inglés?', obstacles: [
        ['horarios', 'Entrenos y competencias', 'calendar', 'Modalidad presencial o virtual para acomodar el inglés a tu calendario deportivo.'],
        ['enfoque', 'Inglés que no sirve en mi deporte', 'trophy', 'Enfoque 100 % deportivo: vocabulario técnico de tu deporte y del mundo deportivo.'],
        ['prensa', 'Nervios frente a cámaras y entrenadores', 'mic', 'Preparación para ruedas de prensa, scouts y vestuario.'],
        ['beca', 'No sé cómo aplicar a una beca', 'cap', 'Preparación para aplicar a becas y bases para las certificaciones que piden las universidades.'],
      ],
      benefitsQ: 'Si hablaras inglés con fluidez, ¿en qué te beneficiaría?', benefits: ['Beca deportiva', 'Contrato en el exterior', 'Ruedas de prensa', 'Vida en el exterior', 'Estudios'],
      question: 'Si entrenas el inglés como entrenas tu deporte, <strong>¿lo aprovechas?</strong>',
    },
  },
  {
    slug: 'immersion', program: 'beimmersion', label: 'Estudiar inglés en el exterior',
    steps: ['nosotros', 'destinos', 'diagnostico', 'metodo', 'programa', 'certificacion', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>tu viaje</em>', ratingQ: '¿Cómo calificas tu inglés?', rating: evaluation.selfRating,
      expQ: '¿Ya tienes un destino en mente?', expOptions: ['Sí', 'Todavía no'], expHint: '¿Cuál, cuándo y por cuánto tiempo?',
      obstaclesQ: '¿Qué te preocupa del viaje?', obstacles: [
        ['nivel', 'Mi nivel actual', 'chat', 'Preparación previa en Colombia antes de viajar.'],
        ['destino', 'No sé a dónde ir', 'globe', 'Te acompañamos a elegir destino y programa entre nuestras sedes y escuelas aliadas.'],
        ['entender', 'Llegar y no entender', 'ear', 'Práctica diaria del idioma en situaciones reales desde el primer día.'],
        ['equipo', 'Necesito resultados para mi equipo', 'handshake', 'Programas de inmersión corporativa para equipos.'],
      ],
      benefitsQ: '¿Para qué quieres vivir el inglés afuera?', benefits: ['Estudiar afuera', 'Trabajar afuera', 'Acelerar mi nivel', 'Viajar', 'Certificarme'],
      question: 'Si llegas preparado y acompañado, <strong>¿te animas a vivir el inglés donde se habla?</strong>',
    },
  },
  {
    slug: 'empresas', program: 'corporativo', label: 'Empresas y organizaciones',
    steps: ['nosotros', 'presencia', 'diagnostico', 'programa', 'cierre'],
    diag: {
      title: 'Cuéntanos de <em>tu equipo</em>',
      expQ: '¿Cuántas personas tomarían el programa?', expOptions: ['1 a 10', '11 a 50', '51 a 200', 'Más de 200'],
      exp2Q: '¿Tienen colaboradores en varias ciudades?', exp2Hint: '¿Qué cargos y qué niveles de inglés tienen hoy?',
      obstaclesQ: '¿Qué retos tienen hoy con el inglés?', obstacles: [
        ['horarios', 'Horarios del equipo', 'calendar', 'Modalidad presencial, virtual o mixta según los horarios del equipo.'],
        ['ciudades', 'Equipos en varias ciudades', 'laptop', 'Clases en vivo y campus 24/7 para equipos distribuidos.'],
        ['niveles', 'Niveles distintos', 'users', 'Programas por niveles y por cargos.'],
        ['resultados', 'Medir resultados', 'file', 'Reportes de avance para talento humano.'],
        ['rapido', 'Resultados rápidos', 'plane', 'Programas de inmersión en Estados Unidos, Canadá o Reino Unido.'],
      ],
      benefitsQ: '¿Para qué necesita inglés la organización?', benefits: ['Clientes internacionales', 'Expansión a otros países', 'Desarrollo del talento', 'Beneficio para empleados'],
      question: 'Si el programa se adapta a la operación y mide resultados, <strong>¿lo implementamos?</strong>',
    },
  },
];
evaluation.tracks.find((t) => t.slug === 'virtual').diag = evaluation.tracks[0].diag;

// Guion del asesor por paso; `notesBy` cambia la nota de un paso en un programa.
evaluation.stepNotes = {
  nosotros: evaluation.advisorNotes[0],
  presencia: evaluation.advisorNotes[1],
  destinos: 'Pregúntale a qué país le gustaría ir y para qué: estudiar, trabajar o acelerar su nivel. Muéstrale las sedes y escuelas aliadas de ese destino.',
  diagnostico: evaluation.advisorNotes[2],
  metodo: evaluation.advisorNotes[3],
  membresia: evaluation.advisorNotes[4],
  programa: 'Conecta cada parte del programa con lo que marcó en el diagnóstico.',
  certificacion: evaluation.advisorNotes[5],
  mercado: evaluation.advisorNotes[6],
  plan: evaluation.advisorNotes[7],
  cierre: 'Resume lo que necesita, presenta la tarifa vigente del programa y haz las preguntas de cierre. Antes de firmar, explica el contrato, el derecho de retracto y los medios de pago oficiales.',
};
evaluation.notesBy = {
  kids: {
    diagnostico: 'Las preguntas son para el acudiente. Marca sus respuestas: cada preocupación resalta cómo la resolvemos.',
    metodo: 'Explica que los niños aprenden como aprendieron su primer idioma: jugando, cantando y explorando. Apóyate en la metodología Moomin.',
  },
  teens: {
    diagnostico: 'Haz las preguntas al joven y deja que el acudiente complete. Cada obstáculo que marques resalta su solución.',
    certificacion: 'Úsalo si el joven tiene 15 años o más o piensa estudiar afuera: ELASH y CAL-EPT se presentan desde los 15 años.',
  },
  empresas: {
    nosotros: 'Preséntate y pregunta por la organización: sector, tamaño y para qué necesitan el inglés. Resalta el respaldo y los convenios con empresas.',
    diagnostico: 'Pregunta cuántas personas, qué cargos y para qué necesitan el inglés. Marca los retos: cada uno resalta cómo lo resolvemos.',
    cierre: 'Resume las necesidades, propone la modalidad y acuerda el siguiente paso: propuesta formal o reunión con talento humano.',
  },
};

// Preguntas de cierre para los programas sin planes CLUB/PLUS/ELITE.
evaluation.closingBy = {
  kids: ['¿Qué fue lo que más te gustó del programa para tu hijo?', '¿Crees que con esta metodología va a disfrutar el inglés?', '¿Tienes alguna pregunta hasta el momento?', '¿Qué modalidad le funciona mejor: presencial o virtual?'],
  teens: ['¿Qué fue lo que más le gustó del programa?', '¿Crees que con Singit y el método Benglish va a practicar más?', '¿Tienen alguna pregunta hasta el momento?', '¿Qué modalidad les funciona mejor: presencial o virtual?'],
  senior: ['Menciona dos cosas que te hayan gustado del programa.', '¿Te sientes cómodo con este ritmo de aprendizaje?', '¿Tienes alguna pregunta hasta el momento?', '¿Prefieres estudiar en la sede o de forma virtual?'],
  champs: ['¿Qué parte del programa le sirve más a tu carrera?', '¿Te ves usando el inglés en tu próxima competencia o entrevista?', '¿Tienes alguna pregunta hasta el momento?', '¿Qué modalidad se ajusta mejor a tus entrenos?'],
  immersion: ['¿Qué destino te llamó más la atención?', '¿Cuándo te gustaría viajar y por cuánto tiempo?', '¿Tienes alguna pregunta hasta el momento?', '¿Quieres empezar la preparación en Colombia antes de viajar?'],
  empresas: ['¿Qué modalidad se ajusta mejor a la operación?', '¿Quién más debe participar en la decisión?', '¿Tienen alguna pregunta hasta el momento?', '¿Agendamos la presentación de la propuesta formal?'],
};

// ----------------------------------------------------------------------------
//  PROGRAMA DE ALIADOS (fuente: "BENGLISH Training Club – Propuesta para Aliados")
// ----------------------------------------------------------------------------
export const allies = {
  why: [
    ['Tu gente', 'Un beneficio que transforma', 'El inglés abre puertas a mejores empleos, ascensos y oportunidades en el exterior. Tu comunidad lo recibe con condiciones exclusivas.'],
    ['Tu organización', 'Bienestar sin costo', 'Amplías tu portafolio de beneficios y fortaleces la fidelización, sin inversión de tu parte.'],
    ['Tu marca', 'Visibilidad y conexiones', 'Entras a una red de aliados con espacios de networking y presencia ante la comunidad de socios del club.'],
  ],
  perks: [
    ['10%', 'de descuento en la inscripción', 'En cualquier plan de membresía: CLUB, PLUS o ELITE. Para colaboradores, afiliados o clientes del aliado y sus familias.'],
    ['US$100', 'de descuento en todos los cursos en el exterior', 'Estados Unidos, Canadá, Inglaterra, Australia, Nueva Zelanda y Malta, con nuestra red de instituciones aliadas.'],
  ],
  network: [
    ['users', 'Encuentros de networking', 'Espacios periódicos en nuestro Club House para conectar con las demás empresas aliadas.'],
    ['megaphone', 'Visibilidad de tu marca', 'Presencia en el directorio de aliados y en los canales de comunicación del club.'],
    ['handshake', 'Beneficios cruzados', 'Tus productos o servicios pueden llegar como beneficio a los socios del club y a otros aliados.'],
    ['globe', 'Conexión internacional', 'Una red con presencia en Colombia y Estados Unidos y convenios con instituciones en seis países.'],
  ],
  steps: [
    ['Firmamos el convenio', 'Sin costo para la organización aliada.'],
    ['Lanzamos juntos', 'Te entregamos piezas de comunicación y un código de aliado para tus canales internos.'],
    ['Tu gente se inscribe', 'Accede al 10% en la inscripción y a los US$100 en cursos en el exterior con el código.'],
    ['Entras a la red', 'Te invitamos a los encuentros de networking y te sumamos al directorio de aliados.'],
  ],
  inHouse: ['Business English', 'Customer Service English', 'Health English', 'Tourism English'],
};
