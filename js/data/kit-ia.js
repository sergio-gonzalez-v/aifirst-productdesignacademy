/* Kit IA: 6 fases, 44 casos de uso con detalle y diccionario de 16 conceptos.
   Contenido copiado 1:1 desde ai_first_product_design_academy.html (fuente de verdad de contenido).
   No reescribir textos aquí sin actualizar también la fuente. */
var AIPD = window.AIPD = window.AIPD || {};

AIPD.KIT_IA_TOOLS = [
  {
    id: 'descubrir',
    number: '01',
    title: 'Descubrir',
    subtitle: 'Investigación de mercado, síntesis cualitativa, usuarios sintéticos y mapeo AS-IS.',
    tone: 'brand',
    items: [
      { useCase: 'Entender el mercado', tools: ['ChatGPT', 'Perplexity', 'Claude'] },
      { useCase: 'Investigación cualitativa', tools: ['Dovetail'] },
      { useCase: 'Agrupar insights de workshops', tools: ['FigJam', 'ChatGPT', 'Claude'] },
      { useCase: 'Generar usuarios sintéticos', tools: ['SyntheticUsers'] },
      { useCase: 'Generar user personas', tools: ['QoQo'] },
      { useCase: 'Investigar', tools: ['Maze', 'Attention Insight'] },
      { useCase: 'Mapear AS-IS', tools: ['ChatGPT', 'Claude'] },
      { useCase: 'Análisis heurístico', tools: ['ChatGPT', 'Claude', 'Google Gemini'] },
      { useCase: 'Hacer benchmarking', tools: ['ChatGPT', 'Claude', 'Google Gemini'] },
      { useCase: 'Generar insights de reuniones', tools: ['Granola', 'WisprFlow'] },
      { useCase: 'Generar presentaciones', tools: ['Gamma'] },
      { useCase: 'Generar diagramas', tools: ['Whimsical'] },
      { useCase: 'Consultar todos tus documentos rápido', tools: ['NotebookLM'] }
    ]
  },
  {
    id: 'definir',
    number: '02',
    title: 'Definir',
    subtitle: 'Estructuración de briefs, historias de usuario, hojas de ruta e indicadores de éxito.',
    tone: 'success',
    items: [
      { useCase: 'Generar brief de diseño', tools: ['ChatGPT', 'Claude', 'Grok', 'Google Gemini'] },
      { useCase: 'Mapear historias de usuario', tools: ['ChatGPT', 'Claude', 'Grok', 'Google Gemini'] },
      { useCase: 'Definir roadmap', tools: ['ChatGPT', 'Claude', 'Grok', 'Google Gemini'] },
      { useCase: 'Definir KPIs', tools: ['ChatGPT', 'Claude', 'Grok', 'Google Gemini'] }
    ]
  },
  {
    id: 'explorar',
    number: '03',
    title: 'Explorar',
    subtitle: 'Arquitectura de información, wireframing rápido, design critique, UX writing y canvas con agentes.',
    tone: 'warning',
    items: [
      { useCase: 'Generar arquitecturas', tools: ['Relume', 'ChatGPT', 'Claude'] },
      { useCase: 'Generar wireframes (baja y alta fidelidad)', tools: ['UXPilot', 'Relume', 'Stitch'] },
      { useCase: 'Design critique', tools: ['ChatGPT', 'BuiltFromMars', 'Claude', 'Grok', 'Google Gemini'] },
      { useCase: 'UX Writing', tools: ['ChatGPT', 'Claude', 'Grok', 'Google Gemini'] },
      { useCase: 'Proveer de bibliotecas de referencias a la IA', tools: ['Mobbin', 'Refero'] },
      { useCase: 'Diseñar en canvas con agentes', tools: ['Figma', 'Paper', 'MagicPath'] }
    ]
  },
  {
    id: 'construir',
    number: '04',
    title: 'Construir',
    subtitle: 'Diseño conectado al repositorio, sistemas de diseño, Vibe Coding, programación con agentes y despliegue.',
    tone: 'brand',
    items: [
      { useCase: 'Editar diseño dentro del repo', tools: ['Pencil'] },
      { useCase: 'Construir con componentes React', tools: ['Subframe'] },
      { useCase: 'Usar design.md', tools: ['Designmd.ai', 'Designmd.co', 'Getdesign.md', 'Neuform.ai'] },
      { useCase: 'Usar sistemas de diseño', tools: ['Astryx', 'DaisyUI', 'Shadcn', 'ParkUI'] },
      { useCase: 'Crear y añadir componentes curados', tools: ['The Component Gallery', 'Reui.io', '21st.dev', 'Coss'] },
      { useCase: 'Generar prototipos funcionales / Vibe coding', tools: ['Bolt', 'Lovable', 'Builder.io', 'Replit', 'Figma Make', 'v0'] },
      { useCase: 'Programar con agentes', tools: ['Claude Code', 'Codex', 'Google Antigravity', 'Cursor', 'Paseo', 'Superset'] },
      { useCase: 'Crear bases de datos', tools: ['Supabase'] },
      { useCase: 'Subir a producción', tools: ['Vercel'] }
    ]
  },
  {
    id: 'assets',
    number: '05',
    title: 'Generar assets',
    subtitle: 'Animaciones, motion, 3D, audio, voz e imágenes o vídeo generativo para productos digitales.',
    tone: 'violet',
    items: [
      { useCase: 'Crea animaciones', tools: ['Transitions.dev', 'MotionSites'] },
      { useCase: 'Trabaja con motion', tools: ['Jitter', 'Unicorn Studio'] },
      { useCase: 'Generar componentes en 3D', tools: ['Spline'] },
      { useCase: 'Generar música', tools: ['Suno'] },
      { useCase: 'Generar voz', tools: ['ElevenLabs'] },
      { useCase: 'Generar imágenes/vídeo', tools: ['ChatGPT', 'Higgsfield', 'Recraft', 'Google Gemini', 'Magnific', 'Krea', 'Make.design', 'Midjourney', 'HeyGen'] }
    ]
  },
  {
    id: 'dia-a-dia',
    number: '06',
    title: 'Mejora tu día a día',
    subtitle: 'Automatizaciones, dictado por voz, transcripción de reuniones, agentes cotidianos y segundo cerebro.',
    tone: 'neutral',
    items: [
      { useCase: 'Crear automatizaciones', tools: ['N8N', 'Zapier', 'Make', 'ChatGPT', 'Claude', 'GrokBot'] },
      { useCase: 'Escribe con tu voz (transcribe)', tools: ['Superwhisper', 'WisprFlow'] },
      { useCase: 'Transcribe tus reuniones', tools: ['Granola'] },
      { useCase: 'Agentes para tu día a día', tools: ['GrokBot', 'Cursor'] },
      { useCase: 'Analizar y comparar modelos de IA', tools: ['Artificial Analysis'] },
      { useCase: 'Construir tu segundo cerebro', tools: ['Obsidian'] }
    ]
  }
];

AIPD.KIT_IA_TOOL_DETAILS = {
  /* FASE 01 · DESCUBRIR (13 cards) */
  'descubrir::Entender el mercado': {
    what: 'Consiste en mapear el tamaño de la oportunidad, tendencias de la industria, modelos de negocio y movimientos de competidores antes de diseñar soluciones. Se aborda combinando búsqueda de datos verificables con síntesis estratégica para detectar brechas reales.',
    tools: [
      { name: 'Perplexity', desc: 'Úsalo primero para investigar con fuentes citadas en tiempo real (reportes de mercado, noticias recientes y datos actualizados de competidores).' },
      { name: 'Claude', desc: 'Pégale reportes extensos, PDFs o hallazgos recopilados para sintetizar patrones complejos, comparar propuestas de valor y estructurar hallazgos con claridad.' },
      { name: 'ChatGPT', desc: 'Úsalo para explorar escenarios, formular preguntas estratégicas de negocio y estructurar matrices comparativas o hipótesis iniciales.' }
    ],
    senior: 'Contrasta siempre cifras y fuentes primarias (especialmente métricas de mercado); la IA acelera la investigación de escritorio, pero tú defines qué oportunidad tiene sentido para tu negocio.'
  },
  'descubrir::Investigación cualitativa': {
    what: 'Permite transformar entrevistas, notas de campo y sesiones con usuarios en hallazgos trazables que expliquen el porqué detrás de las métricas. Se aborda codificando patrones recurrentes vinculados a evidencia literal.',
    tools: [
      { name: 'Dovetail', desc: 'Centraliza grabaciones, transcribe automáticamente, etiqueta citas clave y agrupa temas recurrentes manteniendo el enlace exacto al testimonio original.' }
    ],
    senior: 'Audita siempre una muestra de las etiquetas generadas y escucha el tono real del usuario; la IA resume texto, pero puede perder ironías, dudas no verbales o matices culturales.'
  },
  'descubrir::Agrupar insights de workshops': {
    what: 'Consiste en convertir decenas de notas adhesivas e ideas dispersas de talleres multidisciplinarios en clústeres claros y accionables. Se aborda consolidando afinidades para acelerar la priorización con stakeholders.',
    tools: [
      { name: 'FigJam', desc: 'Úsalo en vivo para capturar notas del equipo y ejecutar una primera agrupación visual rápida por afinidad directamente sobre el tablero.' },
      { name: 'Claude', desc: 'Exporta los post-its en texto y pídele sintetizar temas sistémicos, detectar tensiones entre áreas y separar síntomas de causas raíz.' },
      { name: 'ChatGPT', desc: 'Utilízalo para redactar el resumen ejecutivo post-taller y transformar los clústeres ganadores en acuerdos y próximos pasos.' }
    ],
    senior: 'No permitas que la agrupación automática diluya hallazgos minoritarios pero críticos; valida los clústeres finales con los participantes clave antes de cerrar prioridades.'
  },
  'descubrir::Generar usuarios sintéticos': {
    what: 'Sirve para simular reacciones, objeciones y recorridos de distintos perfiles antes de invertir tiempo y presupuesto en sesiones con personas reales. Se aborda como un filtro temprano de estrés sobre hipótesis y conceptos.',
    tools: [
      { name: 'SyntheticUsers', desc: 'Crea perfiles sintéticos con restricciones específicas (urgencia, escepticismo, baja familiaridad digital) para entrevistarlos y detectar fallas obvias antes del reclutamiento.' }
    ],
    senior: 'Trata sus hallazgos únicamente como hipótesis previas y nunca como evidencia validada de mercado; las decisiones de producto críticas siempre requieren usuarios reales.'
  },
  'descubrir::Generar user personas': {
    what: 'Consiste en sintetizar segmentos de usuarios basados en comportamientos, objetivos y fricciones reales para alinear al equipo de producto. Se aborda traduciendo evidencia de investigación en arquetipos accionables.',
    tools: [
      { name: 'QoQo', desc: 'Genera rápidamente borradores estructurados de personas, mapas de empatía y escenarios de uso directamente dentro de Figma a partir de tu contexto inicial.' }
    ],
    senior: 'Alimenta siempre la herramienta con datos reales de entrevistas o soporte y reemplaza rasgos demográficos genéricos por motivaciones, barreras y métricas concretas.'
  },
  'descubrir::Investigar': {
    what: 'Permite validar flujos, jerarquía visual y comprensión de propuestas de forma cuantitativa y rápida antes de pasar a desarrollo. Se aborda combinando pruebas no moderadas de tareas con predicción de atención visual.',
    tools: [
      { name: 'Maze', desc: 'Corre pruebas no moderadas de prototipos, card sorting y encuestas contextuales para medir tasas de éxito, desvíos y tiempos en tarea.' },
      { name: 'Attention Insight', desc: 'Genera mapas de calor predictivos con IA para comprobar si los elementos clave (CTA, alertas, precios) captan atención en los primeros segundos.' }
    ],
    senior: 'Usa los mapas predictivos para depurar jerarquía visual, pero valida la comprensión real y la confianza con personas reales en tareas sin pistas inducidas.'
  },
  'descubrir::Mapear AS-IS': {
    what: 'Consiste en documentar paso a paso cómo opera hoy un viaje o servicio real (pantallas, canales, sistemas internos y puntos de quiebre) antes de rediseñar. Se aborda evidenciando dónde se pierde tiempo o dinero.',
    tools: [
      { name: 'Claude', desc: 'Entrega transcripciones de entrevistas operativas y tickets para estructurar tablas de etapas, dolores, actores y brechas entre canales.' },
      { name: 'ChatGPT', desc: 'Úsalo para convertir el mapa AS-IS en diagramas de flujo textuales (Mermaid) y detectar pasos redundantes o dependencias ocultas.' }
    ],
    senior: 'Contrasta el mapa generado con la operación real (soporte, tienda o TI); los procesos reales siempre tienen atajos informales que no aparecen en la documentación oficial.'
  },
  'descubrir::Análisis heurístico': {
    what: 'Evalúa sistemáticamente una interfaz existente contra principios de usabilidad y accesibilidad para detectar fricciones rápidas antes de rediseñar. Se aborda priorizando hallazgos por severidad e impacto en negocio.',
    tools: [
      { name: 'ChatGPT', desc: 'Sube capturas de pantalla junto con los principios de Nielsen y pide una primera auditoría rápida de inconsistencias y fricciones.' },
      { name: 'Claude', desc: 'Úsalo para cruzar múltiples pantallas de un mismo flujo, clasificar severidad (alta/media/baja) y redactar recomendaciones accionables.' },
      { name: 'Google Gemini', desc: 'Aprovecha su capacidad multimodal para analizar flujos largos o grabaciones cortas de pantalla detectando bloqueos visuales y de navegación.' }
    ],
    senior: 'Una evaluación heurística asistida detecta síntomas obvios, pero tú debes filtrar falsos positivos y priorizar únicamente lo que impacta conversión, esfuerzo (CES) o soporte.'
  },
  'descubrir::Hacer benchmarking': {
    what: 'Consiste en comparar patrones de interacción, propuestas de valor y soluciones de referentes de la industria y fuera de ella. Se aborda buscando mecánicas probadas que resuelvan dolores equivalentes.',
    tools: [
      { name: 'ChatGPT', desc: 'Úsalo para definir los ejes comparativos (UX, modelo de negocio, monetización) y estructurar matrices claras por competidor.' },
      { name: 'Claude', desc: 'Ideal para sintetizar notas extensas de análisis de competidores y extraer oportunidades diferenciadoras que nadie está cubriendo bien.' },
      { name: 'Google Gemini', desc: 'Combina búsqueda actualizada con análisis de capturas o documentos en Drive para comparar flujos recientes de apps líderes.' }
    ],
    senior: 'Nunca copies patrones de otro producto sin entender su contexto de negocio; adapta la mecánica a las restricciones técnicas, regulatorias y culturales de tus usuarios.'
  },
  'descubrir::Generar insights de reuniones': {
    what: 'Evita perder acuerdos, objeciones de stakeholders y hallazgos de entrevistas mientras participas activamente en la conversación. Se aborda capturando contexto limpio y transformándolo en decisiones trazables.',
    tools: [
      { name: 'Granola', desc: 'Toma notas discretas sin bots intrusivos en la llamada y combina tus apuntes rápidos con la transcripción para generar minutas claras.' },
      { name: 'WisprFlow', desc: 'Úsalo justo al terminar una reunión para dictar por voz tus impresiones estratégicas y transformarlas en texto estructurado en segundos.' }
    ],
    senior: 'Revisa siempre los compromisos, fechas y responsables extraídos antes de compartir la minuta; un malentendido en un acuerdo técnico cuesta sprints enteros.'
  },
  'descubrir::Generar presentaciones': {
    what: 'Permite transformar reportes de discovery, benchmarks o propuestas en decks ejecutivos visuales en una fracción del tiempo habitual. Se aborda enfocando la narrativa en problema, evidencia y decisión.',
    tools: [
      { name: 'Gamma', desc: 'Convierte tu esquema en Markdown o documento estructurado en diapositivas limpias con jerarquía visual lista para iterar y presentar.' }
    ],
    senior: 'Nunca delegues la historia completa a la IA: edita cada lámina para eliminar relleno, destacar la métrica clave y ajustar el relato a tu audiencia (Finanzas, TI o Producto).'
  },
  'descubrir::Generar diagramas': {
    what: 'Ayuda a visualizar flujos de usuario, arquitecturas de información y mapas mentales de forma ágil durante el descubrimiento. Se aborda aclarando decisiones lógicas y estados antes de pasar a alta fidelidad.',
    tools: [
      { name: 'Whimsical', desc: 'Genera diagramas de flujo, mapas mentales y wireframes rápidos a partir de prompts breves, permitiendo editarlos visualmente con el equipo.' }
    ],
    senior: 'Valida siempre los caminos de error, permisos y ramificaciones de negocio que la IA suele omitir al generar un flujo "feliz" inicial.'
  },
  'descubrir::Consultar todos tus documentos rápido': {
    what: 'Permite cruzar decenas de entrevistas, PDFs, métricas y especificaciones en un solo espacio cerrado para responder preguntas con citas verificables. Se aborda usando RAG para minimizar alucinaciones.',
    tools: [
      { name: 'NotebookLM', desc: 'Sube tus fuentes de proyecto (PDFs, Docs, notas) y consulta patrones cruzados obteniendo respuestas ancladas exclusivamente a tus documentos con citas exactas.' }
    ],
    senior: 'Mantén una curaduría estricta de las fuentes cargadas (elimina versiones obsoletas) y verifica las citas clave antes de llevar una cifra a dirección.'
  },

  /* FASE 02 · DEFINIR (4 cards) */
  'definir::Generar brief de diseño': {
    what: 'Alinea a Producto, Diseño y Tecnología sobre el problema real, público objetivo, métricas de éxito y restricciones antes de abrir Figma. Se aborda eliminando ambigüedades desde el inicio.',
    tools: [
      { name: 'Claude', desc: 'Úsalo para redactar briefs densos y bien estructurados a partir de notas de discovery, separando hechos verificados de supuestos.' },
      { name: 'ChatGPT', desc: 'Ayuda a detectar preguntas faltantes, riesgos de negocio y criterios de éxito que aún no han sido definidos.' },
      { name: 'Google Gemini', desc: 'Conecta documentos previos en Google Drive para construir el brief heredando contexto corporativo y objetivos del trimestre.' },
      { name: 'Grok', desc: 'Útil para desafiar el brief con una mirada crítica directa y contrastar tendencias actuales de la industria.' }
    ],
    senior: 'Un brief nunca se aprueba en solitario: revísalo con tu Product Manager y Tech Lead para confirmar alcance, restricciones de API y qué queda explícitamente fuera.'
  },
  'definir::Mapear historias de usuario': {
    what: 'Traduce necesidades y flujos validados en historias ejecutables con criterios de aceptación verificables para desarrollo y QA. Se aborda desglosando valor incremental y casos borde.',
    tools: [
      { name: 'Claude', desc: 'Excelente para escribir historias con formato Gherkin (Dado/Cuando/Entonces) y listar estados límite técnicos y de negocio.' },
      { name: 'ChatGPT', desc: 'Úsalo para dividir épicas grandes en entregas pequeñas (slicing) que quepan en un solo sprint sin perder valor para el usuario.' },
      { name: 'Google Gemini', desc: 'Alinea las historias con hojas de cálculo o documentos de requisitos existentes en Workspace.' },
      { name: 'Grok', desc: 'Aporta una segunda revisión rápida para detectar huecos lógicos o casos borde inesperados en el flujo.' }
    ],
    senior: 'Revisa que cada historia describa valor real para el usuario y no solo tareas técnicas; valida siempre los criterios de aceptación junto a ingeniería y QA.'
  },
  'definir::Definir roadmap': {
    what: 'Organiza la evolución del producto en horizontes claros (MVP → MLP → FULL) balanceando impacto en negocio, riesgo y capacidad técnica. Se aborda evitando lanzamientos monolíticos de alto riesgo.',
    tools: [
      { name: 'Claude', desc: 'Estructura matrices de fases priorizadas conectando cada entrega con el dolor atacado, dependencias y métricas esperadas.' },
      { name: 'ChatGPT', desc: 'Úsalo para simular distintos escenarios de priorización (RICE, impacto/esfuerzo) y evaluar trade-offs entre velocidad y alcance.' },
      { name: 'Google Gemini', desc: 'Integra objetivos trimestrales y documentos de equipo para alinear el roadmap con iniciativas paralelas.' },
      { name: 'Grok', desc: 'Utilízalo para estresar tus supuestos de tiempo y detectar riesgos competitivos si una fase se retrasa.' }
    ],
    senior: 'La IA propone secuencias lógicas, pero solo tú y el Product Trio conocen las dependencias reales de sistemas legados, capacidad del equipo y prioridades políticas del trimestre.'
  },
  'definir::Definir KPIs': {
    what: 'Conecta cada decisión de diseño con métricas medibles de negocio y experiencia (conversión, retención, deflexión, FCR o CES). Se aborda definiendo métricas primarias y métricas de resguardo (guardrails).',
    tools: [
      { name: 'ChatGPT', desc: 'Propone árboles de métricas (North Star → métricas operativas) y fórmulas base para estimar impacto.' },
      { name: 'Claude', desc: 'Ayuda a definir métricas de resguardo (ej. no sacrificar satisfacción por bajar llamadas) y eventos concretos de analítica a instrumentar.' },
      { name: 'Google Gemini', desc: 'Cruza tus metas con reportes históricos en Sheets o Docs para proponer objetivos realistas.' },
      { name: 'Grok', desc: 'Sirve para cuestionar métricas vanidosas y detectar posibles incentivos perversos en el indicador elegido.' }
    ],
    senior: 'Verifica con Data/Analytics que la métrica realmente se pueda medir hoy y fija líneas base reales antes de lanzar; una métrica sin trazabilidad no sirve para defender impacto.'
  },

  /* FASE 03 · EXPLORAR (6 cards) */
  'explorar::Generar arquitecturas': {
    what: 'Define la estructura de páginas, jerarquía de información y navegación de un producto antes de diseñar pantallas individuales. Se aborda asegurando que el usuario encuentre lo que busca con mínima carga cognitiva.',
    tools: [
      { name: 'Relume', desc: 'Genera sitemaps visuales y secciones estructuradas en minutos a partir de un brief, listas para exportar a Figma o Webflow.' },
      { name: 'Claude', desc: 'Ideal para estructurar taxonomías complejas, flujos condicionales y jerarquías de contenido en Markdown claro.' },
      { name: 'ChatGPT', desc: 'Úsalo para explorar 2 o 3 arquitecturas alternativas (ej. por tarea vs. por producto) y comparar ventajas de escalabilidad.' }
    ],
    senior: 'Comprueba que la arquitectura responda al modelo mental del usuario y no al organigrama interno de la empresa; valida las etiquetas clave con pruebas rápidas.'
  },
  'explorar::Generar wireframes (baja y alta fidelidad)': {
    what: 'Permite pasar rápido de ideas conceptuales a estructuras navegables para discutir flujos con el equipo antes de invertir horas en detalle visual. Se aborda iterando múltiples layouts en minutos.',
    tools: [
      { name: 'UXPilot', desc: 'Genera wireframes y pantallas completas a partir de prompts estructurados con foco en flujos de producto, exportables a Figma.' },
      { name: 'Relume', desc: 'Arma rápidamente wireframes modulares de sitios y landings con componentes consistentes listos para ajustar.' },
      { name: 'Stitch', desc: 'Explora variantes rápidas de interfaces web y móviles en alta fidelidad desde descripciones o referencias visuales.' }
    ],
    senior: 'Usa los wireframes generados como punto de partida para pensar estructura, no como entrega final: ajusta jerarquía, estados vacíos, errores y reglas reales de tu Design System.'
  },
  'explorar::Design critique': {
    what: 'Somete tus propuestas a una revisión crítica objetiva de usabilidad, jerarquía, consistencia y casos borde antes de presentarlas al equipo. Se aborda como un ensayo exigente que eleva el oficio.',
    tools: [
      { name: 'Claude', desc: 'Pide una crítica estructurada evaluando carga cognitiva, estados límite, accesibilidad WCAG 2.2 AA y alineación con el KPI.' },
      { name: 'BuiltFromMars', desc: 'Aporta referencias y criterios especializados en patrones reales de UX y micro-fricciones de productos digitales.' },
      { name: 'ChatGPT', desc: 'Úsalo para simular preguntas difíciles de un Principal Designer o Product Manager sobre tus decisiones de interfaz.' },
      { name: 'Google Gemini', desc: 'Evalúa capturas de flujos completos verificando consistencia visual y legibilidad en móvil.' },
      { name: 'Grok', desc: 'Útil cuando buscas una crítica directa y sin rodeos sobre puntos débiles de tu propuesta.' }
    ],
    senior: 'No aceptes cada sugerencia automáticamente: filtra el feedback con criterio de negocio y usuario, y nunca reemplaces la crítica real entre pares de tu equipo.'
  },
  'explorar::UX Writing': {
    what: 'Diseña microcopy claro, humano y accionable (botones, alertas, onboarding y mensajes de error) que reduzca ansiedad y dudas. Se aborda traduciendo jerga técnica a lenguaje comprensible en segundos.',
    tools: [
      { name: 'Claude', desc: 'Destaca para mantener tono de voz consistente, redactar variantes de baja carga cognitiva y respetar límites estrictos de caracteres.' },
      { name: 'ChatGPT', desc: 'Úsalo para explorar múltiples ángulos de microcopy (empático, directo, preventivo) y crear tablas de contenido.' },
      { name: 'Google Gemini', desc: 'Ayuda a adaptar mensajes al español regional natural y revisar coherencia contra guías de estilo en Drive.' },
      { name: 'Grok', desc: 'Útil para probar versiones más frescas, concisas y libres de frases robóticas o corporativas.' }
    ],
    senior: 'Prueba siempre los textos dentro del diseño real en móvil (375px) y verifica con Legal o Soporte que ningún mensaje prometa acciones o tiempos que el sistema no garantiza.'
  },
  'explorar::Proveer de bibliotecas de referencias a la IA': {
    what: 'Eleva drásticamente la calidad de las propuestas generadas por IA al darle ejemplos reales de patrones probados en lugar de depender solo de texto. Se aborda curando referencias específicas por flujo.',
    tools: [
      { name: 'Mobbin', desc: 'Extrae flujos completos y pantallas reales de apps móviles y web líderes para mostrarle a la IA patrones exactos de interacción.' },
      { name: 'Refero', desc: 'Curaduría de interfaces web y patrones específicos de producto ideales para alimentar referencias de layout y micro-interacciones.' }
    ],
    senior: 'Explica siempre a la IA QUÉ patrón específico quieres tomar de la referencia (ej. jerarquía de precios o selector de filtros) y qué descartar para no clonar diseños ajenos.'
  },
  'explorar::Diseñar en canvas con agentes': {
    what: 'Integra capacidades agénticas directamente en el lienzo de diseño para explorar variantes, completar estados y acelerar iteraciones visuales. Se aborda colaborando en tiempo real sobre componentes reales.',
    tools: [
      { name: 'Figma', desc: 'Combina Auto-Layout, variables y capacidades de IA/MCP para iterar pantallas manteniendo la gobernanza de tu sistema de diseño.' },
      { name: 'Paper', desc: 'Explora un lienzo moderno orientado a diseño web cercano al código y flujos asistidos ágiles.' },
      { name: 'MagicPath', desc: 'Permite idear, ramificar y refinar múltiples pantallas interactivas en un canvas asistido por agentes.' }
    ],
    senior: 'Mantén siempre la higiene de capas, tokens y estados límite (vacío, carga, error); la velocidad en el canvas solo aporta valor si el resultado es consistente y construible.'
  },

  /* FASE 04 · CONSTRUIR (9 cards) */
  'construir::Editar diseño dentro del repo': {
    what: 'Acorta la brecha entre diseño y producción permitiendo ajustar componentes y estilos directamente en el repositorio real del producto. Se aborda reduciendo el ida y vuelta del handoff tradicional.',
    tools: [
      { name: 'Pencil', desc: 'Conecta el entorno visual con los archivos del repositorio para editar diseño y layout sincronizado directamente con el código.' }
    ],
    senior: 'Coordina ramas, convenciones y revisiones (Pull Requests) con ingeniería para no introducir estilos locales que rompan el sistema compartido.'
  },
  'construir::Construir con componentes React': {
    what: 'Permite diseñar visualmente mientras se genera código limpio en React listo para integrar en producción. Se aborda pensando desde el inicio en props, estados y reutilización real.',
    tools: [
      { name: 'Subframe', desc: 'Editor visual basado en componentes React y Tailwind que exporta código estructurado y mantenible en lugar de prototipos desechables.' }
    ],
    senior: 'Valida con el equipo front-end la nomenclatura de props y tokens para asegurar que los componentes generados encajen sin fricción en la arquitectura real.'
  },
  'construir::Usar design.md': {
    what: 'Consiste en encapsular decisiones visuales esenciales (colores, tipografía, espaciado y tono) en un archivo Markdown ligero que los agentes de código puedan leer. Se aborda garantizando consistencia mínima sin fricción.',
    tools: [
      { name: 'Designmd.ai', desc: 'Genera y estructura especificaciones visuales en formato design.md listas para inyectar como contexto a tus agentes de código.' },
      { name: 'Designmd.co', desc: 'Ofrece plantillas y estándares claros para documentar tokens y reglas visuales en un archivo Markdown reutilizable.' },
      { name: 'Getdesign.md', desc: 'Extrae y organiza estilos visuales clave en formato Markdown para mantener coherencia en prototipos rápidos.' },
      { name: 'Neuform.ai', desc: 'Ayuda a traducir sistemas visuales y criterios de diseño en contexto estructurado consumible por modelos generativos.' }
    ],
    senior: 'Mantén el archivo design.md conciso y actualizado; si contradice tus tokens oficiales o el código en producción, los agentes generarán interfaces inconsistentes.'
  },
  'construir::Usar sistemas de diseño': {
    what: 'Acelera la construcción de interfaces funcionales y accesibles apoyándose en librerías de componentes probadas en código. Se aborda evitando reinventar controles básicos para enfocar energía en el valor del negocio.',
    tools: [
      { name: 'Shadcn', desc: 'Provee componentes React accesibles (basados en Radix/Tailwind) que copias directo a tu proyecto con control total sobre tokens y estilo.' },
      { name: 'DaisyUI', desc: 'Añade clases semánticas y temas preconfigurados sobre Tailwind CSS para prototipar rápido con soporte multi-tema.' },
      { name: 'ParkUI', desc: 'Sistema de componentes accesible y personalizable construido sobre Ark UI, ideal para ecosistemas multi-framework.' },
      { name: 'Astryx', desc: 'Base modular de componentes y patrones visuales listos para acelerar la consistencia en productos modernos.' }
    ],
    senior: 'Elige la librería junto a ingeniería evaluando accesibilidad (teclado/ARIA), mantenimiento a largo plazo y flexibilidad para aplicar tu identidad de marca.'
  },
  'construir::Crear y añadir componentes curados': {
    what: 'Enriquece prototipos y productos con patrones de interfaz pulidos, micro-interacciones y bloques listos para adaptar. Se aborda elevando el acabado visual sin sacrificar tiempos de entrega.',
    tools: [
      { name: 'The Component Gallery', desc: 'Catálogo de referencia para comparar cómo los mejores Design Systems del mundo nombran y resuelven cada componente.' },
      { name: '21st.dev', desc: 'Biblioteca curada de componentes UI modernos en React/Tailwind listos para copiar e integrar con agentes de código.' },
      { name: 'Reui.io', desc: 'Colección de bloques y componentes reutilizables orientados a aplicaciones web y dashboards funcionales.' },
      { name: 'Coss', desc: 'Componentes curados y patrones minimalistas pensados para integrarse con limpieza en proyectos modernos.' }
    ],
    senior: 'Revisa siempre rendimiento, contraste WCAG 2.2 AA y comportamiento táctil en móvil antes de incorporar un componente de terceros a tu flujo.'
  },
  'construir::Generar prototipos funcionales / Vibe coding': {
    what: 'Transforma especificaciones y flujos en prototipos reales ejecutables con lógica interactiva para testear con usuarios y stakeholders. Se aborda validando funcionalidad real antes de comprometer sprints.',
    tools: [
      { name: 'Lovable', desc: 'Ideal para pasar de prompt o diseño a una app web completa con interfaz pulida e integración rápida con backend.' },
      { name: 'Bolt', desc: 'Construye y previsualiza aplicaciones full-stack directo en el navegador con iteración muy ágil.' },
      { name: 'v0', desc: 'Especializado en generar interfaces y componentes React/Tailwind/Shadcn de alta calidad visual listos para Vercel.' },
      { name: 'Figma Make', desc: 'Convierte tus diseños de Figma en prototipos interactivos funcionales sin salir de tu ecosistema habitual.' },
      { name: 'Builder.io', desc: 'Conecta diseños de Figma con código limpio y componentes reales existentes de tu equipo.' },
      { name: 'Replit', desc: 'Entorno completo en la nube para prototipar, ejecutar backend y compartir enlaces en vivo rápidamente.' }
    ],
    senior: 'Usa el Vibe Coding para validar hipótesis con datos reales, pero nunca confundas un prototipo funcional con software listo para producción sin revisión de seguridad y arquitectura.'
  },
  'construir::Programar con agentes': {
    what: 'Permite construir, refactorizar y depurar código real dirigiendo agentes que leen y editan archivos completos del proyecto. Se aborda con instrucciones acotadas e iteraciones verificables.',
    tools: [
      { name: 'Claude Code', desc: 'Agente en terminal ideal para editar múltiples archivos, seguir reglas de CLAUDE.md y ejecutar tareas técnicas complejas.' },
      { name: 'Cursor', desc: 'IDE con IA integrada para iterar código visualmente, revisar diffs línea por línea y conectar servidores MCP.' },
      { name: 'Codex', desc: 'Agente de programación orientado a delegar tareas de código, correcciones y pruebas en paralelo.' },
      { name: 'Google Antigravity', desc: 'Entorno de desarrollo asistido por agentes para orquestar flujos de construcción y validación de software.' },
      { name: 'Paseo', desc: 'Espacio de trabajo agéntico para lanzar tareas en paralelo y revisar resultados consolidados.' },
      { name: 'Superset', desc: 'Entorno agéntico pensado para coordinar múltiples agentes trabajando simultáneamente sobre ramas o tareas.' }
    ],
    senior: 'Aplica siempre control de alcance (qué cambiar y qué NO tocar), revisa los diffs antes de aceptar cambios y valida en dispositivo real cada iteración.'
  },
  'construir::Crear bases de datos': {
    what: 'Permite dotar a tus prototipos avanzados y MVPs de persistencia real, autenticación y datos dinámicos sin levantar infraestructura compleja. Se aborda validando flujos completos con estado real.',
    tools: [
      { name: 'Supabase', desc: 'Provee base de datos Postgres, autenticación, almacenamiento y APIs instantáneas fáciles de conectar desde herramientas de Vibe Coding.' }
    ],
    senior: 'Configura siempre reglas de privacidad (RLS) y nunca cargues datos reales de clientes (Zero PII) en prototipos o entornos de prueba.'
  },
  'construir::Subir a producción': {
    what: 'Publica tus prototipos o sitios en una URL pública HTTPS para probarlos en teléfonos reales y presentarlos en vivo ante stakeholders. Se aborda automatizando el despliegue desde tu repositorio.',
    tools: [
      { name: 'Vercel', desc: 'Conecta tu repositorio de GitHub y despliega automáticamente con SSL gratuito, vistas previas por rama y soporte de dominio propio.' }
    ],
    senior: 'Ejecuta siempre un checklist pre-publicación: ausencia de datos confidenciales, cero errores en consola y navegación táctil impecable en móvil.'
  },

  /* FASE 05 · GENERAR ASSETS (6 cards) */
  'assets::Crea animaciones': {
    what: 'Incorpora transiciones y micro-interacciones fluidas que guían la atención y comunican cambios de estado en la interfaz. Se aborda usando el movimiento con propósito funcional y no solo decorativo.',
    tools: [
      { name: 'Transitions.dev', desc: 'Explora y genera transiciones modernas listas para copiar en CSS/React con curvas de animación limpias.' },
      { name: 'MotionSites', desc: 'Fuente de referencia y patrones de animación web para elevar la fluidez en landings y productos interactivos.' }
    ],
    senior: 'Respeta siempre la preferencia de movimiento reducido (prefers-reduced-motion) y evita animaciones lentas que aumenten la sensación de latencia en tareas frecuentes.'
  },
  'assets::Trabaja con motion': {
    what: 'Crea piezas de motion design, micro-animaciones de producto e interacciones visuales ricas para explicar valor o dar vida a estados clave. Se aborda exportando formatos ligeros para web y apps.',
    tools: [
      { name: 'Jitter', desc: 'Herramienta ágil conectada con Figma para animar interfaces, iconos y demos de producto exportables a Lottie, GIF o video.' },
      { name: 'Unicorn Studio', desc: 'Permite crear fondos interactivos, efectos WebGL y visuales dinámicos ligeros para sitios y portafolios.' }
    ],
    senior: 'Controla el peso de los archivos y el rendimiento en dispositivos móviles de gama media; el motion debe clarificar jerarquía, nunca distraer de la acción principal.'
  },
  'assets::Generar componentes en 3D': {
    what: 'Añade profundidad, visualización interactiva de productos o ilustraciones 3D ligeras en experiencias digitales clave. Se aborda reservando el 3D para momentos de alto impacto comunicacional.',
    tools: [
      { name: 'Spline', desc: 'Diseña, anima y genera objetos o escenas 3D interactivas listas para embeber directamente en web y React.' }
    ],
    senior: 'Evalúa siempre el impacto en tiempo de carga y batería, y provee un respaldo estático limpio si el dispositivo del usuario no soporta renderizado 3D fluido.'
  },
  'assets::Generar música': {
    what: 'Produce pistas musicales originales y libres de derechos para videos de lanzamiento, demos de producto o prototipos audiovisuales. Se aborda manteniendo coherencia emocional con la marca.',
    tools: [
      { name: 'Suno', desc: 'Genera pistas musicales instrumentales o cantadas a partir de estilo, ritmo y estado de ánimo en cuestión de segundos.' }
    ],
    senior: 'Verifica siempre los términos de licencia comercial antes de usar audio en campañas públicas y mantén el volumen en segundo plano para no competir con la voz.'
  },
  'assets::Generar voz': {
    what: 'Permite prototipar experiencias conversacionales por voz, narraciones para demos de producto y accesibilidad auditiva con realismo natural. Se aborda calibrando tono, ritmo y claridad.',
    tools: [
      { name: 'ElevenLabs', desc: 'Sintetiza locuciones ultra realistas en español con control de entonación para demos, asistentes de voz y pruebas de concepto.' }
    ],
    senior: 'Cumple estrictamente la ética de medios sintéticos: nunca clones voces sin consentimiento expreso e informa claramente cuando un usuario interactúa con voz generada por IA.'
  },
  'assets::Generar imágenes/vídeo': {
    what: 'Produce fotografías conceptuales, ilustraciones coherentes, storyboards y demos en video para validar propuestas sin depender de bancos genéricos. Se aborda manteniendo unidad visual de marca.',
    tools: [
      { name: 'ChatGPT', desc: 'Generación rápida de conceptos visuales y variaciones iterativas conversacionales para explorar direcciones.' },
      { name: 'Google Gemini', desc: 'Generación y edición multimodal ágil integrada con el resto de tu flujo de trabajo.' },
      { name: 'Midjourney', desc: 'Máxima dirección de arte, iluminación y calidad estética para moodboards, conceptos y visuales hero.' },
      { name: 'Recraft', desc: 'Ideal para diseño de producto: genera iconos, ilustraciones vectoriales (SVG) y sets con estilo consistente.' },
      { name: 'Krea', desc: 'Generación en tiempo real y mejora interactiva de composición visual con control preciso.' },
      { name: 'Magnific', desc: 'Escalado y aumento extremo de nitidez y detalle sobre imágenes generadas o renders.' },
      { name: 'Make.design', desc: 'Generación de recursos visuales y gráficos alineados a necesidades de diseño digital.' },
      { name: 'Higgsfield', desc: 'Creación de video generativo con control de cámara y movimiento cinematográfico para demos.' },
      { name: 'HeyGen', desc: 'Producción de videos explicativos con avatares y doblaje labial natural para capacitación o onboarding.' }
    ],
    senior: 'Asegura coherencia con la identidad de marca, evita clichés artificiales y revisa derechos de uso y sesgos de representación antes de publicar cualquier activo.'
  },

  /* FASE 06 · MEJORA TU DÍA A DÍA (6 cards) */
  'dia-a-dia::Crear automatizaciones': {
    what: 'Elimina tareas repetitivas conectando tus herramientas de diseño, research y gestión (ej. clasificar feedback entrante o generar resúmenes semanales). Se aborda automatizando lo mecánico para liberar tiempo estratégico.',
    tools: [
      { name: 'N8N', desc: 'Automatización visual potente y flexible (incluso self-hosted) para conectar APIs, bases de datos y flujos agénticos complejos.' },
      { name: 'Make', desc: 'Excelente balance visual para orquestar flujos multi-paso entre Slack, Notion, Google Sheets y modelos de IA.' },
      { name: 'Zapier', desc: 'La vía más rápida para conectar cientos de apps SaaS cotidianas con disparadores simples sin código.' },
      { name: 'ChatGPT', desc: 'Úsalo dentro de los flujos (vía API o tareas) para clasificar, resumir y formatear texto entrante.' },
      { name: 'Claude', desc: 'Ideal como nodo de razonamiento y síntesis cualitativa de alta precisión dentro de tus automatizaciones.' },
      { name: 'GrokBot', desc: 'Útil para monitorear señales en tiempo real y disparar alertas o resúmenes rápidos.' }
    ],
    senior: 'Define siempre alertas de fallo y revisión humana (Human in the Loop) en automatizaciones que escriban hacia clientes o sistemas productivos.'
  },
  'dia-a-dia::Escribe con tu voz (transcribe)': {
    what: 'Acelera hasta 3x la redacción de prompts ricos en contexto, feedback de Design Critique y documentación hablando con naturalidad. Se aborda priorizando fluidez mental sobre tipeo manual.',
    tools: [
      { name: 'Superwhisper', desc: 'Dictado rápido con procesamiento local y modos personalizados para transcribir y limpiar texto directo en cualquier app.' },
      { name: 'WisprFlow', desc: 'Convierte tu voz en escritura pulida, estructurada y con puntuación automática adaptada a la app donde estés escribiendo.' }
    ],
    senior: 'Relee siempre cifras, nombres técnicos y compromisos antes de enviar; el dictado agiliza el borrador, pero la claridad final sigue siendo tu responsabilidad.'
  },
  'dia-a-dia::Transcribe tus reuniones': {
    what: 'Captura el detalle exacto de sesiones con stakeholders, usuarios o ingeniería sin distraerte tomando notas extensas. Se aborda construyendo memoria consultable para todo el proyecto.',
    tools: [
      { name: 'Granola', desc: 'Graba el audio del dispositivo sin sumar un bot incómodo a la videollamada y genera resúmenes estructurados listos para compartir.' }
    ],
    senior: 'Solicita siempre consentimiento explícito antes de grabar y anonimiza datos sensibles si las transcripciones se compartirán con terceros.'
  },
  'dia-a-dia::Agentes para tu día a día': {
    what: 'Delega tareas recurrentes de investigación rápida, revisión de archivos o preparación de entregables a agentes configurados con tus propias reglas. Se aborda creando palanca operativa personal.',
    tools: [
      { name: 'GrokBot', desc: 'Asistente ágil para monitoreo continuo, síntesis rápida de actualidad y consultas operativas al vuelo.' },
      { name: 'Cursor', desc: 'Funciona como agente personal sobre tus carpetas de Markdown, prototipos y documentos técnicos aplicando tus Skills guardados.' }
    ],
    senior: 'Revisa los permisos de cada agente y mantén separación estricta entre repositorios personales y documentación confidencial de la empresa.'
  },
  'dia-a-dia::Analizar y comparar modelos de IA': {
    what: 'Evita elegir herramientas por moda evaluando objetivamente calidad de razonamiento, velocidad (latencia) y costo por token de cada modelo. Se aborda tomando decisiones técnicas informadas.',
    tools: [
      { name: 'Artificial Analysis', desc: 'Ofrece benchmarks independientes y actualizados de calidad, velocidad de respuesta y precio para comparar todos los LLMs del mercado.' }
    ],
    senior: 'Complementa los benchmarks públicos con pruebas sobre tus propios casos de uso en español; el mejor modelo en un ranking general no siempre es el mejor para tu flujo.'
  },
  'dia-a-dia::Construir tu segundo cerebro': {
    what: 'Centraliza tus aprendizajes, librerías de prompts, frameworks y notas de proyectos en archivos Markdown locales que crecen contigo año tras año. Se aborda creando memoria propia independiente de plataformas.',
    tools: [
      { name: 'Obsidian', desc: 'Base de conocimiento local en Markdown con enlaces bidireccionales, perfecta para alimentar luego a Claude, Cursor o NotebookLM.' }
    ],
    senior: 'No acumules enlaces sin procesar: resume cada aprendizaje con tus propias palabras y vincula cada nota a un problema real de producto que ayude a resolver.'
  }
};

AIPD.KIT_IA_DICTIONARY = [
  {
    term: 'LLM (Large Language Model)',
    meaning: 'Grandes sistemas entrenados con texto para entender y generar lenguaje.',
    impact: 'Son las "IAs generalistas" y son la base de la mayoría de productos de IA que usamos.',
    tools: ['ChatGPT', 'Google Gemini', 'Claude', 'Grok']
  },
  {
    term: 'Ventana de contexto',
    meaning: 'Es la cantidad máxima de información que una IA puede tener en cuenta al mismo tiempo mientras conversa o genera contenido.',
    impact: 'Una vez supera su ventana de contexto, se empieza a "olvidar" de cosas que has hablado con ella.',
    tools: ['Aplica a todos los modelos de IA']
  },
  {
    term: 'RAG (Retrieval-Augmented Generation)',
    meaning: 'Son IAs a las que puedes subirles archivos y sus respuestas se limitan a la información que les has compartido (a diferencia de ChatGPT, por ejemplo, que si no tiene un dato, se lo inventaría).',
    impact: 'Úsalos cuando sea clave que la IA no se invente nada sino que trabaje en base a tus documentos.',
    tools: ['NotebookLM']
  },
  {
    term: 'Token',
    meaning: 'Es una pequeña unidad de texto que la IA usa para procesar y entender lo que le dices. Cada palabra se divide en varios tokens (por ejemplo, "diseñador" son 3 tokens aprox.).',
    impact: 'Los tokens determinan cuánto cuesta y cuánto puede "recordar" la IA dentro de su ventana de contexto. Cuanto más texto le mandes y más te devuelva, más cara será la respuesta.',
    tools: ['Transversal a los modelos de lenguaje']
  },
  {
    term: 'Memoria',
    meaning: 'Es la capacidad de la IA para recordar información más allá de la ventana de contexto (por sesiones o en interacciones futuras).',
    impact: 'Conforme vayas usando una IA (ChatGPT o Claude, por ejemplo) te va a ir conociendo mejor dependiendo de la memoria que tenga. Cuanta más memoria, menos tendrás que volver a explicarle las cosas.',
    tools: ['ChatGPT', 'Claude']
  },
  {
    term: 'Alucinación',
    meaning: 'Es cuando la IA "se inventa" información que no es cierta o que no existe.',
    impact: 'Especialmente importante cuando trabajas con información sensible o con datos donde un error tiene impacto real.',
    tools: ['Riesgo transversal a modelos generativos']
  },
  {
    term: 'Vibe Coding',
    meaning: 'Es la tendencia de crear productos digitales sin programar manualmente: le vas pidiendo a la IA que genere código hasta obtener productos funcionales.',
    impact: 'Te permite crear productos digitales sin depender de desarrollo. Muy útil para testear ideas, MVPs sencillos y prototipos funcionales.',
    tools: ['Lovable', 'Bolt', 'Builder.io', 'Figma Make']
  },
  {
    term: 'Agente',
    meaning: 'Es una IA capaz de actuar por sí misma siguiendo un objetivo, sin depender de instrucciones humanas en cada paso. En lugar de responder a un único prompt, piensa, decide y ejecuta tareas por su cuenta.',
    impact: 'Te permite dejar de pedirle cosas consecutivamente y pasar a darle una instrucción para que la resuelva por sí sola usando sus propias herramientas.',
    tools: ['Sistemas y flujos agénticos']
  },
  {
    term: 'Latencia',
    meaning: 'Es el tiempo que tarda la IA en procesar tu prompt y devolverte una respuesta.',
    impact: 'Es clave al diseñar un producto con IA. Una IA con demasiada latencia da sensación de poca fluidez y empeora la experiencia.',
    tools: ['Factor clave de UX en productos con IA']
  },
  {
    term: 'MCP (Model Context Protocol)',
    meaning: 'Es un nuevo estándar que permite que diferentes herramientas hablen con una IA. Ejemplo: Figma MCP + Claude.',
    impact: 'Permite que una IA como Claude tenga un "conector universal" (como si fuese un USB-C que se conecta con todo) para integrarse con herramientas como Figma.',
    tools: ['Claude', 'Figma']
  },
  {
    term: 'Human in the Loop',
    meaning: 'Sistema de IA que requiere que un ser humano revise de forma regular las decisiones que toma la IA.',
    impact: 'Hoy muchos sistemas necesitan un "human in the loop" para asegurar que los resultados de la IA tengan nivel de calidad.',
    tools: ['Patrón de diseño y gobernanza IA']
  },
  {
    term: 'Markdown',
    meaning: 'Tipo de archivo de texto estructurado para que tanto humanos como IAs entiendan qué es importante mediante encabezados, negritas y listas.',
    impact: 'Usa archivos Markdown para darle contexto a la IA en lugar de texto plano o prompts desestructurados.',
    tools: ['Obsidian']
  },
  {
    term: 'design.md',
    meaning: 'Fichero Markdown que recoge elementos para generar consistencia visual como colores o tipografía.',
    impact: 'Aunque no tengas un Design System completo, puedes usar design.md para diseñar manteniendo una consistencia mínima.',
    tools: ['Getdesign.md', 'Designmd.co', 'Designmd.ai']
  },
  {
    term: 'Skills',
    meaning: 'Instrucciones guardadas que le enseñan a un agente un oficio concreto: cómo diseñar, cómo revisar o cómo usar una herramienta.',
    impact: 'En vez de explicar el proceso en cada conversación, el agente ya sabe cómo trabajas; lo activas y repite tu criterio.',
    tools: ['Claude Code', 'Cursor', 'Codex']
  },
  {
    term: 'IDE (Integrated Development Environment)',
    meaning: 'Programa donde se escribe y revisa código con los archivos del proyecto abiertos delante.',
    impact: 'Es donde dejas de prototipar y pasas a construir: el agente edita tus archivos y tú ves el cambio en el momento.',
    tools: ['Cursor', 'Google Antigravity']
  },
  {
    term: 'ADE (Agentic Development Environment)',
    meaning: 'Puesto de trabajo organizado alrededor de los agentes. Cada tarea corre en su espacio y tú entras a revisar resultados, no a escribir línea a línea.',
    impact: 'Cuando un solo chat se queda corto, lanzas varias tareas en paralelo y vuelves cuando hay un resultado que aprobar.',
    tools: ['Superset', 'Paseo']
  }
];
