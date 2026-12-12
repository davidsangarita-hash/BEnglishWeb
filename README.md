# Be English Training Club — sitio web

Nuevo sitio de benglishamerica.com, rehecho desde cero con la identidad de la fachada
**Be English Training Club · Train. Connect. Belong.**

## Uso

```powershell
npm run dev      # genera el sitio y lo sirve en http://localhost:4321
npm run build    # solo genera /public
```

- `src/data.mjs` → **todos** los datos (contactos, programas, sedes, pagos). Se edita aquí y se propaga a todas las páginas.
- `src/legal.mjs` → textos del Centro de ayuda (manual, políticas, protocolos).
- `src/build.mjs` → plantillas de las páginas. `src/layout.mjs` → header, footer, formulario.
- `public/` → sitio listo para subir al hosting (HTML estático + `.htaccess`).

Se conservan las URL del sitio anterior (`/benglish/`, `/bekids/`, `/sedes-colombia/`, `/protocolo-pqrs/`…) para no perder posicionamiento en Google.

## Pendiente de confirmar con la empresa (marcado `// CONFIRMAR` en `src/data.mjs`)

1. **Dirección oficial**: se dejó la del sitio anterior (Calle 174A # 54C-28, con su mapa). Confirmar si la oficina principal es Calle 174A # 60-26.
2. **Extensión telefónica** oficial (había 120, 1101, 1132 y 1701). Se usó 1701.
3. **NIT** de PRIME GROUP LA S.A.S. para la política de datos.
4. Qué contratos se pagan con el link Bold **PG LATAM** vs. Prime Group LA.
5. Si **Medellín** sigue activa. (Villavicencio se retiró del sitio.)
6. Cifras de la presentación comercial (**+17 años, +1.500 estudiantes**, planes CLUB/PLUS/ELITE) y beneficios de aliados (**10 % y US$100**, página `/aliados/`): confirmar que siguen vigentes.
7. Que el portal Odoo tenga la opción **Congelamiento** en el perfil (el instructivo anterior describía el sistema viejo).
8. El PDF de garantía de tablets sigue apuntando a `/wp-content/…`: copiarlo a `public/assets/docs/` antes de apagar WordPress.
9. Revisión del área legal de los textos de `src/legal.mjs`.

10. **Evaluación comercial privada** (`/p/lgh6spehg6fl/`, datos en `evaluation` de `src/data.mjs`): tarifas 2026 de CLUB/PLUS/ELITE (`planPrices`), tarifas y fecha del comparativo de mercado, nivel MCER al terminar (`cefrTarget`), duración del curso de preparación de pruebas y vigencia de los convenios. La portada pide elegir el programa y cada uno tiene su evaluación en `/p/lgh6spehg6fl/<programa>/` (`evaluation.tracks`); faltan las tarifas de los programas sin planes (`trackPrices`) y confirmar a qué programas aplican CLUB/PLUS/ELITE (hoy solo BeEnglish y BeVirtual). El enlace no aparece en el sitio ni en el sitemap y lleva `noindex`; para invalidarlo, cambia `evaluation.slug` y vuelve a compartirlo.

## Próximos pasos sugeridos

- Fotos de docentes y testimonios escritos (las fotos de sedes, patrocinios y los videos de testimonios ya se trajeron del sitio anterior).
- Imagen para redes (`og:image`, 1200×630).
- Conectar el formulario a un CRM (hoy abre WhatsApp con el mensaje armado).
- Google Analytics / Meta Pixel con banner de cookies.
