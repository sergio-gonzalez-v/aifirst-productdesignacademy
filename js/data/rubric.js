/* Rúbrica de autoevaluación: 5 competencias, 15 puntos.
   Contenido copiado 1:1 desde ai_first_product_design_academy.html (fuente de verdad de contenido).
   No reescribir textos aquí sin actualizar también la fuente. */
var AIPD = window.AIPD = window.AIPD || {};

AIPD.RUBRIC_COMPETENCIES = [
  {
    id: 'comp-1',
    title: '1. Entorno IA, Context Engineering y Estrategia',
    modules: ['M00', 'M01'],
    levels: [
      { score: 1, label: 'Inicial (1 pt)', desc: 'Uso prompts sueltos sin memoria persistente ni criterios claros de cuándo conviene usar IA.' },
      { score: 2, label: 'Competente (2 pts)', desc: 'Mantengo carpetas o proyectos con contexto y redacto PRDs asistidos por IA con restricciones.' },
      { score: 3, label: 'Senior / Staff (3 pts)', desc: 'Opero con CLAUDE.md/NotebookLM, Context Engineering en 4 capas, marco Borde Afilado vs. Suave y Dual-Track Agile.' }
    ]
  },
  {
    id: 'comp-2',
    title: '2. AI-Driven Research, Triangulación y Ética',
    modules: ['M02'],
    levels: [
      { score: 1, label: 'Inicial (1 pt)', desc: 'Resúmo entrevistas puntuales con IA sin protocolo de anonimización ni auditoría manual.' },
      { score: 2, label: 'Competente (2 pts)', desc: 'Anonimizo fuentes (Zero PII) y agrupo hallazgos cualitativos en clústeres respaldados por citas.' },
      { score: 3, label: 'Senior / Staff (3 pts)', desc: 'Cruzo datos operativos y relatos (Matriz de Veracidad), audito >=15% manualmente y filtro con perfiles adversos.' }
    ]
  },
  {
    id: 'comp-3',
    title: '3. Diseño para IA: Agentes Resolutivos y Confianza',
    modules: ['M03'],
    levels: [
      { score: 1, label: 'Inicial (1 pt)', desc: 'Resuelvo casos de IA principalmente agregando una ventana de chat genérico de texto libre.' },
      { score: 2, label: 'Competente (2 pts)', desc: 'Diseño flujos contextuales con acciones rápidas y mensajes de error claros.' },
      { score: 3, label: 'Senior / Staff (3 pts)', desc: 'Especifico agentes Detect->Act de 1 toque, explicabilidad calibrada, confirmación auditable y hand-off con contexto.' }
    ]
  },
  {
    id: 'comp-4',
    title: '4. Figma MCP, Design Systems y Accesibilidad',
    modules: ['M04', 'M05'],
    levels: [
      { score: 1, label: 'Inicial (1 pt)', desc: 'Entrego pantallas estáticas en Figma sin tokens semánticos ni auditoría estructurada de accesibilidad.' },
      { score: 2, label: 'Competente (2 pts)', desc: 'Uso variables en Figma, guías básicas de componentes y reviso contraste WCAG.' },
      { score: 3, label: 'Senior / Staff (3 pts)', desc: 'Conecto Figma MCP para handoff con criterios Gherkin, tokens en 3 niveles (JSON) y auditoría WCAG 2.2 AA.' }
    ]
  },
  {
    id: 'comp-5',
    title: '5. Vibecoding, AI Evals, ROI y Liderazgo',
    modules: ['M06', 'M07'],
    levels: [
      { score: 1, label: 'Inicial (1 pt)', desc: 'Valido solo con prototipos estáticos y presento soluciones sin cuantificar retorno financiero.' },
      { score: 2, label: 'Competente (2 pts)', desc: 'Construyo prototipos interactivos con IA y organizo entregas en fases lógicas.' },
      { score: 3, label: 'Senior / Staff (3 pts)', desc: 'Publico prototipos vía Vibecoding, co-diseño AI Evals + Think-Aloud y defiendo ROI 30/50/70% ante dirección.' }
    ]
  }
];
