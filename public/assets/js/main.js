// Be English Training Club — interacciones (sin dependencias)
(function () {
  document.documentElement.classList.remove('no-js');

  // Menú móvil
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('menu-open', open);
    });
    // Cerrar el menú al seguir un enlace (incluidas anclas como /#club)
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) menuBtn.click();
    }));
  }

  // Desplegables accesibles (clic, teclado y hover en escritorio)
  const items = document.querySelectorAll('.nav__item');
  const closeAll = (except) => items.forEach((it) => {
    if (it !== except) {
      it.classList.remove('is-open');
      const b = it.querySelector('.nav__toggle');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
  });
  const desktop = window.matchMedia('(min-width: 1201px)');
  items.forEach((item) => {
    const btn = item.querySelector('.nav__toggle');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Si el hover ya lo abrió en escritorio, el clic lo mantiene abierto.
      if (desktop.matches && item.dataset.hover === '1') { item.dataset.hover = '0'; return; }
      const open = !item.classList.contains('is-open');
      closeAll(item);
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    item.addEventListener('mouseenter', () => { if (desktop.matches) { closeAll(item); item.classList.add('is-open'); item.dataset.hover = '1'; btn.setAttribute('aria-expanded', 'true'); } });
    item.addEventListener('mouseleave', () => { if (desktop.matches) { item.classList.remove('is-open'); item.dataset.hover = '0'; btn.setAttribute('aria-expanded', 'false'); } });
  });
  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
      if (nav && nav.classList.contains('is-open')) menuBtn.click();
    }
  });

  // Aparición al hacer scroll
  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  } else {
    reveal.forEach((el) => el.classList.add('is-visible'));
  }

  // Formularios de contacto -> WhatsApp con el mensaje armado.
  // (Cuando exista un CRM o endpoint propio, reemplazar este envío por un fetch.)
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const error = form.querySelector('.form__error');
      if (!form.checkValidity()) {
        if (error) { error.textContent = 'Revisa los campos marcados: todos los obligatorios deben estar completos y debes aceptar el tratamiento de datos.'; error.classList.add('is-visible'); }
        form.reportValidity();
        return;
      }
      if (error) error.classList.remove('is-visible');
      const data = new FormData(form);
      const lines = [form.dataset.intro || 'Hola, quiero información.'];
      const labels = { nombre: 'Nombre', telefono: 'Teléfono', email: 'Correo', programa: 'Programa', sede: 'Sede o modalidad', empresa: 'Empresa', empleados: 'Personas a capacitar', mensaje: 'Mensaje' };
      for (const [k, v] of data.entries()) {
        if (labels[k] && String(v).trim()) lines.push(`${labels[k]}: ${String(v).trim()}`);
      }
      const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener');
      form.reset();
      const ok = form.querySelector('.form__ok');
      if (ok) { ok.hidden = false; }
    });
  });

  // Testimonios: carga el video de YouTube solo al hacer clic (más rápido y privado)
  document.querySelectorAll('.video-card__play').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
      f.title = btn.getAttribute('aria-label') || 'Video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  });

  // Año del footer
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
