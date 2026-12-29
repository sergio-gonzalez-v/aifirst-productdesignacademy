# design.md · AI-First Product Design Academy

Documento maestro del Design System. Reúne las decisiones del archivo de Figma en un solo lugar para que el código replique el diseño sin interpretar, y sirve como fuente de verdad en futuras iteraciones (humanas o con IA).

- **Fuente de verdad visual:** [Figma · Curso-IA](https://www.figma.com/design/rqExarLVbl3VTIBRKsi1y4/Curso-IA)
  - Páginas: `01 · Fundamentos`, `02 · Design Tokens`, `03 · UI Kit`, `04 · Pantallas Desktop`, `05 · Lecciones`, `06 · Pantallas Mobile`.
- **Fuente de verdad de contenido y comportamiento:** `ai_first_product_design_academy.html` (portado a `js/data/*.js`).
  - Los textos, el currículo (8 módulos, 28 lecciones), los 24 videos, el Kit IA y la rúbrica salen de ese archivo y no se reescriben.
- **Regla de oro:** en los componentes no se escribe ningún valor de color, espacio, radio, sombra o tamaño de texto directamente. Todo pasa por los tokens de esta guía.

---

## 1. Stack de este repositorio

| Capa | Decisión | Por qué |
|---|---|---|
| Markup | HTML5 semántico en un solo `index.html` (SPA con 7 vistas) | GitHub Pages sirve archivos estáticos. Una sola página comparte estado y progreso entre vistas. |
| Estilos | CSS propio: `css/tokens.css` + `css/styles.css`, sin Tailwind ni preprocesadores | Las variables CSS resuelven Claro/Oscuro y Desktop/Mobile sin duplicar clases ni compilar. |
| Lógica | JavaScript vanilla en `js/app.js` (IIFE, sin dependencias) + datos en `js/data/*.js` | Sin bundler. Scripts clásicos con `defer` para que funcione también abriendo el archivo con doble clic. |
| Rutas | Hash router (`#/inicio`, `#/programas/M00`, `#/leccion/m0-l1`…) | Funciona en `usuario.github.io/repo/` sin reglas de reescritura y permite enlazar cada lección. |
| Tipografías | Inter 400/500/600/700/800 (+ 400 itálica) y JetBrains Mono 400/700/800 vía Google Fonts | Las que usa Figma. Es la única dependencia externa. |
| Estado | Objeto `state` persistido en `localStorage` | Igual que el HTML original: no hay backend. |
| Íconos | SVG inline de 16–20 px con `currentColor` | Son pocos y heredan el color del texto. |

> **Fuente de verdad del contenido:** `js/data/*.js` contiene el currículo, videos, Kit IA, rúbrica y plantillas de prompts copiados 1:1 del HTML original. Los textos no se reescriben allí sin actualizar también la fuente.

---

## 2. Arquitectura de tokens

Los tokens tienen tres capas, igual que las colecciones de variables de Figma:

1. **Primitivos** (`Primitivos`): la paleta cruda, la escala de espacio, los radios, la duración del movimiento y la opacidad. **Los componentes nunca los usan directamente.**
2. **Semánticos** (`Semánticos`, con los modos **Claro** y **Oscuro**): el rol de cada color (`bg/surface`, `text/secondary`, `action/primary`…). **Es lo único que usan los componentes para el color.**
3. **Responsive** (`Responsive`, con los modos **Desktop** y **Mobile**): los tamaños de los títulos y los márgenes y paddings del layout.

En el código, el nombre de Figma se convierte en variable CSS cambiando `/` por `-`: `color/bg/surface` → `--color-bg-surface`.

### 2.1 Primitivos · color

| Familia | Pasos |
|---|---|
| `white` | white `#FFFFFF` |
| `slate` | 50 `#F8FAFC` · 100 `#F1F5F9` · 200 `#E2E8F0` · 300 `#CBD5E1` · 400 `#94A3B8` · 500 `#64748B` · 600 `#475569` · 700 `#334155` · 800 `#1E293B` · 900 `#0F172A` · 950 `#020617` |
| `brand` | 50 `#EEF2FF` · 100 `#E0E7FF` · 200 `#C7D2FE` · 300 `#A5B4FC` · 400 `#818CF8` · 500 `#6366F1` · 600 `#4F46E5` · 700 `#4338CA` · 800 `#3730A3` · 950 `#1E1B4B` |
| `emerald` | 50 `#ECFDF5` · 100 `#D1FAE5` · 200 `#A7F3D0` · 300 `#6EE7B7` · 400 `#34D399` · 500 `#10B981` · 600 `#059669` · 700 `#047857` · 800 `#065F46` · 900 `#064E3B` · 950 `#022C22` |
| `amber` | 50 `#FFFBEB` · 100 `#FEF3C7` · 200 `#FDE68A` · 300 `#FCD34D` · 400 `#FBBF24` · 800 `#92400E` · 900 `#78350F` · 950 `#451A03` |
| `red` | 50 `#FEF2F2` · 100 `#FEE2E2` · 200 `#FECACA` · 300 `#FCA5A5` · 600 `#DC2626` · 700 `#B91C1C` · 800 `#991B1B` · 950 `#450A0A` |
| `purple` | 50 `#FAF5FF` · 200 `#E9D5FF` · 300 `#D8B4FE` · 700 `#7E22CE` · 800 `#6B21A8` · 950 `#3B0764` |
| `white-alpha` | 15 `#FFFFFF26` |

### 2.2 Primitivos · espacio, radio, movimiento y opacidad

| Grupo | Tokens |
|---|---|
| Espacio (px) | `space/1` 4 · `space/1-5` 6 · `space/2` 8 · `space/2-5` 10 · `space/3` 12 · `space/3-5` 14 · `space/4` 16 · `space/5` 20 · `space/6` 24 · `space/7` 28 · `space/8` 32 · `space/10` 40 · `space/14` 56 |
| Radio (px) | `radius/md` 6 · `radius/lg` 8 · `radius/xl` 12 · `radius/2xl` 16 · `radius/3xl` 24 · `radius/full` 999 |
| Movimiento | Colección **Motion** (ver 2.6). Las primitivas `motion/duration/fast` y `motion/duration/base` quedan como alias deprecados de `motion/duration/fast` (180) y `motion/duration/normal` (280). |
| Opacidad | `opacity/overlay` 0.5 · `opacity/muted` 0.7 · `opacity/subtle` 0.3 · `opacity/faint` 0.15 |

Las medidas fuera de escala que aparecen en el diseño son 2 px (padding vertical del Contador) y 4 px (radio del Contador). Quedan como excepción documentada y no se crean tokens nuevos para ellas.

### 2.3 Semánticos · Claro / Oscuro

El valor de cada celda es el primitivo de referencia y su hex resuelto.

**bg**

| Token | Claro | Oscuro |
|---|---|---|
| `color/bg/canvas` | `slate/50` #F8FAFC | `slate/950` #020617 |
| `color/bg/highlight` | `brand/50` #EEF2FF | `brand/950` #1E1B4B |
| `color/bg/inverse` | `slate/900` #0F172A | `slate/900` #0F172A |
| `color/bg/inverse-hover` | `slate/700` #334155 | `slate/700` #334155 |
| `color/bg/inverse-raised` | `slate/800` #1E293B | `slate/800` #1E293B |
| `color/bg/overlay` | `slate/900` #0F172A | `slate/950` #020617 |
| `color/bg/surface` | `white` #FFFFFF | `slate/900` #0F172A |
| `color/bg/surface-hover` | `slate/50` #F8FAFC | `slate/800` #1E293B |
| `color/bg/track` | `slate/100` #F1F5F9 | `slate/800` #1E293B |

**text**

| Token | Claro | Oscuro |
|---|---|---|
| `color/text/brand` | `brand/700` #4338CA | `brand/300` #A5B4FC |
| `color/text/brand-inverse` | `brand/200` #C7D2FE | `brand/200` #C7D2FE |
| `color/text/danger` | `red/700` #B91C1C | `red/300` #FCA5A5 |
| `color/text/danger-strong` | `red/950` #450A0A | `red/100` #FEE2E2 |
| `color/text/link` | `brand/700` #4338CA | `brand/300` #A5B4FC |
| `color/text/link-hover` | `brand/700` #4338CA | `brand/300` #A5B4FC |
| `color/text/neutral-strong` | `slate/800` #1E293B | `slate/200` #E2E8F0 |
| `color/text/on-inverse` | `white` #FFFFFF | `white` #FFFFFF |
| `color/text/on-inverse-secondary` | `slate/300` #CBD5E1 | `slate/300` #CBD5E1 |
| `color/text/on-inverse-tertiary` | `slate/400` #94A3B8 | `slate/400` #94A3B8 |
| `color/text/primary` | `slate/900` #0F172A | `slate/50` #F8FAFC |
| `color/text/rating` | `amber/400` #FBBF24 | `amber/400` #FBBF24 |
| `color/text/secondary` | `slate/600` #475569 | `slate/400` #94A3B8 |
| `color/text/success` | `emerald/700` #047857 | `emerald/300` #6EE7B7 |
| `color/text/success-deep` | `emerald/800` #065F46 | `emerald/300` #6EE7B7 |
| `color/text/success-inverse` | `emerald/300` #6EE7B7 | `emerald/300` #6EE7B7 |
| `color/text/success-strong` | `emerald/700` #047857 | `emerald/400` #34D399 |
| `color/text/success-strongest` | `emerald/950` #022C22 | `emerald/100` #D1FAE5 |
| `color/text/violet` | `purple/700` #7E22CE | `purple/300` #D8B4FE |
| `color/text/warning` | `amber/800` #92400E | `amber/300` #FCD34D |
| `color/text/warning-strong` | `amber/950` #451A03 | `amber/100` #FEF3C7 |

**border**

| Token | Claro | Oscuro |
|---|---|---|
| `color/border/brand` | `brand/200` #C7D2FE | `brand/700` #4338CA |
| `color/border/brand-strong` | `brand/600` #4F46E5 | `brand/400` #818CF8 |
| `color/border/control` | `slate/500` #64748B | `slate/500` #64748B |
| `color/border/control-inverse` | `slate/500` #64748B | `slate/500` #64748B |
| `color/border/danger` | `red/200` #FECACA | `red/800` #991B1B |
| `color/border/default` | `slate/200` #E2E8F0 | `slate/700` #334155 |
| `color/border/focus` | `brand/600` #4F46E5 | `brand/400` #818CF8 |
| `color/border/hover` | `slate/900` #0F172A | `slate/400` #94A3B8 |
| `color/border/inverse` | `slate/700` #334155 | `slate/700` #334155 |
| `color/border/inverse-hover` | `slate/400` #94A3B8 | `slate/400` #94A3B8 |
| `color/border/strong` | `slate/300` #CBD5E1 | `slate/600` #475569 |
| `color/border/subtle` | `slate/100` #F1F5F9 | `slate/800` #1E293B |
| `color/border/success` | `emerald/200` #A7F3D0 | `emerald/900` #064E3B |
| `color/border/violet` | `purple/200` #E9D5FF | `purple/800` #6B21A8 |
| `color/border/warning` | `amber/200` #FDE68A | `amber/900` #78350F |

**action**

| Token | Claro | Oscuro |
|---|---|---|
| `color/action/danger` | `red/600` #DC2626 | `red/700` #B91C1C |
| `color/action/danger-hover` | `red/800` #991B1B | `red/800` #991B1B |
| `color/action/neutral` | `slate/900` #0F172A | `slate/700` #334155 |
| `color/action/neutral-hover` | `slate/800` #1E293B | `slate/600` #475569 |
| `color/action/primary` | `brand/600` #4F46E5 | `brand/600` #4F46E5 |
| `color/action/success` | `emerald/700` #047857 | `emerald/700` #047857 |
| `color/action/success-hover` | `emerald/800` #065F46 | `emerald/800` #065F46 |
| `color/action/primary-hover` | `brand/700` #4338CA | `brand/700` #4338CA |

**accent**

| Token | Claro | Oscuro |
|---|---|---|
| `color/accent/brand-inverse` | `brand/600` #4F46E5 | `brand/600` #4F46E5 |
| `color/accent/brand-soft` | `brand/50` #EEF2FF | `brand/950` #1E1B4B |
| `color/accent/brand-subtle` | `brand/50` #EEF2FF | `brand/950` #1E1B4B |
| `color/accent/danger-subtle` | `red/50` #FEF2F2 | `red/950` #450A0A |
| `color/accent/neutral` | `slate/200` #E2E8F0 | `slate/700` #334155 |
| `color/accent/neutral-subtle` | `slate/100` #F1F5F9 | `slate/800` #1E293B |
| `color/accent/on-inverse-subtle` | `white-alpha/15` #FFFFFF26 | `white-alpha/15` #FFFFFF26 |
| `color/accent/success` | `emerald/500` #10B981 | `emerald/500` #10B981 |
| `color/accent/success-inverse` | `emerald/500` #10B981 | `emerald/500` #10B981 |
| `color/accent/success-soft` | `emerald/50` #ECFDF5 | `emerald/950` #022C22 |
| `color/accent/success-subtle` | `emerald/100` #D1FAE5 | `emerald/950` #022C22 |
| `color/accent/violet-subtle` | `purple/50` #FAF5FF | `purple/950` #3B0764 |
| `color/accent/warning-subtle` | `amber/50` #FFFBEB | `amber/950` #451A03 |

**icon**

| Token | Claro | Oscuro |
|---|---|---|
| `color/icon/brand` | `brand/600` #4F46E5 | `brand/400` #818CF8 |
| `color/icon/success` | `emerald/400` #34D399 | `emerald/400` #34D399 |

**data**

| Token | Claro | Oscuro |
|---|---|---|
| `color/data/step-1` | `brand/600` #4F46E5 | `brand/500` #6366F1 |
| `color/data/step-2` | `brand/500` #6366F1 | `brand/400` #818CF8 |
| `color/data/step-3` | `slate/900` #0F172A | `slate/600` #475569 |
| `color/data/step-4` | `emerald/600` #059669 | `emerald/500` #10B981 |

**Reglas de uso**
- **Superficies:** `bg/canvas` es el fondo de página. `bg/surface` se usa en tarjetas, la cabecera, el sidebar y los modales. `bg/inverse` es el hero oscuro y los bloques de código, y no cambia en el modo Oscuro.
- **Una sola acción primaria por vista** (`action/primary`). La secundaria usa `action/neutral` o Contorno.
- `action/danger` se usa solo en acciones destructivas (Reiniciar progreso). Hay una excepción documentada: el botón YouTube también usa `action/danger`, como rojo de marca.
- **El texto sobre `bg/inverse` siempre usa los tokens `text/on-inverse*`.** Los `accent/*-inverse` son solo para fondo inverso.
- **Los avisos** usan la tripleta `accent/{tono}-subtle` + `border/{tono}` + `text/{tono}`. Los tonos son danger, warning, success y violet.
- `data/step-1..4` colorea los 4 pasos de la infografía de arquitectura.

### 2.4 Responsive

| Token | Desktop (≥ 1024) | Mobile y tablet (< 1024) |
|---|---|---|
| `type/size/display` | 42 | 30 |
| `type/size/h1` | 30 | 24 |
| `type/size/h2` | 24 | 20 |
| `type/size/h3` | 18 | 16 |
| `type/size/body-lg` | 16 | 14 |
| `type/size/body-md` | 14 | 14 |
| `type/size/label-sm` | 12 | 12 |
| `layout/frame-width` | 1440 | 390 |
| `layout/content-max` | 1088 | 358 |
| `layout/columns` | 12 | 4 |
| `layout/gutter` | 24 | 16 |
| `layout/page-margin` | 32 | 16 |
| `layout/section-padding-y` | 40 | 32 |
| `layout/hero-padding-y` | 56 | 40 |
| `layout/card-padding` | 32 | 24 |
| `layout/card-padding-compact` | 28 | 24 |
| `layout/card-padding-sm` | 24 | 20 |

- **Cambio de modo:** los tokens pasan a Desktop en **≥ 1024 px**. Es el mismo punto (`lg`) en que el HTML muestra el sidebar fijo en lugar del cajón.
- **Ancho de contenido en mobile:** `content-max` vale 358 en un viewport de 390. En código se implementa como `100% − 2 × page-margin`, no como un ancho fijo.
- **Decisión de accesibilidad:** el cuerpo (`body-md`) queda en **14 px en mobile**, y el HTML usaba 12. Las lecciones son lectura larga, y 12 px queda por debajo del mínimo habitual de iOS y Android. `label-sm` tampoco baja de 12.

### 2.5 Implementación en código

Los tokens viven en [`css/tokens.css`](./css/tokens.css), con la misma estructura de tres capas:

- `:root` define los **Primitivos**, los **Semánticos en modo Claro** y los **Responsive en modo Mobile**.
- `[data-theme="dark"]` sobrescribe solo los semánticos que cambian en **Oscuro**.
- `@media (min-width: 1024px)` sobrescribe los responsive para **Desktop**.
- `@media (prefers-reduced-motion: reduce)` lleva todas las duraciones a `0.01ms` y cambia `spring` y `decelerate` por `standard` para eliminar rebotes.

Además de las variables de Figma, `tokens.css` declara como tokens los **estilos** de Figma que no son variables (tipografía, elevación, foco) y las medidas de layout de la app (cabecera de 64 px, sidebar de 352 px, cajón de 320 px, modales de 448 y 672 px). Las dos excepciones fuera de escala (2 px y radio 4 px del Contador) quedan como `--space-0-5` y `--radius-sm`.

**Regla de consumo:** `css/styles.css` no contiene ningún hex, `px` ni nombre de fuente; solo `var(--…)`. La única excepción técnica son los breakpoints de `@media` (640, 768, 1024, 1280+), porque CSS no permite variables dentro de una media query.

### 2.6 Movimiento (colección Motion)

Colección **Motion** de Figma, modo único *Valor*. Las duraciones son variables numéricas (ms) y las curvas, variables de texto. Cada una tiene code syntax web.

| Token Figma | Valor | CSS | Uso |
|---|---|---|---|
| `motion/duration/instant` | 100 ms | `--motion-duration-instant` | Press, toggles, destello de opacidad |
| `motion/duration/fast` | 180 ms | `--motion-duration-fast` | Hover, foco, Copiar → Copiado, tooltips |
| `motion/duration/normal` | 280 ms | `--motion-duration-normal` | Acordeones, píldora de tabs, popovers, checklist |
| `motion/duration/slow` | 420 ms | `--motion-duration-slow` | Barras de progreso, modales, cajón |
| `motion/ease/standard` | `cubic-bezier(0.2, 0, 0, 1)` | `--motion-ease-standard` | Cambios de estado en pantalla |
| `motion/ease/decelerate` | `cubic-bezier(0.22, 1, 0.36, 1)` | `--motion-ease-decelerate` | Entradas (popover, tooltip, toast) |
| `motion/ease/accelerate` | `cubic-bezier(0.4, 0, 1, 1)` | `--motion-ease-accelerate` | Salidas |
| `motion/ease/spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `--motion-ease-spring` | Confirmar logros (check, progreso) |

**Reglas de gobernanza del movimiento:**
- Las microinteracciones solo animan `transform` y `opacity`. Los cambios de color de hover y foco siguen usando `motion/duration/fast` con `standard`.
- Una entrada usa `decelerate` y una salida usa `accelerate`. `spring` se reserva para confirmar un logro, como un check o el avance de progreso.
- Con `prefers-reduced-motion: reduce` todo dura `0.01ms` y no hay rebotes.
- Las transiciones de cada componente están documentadas en Figma, en `03 · UI Kit` → *UI Kit · Documentación* → **07 · Movimiento**, con prototipos Smart Animate.

**Microinteracciones implementadas** (`styles.css` §12 y `app.js`):

| Componente | Comportamiento | Tokens |
|---|---|---|
| Botón copiar prompt (`.btn-copy`) | El ícono copy pasa a check, aparece un tooltip flotante y el fondo cambia a `action/success` durante 1,6 s | `fast` · `standard`, `spring` (check), `decelerate` (tooltip) |
| Barras de progreso (`.progress__bar`) | El relleno se desplaza con `translateX` desde `--progress` (0–1). Al re-renderizar, anima desde el valor anterior | `slow` · `spring` |
| Checklists (`[data-checklist]`) | La casilla rebota al marcarla y la barra de avance del checklist se actualiza | `normal` · `spring` |
| Generador de Prompts (`#pg-output`) | Destello de opacidad cuando el prompt cambia al elegir un parámetro | `normal` · `decelerate` |
| Glosario interactivo (`.term` + `.term-popover`) | La primera aparición de cada término del glosario del módulo en la lección abre un popover. Se cierra con Esc o con un clic fuera | entrada `fast` · `decelerate`, salida `instant` · `accelerate` |
| Pestañas y subpestañas (`.tab-pill`) | Una píldora se desliza hasta la pestaña activa (FLIP con `transform`) | `normal` · `standard` |
| Progreso de lectura (`.reading-progress`) | Una barra de 2 px bajo la cabecera sigue el scroll con `scaleX` | sin transición (scroll) |
| Acordeones y chevrons | El chevron rota 180° y el contenido entra con opacity + `translateY` | `normal` · `standard` |



**Tema:**
- Un script en el `<head>` aplica `data-theme` antes del primer pintado: primero la preferencia guardada en `sg_aipd_theme`, si no existe, `prefers-color-scheme`.
- El botón de sol/luna de la cabecera alterna y persiste la elección.
- Si el usuario nunca eligió, el sitio sigue los cambios del sistema en vivo.
- En Oscuro las sombras usan una opacidad mayor (`--shadow-color*`), porque las de Claro no se perciben sobre `slate/950`.


## 3. Tipografía

Los estilos de texto de Figma se convierten en clases utilitarias (`.text-display`, `.text-h1`…) o en componentes `<Text variant>`. Los tamaños marcados con *var* leen el token responsive.

| Estilo | Fuente | Tamaño (desktop → mobile) | Interlineado | Tracking | Uso |
|---|---|---|---|---|---|
| Display/H1 | Inter 800 | 42 → 30 *var* | 1.12 | −1% | Título del hero de Inicio |
| Heading/H1 | Inter 800 | 30 → 24 *var* | 1.2 | −1% | Título de vista y de lección |
| Heading/H2 | Inter 800 | 24 → 20 *var* | 1.3 | −0.5% | Título de sección |
| Heading/H3 | Inter 800 | 18 → 16 *var* | 1.35 | −0.25% | Título de tarjeta y de módulo |
| Heading/H4 | Inter 700 | 16 | 1.35 | 0 | Título de modal y de bloque |
| Body/LG | Inter 400 | 16 → 14 *var* | 1.62 | 0 | Bajada del hero |
| Body/MD | Inter 400 | 14 *var* | 1.62 | 0 | Cuerpo por defecto |
| Body/MD Italic | Inter 400 italic | 14 | 1.62 | 0 | Citas y ejemplos |
| Body/SM | Inter 400 | 12 | 1.5 | 0 | Texto secundario de tarjetas |
| Body/SM Italic | Inter 400 italic | 12 | 1.5 | 0 | Notas |
| Label/MD | Inter 700 | 14 | 1.2 | 0 | Botón |
| Label/MD Semibold | Inter 600 | 14 *var* | 1.3 | 0 | Subpestaña e ítems de navegación |
| Label/SM | Inter 600 | 12 *var* | 1.2 | 0 | Chip, etiqueta de campo, toast |
| Label/SM Strong | Inter 800 | 12 | 1.2 | 0 | Énfasis en meta |
| Label/XS | Inter 600 | 11 | 1.3 | 0 | Botón compacto, tag |
| Label/Overline | Inter 700 | 11 | 1.3 | 5% | Sobretítulos |
| Caption | Inter 400 | 11 | 1.5 | 0 | Pies y ayudas |
| Mono/Eyebrow | JetBrains Mono 700 | 10, MAYÚS | 1.4 | 5% | Eyebrow de sección, contador |
| Mono/Eyebrow SM | JetBrains Mono 700 | 11, MAYÚS | 1.4 | 5% | Eyebrow de tarjeta |
| Mono/Badge | JetBrains Mono 700 | 11 | 1.4 | 0 | Etiqueta de código (M00, FASE 01) |
| Mono/Label | JetBrains Mono 700 | 12 | 1.4 | 0 | Número de concepto, metadatos |
| Mono/Meta | JetBrains Mono 400 | 12 | 1.4 | 0 | Duración, conteos |
| Code | JetBrains Mono 400 | 12 | 1.65 | 0 | Bloques de prompt |
| Mono/Score | JetBrains Mono 800 | 36 | 1.1 | 0 | Puntaje de autoevaluación |
| Mono/Score SM | JetBrains Mono 800 | 24 | 1.1 | 0 | Contadores de resumen |

Los estilos de 10–11 px son siempre **etiquetas cortas**, nunca párrafos, y respetan la escala del HTML. No se usan para texto de lectura.

---

## 4. Elevación, bordes y foco

| Estilo | CSS | Uso |
|---|---|---|
| Elevation/2XS | `0 1px 0 rgb(0 0 0 / .05)` | Separadores elevados |
| Elevation/XS | `0 1px 2px rgb(0 0 0 / .05)` | Tarjetas de video y de concepto, subpestaña activa |
| Elevation/SM | `0 1px 3px rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1)` | Tarjetas en hover |
| Elevation/LG | `0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)` | Menús flotantes |
| Elevation/XL | `0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1)` | Modal, toast, cajón mobile |

- **Bordes:** siempre de 1 px, con `border/default`. Los controles interactivos (campos, buscador, botón Contorno, opción de nivel) usan `border/control`, que cumple el contraste no textual de 3:1.
- **Anillo de foco (todos los elementos interactivos):** doble anillo para que se vea sobre cualquier fondo.
  ```css
  .focus-ring:focus-visible {
    outline: none;
    box-shadow: 0 0 0 2px var(--color-bg-canvas), 0 0 0 4px var(--color-border-focus);
  }
  ```
  - Los elementos sin fondo (Enlace, Fantasma invertido) usan `outline: 2px solid var(--color-border-focus); outline-offset: 2px`.
- **Hover:** cambia el fondo al token `*-hover` (o el borde a `border/hover`) en `motion/duration/fast`. Respeta `prefers-reduced-motion`, que reduce la duración a 0 ms.

---

## 5. Layout y breakpoints

| Rango | Nombre | Layout |
|---|---|---|
| < 640 px | Mobile | 1 columna. Cabecera mobile (64 px) con menú hamburguesa y pestañas con scroll horizontal. Tokens Mobile. |
| 640–1023 px | Tablet | Grillas de 2 columnas (`sm:grid-cols-2`). El sidebar sigue como cajón. Tokens Mobile. |
| ≥ 1024 px | Desktop | Sidebar fijo de 352 px en Programas. Grillas de 3 columnas. Contenido centrado de máximo 1088 px. Tokens Desktop. |

- **Frames de diseño:** 1440 (desktop) y 390 (mobile).
- **Grilla desktop:** 12 columnas, gutter de 24 y márgenes de 32. **Grilla mobile:** 4 columnas, gutter de 16 y márgenes de 16. Son los estilos de grilla `Grid/Desktop · 12 col` y `Grid/Mobile · 4 col` de Figma.
- **Cabecera:**
  - Desktop: 64 px de alto, `bg/surface` con borde inferior, logo, las 6 pestañas y la barra de progreso global.
  - Mobile: el componente `Cabecera app · Mobile`, también de 64 px, con menú, logo y pestañas en un carril con scroll. La pestaña activa se desplaza a la vista con `scrollIntoView({ inline: 'center' })`. En Figma se representa con las variantes Scroll = Inicio / Medio / Final.
- **Programas en mobile:** el sidebar pasa a un **cajón lateral** de 320 px.
  - Se abre sobre `bg/overlay` al 50% y tiene Elevation/XL.
  - Se cierra con el backdrop, con ESC o al elegir una lección.
  - Mientras está abierto bloquea el scroll del body y atrapa el foco.
  - Ver la pantalla `Programas · Cajón del temario · Mobile`.
- **Transformación desktop → mobile (patrón aplicado en todas las pantallas):**
  - Las filas horizontales que no caben pasan a columna, y sus hijos ocupan el ancho completo.
  - Los grupos de chips o filtros hacen wrap.
  - Los gaps de 32 o más bajan a 24.
  - Los paddings de tarjeta y sección usan los tokens `layout/*`.
  - Los títulos de lección y los términos del glosario hacen wrap, sin truncar.

---

## 6. Componentes

Inventario de `03 · UI Kit`. En este repo cada componente es una clase CSS de `styles.css` y cada *Variante* de Figma es un modificador (`.btn--outline`, `.chip[aria-pressed="true"]`, `.badge--tone-warning`). La columna *Props* conserva el nombre de las propiedades de Figma para mapearlas a componentes si en el futuro se migra a React.

### 6.1 Acciones

| Componente | Props | Especificación |
|---|---|---|
| **Button** (`Botón`) | `variant: 'primary' \| 'neutral' \| 'secondary-inverse' \| 'ghost-inverse' \| 'outline' \| 'link-inverse' \| 'success'`, `withArrow?: boolean` | Padding 12/20, gap 8, `radius/xl`, Label/MD, ~41 px de alto. Primario = `action/primary` → hover `action/primary-hover`. Éxito = `action/success` → hover `action/success-hover`, solo para avanzar a Autoevaluación al terminar el programa. Las variantes *inverse* van solo sobre el hero oscuro. |
| **ButtonCompact** (`Botón compacto`) | `variant: 'outline' \| 'youtube' \| 'link' \| 'primary' \| 'inverse' \| 'danger'` | Padding 6/10, gap 6, `radius/lg`, Label/XS, 26–28 px de alto. Se usa dentro de tarjetas y modales (Ir a lección, YouTube ↗, Copiar link, Cancelar). |
| **FilterChip** (`Chip de filtro`) | `selected: boolean` | Padding 8/12, `radius/xl`, Label/SM. Activo = `action/neutral` + `text/on-inverse`. Inactivo = `bg/canvas` + `border/default` + `text/secondary`. La selección es única: grupo `role="radiogroup"` o `aria-pressed`. |
| **SubTab** (`Subpestaña`) | `selected`, `count` | Padding 10/16, `radius/xl`, Label/MD Semibold. La activa usa `action/neutral` y Elevation/XS, y lleva un `Counter tone="on-active"`. |
| **NavTab** (`Pestaña de navegación`) | `selected` | Las 6 vistas en orden fijo: Inicio, Programas (8 Módulos), Videoteca, Kit IA, Generador de Prompts, Autoevaluación. En mobile se muestra solo "Programas". |

### 6.2 Información y estado

| Componente | Props | Especificación |
|---|---|---|
| **Badge** (`Etiqueta`) | `tone: 'brand-soft' \| 'success-soft' \| 'brand-solid' \| 'brand-inverse' \| 'success-inverse'` | Padding 4/10, `radius/lg`, Mono/Badge. Ej.: M00, Completado. |
| **Counter** (`Contador`) | `tone: 'neutral' \| 'on-active'` | Padding 2/6, radio 4, Mono/Eyebrow. Neutro = `accent/neutral`. Sobre activo = `accent/on-inverse-subtle` (blanco al 15%). |
| **PhaseLabel** (`Etiqueta de fase`) | `phase` | FASE 01…06 del Kit IA. |
| **ToolTag** (`Tag de herramienta`) | `label` | Padding 4/10, `radius/lg`, `accent/neutral-subtle`, Label/XS. Solo lectura. |
| **ProgressBar** (`Barra de progreso`) | `value: 0–100` | 8 px de alto, `radius/full`, pista `bg/track`. En código el valor es continuo; Figma solo muestra 0/25/50/75/100. Usar `role="progressbar"` con `aria-valuenow`. |
| **Toast** | `message` | Padding 12/16, `radius/xl`, `action/neutral`, Elevation/XL. Se cierra solo a los ~2.5 s y no lleva acciones. Usar `role="status"`. Mobile: centrado abajo con 24 px de margen. |
| **LearningOutcome** (`Resultado de aprendizaje`) | `text` | Fila con check `icon/success`, padding 14, `radius/2xl`. |
| **KeyPoint** (`Punto clave`) | `n`, `title`, `detail` | Padding 20, `radius/2xl`, `bg/surface`. |
| **ArchitectureInfographic** (`Infografía de arquitectura`) | `subtitle`, `steps[4]` | Fondo `bg/inverse`. Los pasos se colorean con `data/step-1..4`. Desktop: 4 pasos en fila con flechas →. **Mobile: pasos apilados con flechas ↓** (variante Viewport=Mobile). |

### 6.3 Tarjetas

| Componente | Especificación |
|---|---|
| **ModuleCard** (`Tarjeta de módulo`) | `state: 'closed' \| 'open'`. Padding 24, `radius/3xl`, `bg/surface` + borde. En el estado abierto despliega 4 `LessonRow`; usar `aria-expanded` en el disparador. En mobile la meta hace wrap y las acciones van debajo. |
| **LessonRow** (`Fila de lección (inicio)`) | `state: 'pending' \| 'done'`. Muestra número 01–04 o ✓, título y duración. El título hace wrap. |
| **SidebarLesson** (`Ítem de lección (sidebar)`) | `state: 'pending' \| 'active' \| 'done'`. La activa usa `bg/highlight` + `border/brand`. |
| **VideoCard** (`Tarjeta de video`) | Padding 20, `radius/3xl`, Elevation/XS. Muestra módulo, idioma, duración, título, aprendizaje, canal y las acciones Ir a la lección / Ver en YouTube / Copiar link. |
| **VideoListItem** (`Video en lista`) | Fila con título y meta + acciones. **Hace wrap: bajo ~440 px las acciones bajan a una segunda línea.** |
| **FeaturedVideo** (`Video destacado`) | Video principal de la página de módulo. |
| **UseCaseCard** (`Tarjeta de caso de uso`) | Padding 16, `radius/2xl`, `bg/canvas`. Abre el modal de detalle. |
| **ConceptCard** (`Tarjeta de concepto`) | Padding 24, `radius/3xl`. Muestra número, concepto, significado, un aviso "Cómo te afecta" (`accent/brand-subtle`) y herramientas. |
| **StageCard** (`Tarjeta de etapa`) | Paso del desglose operativo: Entrada, Ejecución y Calidad (aviso de éxito). |
| **ChecklistItem** (`Ítem de checklist`) | `checked`. Padding 12, `radius/2xl`. Es un checkbox nativo accesible con su label. |
| **LevelOption** (`Opción de nivel`) | `selected`. Padding 16, `radius/2xl`, `border/control`. Una sola selección por competencia: `role="radio"`. |
| **GlossaryItem** (`Ítem de glosario`) | Término copiable con chevron. El término hace wrap. |

### 6.4 Formularios y búsqueda

| Componente | Especificación |
|---|---|
| **Field** (`Campo de formulario`) | `type: 'text' \| 'select' \| 'textarea'`. Label/SM encima, gap 6. Control con `bg/canvas`, `border/control`, `radius/xl`. Foco con el anillo doble. El área de texto mide 96 px de alto. |
| **SearchInput** (`Buscador`) | 40 px, padding 10/14, `radius/xl`, ícono de búsqueda, placeholder Body/SM `text/secondary`. Filtra en tiempo real. |

### 6.5 Superposiciones

| Componente | Especificación |
|---|---|
| **ConfirmModal** (`Modal de confirmación`) | Ancho de 448 (en mobile, el ancho completo menos 32). Padding 24, `radius/3xl`, Elevation/XL. Ícono de peligro + título H4 + descripción. Acciones: Cancelar (Contorno) y **"Sí, reiniciar todo"** (Peligro, a la derecha). Usar `role="alertdialog"`. |
| **DetailModal** (`Modal · Cabecera` + cuerpo + `Modal · Pie`) | Detalle de una herramienta del Kit IA: 672 px de ancho, cabecera con eyebrow, título y ×. Se cierra con ×, clic fuera o ESC. **Mobile:** ocupa la pantalla con 16 px de margen, el cuerpo hace scroll, se oculta la ayuda "Presiona ESC" y el botón Cerrar ocupa todo el ancho. |
| **Drawer** (sidebar mobile) | Se describe en §5. |

Todas las superposiciones atrapan el foco, devuelven el foco al disparador al cerrarse y usan `bg/overlay` al 50%.

---

## 7. Vistas

| Vista (`id` en el HTML) | Figma desktop / mobile | Contenido clave |
|---|---|---|
| Inicio (`view-home`) | `Inicio · Desktop 1440` / `Inicio · Mobile` | Hero oscuro con progreso, Resultados, Capstone, acordeón del temario (M00 abierto), Perfil y requisitos. |
| Programas · Módulo (`view-curriculum`) | `Programas · Módulo M00` | Sidebar o cajón + portada, lecciones, infografía, desglose, rol, playlist, checklist y glosario. |
| Programas · Lección | `Programas · Lección m0-l1` + página `05 · Lecciones` (las 28) | Cabecera, criterio técnico, infografía, desglose, IA vs. humano, prompt, bitácora, ejemplo, laboratorio, playlist y navegación anterior/siguiente. |
| Videoteca (`view-videos`) | `Videoteca` | Filtros por módulo (chips) + 24 tarjetas: 3 columnas en desktop, 1 en mobile. |
| Kit IA (`view-kit-ia`) | `Kit IA · Herramientas` / `· Diccionario` / `· Modal de detalle` | Subpestañas, buscador, filtro por fases, grillas por fase y diccionario de 16 conceptos. |
| Generador de Prompts (`view-prompt-studio`) | `Generador de Prompts` | 5 campos + salida en vivo en un bloque `bg/inverse` con Copiar. |
| Autoevaluación (`view-assessment`) | `Autoevaluación` | Resumen (lecciones, checklists, notas), puntaje 0/15 y 5 competencias × 3 niveles. |
| Informe IA en Diseño 2026 (`view-report`) | Pendiente en Figma | Hero, tabla de tendencias con barras 2025/2026, escala de autonomía, cifras, avisos "En la práctica" y 5 pilares. |
| Estados globales | `Estados globales` | Modal de reinicio y toast. |

Todas las vistas existen en **Claro y Oscuro** y en **Desktop y Mobile**. En código se usa un solo bloque por vista, y los tokens resuelven las diferencias.

**Rutas (hash):**

| Ruta | Vista |
|---|---|
| `#/inicio` | Inicio |
| `#/programas` · `#/programas/M03` | Página principal de un módulo |
| `#/leccion/m3-l2` | Lección |
| `#/videoteca` · `#/videoteca/M04` | Videoteca, con filtro opcional |
| `#/kit-ia` · `#/kit-ia/diccionario` | Kit IA, por subpestaña |
| `#/generador` | Generador de Prompts |
| `#/autoevaluacion` | Autoevaluación |
| `#/ia-en-diseno-2026` | Informe IA en Diseño 2026 |

### 7.1 Estado y persistencia (igual al HTML)

| Clave `localStorage` | Contenido |
|---|---|
| `sg_aipd_senior_lessons_v3` | Lecciones completadas |
| `sg_aipd_senior_checks_v3` | Checklists de módulo y de laboratorio |
| `sg_aipd_senior_notes_v3` | Notas por lección |
| `sg_aipd_senior_rubric_v3` | Puntajes de la rúbrica |

- **Lecturas y escrituras:** pasan por `safeGetItem`/`safeSetItem`, que capturan errores de cuota o de modo privado.
- **Tema:** se guarda en `data-theme` en `<html>` y en la clave `sg_aipd_theme`. El valor por defecto sigue `prefers-color-scheme`, y la elección manual se persiste.
- **Exportar Bitácora (.md):** genera un archivo Markdown con el progreso y las notas.

---

## 8. Accesibilidad (WCAG 2.2 AA)

- **Contraste:** todos los pares texto/fondo de los tokens semánticos pasan AA en Claro y en Oscuro. La tabla está verificada en `02 · Design Tokens`. Los bordes de los controles (`border/control`) cumplen 3:1.
- **Foco visible** en todos los interactivos con el anillo doble de §4. Nunca se usa `outline: none` sin reemplazo.
- **Tamaño de texto:** el cuerpo mide 14 px como mínimo en todos los viewports. Los textos de 10–11 px son solo etiquetas en mayúsculas o metadatos, nunca contenido de lectura.
- **Objetivos táctiles:** como mínimo 24 × 24 px (criterio 2.5.8). Las acciones primarias en mobile miden 40 px o más de alto. En mobile conviene dar a Botón compacto y Chip un área táctil de 44 px con padding invisible.
- **Semántica:** usar `nav` para las pestañas (`aria-current="page"` en la activa), `aria-expanded` en el acordeón y el cajón, `role="dialog"`/`alertdialog` con `aria-modal` en los modales, y `role="status"` en el toast.
- **Movimiento:** respetar `prefers-reduced-motion`.
- **El color no es la única señal:** las lecciones completadas muestran ✓ y texto, y los filtros activos cambian de fondo y de peso.

---

## 9. Definition of Done por componente

1. Usa solo tokens semánticos y responsive, sin hex ni px sueltos fuera de la escala.
2. Tiene los estados por defecto, hover, foco visible y deshabilitado (cuando aplica).
3. Se ve bien en Claro y Oscuro, y en 390, 768 y 1440 px.
4. El texto largo hace wrap sin desbordarse. Solo el buscador trunca.
5. Funciona con teclado y tiene el rol ARIA correcto.
6. Coincide con su ficha de `03 · UI Kit` (ver *UI Kit · Documentación*).

---

## 10. Registro de decisiones

| Decisión | Motivo |
|---|---|
| Cuerpo de 14 px en mobile (el HTML usa 12) | Legibilidad en lectura larga y mínimos de plataforma. |
| `label-sm` no baja de 12 px en mobile | Las metas y los chips siguen siendo legibles. |
| Cabecera mobile con pestañas desplazables (no un menú de 6 ítems) | Mantiene el modelo mental del desktop y deja ver la vista activa. |
| Sidebar → cajón por debajo de 1024 px | Es igual al HTML (`lg:`). |
| Infografía vertical en mobile | A 390 px los 4 pasos en fila quedaban ilegibles. |
| Se oculta "Presiona ESC" en mobile | No aplica en pantallas táctiles. |
| `bg/inverse` igual en los dos modos | El hero y los bloques de código son oscuros por identidad. |
| Botón Éxito en emerald-700 (el HTML usa emerald-500) | Con texto blanco da 5.5:1 y pasa AA. El emerald-500 del HTML da 2.5:1. El hover usa emerald-800. |
| Selector de tema Claro/Oscuro en la cabecera (no está en Figma) | Requisito del sitio público. Es un Botón de ícono con el mismo estilo que Reiniciar. |
| Infografía como lista HTML y no como SVG | Usa los tokens `data/step-*` y se apila en mobile sin recalcular coordenadas. |
| Copiar: `execCommand` primero, Clipboard API de respaldo | Mantiene el funcionamiento dentro de iframes (Google Sites) y cubre navegadores que ya no lo admiten. |
| Informe 2026 fuera de las pestañas | Se abre desde un banner `bg/inverse` al final de Inicio. Una séptima pestaña no cabe en la cabecera desktop. |
| Sin Tailwind | Evita el CDN de desarrollo en producción. Los tokens viven en CSS y no requieren compilación. |
| Nombre del curso y del instructor en la cabecera solo desde 1360 px | Entre 1024 y 1359 px las 6 pestañas no caben junto al título. |
