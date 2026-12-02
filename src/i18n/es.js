// Spanish texts. Same keys and same shape as en.js; a key left out here falls
// back to English, and the language switch only reaches production once no key
// is left out (see index.js).
const es = {
  meta: {
    title: 'Hernán Cifalá | Desarrollador Web LowCode',
    description: 'Hernán Cifalá, desarrollador web LowCode. Sitios en Wix Studio, automatizaciones en Make y desarrollo potenciado por IA, de punta a punta.'
  },
  skipLink: 'Saltar al contenido',
  header: {
    siteName: 'Hernán Cifalá | Desarrollador',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto'
    }
  },
  hero: {
    eyebrow: 'Desarrollador Web LowCode',
    title: 'Armo sistemas que trabajan por vos.',
    subtitle: 'Tres años trabajando en remoto, manejando mi propio tiempo. Busco el problema real y reviso mi trabajo antes de publicarlo.',
    chipsLabel: 'Stack principal',
    primaryAction: 'Ver el trabajo',
    secondaryAction: 'Contactarme'
  },
  stats: {
    label: 'En números',
    items: {
      wixSites: 'Sitios Wix trabajados desde 2023',
      automations: 'Años de automatización activa',
      demos: 'Demos de sitios con un pipeline de IA',
      checks: 'Tests de calidad automáticos'
    }
  },
  about: {
    heading: 'Sobre mí',
    // The word joiner is needed on top of the no-break space: "|" allows a break
    // after it, and a no-break space alone does not prevent the break there.
    name: 'Hernán Cifalá |⁠ Desarrollador',
    subheading: 'Cómo trabajo',
    paragraphs: [
      'Desarrollo sitios web, automatizaciones y las herramientas de IA que los sostienen. Durante tres años trabajé en una empresa tecnológica de equipo cercano, donde los proyectos salían a producción y luego había que mantenerlos. Casi todo lo que construyo consiste en resolver, dentro de una plataforma cerrada, algo que esa plataforma no tenía previsto.',
      'Antes de construir, mido lo que ya existe: más de una vez, el trabajo real era arreglar lo que había. Después, lo pruebo: escribí controles de accesibilidad, rendimiento y diseño responsive, para trabajo nuevo y para sitios ya publicados.',
      'Y lo dejo por escrito: reportes de qué se hizo, cómo y por qué, que cualquiera puede entender. La IA acelera la redacción, pero verifico los hechos y ajusto el tono antes de que salga.'
    ],
    emailLabel: 'Escribir a Hernán Cifalá (abre tu aplicación de correo)',
    linkedinLabel: 'Hernán Cifalá en LinkedIn (se abre en una pestaña nueva)',
    githubLabel: 'Hernán Cifalá en GitHub (se abre en una pestaña nueva)'
  },
  experience: {
    heading: 'Experiencia',
    positions: {
      ssrLowCode: {
        title: 'Ssr. LowCode Developer',
        type: 'Jornada parcial en remoto',
        dates: 'Noviembre 2024 – noviembre 2026',
        description: [
          'Sitios en Wix Studio y Velo, automatizaciones en Make que incluyen un pipeline de facturas con IA, y desarrollo potenciado por IA con Claude Code desde junio de 2026, también para migraciones a Wix desde otras plataformas.'
        ]
      },
      juniorNoCode: {
        title: 'Junior NoCode Developer',
        type: 'Jornada parcial en remoto',
        dates: 'Noviembre 2023 – octubre 2024',
        description: [
          'Sitios Wix maquetados desde Figma, automatizaciones en Make entre Notion y APIs de terceros, y flujos en UChat para mensajes de WhatsApp y reporte de errores, todavía en uso.'
        ]
      }
    }
  },
  projects: {
    heading: 'Proyectos',
    groups: {
      metodica: 'Sitios hechos en Metódica',
      personal: 'Proyectos personales'
    },
    screenshotAlt: 'Página de inicio de {title}',
    readMore: 'Leer más...',
    readMoreLabel: 'Leer más sobre {title}',
    accomplishments: 'Logros:',
    items: {
      ajeUruguay: {
        title: 'AJE Uruguay',
        shortDescription: 'Asociación de jóvenes empresarios, 2026',
        description: 'Hecho en Wix Studio en dos fases. La primera fue un campus virtual con cursos gratuitos. La segunda sumó el sitio institucional de la asociación al campus ya en línea, a partir de una maqueta que hice con herramientas de IA. En la segunda usé Claude Code para modelar y cargar por API las colecciones del CMS, y para las redirecciones del sitio anterior en WordPress.',
        highlights: [
          'Campus virtual con cursos gratuitos',
          'Maqueta del sitio hecha con IA',
          'Redirecciones del WordPress anterior'
        ],
        links: {
          site: 'Ver el sitio'
        }
      },
      inmobiliariaMignone: {
        title: 'Inmobiliaria Mignone',
        shortDescription: 'Inmobiliaria en Uruguay, 2026',
        description: 'Desarrollado de cero en Wix Studio, con un buscador hecho con código en Velo: sus múltiples filtros se cargan dinámicamente según las propiedades del CMS. Usé Claude Code para cargar por API el catálogo de propiedades, y para crear y testear un data hook que simplifica lo que el cliente tiene que cargar en cada propiedad. El trabajo también incluyó redirigir las URLs anteriores, capacitar al cliente y darle soporte después del lanzamiento.',
        highlights: [
          'Buscador de propiedades en Velo',
          'Catálogo cargado por API',
          'Data hook que simplifica la carga'
        ],
        links: {
          site: 'Ver el sitio'
        }
      },
      rebelNuts: {
        title: 'Rebel Nuts',
        shortDescription: 'Snacks plant‑based, 2025–2026',
        description: 'El sitio más desafiante que desarrollé. Está hecho en Wix Studio y, en escritorio, la página de inicio se recorre hacia el costado en un loop infinito, con una barra que muestra dónde estás y te lleva a cada sección. Implementé animaciones, efectos e interacciones en todo el sitio: secciones de ingredientes y de blog que se recorren en vertical con flechas, filas de etiquetas en bucle infinito que se pausan de a una y muestran un tooltip al pasar el mouse, preguntas frecuentes cargadas desde el CMS con un personaje por producto que se anima al pasar el mouse y al hacer clic, y un formulario de contacto con botones que inician el mensaje según el motivo. La página de la tienda está hecha con código en lugar del componente base de Wix Stores, para lograr un diseño personalizado: muestra los productos de la app y se conecta con su proceso de compra habitual.',
        highlights: [
          'Scroll horizontal con loop infinito',
          'Página de tienda hecha con código',
          'Animaciones y efectos a medida'
        ],
        links: {
          site: 'Ver el sitio'
        }
      },
      portfolio: {
        title: 'Portfolio',
        shortDescription: 'Sitio personal hecho en React',
        description: 'El sitio en el que estás. Es el mejor lugar para ver mi crecimiento a lo largo de los años.',
        highlights: [
          'En línea desde noviembre de 2024',
          'Rediseñado con Claude Code',
          'Publicado en GitHub Pages'
        ],
        links: {
          code: 'Ver el código'
        }
      },
      legacyPortfolio: {
        title: 'Portfolio anterior',
        shortDescription: 'Primera app web, hecha con Angular',
        description: 'Mi primer proyecto de desarrollo web. Sus dos repositorios siguen públicos, para mostrar dónde empecé.',
        highlights: [
          'Front end, back end y base de datos',
          'Archivado en GitHub en 2026',
          'Reemplazado por el sitio en el que estás'
        ],
        links: {
          frontEnd: 'Ver FrontEnd',
          backEnd: 'Ver BackEnd'
        }
      },
      salesConversion: {
        title: 'Sales Conversion Optimization',
        shortDescription: 'Caso de Google Data Analytics, 2022',
        description: 'Al comparar el costo por conversión entre campañas, encontré que la inversión publicitaria y las conversiones se correlacionan mucho más dentro del público adecuado (r 0,58 → 0,82).',
        highlights: [
          '1.143 anuncios de tres campañas',
          'Analizado con Excel, SQLite y R',
          'Hallazgos en 18 diapositivas'
        ],
        links: {
          presentation: 'Ver la presentación'
        }
      }
    }
  },
  tools: {
    heading: 'Stack',
    groups: {
      lowCode: 'LowCode',
      ai: 'IA',
      web: 'Web',
      tools: 'Herramientas'
    },
    lines: {
      wixStudio: 'Sitios de punta a punta, con el CMS y código Velo',
      make: 'Flujos automatizados entre Notion, Google Sheets y APIs',
      uchat: 'Plantillas de WhatsApp y alertas de errores a Slack',
      notionDb: 'Tareas, proyectos y tiempos, gestionados en equipo',
      claudeCode: 'Herramientas internas, control de calidad y pipelines web',
      llms: 'ChatGPT, Gemini, Claude: automatización y uso diario',
      python: 'Scripts de datos, escritos y ejecutados con Claude Code',
      playwright: 'Extracción de estilos y verificación visual de sitios',
      react: 'Interfaces por componentes, en este sitio y otros proyectos',
      html: 'Marcado semántico y accesible, con auditoría WCAG',
      css: 'Estilos a medida, más allá de los límites de Wix',
      javascript: 'Código Velo: lógica, consultas al CMS y APIs',
      git: 'Versionado de código, de scripts y de documentos',
      github: 'Repositorios públicos, archivados y deploys de sitios',
      figma: 'Diseños llevados a páginas, con tres breakpoints',
      sql: 'Consultas a bases de datos para analizar campañas'
    }
  },
  education: {
    heading: 'Formación',
    carouselLabel: 'Certificaciones',
    previous: 'Certificación anterior',
    next: 'Certificación siguiente',
    pause: 'Pausar',
    resume: 'Reanudar',
    pauseLabel: 'Pausar el carrusel de certificaciones',
    resumeLabel: 'Reanudar el carrusel de certificaciones',
    badgeLabel: '{title}. {issuer}, {year}. Ver detalles',
    officialBadgeAlt: 'Insignia oficial de {issuer} para {title}',
    certificateAlt: 'Certificado de {title}',
    descriptions: {
      claudeCodeInAction: 'Desarrollo con Claude Code, la herramienta de programación agéntica en uso diario desde junio de 2026.',
      modelContextProtocol: 'El protocolo abierto que conecta modelos de IA con herramientas y datos externos.',
      anthropicApi: 'Llamadas a Claude desde código con la API de Anthropic, para construir directamente sobre el modelo.',
      agentSkills: 'Instrucciones y recursos empaquetados que Claude carga para tareas específicas.',
      googlePrompting: 'Escritura de prompts efectivos para el trabajo diario con IA generativa.',
      wixStudio: 'Creación y gestión de sitios profesionales en Wix Studio, la plataforma que usé para el trabajo con clientes.',
      makeIntermediate: 'Escenarios de automatización intermedios en Make, la herramienta detrás de las automatizaciones que hice para clientes.',
      wixVelo: 'La capa de JavaScript para código a medida, lógica del CMS y APIs en sitios Wix.',
      wixAccessibility: 'Creación de sitios accesibles, hoy también verificados automáticamente con WCAG.',
      codoACodo: 'Programa de 208 horas en Node.js y Express, con una tienda online hecha en equipo. Mi parte: la estructura del sitio, el diseño responsive y las vistas.',
      chatgptPrompting: 'Uso de modelos de lenguaje desde código para resumir, extraer y transformar texto.',
      fccJavascript: 'Fundamentos de JavaScript, algoritmos y estructuras de datos, alrededor de 300 horas.',
      fccResponsive: 'Programa de 300 horas en HTML y CSS, centrado en diseños responsive.',
      argentinaPrograma: 'Trayecto junior en Angular y Spring Boot. El Portfolio anterior fue su proyecto final, y lo desarrollé solo.',
      unityExpert: 'Curso de extensión universitaria de 120 horas, a distancia. Continúa el nivel inicial.',
      unityIntro: 'Curso de extensión universitaria de 60 horas, a distancia, aprobado con nota Excelente.',
      seProgramar: 'Primeros pasos en programación del plan Argentina Programa, con conceptos básicos, antes de #YoProgramo.',
      googleDataAnalytics: 'Programa de análisis de datos de ocho cursos; de acá salió el proyecto Sales Conversion Optimization.',
      cambridgeFce: 'Examen de nivel intermedio alto, B2 del MCER, aprobado con calificación B y 176 puntos.'
    }
  },
  contact: {
    heading: 'Contacto',
    lead: 'Si algo de acá te llamó la atención, escribime por correo o encontrame en LinkedIn. Busco mi próximo puesto en automatización de procesos con IA y desarrollo web low-code.',
    emailLabel: 'Escribir a {email} (abre tu aplicación de correo)',
    linkedinLabel: 'Hernán Cifalá en LinkedIn (se abre en una pestaña nueva)',
    githubLabel: 'Hernán Cifalá en GitHub (se abre en una pestaña nueva)'
  },
  modal: {
    close: 'Cerrar',
    externalLinkLabel: '{text} (se abre en una pestaña nueva)'
  }
};

export default es;
