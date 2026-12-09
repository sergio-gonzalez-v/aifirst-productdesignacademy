/* Generador de Prompts: 7 entregables de grado Staff/Lead.
   Plantillas copiadas 1:1 desde ai_first_product_design_academy.html. */
var AIPD = window.AIPD || (window.AIPD = {});

AIPD.PROMPT_DELIVERABLES = [
  { id: 'prd', label: 'PRD Agéntico (Product Discovery & Requirements)' },
  { id: 'research', label: 'Triangulación Research & Matriz de Veracidad' },
  { id: 'agent', label: 'Especificación de Agente Resolutivo (1 Toque + Hand-off)' },
  { id: 'mcp', label: 'Figma MCP → React / Tailwind (Handoff Técnico)' },
  { id: 'tokens', label: 'Arquitectura de Design Tokens en 3 Niveles (JSON)' },
  { id: 'qa', label: 'Auditoría Design QA & Accesibilidad WCAG 2.2 AA' },
  { id: 'roadmap', label: 'Hoja de Ruta Incremental (MVP→MLP→FULL) y Defensa ROI' }
];

AIPD.PROMPT_DEFAULTS = {
  product: 'Plataforma Digital de Autoservicio B2C (App Móvil iOS/Android y Web)',
  kpi: 'Elevar FCR Digital > 80%, reducir CES <= 2.5/7 y bajar contactos evitables en 30%',
  constraints: 'Design System con tokens semánticos, WCAG 2.2 AA, latencia de API hasta 3s y confirmación explícita del titular',
  problem: 'Un 35% de los usuarios abandona el flujo de autogestión ante un cobro inesperado o error técnico porque la interfaz muestra mensajes genéricos y los deriva a un chatbot rígido de texto libre en lugar de explicar la causa y ofrecer una acción directa.'
};

/* c = { product, kpi, constraints, problem } */
AIPD.buildPromptTemplates = function (c) {
  return {
    prd: `Actúa como Staff Product Designer especialista en Product Discovery basado en evidencia.\n\n# 1. CONTEXTO DEL PRODUCTO\n- Producto / Industria: ${c.product}\n- KPI Principal (North Star): ${c.kpi}\n- Restricciones Técnicas & Design System: ${c.constraints}\n\n# 2. PROBLEMA DE NEGOCIO Y USUARIO\n${c.problem}\n\n# 3. ENTREGABLE REQUERIDO (PRD AGÉNTICO)\n1. Diagnóstico del dolor e impacto en negocio.\n2. Hechos verificados vs. lista explícita de [SUPUESTOS A VALIDAR].\n3. 3 hipótesis falsables priorizadas.\n4. Alcance MVP (Sprint 1) y sección "Fuera de Alcance".\n5. Criterios de aceptación Gherkin y riesgos técnicos.`,
    research: `Actúa como UX Research Lead especialista en triangulación mixta (Zero PII).\n\n# 1. CONTEXTO DEL ESTUDIO\n- Producto / Industria: ${c.product}\n- KPI Impactado: ${c.kpi}\n- Restricciones: ${c.constraints}\n\n# 2. FOCO DE INVESTIGACIÓN\n${c.problem}\n\n# 3. PROTOCOLO DE SÍNTESIS\n1. Matriz de Veracidad: separa síntomas reportados de causas raíz.\n2. Clustering en 2 pasadas (máx. 5 clústeres excluyentes con % y citas exactas).\n3. 3 Quick Wins de feedback in-app vs. cambios estructurales.\n4. Señala sesgos potenciales y qué validar con usuarios reales.`,
    agent: `Actúa como Principal AI Experience Designer.\n\n# 1. CONTEXTO DEL AGENTE\n- Producto / Industria: ${c.product}\n- Meta de Resolución: ${c.kpi}\n- Restricciones Técnicas y Legales: ${c.constraints}\n\n# 2. ESCENARIO A RESOLVER\n${c.problem}\n\n# 3. ESPECIFICACIÓN DE AGENTE RESOLUTIVO (1 TOQUE)\n1. Disparador contextual proactivo (evita caja de chat en blanco).\n2. Rich Card causal (<=140 caracteres) + máximo 2 Pills de 1 toque.\n3. Confirmación explícita auditable antes de ejecutar acciones críticas.\n4. Matriz de 5 contingencias (latencia > 3s, error API, duda) y payload de hand-off a humano.`,
    mcp: `Actúa como Principal Design Systems Architect con dominio de Figma MCP.\n\n# 1. CONTEXTO DEL SISTEMA\n- Producto / Industria: ${c.product}\n- Objetivo de Calidad: ${c.kpi}\n- Reglas Técnicas & DS: ${c.constraints}\n\n# 2. FLUJO / COMPONENTE A CONSTRUIR\n${c.problem}\n\n# 3. INSTRUCCIONES (FIGMA MCP -> CÓDIGO)\n1. Inspecciona nodos vía MCP extrayendo tokens semánticos y Auto-Layout.\n2. Genera código React + Tailwind usando exclusivamente tokens del sistema.\n3. Cubre estados Default, Hover, Focus-Visible, Loading, Empty y Error.\n4. Entrega tabla de Props y criterios de aceptación Gherkin.`,
    tokens: `Actúa como Principal Design Systems Architect especialista en tokens multi-tema.\n\n# 1. CONTEXTO DEL SISTEMA\n- Producto / Industria: ${c.product}\n- Meta de Escalabilidad: ${c.kpi}\n- Restricciones: ${c.constraints}\n\n# 2. CASO DE USO A SISTEMATIZAR\n${c.problem}\n\n# 3. ENTREGABLE DE DESIGN TOKENS (JSON)\n1. Arquitectura en 3 niveles: Primitivos -> Semánticos -> Componente.\n2. Esquema JSON limpio compatible con Modo Claro y Modo Oscuro.\n3. Reglas de gobernanza para evitar tokens redundantes.`,
    qa: `Actúa como Principal UI Lead & Especialista en Accesibilidad WCAG 2.2 AA.\n\n# 1. CONTEXTO DE AUDITORÍA\n- Producto / Industria: ${c.product}\n- Estándar Objetivo: ${c.kpi}\n- Reglas Exigidas: ${c.constraints}\n\n# 2. FLUJO AUDITADO\n${c.problem}\n\n# 3. CHECKLIST DE DESIGN QA & WCAG 2.2 AA\n1. Contraste de color (pares < 4.5:1 y token accesible equivalente).\n2. Áreas táctiles mobile (>=44px) y prevención de errores.\n3. Estrés de contenido (títulos de 3 líneas, cifras largas, vacío).\n4. Semántica HTML y atributos ARIA requeridos.`,
    roadmap: `Actúa como Staff Product Designer & Estratega de Producto.\n\n# 1. CONTEXTO EJECUTIVO\n- Producto / Industria: ${c.product}\n- KPI North Star: ${c.kpi}\n- Restricciones: ${c.constraints}\n\n# 2. VISIÓN A DEFENDER\n${c.problem}\n\n# 3. ENTREGABLE: ROADMAP + ROI EN 3 ESCENARIOS\n1. Hoja de ruta incremental: MVP (1-2 sprints) -> MLP -> FULL.\n2. Proyección de impacto en escenarios Moderado (30%), Optimista (50%) y Agresivo (70%) con supuestos auditables.\n3. Guion de defensa de 10 minutos y respuestas a 3 objeciones de Finanzas, TI y Legal.`
  };
};
