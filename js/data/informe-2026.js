/* Informe "IA en Diseño 2026": apartado al que se llega desde el banner de Inicio.
   Fuente: "Informe Consolidado: IA en Diseño 2026" (Reporte Anual de IA en Diseño 2026
   de DesignShapers + síntesis de Sergio González Valenzuela), adaptado para estudiantes.
   En los textos, **doble asterisco** marca negrita. Las cifras son porcentajes de la muestra. */
var AIPD = window.AIPD = window.AIPD || {};

AIPD.REPORT_2026 = {
  /* 1 · Comparativa 2025 → 2026 */
  trends: [
    { label: 'Usa IA todos los días', prev: 70, now: 86 },
    { label: '**Claude** como IA generalista principal', prev: 8, now: 54 },
    { label: '**ChatGPT** como IA generalista principal', prev: 71, now: 33 },
    { label: 'Usa IA en el **Design System**', prev: 17, now: 56 },
    { label: 'Usa IA para **generar prototipos**', prev: 37, now: 63 },
    { label: 'Usa IA para **programar**', prev: 19, now: 43 },
    { label: 'Ahorra **más de 10 h por semana**', prev: 18, now: 35 },
    { label: 'Su empresa tiene una **estrategia de IA clara**', prev: 26, now: 35, approx: true },
    { label: 'Cree que habrá **muchos menos diseñadores**', prev: 28, now: 42 },
    { label: 'Cree que su rol **desaparecerá o será residual**', prev: 2, now: 10 }
  ],

  /* 2 · Escala de autonomía (suma 100%) */
  autonomy: [
    { value: 7, title: 'Asistente', desc: 'Se queda en el chat.' },
    { value: 34, title: 'Copiloto', desc: 'Trabaja con la IA al lado, paso a paso.' },
    { value: 38, title: 'Delegación', desc: 'Entrega tareas completas a la IA.' },
    { value: 21, title: 'Orquestación', desc: 'Coordina varios agentes o flujos en paralelo.' }
  ],

  /* 2–4 · Secciones de lectura */
  sections: {
    orchestrate: {
      stats: [
        { value: '77%', label: 'ahorra más de 10 h por semana' },
        { value: '69%', label: 'entrega código' },
        { value: '85%', label: 'pasa menos tiempo en Figma' },
        { value: '19%', label: 'lo vive con ansiedad, frente al 67% de quienes se quedaron en el chat' }
      ],
      points: [
        'El **83%** tiene un agente de código de cabecera, y el **62%** usa Claude Code.',
        'El **58%** conecta la IA a diario con las herramientas del equipo (Figma, Notion, Jira).',
        'El **53%** prepara contexto reutilizable todos los días.'
      ],
      practice: [
        'Muchos equipos están dejando de mantener librerías rígidas en el Design System para pasar a **orquestar reglas, contexto y gobernanza**.',
        'Si ya existe un Design System montado, puedes experimentar directo en código con Claude, sin pasar siempre por el lienzo de Figma.'
      ],
      modules: ['M01', 'M05']
    },
    builders: {
      stats: [
        { value: '34%', label: 'entrega diseños en Figma' },
        { value: '38%', label: 'entrega prototipos funcionales' },
        { value: '28%', label: 'entrega código' }
      ],
      points: [
        'El **76%** construyó un producto o herramienta propia con IA este año.',
        'Figma sigue siendo el lienzo principal del **79%**, pero el **60%** pasa en él la mitad del tiempo o menos que hace un año.',
        'Para el **47%**, el handoff se ha aligerado o ha desaparecido.',
        'El **44%** ya hace tareas que antes eran de Producto y el **42%**, tareas que antes eran de Desarrollo.'
      ],
      practice: [
        'Nace el perfil **Product Builder**: usa IA para explorar y validar prototipos funcionales rápido, y reserva Figma para ordenar detalles del Design System, alinear con stakeholders y documentar flujos E2E.',
        '**No existe un estándar único.** Un equipo chico puede saltar directo a código. Un corporativo grande necesita gobernanza, seguridad y alineación entre áreas.'
      ],
      modules: ['M04', 'M06']
    },
    market: {
      stats: [
        { value: '46%', label: 'de las organizaciones sigue con iniciativas aisladas, sin estructura' },
        { value: '74%', label: 'paga herramientas de IA de su propio bolsillo' },
        { value: '76%', label: 'de quienes hicieron procesos de selección vio la IA exigida como habilidad clave' }
      ],
      points: [
        'A cerca del **50%** le exigen más output con el mismo equipo, y cerca del **30%** ha visto recortes o contrataciones congeladas en diseño.',
        'Muchas empresas reducen equipos esperando que la IA compense la diferencia. **Nadie sabe aún si esa apuesta funcionará.**',
        'Solo al **29%** su empresa le cubre todas las herramientas de IA que pide.',
        'El **70%** se ha planteado dejar el diseño (**15%** en serio) y el **46%** vive el momento con ansiedad o cuestionándose qué aporta. Si te sientes así, no eres la excepción.'
      ],
      practice: [
        '**Laboratorios compartidos en vez de silos.** El riesgo es dejar de colaborar porque todos quieren avanzar solos. Prueben en equipo qué sirve y qué no, y compartan lo aprendido.',
        '**Research vivo.** Cambia los PPT y documentos que mueren en carpetas por repositorios que todo el equipo pueda consultar, por ejemplo Markdown + NotebookLM o un buscador interno con contexto.'
      ],
      modules: ['M02', 'M07']
    }
  },

  /* 5 · Tesis */
  pillars: [
    { title: 'Lápiz y papel antes del prompt', desc: 'No delegues el pensamiento inicial en la herramienta. Idea y mastica la estructura a mano para entregarle a la IA una base de calidad y evitar el AI slop.' },
    { title: 'Cimientos antes que diferenciación', desc: 'No se pueden romper las reglas sin resolver antes los fundamentos: arquitectura de información, usabilidad, jerarquía, accesibilidad y negocio.' },
    { title: 'Volver a los principios: la creatividad', desc: 'Si la IA te ahorra tiempo operativo, no lo gastes solo en producir más rápido cosas simples. Recupera el espacio para experimentar con animaciones, microinteracciones e ideas fuera de la caja.' },
    { title: 'Gobernanza en vez de rigidez', desc: 'Dale un marco al lienzo en blanco: define criterios de calidad, cómo se experimenta en laboratorio y cómo se cuida la colaboración.' },
    { title: 'Equilibrio sano', desc: 'Delega la fricción operativa en la IA y reserva tu tiempo para pensar el problema, alinear con negocio y cuidar el criterio.' }
  ]
};
