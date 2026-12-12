// Evaluación comercial privada: diagnóstico interactivo, paso activo y navegación con teclado.
// Nada de lo que se marca se guarda ni se envía.
(function () {
  // Calificación 1–10
  document.querySelectorAll('.ev-range input').forEach((r) => {
    const out = r.nextElementSibling;
    r.addEventListener('input', () => { out.textContent = r.value; });
  });

  // Sí / No (una sola opción)
  document.querySelectorAll('.ev-toggle').forEach((g) => {
    g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  });

  // Opciones múltiples; los obstáculos resaltan su solución
  const solutions = document.querySelector('.ev-solutions');
  document.querySelectorAll('.ev-pick').forEach((g) => {
    g.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      if (g.dataset.group === 'obstacles' && solutions) {
        const on = [...g.querySelectorAll('[aria-pressed="true"]')].map((x) => x.dataset.key);
        solutions.classList.toggle('has-any', on.length > 0);
        solutions.querySelectorAll('[data-solution]').forEach((s) => s.classList.toggle('is-on', on.includes(s.dataset.solution)));
      }
    });
  });

  // Paso activo en la barra
  const links = [...document.querySelectorAll('.ev-nav a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + 120;
    let idx = 0;
    sections.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
    links.forEach((a, i) => a.classList.toggle('is-active', i === idx));
    return idx;
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // Teclado: → / ← para pasar de paso durante la presentación
  document.addEventListener('keydown', (e) => {
    if ((e.target.closest && e.target.closest('input, textarea, select')) || e.altKey || e.ctrlKey || e.metaKey) return;
    const idx = setActive();
    let next = null;
    if (e.key === 'ArrowRight') next = Math.min(idx + 1, sections.length - 1);
    if (e.key === 'ArrowLeft') next = Math.max(idx - 1, 0);
    if (next === null || next === idx) return;
    e.preventDefault();
    sections[next].scrollIntoView({ behavior: 'smooth' });
  });
})();

// Modo asesor: guion y plan elegido
(function () {
  const btn = document.querySelector('.ev-guide');
  const setNotes = (on) => {
    document.body.classList.toggle('ev-notes-on', on);
    if (btn) btn.setAttribute('aria-pressed', String(on));
    try { sessionStorage.setItem('ev-notes', on ? '1' : '0'); } catch (e) { /* sin almacenamiento */ }
  };
  let saved = false;
  try { saved = sessionStorage.getItem('ev-notes') === '1'; } catch (e) { /* sin almacenamiento */ }
  setNotes(saved);
  if (btn) btn.addEventListener('click', () => setNotes(!document.body.classList.contains('ev-notes-on')));
  document.addEventListener('keydown', (e) => {
    if ((e.target.closest && e.target.closest('input, textarea, select')) || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'g' || e.key === 'G') setNotes(!document.body.classList.contains('ev-notes-on'));
  });

  document.querySelectorAll('.ev-choose').forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    document.querySelectorAll('.ev-choose').forEach((x) => { x.setAttribute('aria-pressed', 'false'); x.closest('.plan').classList.remove('is-chosen'); });
    if (on) { b.setAttribute('aria-pressed', 'true'); b.closest('.plan').classList.add('is-chosen'); }
  }));
})();
