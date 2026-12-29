# AI-First Product Design Academy

**Programa de Especialización Senior (2026)** para Product Designers que quieren dominar los dos ejes del diseño de producto moderno:

1. **Diseñar CON IA:** entorno persistente (`CLAUDE.md`, Projects, NotebookLM), Context Engineering, investigación auditable *Zero PII*, Figma MCP, Design Tokens y prototipado funcional en código (*Vibecoding*).
2. **Diseñar PARA IA:** agentes resolutivos de 1 toque, calibración de confianza, explicabilidad, *Smart Copy*, *AI Evals* y defensa de ROI ante dirección.

Es un sitio estático, sin backend ni build, listo para publicarse en **GitHub Pages**.

> Creado por **Sergio González Valenzuela** · Senior Product Designer, UX/UI Lead & AI Experience Design.

---

## Qué incluye

| Vista | Ruta | Contenido |
|---|---|---|
| Inicio | `#/inicio` | Hero con progreso, resultados de aprendizaje, Capstone opcional, temario en acordeón, perfil y requisitos |
| Programas | `#/programas/M00` … `M07` | 8 páginas de módulo: infografía, desglose operativo, rol en acción, playlist, checklist y glosario |
| Lecciones | `#/leccion/m0-l1` … | 28 lecciones con prompt copiable, bitácora, ejemplo sintético, laboratorio y playlist |
| Videoteca | `#/videoteca` | 24 tutoriales en español, filtrables por módulo |
| Kit IA | `#/kit-ia` | 44 casos de uso en 6 fases con modal de detalle y diccionario de 16 conceptos |
| Generador de Prompts | `#/generador` | 7 entregables de grado Staff/Lead, se actualiza en vivo y se copia con un clic |
| Informe IA en Diseño 2026 | `#/ia-en-diseno-2026` | Datos 2025 → 2026, autonomía, roles, mercado y tesis. Se abre desde el banner al final de Inicio |
| Autoevaluación | `#/autoevaluacion` | Rúbrica de 5 competencias (15 pts), diagnóstico y exportación de la bitácora a `.md` |

**Funcionalidades:**
- Modo **Claro / Oscuro** con persistencia en `localStorage` y respeto por `prefers-color-scheme`.
- Progreso, checklists, notas y rúbrica guardados en el navegador.
- Exportación de la bitácora a Markdown.
- Diseño responsive: móvil (390), tablet (768) y escritorio (1440). En móvil el temario es un cajón lateral.
- Accesibilidad WCAG 2.2 AA:
  - foco visible con doble anillo;
  - roles ARIA en pestañas, modales, radios y barras de progreso;
  - foco atrapado en modales y cajón;
  - áreas táctiles de 44 px;
  - soporte de `prefers-reduced-motion`.

---

## Stack

- **HTML5 semántico**: un solo `index.html` con las 7 vistas.
- **CSS moderno con tokens**: variables CSS mapeadas 1:1 con las colecciones de Figma (Primitivos, Semánticos Claro/Oscuro y Responsive Desktop/Mobile).
- **JavaScript vanilla**: sin frameworks, bundlers ni dependencias. Usa un router por hash y delegación de eventos.
- **Tipografías**: Inter y JetBrains Mono (Google Fonts). Es la única dependencia externa.

```
.
├── index.html            # Estructura de la app y contenido estático de las vistas
├── 404.html              # Redirige cualquier ruta desconocida a la portada
├── design.md             # Documento maestro del Design System (fuente de verdad)
├── README.md
├── .nojekyll             # Sirve los archivos tal cual en GitHub Pages
├── assets/
│   └── favicon.svg
├── css/
│   ├── tokens.css        # Tokens: primitivos, semánticos [data-theme] y responsive
│   └── styles.css        # Base, layout, componentes y vistas (solo var(--…))
└── js/
    ├── app.js            # Estado, router, tema, render de vistas e interacciones
    └── data/
        ├── curriculum.js # 8 módulos, 28 lecciones y guías por módulo
        ├── videos.js     # 24 videos
        ├── kit-ia.js     # 44 casos de uso, detalles y diccionario
        ├── informe-2026.js # Informe IA en Diseño 2026
        ├── rubric.js     # 5 competencias de la autoevaluación
        └── prompts.js    # 7 plantillas del Generador de Prompts
```

Todas las rutas son **relativas** (`./css/…`, `./js/…`). El sitio funciona igual en `usuario.github.io/nombre-repo/`, en un dominio propio o abriendo `index.html` directamente.

---

## Ver en local

No requiere instalación. Abre `index.html` con doble clic o levanta un servidor estático:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

---

## Desplegar en GitHub Pages

1. Sube el contenido de este repositorio a la rama `main`, con `index.html` en la raíz.
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Source: Deploy from a branch**.
4. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, y luego **Save**.
5. Espera uno o dos minutos. El sitio queda en `https://<usuario>.github.io/<nombre-repo>/`.

**Para embeberlo en Google Sites:** usa *Insertar → Incorporar → Por URL* con la dirección de GitHub Pages. El copiado de enlaces y prompts está preparado para funcionar dentro de iframes.

---

## Cómo iterar

- **Contenido:** edita los archivos de `js/data/`. Mantén los IDs (`M00`, `m0-l1`…) para no perder el progreso guardado de los usuarios.
- **Estilos:**
  - No escribas colores, fuentes ni tamaños sueltos en `styles.css`. Si falta un valor, créalo primero como token en `tokens.css` y documéntalo en `design.md`.
  - Si un token cambia en Figma, actualiza `tokens.css` con el mismo nombre (`color/bg/surface` → `--color-bg-surface`).
- **Persistencia:** no renombres las claves de `localStorage`, porque se perdería el progreso de los usuarios:
  - `sg_aipd_senior_lessons_v3`
  - `sg_aipd_senior_checks_v3`
  - `sg_aipd_senior_notes_v3`
  - `sg_aipd_senior_rubric_v3`
  - `sg_aipd_theme`
- **Reglas de interacción:** no uses `alert()` ni `confirm()`. Para avisos usa `showToast()`, para copiar `copyText()` y para confirmaciones los modales propios.

---

## Fuentes de verdad

- **Diseño:** archivo de Figma *Curso IA*, con las páginas:
  - `01 · Fundamentos`
  - `02 · Design Tokens`
  - `03 · UI Kit`
  - `04 · Pantallas Desktop`
  - `05 · Lecciones`
  - `06 · Pantallas Mobile`
- **Sistema:** [`design.md`](./design.md).
- **Contenido:** `ai_first_product_design_academy.html` (versión original de archivo único), portado 1:1 a `js/data/`.
