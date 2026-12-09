/* Currículum: 8 módulos, 28 lecciones y guías profundas por módulo.
   Contenido copiado 1:1 desde ai_first_product_design_academy.html (fuente de verdad de contenido).
   No reescribir textos aquí sin actualizar también la fuente. */
var AIPD = window.AIPD = window.AIPD || {};

AIPD.CURRICULUM = [
  {
    id: 'M00',
    code: 'Módulo 00 · Base',
    title: 'Entorno de Trabajo IA: Claude & Gemini',
    checklistTitle: 'Checklist Práctico M00: Configuración de tu Workspace IA',
    checklist: [
      'Crear la estructura de 4 carpetas (/00-contexto-negocio, /01-design-system, /02-research-data, /03-prds-iniciativas).',
      'Redactar el archivo maestro CLAUDE.md con KPIs, arquetipos, tokens y reglas WCAG 2.2 AA.',
      'Configurar un espacio dedicado (Claude Project o NotebookLM) solo con fuentes vigentes en Markdown.',
      'Implementar el cierre diario de sesión con HANDOFF_CONTEXT.md para retomar sin pérdida de contexto.'
    ],
    lessons: [
      {
        id: 'm0-l1',
        title: 'Arquitectura de Carpetas y Memoria Base (CLAUDE.md)',
        duration: '12 min',
        tools: ['Setup Entorno'],
        objective: 'Estructurar una memoria persistente en Markdown y carpetas limpias para que cualquier asistente IA herede reglas de negocio, tokens y accesibilidad desde el primer minuto.',
        summary: 'Antes de escribir un solo prompt, un Product Designer Senior diseña el entorno donde vive el contexto. Una arquitectura de 4 carpetas más un archivo maestro CLAUDE.md elimina la repetición diaria y evita respuestas genéricas.',
        keyPoints: [
          { title: 'Estructura de 4 Carpetas por Iniciativa', detail: 'Separa /00-contexto-negocio (OKRs, métricas, reglas), /01-design-system (tokens JSON, guías), /02-research-data (entrevistas y tickets anonimizados) y /03-prds-iniciativas (especificaciones y prototipos).' },
          { title: 'Archivo Maestro CLAUDE.md', detail: 'Centraliza tu rol, estándares visuales, restricciones WCAG 2.2 AA y el esquema de salida esperado en un único documento versionable.' },
          { title: 'Curaduría Densa en Markdown', detail: 'Convierte presentaciones largas a tablas y listas en Markdown: los modelos razonan con mucha mayor precisión sobre texto estructurado sin ruido gráfico.' }
        ],
        iaVsHuman: {
          ia: 'Lee el archivo maestro, sintetiza documentos extensos a tablas Markdown y detecta contradicciones entre versiones antiguas.',
          human: 'Decide qué reglas siguen vigentes, define la prioridad de los KPIs y aprueba el texto final de la memoria base.'
        },
        commonMistake: 'Subir decenas de presentaciones antiguas o contradictorias esperando que la IA adivine cuál es la versión vigente.',
        promptTitle: 'Plantilla Base: Archivo Maestro CLAUDE.md',
        promptCode: '# CLAUDE.md — Memoria Permanente del Proyecto\n\n## Rol\nActúa como Staff Product Designer & AI Design Architect. Prioriza impacto en negocio, consistencia con el Design System oficial y viabilidad técnica.\n\n## Contexto del Producto\n- Producto / Industria: [Ej. Plataforma Digital de Autoservicio]\n- KPIs Clave: [Ej. FCR Digital > 80%, CES <= 2.5/7, Conversión +2.5pp]\n\n## Reglas de Diseño & Accesibilidad\n- Usa exclusivamente tokens semánticos del sistema (cero valores hex o px sueltos).\n- Cumple WCAG 2.2 AA (contraste >= 4.5:1, áreas táctiles >= 44px, focus visible).\n- Todo flujo UI debe cubrir 4 estados: Ideal, Carga (Skeleton), Vacío y Error.'
      },
      {
        id: 'm0-l2',
        title: 'Configuración en Claude (Projects, CLI & MCP)',
        duration: '12 min',
        tools: ['Setup Entorno', 'Figma MCP'],
        objective: 'Configurar un proyecto aislado en Claude y habilitar servidores MCP (Filesystem y Figma) para trabajar con archivos y diseños reales sin capturas manuales.',
        summary: 'Separar tus iniciativas en proyectos independientes con instrucciones fijas y conexión MCP transforma al modelo de un chat conversacional en un colaborador técnico con acceso real a tu sistema.',
        keyPoints: [
          { title: 'Un Proyecto por Vertical o Producto', detail: 'Evita mezclar tonos de voz, métricas o sistemas de diseño distintos dentro del mismo espacio de conocimiento.' },
          { title: 'Instrucciones Permanentes de Comportamiento', detail: 'Exige que el asistente consulte primero Project Knowledge, identifique KPIs antes de proponer pantallas y valide siempre casos borde.' },
          { title: 'Servidores MCP Locales', detail: 'Conectar Filesystem MCP y Figma MCP permite auditar nodos, tokens y archivos de código directamente desde la terminal o escritorio.' }
        ],
        iaVsHuman: {
          ia: 'Inspecciona archivos locales y nodos de Figma en tiempo real siguiendo las reglas permanentes del proyecto.',
          human: 'Define los permisos de acceso, revisa qué información sensible queda fuera del repositorio y valida la arquitectura propuesta.'
        },
        commonMistake: 'Trabajar todos los proyectos en el chat general sin instrucciones de sistema ni aislamiento de conocimiento.',
        promptTitle: 'System Instructions para Claude Project',
        promptCode: 'Eres mi copiloto senior de Product Design, Discovery y Arquitectura UX/UI dentro de este proyecto.\n1. Consulta siempre los documentos de Project Knowledge antes de proponer flujos o componentes.\n2. Identifica dolor del usuario, KPI impactado y restricciones técnicas antes de diseñar.\n3. Respeta arquitectura Mobile-First, estados de borde (vacío, latencia, error) y WCAG 2.2 AA.\n4. Si estamos conectados vía Figma MCP, inspecciona tokens y estructura real antes de generar specs.'
      },
      {
        id: 'm0-l3',
        title: 'Arquitectura Híbrida: Gems + NotebookLM',
        duration: '11 min',
        tools: ['Setup Entorno', 'AI Research'],
        objective: 'Combinar asistentes especializados por disciplina (Gems) con cuadernos documentales verificados (NotebookLM) para separar metodología fija de evidencia cambiante.',
        summary: 'La memoria documental de investigación cambia cada semana, pero tu criterio metodológico permanece estable. Separar ambas capas garantiza respuestas rápidas con citas exactas.',
        keyPoints: [
          { title: 'Capa Documental en NotebookLM', detail: 'Agrupa entrevistas, encuestas y reportes por iniciativa para consultar múltiples fuentes con citas trazables y mínimo riesgo de alucinación.' },
          { title: 'Asistentes Transversales por Disciplina', detail: 'Mantén un asistente para Product Strategy/Design y otro para UX Research, ambos configurados en tono directo de nivel senior.' },
          { title: 'Actualización Sin Fricción', detail: 'Cuando entra una nueva investigación, solo actualizas el cuaderno fuente sin reescribir tus instrucciones maestras.' }
        ],
        iaVsHuman: {
          ia: 'Cruza decenas de documentos simultáneamente y responde anclada a citas exactas de las fuentes cargadas.',
          human: 'Selecciona qué fuentes tienen rigor metodológico suficiente para entrar al cuaderno y descarta reportes sesgados.'
        },
        commonMistake: 'Pegar transcripciones enteras dentro de las instrucciones permanentes de un Gem en lugar de alojarlas en un cuaderno documental.',
        promptTitle: 'Instrucciones de Sistema para Gem Transversal Senior',
        promptCode: 'Actúa como mi par estratégico de Principal Product Design & AI Experience. Ve directo a la aplicación práctica sin definiciones teóricas básicas.\n1. Anti-suposiciones: Si falta KPI, segmento o restricción técnica, hazme máximo 3 preguntas directas antes de ejecutar.\n2. Dual-Track: Separa qué requiere validación rápida de Discovery frente a lo listo para Delivery.\n3. Cierra cada propuesta con: Métrica a impactar, Trade-offs técnicos y Siguiente paso accionable.'
      },
      {
        id: 'm0-l4',
        title: 'Higiene de Contexto y HANDOFF_CONTEXT.md',
        duration: '9 min',
        tools: ['Setup Entorno'],
        objective: 'Prevenir la degradación de contexto en conversaciones largas mediante la regla "1 Chat = 1 Etapa" y un archivo estructurado de cierre diario.',
        summary: 'Cuanto más largo es un hilo con pruebas descartadas, peor razona el modelo. Cerrar cada fase con un resumen limpio de decisiones preserva la calidad y ahorra horas.',
        keyPoints: [
          { title: 'Regla 1 Chat = 1 Historia o Etapa', detail: 'Al pasar de Discovery a Ideación o de Ideación a Prototipado, abre un hilo nuevo alimentado únicamente con las decisiones aprobadas.' },
          { title: 'Archivo Vivo HANDOFF_CONTEXT.md', detail: 'Resume al final del día: objetivo, decisiones cerradas, enfoques descartados, supuestos pendientes y primera acción para mañana.' }
        ],
        iaVsHuman: {
          ia: 'Sintetiza la conversación completa en un documento estructurado de traspaso en segundos.',
          human: 'Verifica que ningún enfoque descartado haya quedado como aprobado y define la prioridad exacta del siguiente bloque.'
        },
        commonMistake: 'Mantener un único chat durante semanas mezclando borradores rechazados con la versión final aprobada.',
        promptTitle: 'Prompt de Cierre de Jornada: HANDOFF_CONTEXT.md',
        promptCode: 'Sintetiza lo avanzado hoy en un archivo HANDOFF_CONTEXT.md para retomar mañana en un chat limpio sin perder contexto:\n1. Objetivo e Iniciativa (% avance y fase actual).\n2. Decisiones Aprobadas (flujos, microcopy, componentes y reglas).\n3. Enfoques Descartados y Razón.\n4. Supuestos y Edge Cases Pendientes.\n5. Próximo Paso Inmediato (primera instrucción exacta para mañana).'
      }
    ]
  },
  {
    id: 'M01',
    code: 'Módulo 01',
    title: 'Context Engineering & Estrategia IA',
    checklistTitle: 'Checklist Práctico M01: Contexto, Viabilidad IA y PDR',
    checklist: [
      'Redactar un prompt profesional en 4 capas (Rol, Evidencia, Reglas Negativas y Esquema de Salida).',
      'Aplicar la matriz de Borde Afilado vs. Borde Suave a 3 oportunidades reales de tu producto.',
      'Generar un PDR (Product Discovery Report) separando hechos verificados de [SUPUESTOS A VALIDAR].'
    ],
    lessons: [
      {
        id: 'm1-l1',
        title: 'De Prompts Sueltos a Context Engineering en 4 Capas',
        duration: '11 min',
        tools: ['Context & Estrategia'],
        objective: 'Diseñar instrucciones estructuradas en 4 capas que produzcan entregables consistentes, accionables y alineados a negocio.',
        summary: 'Pedir ideas genéricas devuelve respuestas promedio. El Context Engineering organiza el problema con evidencia, límites y formato estricto para elevar la calidad desde la primera iteración.',
        keyPoints: [
          { title: 'Capa 1 y 2: Rol + Evidencia Empírica', detail: 'Define el nivel de criterio esperado y entrega métricas concretas, segmentos de usuarios y restricciones operativas reales.' },
          { title: 'Capa 3: Reglas Negativas', detail: 'Explicita qué evitar (ej. "no propongas chat abierto", "no uses jerga financiera") para cerrar caminos pobres.' },
          { title: 'Capa 4: Esquema Estricto de Salida', detail: 'Especifica tablas, límites de caracteres y secciones obligatorias para integrar el resultado directo a tu flujo de trabajo.' }
        ],
        iaVsHuman: {
          ia: 'Explora múltiples alternativas estructuradas respetando exactamente las restricciones y el formato pedido.',
          human: 'Enmarca el problema real, selecciona las métricas relevantes y define las reglas negativas que protegen la experiencia.'
        },
        commonMistake: 'Escribir prompts ambiguos de dos líneas y culpar al modelo cuando entrega soluciones superficiales o inviables.',
        promptTitle: 'Prompt de Context Engineering en 4 Capas',
        promptCode: 'Actúa como Staff Product Designer.\nContexto: Plataforma de autoservicio digital donde el 35% de los usuarios abandona al revisar un cobro inesperado y llama a soporte.\nReglas negativas: Evita chats de texto libre, jerga contable y flujos de más de 3 pasos.\nEsquema de salida: Entrega una tabla con 3 propuestas resolutivas indicando: Disparador, Componente de 1 toque, Microcopy (<=120 car.), Estado de error y KPI esperado.'
      },
      {
        id: 'm1-l2',
        title: '¿Cuándo Usar IA y Cuándo NO? (Borde Afilado vs. Suave)',
        duration: '12 min',
        tools: ['Context & Estrategia', 'Diseño para IA'],
        objective: 'Evaluar la viabilidad estratégica de una función con IA distinguiendo problemas deterministas de problemas probabilísticos donde la IA crea valor duradero.',
        summary: 'No todo problema merece un modelo generativo. Los líderes senior protegen recursos evaluando tolerancia al error, costo de latencia y valor real para el usuario antes de diseñar.',
        keyPoints: [
          { title: 'Problemas de Borde Afilado (Deterministas)', detail: 'Cálculos exactos, cobros, saldos o reglas legales con 0% tolerancia al error deben resolverse con lógica tradicional, no con un LLM.' },
          { title: 'Problemas de Borde Suave (Probabilísticos)', detail: 'Síntesis, clasificación, traducción a lenguaje simple y asistencia contextual son ideales para IA acompañada de control humano.' },
          { title: 'Reframing de Alto Riesgo', detail: 'Convierte tareas riesgosas en flujos seguros: la IA prepara un borrador o diagnóstico y el humano confirma con un toque.' }
        ],
        iaVsHuman: {
          ia: 'Mapea casos de uso candidatos, riesgos potenciales y escenarios de falla para acelerar la evaluación.',
          human: 'Decide dónde NO usar IA, negocia el alcance con negocio y define el nivel aceptable de riesgo operativo.'
        },
        commonMistake: 'Insertar IA por moda en flujos simples donde un botón directo o una regla determinista es más rápido, barato y confiable.',
        promptTitle: 'Prompt: Matriz de Viabilidad y Riesgo IA',
        promptCode: 'Evalúa estas 4 oportunidades de producto bajo el marco Borde Afilado vs. Borde Suave:\n[LISTAR OPORTUNIDADES]\n\nEntrega una tabla con:\n1. Tolerancia al error (Nula / Media / Alta).\n2. ¿Requiere IA o lógica determinista? (Justifica).\n3. Riesgo principal si la IA falla.\n4. Cómo reencuadrar la solución para mantener control humano.'
      },
      {
        id: 'm1-l3',
        title: 'Anatomía de un PDR / PRD Agéntico Basado en Evidencia',
        duration: '12 min',
        tools: ['Context & Estrategia'],
        objective: 'Construir un documento de descubrimiento y requisitos conciso que separe hechos comprobados de supuestos y alinee a Producto, Diseño e Ingeniería.',
        summary: 'Un PRD moderno no es un texto burocrático de 20 páginas: es un artefacto vivo que conecta evidencia, hipótesis falsables, criterios de aceptación y alcance explícito del MVP.',
        keyPoints: [
          { title: 'Separación Estricta: Hechos vs. [SUPUESTOS]', detail: 'Obliga a etiquetar cualquier dato no verificado como [SUPUESTO A VALIDAR] para evitar decisiones sobre intuiciones disfrazadas de hechos.' },
          { title: 'Alcance MVP vs. Fuera de Alcance', detail: 'Declarar explícitamente qué NO se construirá en el Sprint 1 evita desviaciones y protege la fecha de lanzamiento.' },
          { title: 'Criterios de Aceptación Medibles', detail: 'Conecta cada historia con métricas de éxito y casos borde técnicos antes de pasar a diseño visual.' }
        ],
        iaVsHuman: {
          ia: 'Estructura notas dispersas en un borrador ordenado de PDR, propone hipótesis y redacta criterios Gherkin iniciales.',
          human: 'Audita la veracidad de cada cifra, prioriza las hipótesis más riesgosas y acuerda el alcance con PM e Ingeniería.'
        },
        commonMistake: 'Aceptar el borrador generado por la IA sin depurar requisitos inflados ni validar restricciones con el Tech Lead.',
        promptTitle: 'Prompt: Generar PDR Ejecutivo desde Datos Crudos',
        promptCode: 'Analiza los siguientes hallazgos de discovery:\n[PEGAR NOTAS, TICKETS O MÉTRICAS]\n\nGenera un PDR ejecutivo en español:\n1. Resumen del problema y KPI impactado.\n2. Hechos verificados vs. lista explícita de [SUPUESTOS A VALIDAR].\n3. 3 hipótesis falsables priorizadas.\n4. Alcance MVP (Sprint 1) y sección "Fuera de Alcance".\n5. Riesgos técnicos y dependencias.'
      },
      {
        id: 'm1-l4',
        title: 'Dual-Track Agile y Alineación con el Product Trio',
        duration: '10 min',
        tools: ['Context & Estrategia'],
        objective: 'Conectar el Descubrimiento continuo asistido por IA con la pista de Entrega (Delivery) colaborando semanalmente con Product Manager y Tech Lead.',
        summary: 'Acelerar el diseño con IA sin coordinarlo con ingeniería solo genera acumulación de pantallas sin construir. El Dual-Track Agile mantiene ambas pistas sincronizadas.',
        keyPoints: [
          { title: 'Pista 1 (Discovery) vs. Pista 2 (Delivery)', detail: 'Discovery valida rápido y descarta barato; a Delivery solo entra lo que superó evidencia de deseabilidad, viabilidad y factibilidad.' },
          { title: 'Ritual Semanal del Product Trio', detail: 'PM, Designer y Tech Lead revisan juntos hallazgos, latencia de APIs y deuda técnica antes de comprometer sprints.' }
        ],
        iaVsHuman: {
          ia: 'Prepara minutas, sintetiza riesgos técnicos y genera variantes rápidas para discutir en la sesión semanal.',
          human: 'Facilita la negociación entre negocio y tecnología, construye confianza interdisciplinaria y defiende la experiencia del usuario.'
        },
        commonMistake: 'Trabajar en silo durante tres semanas y entregar un prototipo final a ingeniería sin haber validado factibilidad técnica.',
        promptTitle: 'Prompt: Preparar Sesión de Alineación del Product Trio',
        promptCode: 'Con base en este PDR [PEGAR RESUMEN], prepara una agenda de 30 minutos para alinear al Product Trio (PM, Design, Tech Lead):\n1. 3 preguntas clave de factibilidad técnica (APIs, latencia, datos).\n2. 3 preguntas de riesgo de negocio/legal.\n3. Criterio de "Listo para Delivery" que debemos acordar hoy.'
      }
    ]
  },
  {
    id: 'M02',
    code: 'Módulo 02',
    title: 'AI-Driven Research, Triangulación y Ética',
    checklistTitle: 'Checklist Práctico M02: Investigación Auditable Zero PII',
    checklist: [
      'Anonimizar un conjunto de comentarios o entrevistas eliminando todo dato sensible (Zero PII).',
      'Construir una Matriz de Veracidad cruzando etiquetas del sistema frente a relatos literales y auditar >=15% manualmente.',
      'Ejecutar un recorrido de estrés con 3 perfiles adversos antes de planificar pruebas con usuarios reales.'
    ],
    lessons: [
      {
        id: 'm2-l1',
        title: 'Triangulación Cuanti-Cuali y Matriz de Veracidad',
        duration: '12 min',
        tools: ['AI Research'],
        objective: 'Cruzar registros operativos y relatos literales con IA para descubrir "puntos ciegos" donde las categorías del sistema ocultan fricciones reales de UX.',
        summary: 'Los dashboards operativos suelen esconder fallas digitales bajo etiquetas genéricas. La Matriz de Veracidad audita la calidad real del dato y revela Quick Wins de alto impacto.',
        keyPoints: [
          { title: 'Matriz de Veracidad (Correcta / Genérica / Incorrecta)', detail: 'Compara la tipificación del sistema contra el texto literal del cliente para cuantificar qué porcentaje del reporte está ciego.' },
          { title: 'Clustering en Dos Pasadas', detail: 'Primera pasada inductiva para descubrir patrones; segunda pasada cerrada para cuantificar frecuencias exactas sobre el 100%.' },
          { title: 'Auditoría Manual Mínima del 15%', detail: 'Verifica manualmente una muestra aleatoria para asegurar que la IA no mezcló categorías ni inventó citas.' }
        ],
        iaVsHuman: {
          ia: 'Clasifica cientos de registros en minutos, calcula pesos porcentuales y extrae citas literales asociadas a cada clúster.',
          human: 'Audita la muestra contra alucinaciones, interpreta matices culturales y separa problemas de interfaz de fallas operativas.'
        },
        commonMistake: 'Confiar a ciegas en los porcentajes de un solo prompt sin comprobar manualmente si las citas existen en el archivo original.',
        promptTitle: 'Prompt: Auditoría de Veracidad y Clustering en 2 Pasadas',
        promptCode: 'Audita esta muestra anonimizada [ID | Etiqueta_Sistema | Relato_Literal]:\n1. Matriz de Veracidad: clasifica cada fila en Correcta, Genérica o Incorrecta y calcula el % de desviación.\n2. Taxonomía de Fricción: agrupa el 100% en máximo 5 clústeres excluyentes con % y 2 citas literales exactas (con su ID) sin inventar texto.\n3. Identifica 3 Quick Wins que se resuelven solo mejorando mensajes de estado in-app.'
      },
      {
        id: 'm2-l2',
        title: 'Perfiles Adversos y Pruebas de Estrés Previas',
        duration: '10 min',
        tools: ['AI Research'],
        objective: 'Usar usuarios sintéticos configurados con fricciones realistas como filtro previo de usabilidad sin reemplazar nunca la investigación con humanos reales.',
        summary: 'Simular perfiles adversos antes de reclutar participantes permite limpiar ambigüedades obvias de copy y flujo, reservando el tiempo con humanos para hallazgos profundos.',
        keyPoints: [
          { title: 'Evitar el Usuario Sintético Complaciente', detail: 'Programa restricciones reales: poco tiempo, conexión inestable, escepticismo ante costos y baja alfabetización digital.' },
          { title: 'Límite Metodológico Claro', detail: 'Los resultados sintéticos generan hipótesis de mejora rápida; nunca constituyen evidencia validada para tomar decisiones finales.' }
        ],
        iaVsHuman: {
          ia: 'Simula recorridos cognitivos desde múltiples perfiles adversos en segundos señalando textos confusos y pasos redundantes.',
          human: 'Diseña los perfiles a partir de datos reales, descarta observaciones irreales y conduce las pruebas definitivas con personas reales.'
        },
        commonMistake: 'Presentar conclusiones de usuarios sintéticos ante stakeholders como si fueran hallazgos obtenidos en entrevistas reales.',
        promptTitle: 'Prompt: Simulación de Estrés con 3 Perfiles Adversos',
        promptCode: 'Evalúa este flujo paso a paso desde 3 perfiles adversos:\n- Perfil A (Urgencia Móvil): 45 segundos disponibles, solo escanea títulos y botones.\n- Perfil B (Escéptico de Costos): Desconfía de cobros ocultos y letras chicas.\n- Perfil C (Baja Familiaridad Digital): Se bloquea con tecnicismos o iconos sin etiqueta.\nPara cada perfil indica: punto exacto de fricción, duda en voz alta y ajuste concreto de UI/microcopy.'
      },
      {
        id: 'm2-l3',
        title: 'Ética, Privacidad (Zero PII) y Auditoría de Sesgos',
        duration: '9 min',
        tools: ['AI Research'],
        objective: 'Aplicar protocolos de anonimización estricta y revisión crítica de sesgos antes de compartir hallazgos de investigación asistida por IA.',
        summary: 'El rigor ético protege a los usuarios y blindará tu credibilidad como líder senior frente a áreas de Legal, Seguridad de la Información y Dirección.',
        keyPoints: [
          { title: 'Protocolo Zero PII', detail: 'Elimina nombres, documentos de identidad, teléfonos, correos y direcciones reemplazándolos por identificadores neutros (P01, P02) antes de procesar.' },
          { title: 'Revisión de Sesgos y Subrepresentación', detail: 'Cuestiona qué segmentos quedaron fuera de la muestra y evita generalizar comportamientos de usuarios avanzados al resto de la base.' }
        ],
        iaVsHuman: {
          ia: 'Ayuda a detectar patrones de sesgo en el guion de preguntas y formula contraargumentos críticos para preparar tu defensa.',
          human: 'Garantiza el cumplimiento de políticas de privacidad de la organización y asume responsabilidad ética por cada recomendación.'
        },
        commonMistake: 'Subir grabaciones o tablas crudas con datos personales de clientes a herramientas públicas sin anonimizar.',
        promptTitle: 'Prompt: Auditoría Crítica de Sesgos en Research',
        promptCode: 'Actúa como crítico metodológico senior y revisa estas conclusiones de investigación:\n[PEGAR HALLAZGOS]\n1. ¿Qué sesgos de selección o confirmación podrían estar presentes?\n2. ¿Qué perfiles de usuario quedaron subrepresentados?\n3. Formula 3 preguntas difíciles que podría hacer dirección y cómo responderlas con evidencia.'
      }
    ]
  },
  {
    id: 'M03',
    code: 'Módulo 03',
    title: 'Diseño para IA: Agentes, Confianza y Control',
    checklistTitle: 'Checklist Práctico M03: Arquitectura de Experiencias IA',
    checklist: [
      'Rediseñar un flujo de chatbot abierto hacia una interfaz contextual con Rich Card y máximo 2 Pills de 1 toque.',
      'Definir mecanismos explícitos de calibración de confianza (explicabilidad ligera, confirmación y deshacer).',
      'Documentar una Especificación Comportamental con matriz de contingencias y payload de hand-off humano.',
      'Reescribir 5 mensajes técnicos o de error aplicando Smart Copy de baja carga cognitiva.'
    ],
    lessons: [
      {
        id: 'm3-l1',
        title: 'Más Allá del Chatbot: Superar la Pantalla en Blanco',
        duration: '11 min',
        tools: ['Diseño para IA'],
        objective: 'Identificar por qué las interfaces de chat genéricas generan fricción ("Gulf of Envisioning") y cómo embeber la IA dentro de flujos específicos de tarea.',
        summary: 'Pedir al usuario estresado que escriba un prompt perfecto aumenta su carga cognitiva. Las mejores experiencias IA anticipan la intención y actúan dentro del flujo natural.',
        keyPoints: [
          { title: 'El Problema de la Pantalla en Blanco', detail: 'Muchos usuarios no saben qué puede hacer el sistema ni cómo formular su pedido en texto libre.' },
          { title: 'IA Embebida en el Contexto', detail: 'Integra la capacidad inteligente justo donde ocurre la fricción (resúmenes causales, acciones sugeridas, filtros inteligentes) en lugar de esconderla en un chat lateral.' }
        ],
        iaVsHuman: {
          ia: 'Propone variantes de puntos de entrada contextuales y redacta micro-interacciones adaptadas al momento del viaje.',
          human: 'Decide cuándo ocultar la conversación libre y priorizar controles directos que resuelvan la tarea más rápido.'
        },
        commonMistake: 'Copiar una caja de texto genérica tipo chatbot como única solución para cualquier caso de uso con IA.',
        promptTitle: 'Prompt: Rediseño Más Allá del Chatbot Genérico',
        promptCode: 'Analiza este flujo donde hoy existe un chatbot de texto libre: [DESCRIBIR FLUJO].\nPropón 2 alternativas de IA embebida en la interfaz sin obligar al usuario a redactar prompts:\n1. Punto exacto de activación contextual.\n2. Componentes de interacción directa (cards, pills, toggles).\n3. Reducción estimada de pasos y esfuerzo (CES).'
      },
      {
        id: 'm3-l2',
        title: 'Agentes Resolutivos de 1 Toque y Patrón Detect → Act',
        duration: '12 min',
        tools: ['Diseño para IA'],
        objective: 'Diseñar flujos resolutivos completos que detectan el problema, explican la causa en lenguaje claro y permiten ejecutar la solución en un toque con resguardo humano.',
        summary: 'La diferencia entre un asistente informativo y un agente resolutivo es la capacidad de cerrar el problema de extremo a extremo sin expulsar al usuario hacia el teléfono.',
        keyPoints: [
          { title: 'Ciclo Detect → Explain → Act → Fallback', detail: 'Detecta la anomalía, presenta una Rich Card causal (<=140 caracteres), ofrece máximo 2 Pills accionables y garantiza salida asistida.' },
          { title: 'Autorización Explícita en Acciones Críticas', detail: 'Cualquier acción con impacto financiero, contractual o irreversible exige confirmación clara y visible del titular.' }
        ],
        iaVsHuman: {
          ia: 'Genera la arquitectura de estados, textos de Rich Cards y variaciones de Pills según el escenario.',
          human: 'Define qué acciones puede ejecutar el agente con confirmación y cuáles deben escalar obligatoriamente a un humano.'
        },
        commonMistake: 'Permitir que un agente modifique cuentas, suscripciones o pagos automáticamente sin confirmación explícita del usuario.',
        promptTitle: 'Prompt: Especificación de Agente Resolutivo de 1 Toque',
        promptCode: 'Diseña un flujo de Agente Resolutivo para el caso: [EJ. EXPLICAR COBRO INESPERADO O FALLA DE SERVICIO].\nIncluye:\n1. Alerta proactiva contextual.\n2. Rich Card causal (título, explicación <=140 car., máximo 2 Pills de 1 toque).\n3. Paso de confirmación explícita y auditable.\n4. Confirmación final con comprobante/ID de gestión.'
      },
      {
        id: 'm3-l3',
        title: 'Calibración de Confianza, Explicabilidad y Smart Copy',
        duration: '10 min',
        tools: ['Diseño para IA'],
        objective: 'Prevenir tanto la sobreconfianza ciega como el rechazo al algoritmo mediante explicabilidad ligera, transparencia de fuentes y Smart Copy empático.',
        summary: 'La confianza no se gana ocultando que el sistema puede equivocarse, sino mostrando de dónde vienen los datos, qué nivel de certeza existe y cómo corregir fácilmente.',
        keyPoints: [
          { title: 'Confianza Calibrada', detail: 'Evita prometer perfección: muestra fuentes, fechas de actualización y controles rápidos de edición o reversión.' },
          { title: 'Smart Copy para Baja Carga Cognitiva', detail: 'Traduce códigos de error, latencia o telemetría a mensajes claros que indiquen qué pasó, qué hace el sistema y cuánto tardará.' }
        ],
        iaVsHuman: {
          ia: 'Genera múltiples variantes de Smart Copy adaptadas a distintos niveles de estrés y alfabetización digital.',
          human: 'Calibra el tono de marca, verifica que no existan promesas falsas y valida la comprensión real con usuarios.'
        },
        commonMistake: 'Mostrar mensajes genéricos ("Ocurrió un error, intente más tarde") que empujan inmediatamente al usuario a abandonar o llamar.',
        promptTitle: 'Prompt: Reescritura a Smart Copy y Explicabilidad',
        promptCode: 'Reescribe estos 4 mensajes técnicos para un usuario frustrado en móvil:\n[PEGAR MENSAJES]\nReglas:\n- Máximo 2 líneas por mensaje.\n- Explica la causa en lenguaje humano sin culpar al usuario.\n- Indica el siguiente paso concreto o tiempo estimado de resolución.'
      },
      {
        id: 'm3-l4',
        title: 'Especificación Comportamental y Hand-off Asistido',
        duration: '11 min',
        tools: ['Diseño para IA', 'Context & Estrategia'],
        objective: 'Documentar las reglas de comportamiento de un agente probabilístico incluyendo latencia, fallos parciales y traspaso digno a un ejecutivo humano con contexto.',
        summary: 'En productos con IA ya no basta diseñar pantallas estáticas: el Product Designer Senior especifica cómo se comporta el sistema cuando el modelo duda, tarda o falla.',
        keyPoints: [
          { title: 'Matriz de Contingencias Probabilísticas', detail: 'Define respuestas concretas para latencia > 3 segundos, baja confianza del modelo, API caída y solicitud fuera de alcance.' },
          { title: 'Hand-off con Contexto Precargado', detail: 'Tras 2 intentos fallidos o señal de alta frustración, transfiere a un humano enviando un resumen estructurado para que el cliente no repita nada.' }
        ],
        iaVsHuman: {
          ia: 'Sugiere escenarios borde y redacta la estructura JSON del paquete de contexto para el traspaso a soporte.',
          human: 'Fija los umbrales de escalamiento con Operaciones y valida el flujo con Legal y Riesgo.'
        },
        commonMistake: 'Atrapar al usuario en un bucle infinito de respuestas repetitivas sin salida visible hacia soporte humano.',
        promptTitle: 'Prompt: Matriz de Contingencias y Payload de Hand-off',
        promptCode: 'Para el flujo del agente [DESCRIBIR], crea:\n1. Matriz de 5 contingencias (latencia > 3s, error API, baja confianza, fuera de alcance, usuario molesto) con UI y mensaje exacto.\n2. Regla de disparo de Hand-off a ejecutivo humano.\n3. Estructura del resumen precargado (datos verificados + acciones ya intentadas) que verá el ejecutivo.'
      }
    ]
  },
  {
    id: 'M04',
    code: 'Módulo 04',
    title: 'Figma MCP & Handoff Conectado al Código',
    checklistTitle: 'Checklist Práctico M04: Integración Figma MCP y WCAG 2.2 AA',
    checklist: [
      'Auditar un frame en Figma vía MCP verificando nombres de capas, Auto-Layout y cero valores sueltos.',
      'Generar un Handoff Técnico completo con tabla de Props, estados límite y criterios Gherkin.',
      'Ejecutar una auditoría de accesibilidad WCAG 2.2 AA (contraste, áreas táctiles y semántica ARIA).'
    ],
    lessons: [
      {
        id: 'm4-l1',
        title: 'Arquitectura de Figma MCP y Higiene Semántica',
        duration: '11 min',
        tools: ['Figma MCP'],
        objective: 'Preparar archivos de Figma con estructura semántica limpia para que Figma MCP exponga variables, Auto-Layout y variantes reales a tu asistente de código.',
        summary: 'Figma MCP elimina la pérdida de fidelidad de las capturas estáticas, pero su precisión depende directamente de la disciplina estructural con la que construyes tus frames.',
        keyPoints: [
          { title: 'Lectura del Árbol Real vs. PNG', detail: 'MCP lee nombres de tokens, dirección de Auto-Layout, padding y propiedades de componentes directamente desde la fuente.' },
          { title: 'Higiene Previa Obligatoria', detail: 'Nombra contenedores por su rol semántico, usa Auto-Layout consistente y elimina estilos desvinculados antes de conectar.' }
        ],
        iaVsHuman: {
          ia: 'Inspecciona nodos vía MCP, lista variables detectadas y señala automáticamente colores o espaciados hardcodeados.',
          human: 'Mantiene la disciplina del archivo en Figma y decide qué desviaciones deben corregirse o elevarse al sistema.'
        },
        commonMistake: 'Conectar Figma MCP sobre archivos desordenados ("Group 42", "Rectangle 19") y esperar código limpio y mantenible.',
        promptTitle: 'Prompt (Claude + Figma MCP): Auditoría de Nodo y Tokens',
        promptCode: 'Inspecciona el nodo seleccionado en Figma vía MCP:\n1. Inventario de Tokens: lista variables de color, tipografía y spacing; marca cualquier valor hardcodeado.\n2. Jerarquía Auto-Layout: verifica dirección, gap, padding y reglas responsive (hug/fill).\n3. Cobertura de Estados: valida si existen Default, Hover, Focus, Disabled, Loading y Error.'
      },
      {
        id: 'm4-l2',
        title: 'Handoff Técnico Automatizado con Criterios Gherkin',
        duration: '10 min',
        tools: ['Figma MCP'],
        objective: 'Traducir componentes inspeccionados vía MCP en especificaciones técnicas precisas para ingeniería y QA con tabla de Props y escenarios Gherkin.',
        summary: 'Un handoff senior reduce el ida y vuelta en el sprint entregando comportamiento, propiedades, estados límite y criterios verificables en un solo documento.',
        keyPoints: [
          { title: 'Tabla de Props y Variantes', detail: 'Especifica tipos, valores por defecto y restricciones de longitud de texto para cada propiedad del componente.' },
          { title: 'Criterios Gherkin (Dado / Cuando / Entonces)', detail: 'Permite a desarrollo y QA validar exactamente las mismas reglas de negocio y casos borde.' }
        ],
        iaVsHuman: {
          ia: 'Genera la tabla de Props, el mapeo de tokens y los borradores de escenarios Gherkin a partir del nodo de Figma.',
          human: 'Revisa los casos borde críticos con el desarrollador y aprueba las reglas finales de negocio.'
        },
        commonMistake: 'Entregar únicamente un enlace de Figma sin documentar comportamiento responsive, estados vacíos ni manejo de errores.',
        promptTitle: 'Prompt: Generar Handoff Técnico para Ingeniería',
        promptCode: 'Genera la especificación técnica para desarrollo del componente seleccionado en Figma vía MCP:\n1. Reglas de negocio y comportamiento interactivo.\n2. Tabla de Props / Variantes con valores por defecto.\n3. Mapeo exacto de tokens semánticos.\n4. Matriz de Edge Cases (textos largos, vacío, error de red).\n5. 5 criterios de aceptación en formato Gherkin (Dado / Cuando / Entonces).'
      },
      {
        id: 'm4-l3',
        title: 'Auditoría Automatizada de Accesibilidad WCAG 2.2 AA',
        duration: '10 min',
        tools: ['Figma MCP', 'Design Systems'],
        objective: 'Integrar validaciones de contraste, áreas táctiles móviles, navegación por teclado y atributos ARIA como compuerta obligatoria antes de desarrollo.',
        summary: 'La accesibilidad no es un ajuste cosmético al final del proyecto: auditarla con IA durante el diseño evita retrabajo costoso y mejora la usabilidad para todos.',
        keyPoints: [
          { title: 'Contraste y Target Size', detail: 'Verifica ratios >= 4.5:1 en texto normal, >= 3:1 en componentes UI e iconos y áreas táctiles >= 44x44px en móvil.' },
          { title: 'Foco Visible y Semántica ARIA', detail: 'Documenta orden lógico de tabulación, estados :focus-visible y mensajes de error anunciables por lectores de pantalla.' }
        ],
        iaVsHuman: {
          ia: 'Revisa combinaciones de tokens, detecta omisiones de etiquetas y propone atributos ARIA y roles HTML semánticos.',
          human: 'Verifica la experiencia real con teclado y lector de pantalla, priorizando la legibilidad y simplicidad cognitiva.'
        },
        commonMistake: 'Dar por accesible un diseño solo porque pasa el contraste de color, olvidando áreas táctiles, foco y mensajes de error.',
        promptTitle: 'Prompt: Auditoría WCAG 2.2 AA',
        promptCode: 'Audita esta pantalla/componente bajo WCAG 2.2 AA:\n1. Contraste de color (identifica pares < 4.5:1 y sugiere el token accesible equivalente).\n2. Áreas táctiles mobile (>=44px) y espaciado entre acciones.\n3. Estados :focus-visible y manejo accesible de errores.\n4. Tabla de semántica HTML + atributos ARIA requeridos.'
      }
    ]
  },
  {
    id: 'M05',
    code: 'Módulo 05',
    title: 'Design Systems IA-Ready & Tokens',
    checklistTitle: 'Checklist Práctico M05: Tokens, Documentación y Design QA',
    checklist: [
      'Definir una estructura de Design Tokens en 3 niveles (Primitivos -> Semánticos -> Componente) lista para JSON.',
      'Redactar una guía de componente en Markdown con anatomía y 5 reglas concretas Do / Don’t.',
      'Ejecutar un Design Critique probando estrés de contenido en 375px y 1440px.'
    ],
    lessons: [
      {
        id: 'm5-l1',
        title: 'Design Tokens en 3 Niveles y Sistemas Multi-Tema',
        duration: '12 min',
        tools: ['Design Systems', 'Figma MCP'],
        objective: 'Architectar colecciones de tokens en 3 niveles que permitan escalar modos (claro/oscuro) y múltiples marcas sin duplicar componentes.',
        summary: 'Los tokens semánticos son el contrato técnico que une diseño, código y agentes de IA. Separar la intención del valor visual hace que el sistema escale sin fracturarse.',
        keyPoints: [
          { title: 'Primitivos → Semánticos → Componente', detail: 'Los primitivos definen la paleta; los semánticos expresan intención (ej. color.action.primary.bg); los de componente ajustan excepciones puntuales.' },
          { title: 'Sincronización con Código en JSON', detail: 'Estandarizar nombres entre Figma Variables y JSON evita traducciones manuales y errores visuales.' }
        ],
        iaVsHuman: {
          ia: 'Genera esquemas JSON, tablas de equivalencia multi-tema y detecta inconsistencias de nomenclatura.',
          human: 'Define la taxonomía sostenible del sistema y decide qué pertenece al núcleo compartido frente a variantes locales.'
        },
        commonMistake: 'Nombrar variables por su color literal ("azul-boton") en lugar de su rol semántico, rompiendo el sistema al cambiar de tema o marca.',
        promptTitle: 'Prompt: Arquitectura de Tokens en 3 Niveles (JSON)',
        promptCode: 'Diseña una arquitectura de Design Tokens en 3 niveles (Primitives -> Semantic -> Component) compatible con Modo Claro y Modo Oscuro:\n1. Convención de nombres escalable.\n2. Esquema JSON limpio para colores de superficie, texto, acción y feedback.\n3. Reglas de gobernanza para evitar que se creen tokens redundantes.'
      },
      {
        id: 'm5-l2',
        title: 'Documentación Viva (Do / Don’t) para Humanos e IA',
        duration: '9 min',
        tools: ['Design Systems'],
        objective: 'Crear documentación concisa de componentes en Markdown que guíe tanto a diseñadores y desarrolladores como a agentes de IA que generan interfaces.',
        summary: 'Un Design System IA-Ready no solo tiene componentes bonitos en Figma: tiene reglas explícitas de uso que los modelos pueden leer para ensamblar interfaces correctas.',
        keyPoints: [
          { title: 'Guías Orientadas a Decisiones', detail: 'Explica cuándo elegir este componente frente a alternativas similares y cuáles son los 5 errores más comunes.' },
          { title: 'Formato Legible por Máquinas', detail: 'Mantener las guías en Markdown estructurado permite inyectarlas directo en CLAUDE.md o en el repositorio.' }
        ],
        iaVsHuman: {
          ia: 'Redacta borradores de anatomía, tablas de variantes y ejemplos Do/Don’t a partir de las propiedades del componente.',
          human: 'Aporta el criterio real basado en los errores recurrentes del equipo y aprueba las reglas oficiales.'
        },
        commonMistake: 'Escribir documentación enciclopédica que nadie lee ni actualiza, desalineada del código en producción.',
        promptTitle: 'Prompt: Documentación IA-Ready de Componente',
        promptCode: 'Redacta la documentación de Design System en Markdown para el componente [NOMBRE DEL COMPONENTE]:\n1. Propósito y cuándo NO usarlo (alternativas).\n2. Anatomía numerada (elementos obligatorios y opcionales).\n3. 5 reglas concretas Do / Don\'t.\n4. Comportamiento responsive (Mobile 375px -> Desktop 1440px).'
      },
      {
        id: 'm5-l3',
        title: 'Design QA, Estrés de Contenido y Gobernanza',
        duration: '10 min',
        tools: ['Design Systems', 'Figma MCP'],
        objective: 'Someter cualquier interfaz a pruebas de estrés de contenido y paridad multidispositivo antes de aprobarla en sesiones de Design Critique.',
        summary: 'Las interfaces siempre se ven bien con textos cortos e ideales. El verdadero criterio senior aparece cuando el diseño sobrevive a datos extremos y errores reales.',
        keyPoints: [
          { title: 'Estrés de Contenido Realista', detail: 'Prueba títulos de 3 líneas, cifras largas, múltiples etiquetas de estado, imágenes faltantes y ausencia total de resultados.' },
          { title: 'Gobernanza Sin Cuellos de Botella', detail: 'Define criterios objetivos de revisión para que el Design Critique evalúe impacto y consistencia en lugar de gustos personales.' }
        ],
        iaVsHuman: {
          ia: 'Simula datasets extremos (textos largos, cifras máximas) y ejecuta checklists preliminares de consistencia.',
          human: 'Conduce el Design Critique con empatía y rigor, balanceando velocidad de entrega con salud del sistema a largo plazo.'
        },
        commonMistake: 'Aprobar pantallas probadas únicamente con nombres cortos y datos perfectamente alineados.',
        promptTitle: 'Prompt: Simulador de Design Critique y Estrés de Contenido',
        promptCode: 'Actúa como Principal UI Lead revisando esta propuesta en Design Critique:\n[DESCRIBIR O PEGAR FLUJO]\n1. Detecta posibles roturas ante estrés de contenido (títulos de 3 líneas, montos de 7 dígitos, sin resultados).\n2. Evalúa paridad de experiencia entre móvil (375px) y escritorio (1440px).\n3. Propón 3 mejoras concretas priorizadas por impacto.'
      }
    ]
  },
  {
    id: 'M06',
    code: 'Módulo 06',
    title: 'Vibecoding, Prototipado Funcional y AI Evals',
    checklistTitle: 'Checklist Práctico M06: Prototipo en Código y Evaluación',
    checklist: [
      'Construir un prototipo interactivo navegable con datos realistas en español y validarlo en 375px y 1280px.',
      'Aplicar al menos 2 iteraciones quirúrgicas usando la estructura Qué pasa -> Qué debe pasar -> Qué NO tocar.',
      'Diseñar una batería inicial de 10 casos de AI Evals (normales y adversos) junto con un guion Think-Aloud.'
    ],
    lessons: [
      {
        id: 'm6-l1',
        title: 'Prototipado Híbrido: Figma, Mago de Oz y Vibecoding',
        duration: '12 min',
        tools: ['Vibecoding & Deploy'],
        objective: 'Elegir el método de prototipado más económico y efectivo según la hipótesis, pasando de flujos en Figma a prototipos reales en código con lógica interactiva.',
        summary: 'El prototipado en código asistido por IA (Vibecoding) permite probar filtros, cálculos, estados reales y respuestas dinámicas que un prototipo estático no puede simular.',
        keyPoints: [
          { title: 'Cuándo Usar Cada Nivel', detail: 'Figma para arquitectura visual; Mago de Oz para validar expectativas de IA sin programar el modelo; Vibecoding para lógica interactiva real.' },
          { title: 'Datos Reales desde el Minuto Uno', detail: 'Probar con precios, plazos y textos reales en español descubre problemas de jerarquía invisibles con texto de relleno.' }
        ],
        iaVsHuman: {
          ia: 'Genera en minutos prototipos funcionales en HTML/Tailwind/React con interactividad real y datos de prueba.',
          human: 'Define la hipótesis más riesgosa a validar, dirige la arquitectura visual y decide qué nivel de fidelidad justifica el tiempo.'
        },
        commonMistake: 'Invertir días puliendo código de producción para una idea cuya propuesta de valor ni siquiera ha sido validada.',
        promptTitle: 'Prompt: Prototipo Interactivo Funcional en 1 Archivo',
        promptCode: 'Construye un prototipo web interactivo en un solo archivo HTML (Tailwind CSS + Inter) para validar: [DESCRIBIR FLUJO].\nRequisitos:\n1. Mobile-First responsivo sin scroll horizontal y contraste WCAG 2.2 AA.\n2. Datos realistas en español (sin Lorem Ipsum).\n3. Interactividad real (filtros, cambio de estado, simulación de carga y error).\n4. Código limpio sin errores en consola.'
      },
      {
        id: 'm6-l2',
        title: 'Iteración Quirúrgica y Debugging sin Regresiones',
        duration: '10 min',
        tools: ['Vibecoding & Deploy'],
        objective: 'Dirigir modificaciones incrementales sobre prototipos en código manteniendo intacta la arquitectura visual y funcional ya aprobada.',
        summary: 'El mayor riesgo del Vibecoding es pedir cambios amplios que rompen lo que ya funcionaba. La iteración quirúrgica acota el alcance y protege cada avance.',
        keyPoints: [
          { title: 'Fórmula: Qué Pasa → Qué Debe Pasar → Qué NO Tocar', detail: 'Aísla el componente o función exacta a modificar y declara explícitamente qué partes deben permanecer sin cambios.' },
          { title: 'Verificación en Dispositivo Real', detail: 'Comprueba siempre taps táctiles, formularios y vistas en 375px antes de dar por cerrada la iteración.' }
        ],
        iaVsHuman: {
          ia: 'Aplica ajustes focalizados en estilos o lógica y ayuda a diagnosticar errores de consola.',
          human: 'Controla el alcance de cada cambio, inspecciona la fidelidad visual y verifica que no existan regresiones.'
        },
        commonMistake: 'Pedir "mejora todo el diseño y hazlo más moderno" sobre un prototipo funcional, destruyendo estados y lógica ya validados.',
        promptTitle: 'Prompt: Refinamiento Quirúrgico sin Regresiones',
        promptCode: 'Sobre el prototipo actual, aplica únicamente estos cambios sin alterar el resto de estilos ni lógica:\n1. Qué pasa hoy: [Describir problema exacto].\n2. Qué debe pasar: [Comportamiento esperado].\n3. Qué NO tocar: [Componentes, colores o funciones a preservar].\n4. Confirma compatibilidad móvil en 375px.'
      },
      {
        id: 'm6-l3',
        title: 'Pruebas Think-Aloud con Humanos y AI Evals',
        duration: '12 min',
        tools: ['Vibecoding & Deploy', 'AI Research', 'Diseño para IA'],
        objective: 'Combinar pruebas de usabilidad en voz alta (Think-Aloud) con baterías sistemáticas de evaluación de IA (AI Evals) para garantizar calidad antes de lanzar.',
        summary: 'Evaluar un producto con IA exige dos lentes: usabilidad humana (comprensión, tiempos, confianza) y consistencia del modelo ante casos frecuentes y adversos.',
        keyPoints: [
          { title: 'Pruebas Think-Aloud con Métricas', detail: 'Mide tasa de comprensión (meta >=85%), cantidad de errores, tiempo en tarea y percepción de control en sesiones reales.' },
          { title: 'AI Evals Co-Diseñados con Ingeniería', detail: 'Construye una batería de casos reales y límite con criterios claros de Aprobado/Fallido para evitar depender de pruebas aisladas ("vibe checks").' }
        ],
        iaVsHuman: {
          ia: 'Ayuda a redactar guiones de prueba, generar variaciones de casos adversos para AI Evals y tabular hallazgos.',
          human: 'Modera sesiones observando dudas no verbales, define la barra de calidad aceptable y prioriza los ajustes.'
        },
        commonMistake: 'Lanzar una función con IA basándose solo en 2 o 3 pruebas felices hechas por el propio equipo.',
        promptTitle: 'Prompt: Batería Inicial de 10 Casos de AI Evals',
        promptCode: 'Co-diseña una batería de 10 casos de evaluación (AI Evals) para la función [DESCRIBIR]:\n- 4 casos frecuentes normales.\n- 3 casos ambiguos o con datos incompletos.\n- 3 casos adversos o fuera de alcance.\nEntrega una tabla con: Entrada del usuario, Respuesta esperada, Criterio objetivo de Aprobado y Causa de Fallo crítico.'
      }
    ]
  },
  {
    id: 'M07',
    code: 'Módulo 07',
    title: 'Deploy, Caso de Negocio y Liderazgo IA-First',
    checklistTitle: 'Checklist Práctico M07: Publicación, ROI y Liderazgo',
    checklist: [
      'Publicar un prototipo funcional en GitHub + Vercel con URL HTTPS activa y validada en móvil.',
      'Modelar una hoja de ruta incremental (MVP -> MLP -> FULL) con proyección financiera en 3 escenarios (30%, 50%, 70%).',
      'Preparar un guion ejecutivo de 10 minutos con respuestas a 4 objeciones críticas de negocio, TI y legal.'
    ],
    lessons: [
      {
        id: 'm7-l1',
        title: 'Publicación en Producción: GitHub + Vercel',
        duration: '10 min',
        tools: ['Vibecoding & Deploy'],
        objective: 'Desplegar prototipos interactivos y portafolios en una URL pública HTTPS para pruebas remotas y demostraciones en vivo ante stakeholders.',
        summary: 'Entregar un enlace real que un director puede abrir en su teléfono cambia radicalmente la conversación frente a mostrar diapositivas estáticas.',
        keyPoints: [
          { title: 'Flujo Local → GitHub → Vercel', detail: 'Conecta tu repositorio para obtener despliegues automáticos gratuitos con certificado SSL en segundos.' },
          { title: 'Checklist Pre-Publicación', detail: 'Verifica que no existan datos confidenciales, revisa meta viewport y comprueba interacción táctil en móvil.' }
        ],
        iaVsHuman: {
          ia: 'Audita el HTML final, detecta etiquetas faltantes y guía paso a paso los comandos de Git y configuración de Vercel.',
          human: 'Verifica la confidencialidad del contenido publicado y prueba la experiencia real desde dispositivos físicos.'
        },
        commonMistake: 'Publicar prototipos con datos sensibles de clientes o sin probarlos previamente en un navegador móvil real.',
        promptTitle: 'Prompt: Checklist Pre-Despliegue a Producción',
        promptCode: 'Revisa este archivo HTML antes de publicarlo en GitHub y Vercel:\n1. Verifica meta viewport, charset UTF-8 y ausencia de datos confidenciales.\n2. Confirma que no existan scripts bloqueados ni scroll horizontal en móvil.\n3. Dame los 5 pasos exactos para subirlo a GitHub y activarlo en Vercel.'
      },
      {
        id: 'm7-l2',
        title: 'Hoja de Ruta Incremental: MVP → MLP → FULL',
        duration: '11 min',
        tools: ['Context & Estrategia'],
        objective: 'Estructurar la evolución de un producto IA en 3 horizontes claros que reduzcan el riesgo técnico y entreguen valor medible desde el primer trimestre.',
        summary: 'Las propuestas monolíticas de 12 meses rara vez se aprueban. Dividir la visión en fases alineadas al estado emocional del usuario facilita la inversión y el aprendizaje.',
        keyPoints: [
          { title: 'MVP (Contención en Crisis)', detail: 'Ataca el dolor más costoso con carga cognitiva mínima en 1–2 sprints, respetando restricciones actuales de TI.' },
          { title: 'MLP (Optimización y Adopción)', detail: 'Empodera al usuario con visibilidad, personalización y herramientas recurrentes.' },
          { title: 'FULL (Control y Fidelización)', detail: 'Escala hacia automatización proactiva segura y diferenciación competitiva sostenida.' }
        ],
        iaVsHuman: {
          ia: 'Organiza funcionalidades en matrices de 3 fases y redacta entregables y KPIs sugeridos por etapa.',
          human: 'Negocia las dependencias reales con arquitectura y decide qué sacrificar para que el MVP salga rápido.'
        },
        commonMistake: 'Llamar "MVP" a una fase inicial sobrecargada que tarda 9 meses en construirse.',
        promptTitle: 'Prompt: Matriz de Hoja de Ruta MVP → MLP → FULL',
        promptCode: 'Divide esta visión de producto [DESCRIBIR] en una hoja de ruta incremental de 3 fases:\n- Fase 1 (MVP - 1 a 2 sprints): Contención del dolor crítico.\n- Fase 2 (MLP): Optimización y empoderamiento.\n- Fase 3 (FULL): Automatización proactiva y fidelización.\nIncluye por fase: Dolor atacado, Capacidad técnica requerida, Experiencia UX y KPI principal.'
      },
      {
        id: 'm7-l3',
        title: 'Cuantificación de Impacto y ROI en 3 Escenarios',
        duration: '11 min',
        tools: ['Context & Estrategia'],
        objective: 'Traducir decisiones de diseño a proyecciones financieras creíbles usando escenarios conservadores, optimistas y agresivos (30%, 50%, 70%).',
        summary: 'Hablar el idioma financiero multiplica tu influencia. Presentar un rango de escenarios con supuestos transparentes demuestra madurez ejecutiva y evita sobrepromesas.',
        keyPoints: [
          { title: 'Escenarios 30% / 50% / 70%', detail: 'Ancla la aprobación en el escenario Moderado (30%) para que el proyecto sea rentable incluso bajo adopción conservadora.' },
          { title: 'Supuestos Auditables', detail: 'Declara explícitamente volumen base, costo unitario por contacto o tasa de conversión actual para que Finanzas pueda validar cada fórmula.' }
        ],
        iaVsHuman: {
          ia: 'Construye tablas de proyección mensual/anual y redacta comparativas de retorno por escenario.',
          human: 'Valida las cifras base con Finanzas, audita cada fórmula y defiende supuestos conservadores creíbles.'
        },
        commonMistake: 'Prometer un 90% de automatización desde el mes 1 sin respaldar los supuestos, perdiendo credibilidad ante dirección.',
        promptTitle: 'Prompt: Modelador de Impacto y ROI en 3 Escenarios',
        promptCode: 'Calcula el impacto mensual y anualizado de intervenir un proceso con:\n- Volumen mensual: [EJ. 15.000 interacciones/mes]\n- Costo unitario actual: [EJ. $1,80 USD por contacto]\nPresenta una tabla con escenarios de mejora Moderado (30%), Optimista (50%) y Agresivo (70%), explicitando los supuestos clave para validar con Finanzas.'
      },
      {
        id: 'm7-l4',
        title: 'Narrativa Ejecutiva y Gobernanza de Capítulo IA-First',
        duration: '12 min',
        tools: ['Context & Estrategia', 'Design Systems'],
        objective: 'Defender propuestas estratégicas en 10 minutos ante dirección y establecer estándares responsables de adopción IA-First para todo un equipo de diseño.',
        summary: 'Un Staff Designer o Chapter Lead no solo adopta herramientas: eleva la madurez del equipo, establece guardrails éticos y conecta el oficio del diseño con los resultados del negocio.',
        keyPoints: [
          { title: 'Estructura de Pitch de 10 Minutos', detail: '0–2m: Problema y costo; 2–6m: Demo viva (flujo + edge cases); 6–8m: Riesgos/TI; 8–10m: ROI y decisión solicitada.' },
          { title: 'Estándares de Capítulo (DesignOps IA)', detail: 'Define políticas de Zero PII, librerías compartidas de prompts, revisión por pares y métricas de calidad del oficio.' }
        ],
        iaVsHuman: {
          ia: 'Simula objeciones duras de Finanzas, TI y Legal para ensayar respuestas claras y concisas antes del comité.',
          human: 'Lidera la conversación en sala, lee las dinámicas políticas de los stakeholders y mentoriza al equipo.'
        },
        commonMistake: 'Presentar ante gerencia recorriendo cada paso del proceso de diseño en lugar de ir directo al impacto, la demo y la decisión.',
        promptTitle: 'Prompt: Simulador de Objeciones de Comité Ejecutivo',
        promptCode: 'Actúa como un comité formado por Gerente de Finanzas, Arquitecto TI y Gerente de Operaciones.\nRevisa esta propuesta [PEGAR RESUMEN] y genera:\n1. Las 4 objeciones más duras que haría cada área.\n2. Una respuesta ejecutiva breve (<60 palabras) basada en evidencia y mitigación de riesgo para cada objeción.\n3. Un cierre de 30 segundos solicitando aprobación del MVP.'
      }
    ]
  }
];

AIPD.MODULE_DEEP_GUIDES = {
  M00: {
    overview: 'Establece la infraestructura mental y técnica de tu práctica IA-First: carpetas limpias, archivo maestro CLAUDE.md, Projects/MCP y memoria documental en NotebookLM.',
    svgSteps: ['4 Carpetas Base', 'CLAUDE.md', 'Projects + MCP', 'HANDOFF_CONTEXT'],
    svgSubtitle: 'Arquitectura de Memoria Persistente en 3 Capas',
    architectureStages: [
      { stage: '1. Curaduría Documental', input: 'PDFs, OKRs, guías y métricas vigentes', execution: 'Convertir fuentes clave a Markdown denso en 4 carpetas por iniciativa.', quality: 'Cero documentos obsoletos ni contradicciones de reglas.' },
      { stage: '2. Aislamiento y Conexión', input: 'CLAUDE.md + NotebookLM + Figma', execution: 'Configurar Claude Project / Gems transversales y servidores MCP.', quality: 'La IA cita fuentes reales y lee nodos sin capturas.' },
      { stage: '3. Higiene de Sesión', input: 'Decisiones y descartes del día', execution: 'Aplicar regla 1 Chat = 1 Etapa y cerrar con HANDOFF_CONTEXT.md.', quality: 'Continuidad en 10 segundos sin arrastrar ruido histórico.' }
    ],
    roleBehavior: {
      scenario: 'Inicias una iniciativa nueva con 15 presentaciones heredadas y un equipo que ya usa prompts improvisados con resultados inconsistentes.',
      reactive: 'Abrir un chat vacío, pegar textos sueltos y pedir "ideas de mejora" esperando que el modelo adivine el negocio.',
      seniorSteps: [
        'Depura y consolida solo las reglas vigentes en un archivo CLAUDE.md de menos de 2 páginas.',
        'Sube las fuentes históricas a NotebookLM para consultas verificadas con citas.',
        'Comparte el paquete de contexto con el Product Trio para alinear KPIs antes de diseñar.'
      ],
      sampleQuote: '"Antes de generar pantallas, consolidemos KPIs, restricciones y tokens en un CLAUDE.md común para que todo el equipo trabaje con el mismo criterio."'
    },
    glossary: [
      { term: 'CLAUDE.md', desc: 'Archivo Markdown en la raíz del proyecto que define rol, KPIs, reglas de diseño y restricciones permanentes para el asistente.' },
      { term: 'MCP (Model Context Protocol)', desc: 'Estándar abierto que conecta modelos de IA con herramientas externas como Figma o el sistema de archivos local.' },
      { term: 'RAG (Retrieval-Augmented Generation)', desc: 'Arquitectura que ancla las respuestas de la IA exclusivamente a los documentos cargados (como NotebookLM) para minimizar alucinaciones.' },
      { term: 'HANDOFF_CONTEXT.md', desc: 'Resumen estructurado al cierre de jornada con decisiones aprobadas, descartes y próximo paso para abrir un chat limpio al día siguiente.' }
    ]
  },
  M01: {
    overview: 'Domina el Context Engineering en 4 capas, decide con rigor cuándo usar IA vs. lógica determinista y redacta PRDs agénticos alineados al Product Trio.',
    svgSteps: ['Contexto 4 Capas', 'Borde Afilado/Suave', 'PDR con Evidencia', 'Dual-Track Agile'],
    svgSubtitle: 'De Estrategia de Negocio a Requisitos Ejecutables',
    architectureStages: [
      { stage: '1. Enmarque en 4 Capas', input: 'Problema de negocio + KPI objetivo', execution: 'Definir Rol, Evidencia, Reglas Negativas y Esquema de Salida.', quality: 'Resultados comparables y libres de soluciones genéricas.' },
      { stage: '2. Filtro de Viabilidad IA', input: 'Lista de oportunidades candidatas', execution: 'Clasificar por tolerancia al error (Borde Afilado vs. Suave).', quality: 'Se protege al negocio de usar IA en cálculos deterministas.' },
      { stage: '3. PDR + Product Trio', input: 'Hallazgos validados + límites TI', execution: 'Separar Hechos de [SUPUESTOS] y acordar alcance MVP semanalmente.', quality: 'PM, Design y Tech Lead comparten el mismo criterio de éxito.' }
    ],
    roleBehavior: {
      scenario: 'Dirección solicita "poner un agente de IA" en el flujo de cobros y pagos porque la competencia anunció un chatbot.',
      reactive: 'Diseñar inmediatamente un chatbot flotante sin cuestionar el riesgo legal ni la tolerancia al error.',
      seniorSteps: [
        'Clasifica el cálculo de cobros como Borde Afilado (determinista) y la explicación al cliente como Borde Suave.',
        'Propone un PDR donde el motor exacto calcula y la IA traduce la causa en lenguaje simple.',
        'Alinea alcance MVP y fuera de alcance con PM y Tech Lead antes del sprint.'
      ],
      sampleQuote: '"La IA no debe calcular saldos porque la tolerancia al error es cero; usémosla para explicar la causa en lenguaje claro y disparar acciones seguras."'
    },
    glossary: [
      { term: 'Context Engineering', desc: 'Disciplina de estructurar rol, evidencia, restricciones y formato para obtener resultados confiables de un modelo.' },
      { term: 'Borde Afilado vs. Borde Suave', desc: 'Marco para distinguir tareas deterministas (0% tolerancia al error) de tareas probabilísticas aptas para IA asistida.' },
      { term: 'PDR / PRD', desc: 'Product Discovery Report / Product Requirements Document: artefacto vivo que conecta evidencia, hipótesis, alcance MVP y criterios de éxito.' },
      { term: 'Dual-Track Agile', desc: 'Forma de trabajo con dos pistas paralelas: Discovery (validar rápido) y Delivery (construir solo lo validado).' }
    ]
  },
  M02: {
    overview: 'Acelera la síntesis de grandes volúmenes de tickets y entrevistas sin sacrificar rigor: Matriz de Veracidad, clustering en 2 pasadas, perfiles adversos y protocolo Zero PII.',
    svgSteps: ['Limpieza Zero PII', 'Matriz Veracidad', 'Clustering 2 Pasadas', 'Filtro Adverso'],
    svgSubtitle: 'Pipeline de Investigación Auditable IA-First',
    architectureStages: [
      { stage: '1. Higiene y Privacidad', input: 'Tickets CRM y transcripciones crudas', execution: 'Eliminar todo dato personal (RUT, correo, teléfono) asignando IDs neutros.', quality: '100% cumplimiento Zero PII antes de subir a cualquier modelo.' },
      { stage: '2. Triangulación Auditable', input: 'Etiquetas del sistema vs. relatos', execution: 'Ejecutar Matriz de Veracidad y clustering en 2 pasadas con citas exactas.', quality: 'Auditoría manual >=15% confirmando cero alucinaciones.' },
      { stage: '3. Estrés Previo', input: 'Flujo preliminar en borrador', execution: 'Correr recorrido con 3 perfiles adversos antes de reclutar humanos.', quality: 'Se corrigen fricciones obvias antes de invertir sesiones reales.' }
    ],
    roleBehavior: {
      scenario: 'Operaciones afirma que el 60% de las llamadas son "Consultas Básicas", pero los clientes se quejan de que la app no funciona.',
      reactive: 'Aceptar el reporte del CRM sin auditar los relatos literales y diseñar un FAQ genérico.',
      seniorSteps: [
        'Anonimiza 300 registros y cruza etiqueta CRM contra relato literal en la Matriz de Veracidad.',
        'Audita manualmente 50 casos para verificar que las citas y porcentajes sean reales.',
        'Demuestra con evidencia que "Consultas Básicas" oculta fallas de login y pagos externos.'
      ],
      sampleQuote: '"Al cruzar los relatos literales descubrimos un 24% de ceguera en el CRM; atacar estos 3 mensajes de estado evita el 18% de los contactos."'
    },
    glossary: [
      { term: 'Zero PII', desc: 'Protocolo de eliminar toda Información Personal Identificable (nombres, documentos, correos, teléfonos) antes de procesar datos con IA.' },
      { term: 'Matriz de Veracidad', desc: 'Auditoría que compara la etiqueta registrada en soporte contra el relato literal del usuario para detectar puntos ciegos.' },
      { term: 'Usuario Sintético / Perfil Adverso', desc: 'Simulación con IA configurada con restricciones realistas (prisa, escepticismo) para depurar flujos antes de testear con personas reales.' },
      { term: 'Quick Win', desc: 'Mejora acotada de alto impacto y bajo esfuerzo (ej. feedback claro del sistema) ejecutable en un solo sprint.' }
    ]
  },
  M03: {
    overview: 'Aprende a diseñar PARA IA: supera la pantalla en blanco del chatbot con Agentes Resolutivos de 1 toque, calibración de confianza, Smart Copy y hand-off asistido.',
    svgSteps: ['Detectar Contexto', 'Rich Card Causal', 'Acción 1 Toque', 'Hand-off Asistido'],
    svgSubtitle: 'Patrón de Agente Resolutivo (Detect -> Explain -> Act -> Fallback)',
    architectureStages: [
      { stage: '1. Activación Contextual', input: 'Evento de fricción o anomalía', execution: 'Reemplazar el chat abierto por alerta contextual y Rich Card causal.', quality: 'El usuario entiende qué ocurrió sin redactar ningún prompt.' },
      { stage: '2. Control y Confianza', input: 'Acciones posibles del agente', execution: 'Ofrecer máximo 2 Pills de 1 toque y confirmación explícita en acciones críticas.', quality: 'Confianza calibrada con fuentes visibles y control reversible.' },
      { stage: '3. Contingencia y Hand-off', input: 'Fallas de latencia, API o duda', execution: 'Definir matriz de 5 contingencias y traspaso humano con contexto precargado.', quality: 'Cero bucles infinitos; el cliente nunca repite su problema.' }
    ],
    roleBehavior: {
      scenario: 'Un cliente ve un cargo inesperado en su factura y entra frustrado a la app; el chatbot actual le pide escribir su consulta en texto libre.',
      reactive: 'Mejorar el saludo del chatbot y sumar más botones de preguntas frecuentes.',
      seniorSteps: [
        'Dispara una Rich Card proactiva explicando el cobro específico en menos de 140 caracteres.',
        'Expone 2 Pills de 1 toque ("Ver detalle" / "Impugnar cobro") con confirmación explícita.',
        'Especifica el payload de hand-off por si la API tarda más de 3 segundos o falla.'
      ],
      sampleQuote: '"Un usuario frustrado no quiere chatear: quiere saber por qué subió su cuenta y resolverlo en un toque con respaldo claro."'
    },
    glossary: [
      { term: 'Gulf of Envisioning', desc: 'Brecha cognitiva que sufren los usuarios al no saber qué pedirle a una interfaz de prompt abierto.' },
      { term: 'Rich Card / Pill de 1 Toque', desc: 'Tarjeta contextual estructurada con botones de acción directa que eliminan la necesidad de escribir texto libre.' },
      { term: 'Smart Copy', desc: 'Microcopy empático y claro que traduce errores técnicos o latencia en certezas accionables.' },
      { term: 'Hand-off Asistido', desc: 'Traspaso desde un agente de IA a un ejecutivo humano enviando el contexto verificado para evitar repeticiones.' }
    ]
  },
  M04: {
    overview: 'Conecta Figma con el código mediante Figma MCP: higiene semántica de frames, especificaciones técnicas automatizadas con criterios Gherkin y auditoría WCAG 2.2 AA.',
    svgSteps: ['Figma Semántico', 'Figma MCP', 'Specs + Gherkin', 'Gate WCAG 2.2 AA'],
    svgSubtitle: 'Puente Directo entre Diseño y Código Sin Pérdida de Fidelidad',
    architectureStages: [
      { stage: '1. Higiene en Figma', input: 'Pantallas y componentes', execution: 'Nombrar capas semánticamente, aplicar Auto-Layout y vincular variables.', quality: 'Cero colores o espaciados hardcodeados al inspeccionar por MCP.' },
      { stage: '2. Handoff Automatizado', input: 'Nodo inspeccionado vía MCP', execution: 'Generar tabla de Props, estados límite y escenarios Gherkin.', quality: 'Ingeniería y QA reciben criterios verificables sin ambigüedad.' },
      { stage: '3. Compuerta Accesible', input: 'Tokens y flujos interactivos', execution: 'Validar contraste >=4.5:1, áreas táctiles >=44px y atributos ARIA.', quality: 'Cumplimiento WCAG 2.2 AA antes de iniciar el desarrollo.' }
    ],
    roleBehavior: {
      scenario: 'Desarrollo reporta que las implementaciones no coinciden con Figma porque los archivos tienen capas sin nombre y faltan estados de error.',
      reactive: 'Subir capturas estáticas y dejar comentarios sueltos en Jira corrigiendo píxeles al final del sprint.',
      seniorSteps: [
        'Estandariza nombres semánticos, Auto-Layout y variables en los frames clave.',
        'Conecta Figma MCP para auditar estilos desvinculados y generar la tabla de Props.',
        'Adjunta 5 criterios Gherkin y la revisión WCAG 2.2 AA directamente en la historia.'
      ],
      sampleQuote: '"Con Figma MCP y criterios Gherkin reducimos el ida y vuelta del sprint: desarrollo lee nuestros tokens reales y QA prueba los mismos casos borde."'
    },
    glossary: [
      { term: 'Figma MCP', desc: 'Servidor de Model Context Protocol que expone el árbol real de nodos, variables y Auto-Layout de Figma a asistentes de código.' },
      { term: 'Gherkin (Dado/Cuando/Entonces)', desc: 'Formato estructurado para escribir criterios de aceptación verificables compartidos entre Producto, Diseño, Desarrollo y QA.' },
      { term: 'WCAG 2.2 AA', desc: 'Estándar internacional de accesibilidad web (contraste >=4.5:1, áreas táctiles seguras, foco visible y semántica ARIA).' }
    ]
  },
  M05: {
    overview: 'Construye Design Systems preparados para humanos y agentes de IA: tokens en 3 niveles (JSON), documentación viva Do/Don’t y Design QA bajo estrés de contenido.',
    svgSteps: ['Primitivos', 'Tokens Semánticos', 'Docs Do / Don’t', 'Estrés + Design QA'],
    svgSubtitle: 'Pirámide de Tokens y Gobernanza IA-Ready',
    architectureStages: [
      { stage: '1. Arquitectura en 3 Niveles', input: 'Identidad de marca y modos', execution: 'Separar Primitivos -> Semánticos -> Componente en formato JSON.', quality: 'Cambio de tema o marca sin reescribir componentes.' },
      { stage: '2. Documentación IA-Ready', input: 'Propiedades y reglas de uso', execution: 'Publicar guías Markdown concisas con anatomía y 5 reglas Do/Don’t.', quality: 'Tanto diseñadores como agentes IA ensamblan el componente correctamente.' },
      { stage: '3. Estrés de Contenido', input: 'Escenarios límite reales', execution: 'Probar títulos de 3 líneas, montos largos y estados vacíos en 375px/1440px.', quality: 'El sistema sobrevive a datos reales sin romperse.' }
    ],
    roleBehavior: {
      scenario: 'Al escalar a modo oscuro o una segunda marca, cada equipo empieza a crear componentes locales con colores fijos.',
      reactive: 'Bloquear entregas exigiendo aprobaciones manuales largas o tolerar la fragmentación.',
      seniorSteps: [
        'Migra nombres literales ("azul-primario") a tokens semánticos ("color.action.primary.bg").',
        'Publica guías breves en Markdown consumibles por Figma y por agentes de código.',
        'Instala un checklist objetivo de estrés de contenido para los Design Critiques.'
      ],
      sampleQuote: '"Un Design System IA-Ready no es un museo de componentes: es un contrato de tokens y reglas claras que humanos y agentes pueden aplicar sin fricción."'
    },
    glossary: [
      { term: 'Design Tokens (3 Niveles)', desc: 'Variables estructuradas en Primitivos (paleta base), Semánticos (intención de uso) y Componente (excepciones acotadas).' },
      { term: 'White-Label / Multi-Tema', desc: 'Arquitectura donde una misma base estructural adopta distintas marcas o modos (claro/oscuro) cambiando solo la capa de tokens.' },
      { term: 'Estrés de Contenido', desc: 'Prueba de diseño usando datos extremos (textos largos, cifras altas, sin stock) para detectar roturas antes de programar.' }
    ]
  },
  M06: {
    overview: 'Pasa de pantallas estáticas a prototipos funcionales con lógica real vía Vibecoding, dirige iteraciones quirúrgicas sin regresiones y valida con Think-Aloud + AI Evals.',
    svgSteps: ['Prototipo Híbrido', 'Vibecoding Acotado', 'Think-Aloud Real', 'AI Evals (10 Casos)'],
    svgSubtitle: 'Ciclo de Prototipado Funcional y Evaluación Rigurosa',
    architectureStages: [
      { stage: '1. Prototipo con Lógica Real', input: 'Flujo validado + datos en español', execution: 'Elegir Figma, Mago de Oz o Vibecoding según la hipótesis más riesgosa.', quality: 'Interacciones reales sin Lorem Ipsum ni scroll horizontal.' },
      { stage: '2. Iteración Quirúrgica', input: 'Hallazgos de revisión puntual', execution: 'Aplicar fórmula Qué pasa -> Qué debe pasar -> Qué NO tocar.', quality: 'Mejoras incrementales con cero regresiones visuales.' },
      { stage: '3. Validación Dual', input: 'Prototipo en dispositivo real', execution: 'Correr sesiones Think-Aloud (meta >=85%) + batería de 10 AI Evals.', quality: 'Evidencia cuantitativa de usabilidad y estabilidad del modelo.' }
    ],
    roleBehavior: {
      scenario: 'El equipo quiere lanzar una funcionalidad generativa después de probarla solo 3 veces con ejemplos ideales en escritorio.',
      reactive: 'Dar luz verde al lanzamiento asumiendo que "en la demo funcionó bien".',
      seniorSteps: [
        'Construye un prototipo móvil con datos reales y errores simulados para probar con usuarios.',
        'Modera 5 sesiones Think-Aloud midiendo comprensión, errores y confianza.',
        'Co-diseña con ingeniería 10 casos de AI Evals (normales, ambiguos y adversos) como compuerta.'
      ],
      sampleQuote: '"Un vibe check de 3 pruebas felices no valida un producto probabilístico; necesitamos Think-Aloud con humanos y una batería mínima de AI Evals."'
    },
    glossary: [
      { term: 'Vibecoding', desc: 'Construcción de prototipos o aplicaciones funcionales dirigiendo a la IA con especificaciones claras en lenguaje natural.' },
      { term: 'Mago de Oz (Wizard of Oz)', desc: 'Técnica de prototipado donde un humano simula detrás de escena las respuestas inteligentes para validar expectativas sin programar el modelo.' },
      { term: 'Think-Aloud', desc: 'Prueba de usabilidad donde el participante verbaliza lo que piensa y duda mientras intenta completar tareas reales.' },
      { term: 'AI Evals', desc: 'Batería sistemática de casos de prueba con criterios objetivos de Aprobado/Fallido para medir la calidad real de un sistema con IA.' }
    ]
  },
  M07: {
    overview: 'Cierra el ciclo completo: publica prototipos reales en GitHub + Vercel, estructura roadmaps MVP->MLP->FULL, cuantifica ROI en 3 escenarios y lidera el capítulo IA-First.',
    svgSteps: ['Deploy Vercel', 'MVP -> MLP -> FULL', 'ROI 30/50/70%', 'Defensa + Capítulo'],
    svgSubtitle: 'De Prototipo Publicado a Aprobación Ejecutiva y Escala',
    architectureStages: [
      { stage: '1. Demo Viva en Producción', input: 'Prototipo auditado sin datos sensibles', execution: 'Publicar en GitHub + Vercel con URL HTTPS probada en móvil.', quality: 'Stakeholders prueban la solución en su propio teléfono.' },
      { stage: '2. Roadmap + Caso Financiero', input: 'Volumen base y costo unitario', execution: 'Dividir en MVP/MLP/FULL y proyectar ahorros al 30%, 50% y 70%.', quality: 'Rentabilidad demostrada incluso en el escenario conservador.' },
      { stage: '3. Pitch y Gobernanza', input: 'Objeciones de Finanzas, TI y Legal', execution: 'Presentar en 10 minutos y estandarizar prácticas Zero PII en el capítulo.', quality: 'Aprobación de presupuesto y adopción responsable del equipo.' }
    ],
    roleBehavior: {
      scenario: 'Tienes 10 minutos frente a Finanzas, TI y Operaciones para conseguir presupuesto de 2 sprints para tu MVP.',
      reactive: 'Mostrar 30 láminas explicando post-its, personas y el proceso de diseño paso a paso.',
      seniorSteps: [
        'Abre con el costo mensual del problema actual y el enlace vivo en móvil del MVP.',
        'Ancla el retorno financiero en el escenario Moderado (30%) con supuestos auditables.',
        'Muestra cómo se respetan las restricciones de TI y Legal, cerrando con una petición concreta.'
      ],
      sampleQuote: '"Incluso en el escenario conservador del 30% de deflexión, el MVP de 2 sprints se paga en el primer trimestre sin tocar el sistema legado."'
    },
    glossary: [
      { term: 'MVP / MLP / FULL', desc: 'Evolución incremental: Mínimo Viable (contención), Mínimo Amable (optimización) y Experiencia Integral (control y fidelización).' },
      { term: 'Deflexión / FCR / CES', desc: 'KPIs clave de autoservicio: llamadas evitadas, Resolución al Primer Contacto (First Contact Resolution) y Esfuerzo del Cliente (Customer Effort Score).' },
      { term: 'ROI (Retorno de Inversión)', desc: 'Relación entre el ahorro o ingreso proyectado y el costo de implementar la solución, modelada en escenarios 30%, 50% y 70%.' }
    ]
  }
};
