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
    subtitle: 'En remoto desde 2023, manejando mi propio tiempo. Busco el problema real y reviso mi trabajo antes de publicarlo.',
    chipsLabel: 'Stack principal',
    primaryAction: 'Ver el trabajo',
    secondaryAction: 'Contactarme'
  },
  stats: {
    label: 'En números',
    items: {
      wixSites: 'Sitios en Wix desde 2023',
      automations: 'Años de flujos automáticos',
      demos: 'Demos de sitios creadas con IA',
      checks: 'Controles de calidad automáticos'
    }
  },
  about: {
    heading: 'Sobre mí',
    // The word joiner is needed on top of the no-break space: "|" allows a break
    // after it, and a no-break space alone does not prevent the break there.
    name: 'Hernán Cifalá |⁠ Desarrollador',
    subheading: 'Cómo trabajo',
    paragraphs: [
      'Desarrollo sitios web, automatizaciones y las herramientas de IA que los sostienen. Desde 2023 trabajo en remoto en una empresa tecnológica de equipo cercano, donde los proyectos salen a producción y luego hay que mantenerlos.',
      'Primero mido lo que existe: a veces, el trabajo real era arreglar lo que había. Luego verifico: escribí controles de accesibilidad, rendimiento y diseño responsive, y los apliqué a lo ya publicado.',
      'Y lo documento: qué se hizo, cómo y por qué, para que cualquiera lo siga. La IA acelera la redacción, pero reviso los datos y el tono antes de publicar.'
    ],
    emailLabel: 'Escribir a Hernán Cifalá (abre tu aplicación de correo)',
    linkedinLabel: 'Hernán Cifalá en LinkedIn (se abre en una pestaña nueva)',
    githubLabel: 'Hernán Cifalá en GitHub (se abre en una pestaña nueva)'
  },
  experience: {
    heading: 'Experiencia',
    positions: {
      aiAutomation: {
        title: 'AI Automation Developer',
        type: 'Jornada parcial en remoto',
        dates: 'Noviembre 2026 – actualidad',
        description: [
          'Automatizaciones y desarrollo con la IA como eje, construidos íntegramente con Claude Code.'
        ]
      },
      ssrLowCode: {
        title: 'Ssr. LowCode Developer',
        type: 'Jornada parcial en remoto',
        dates: 'Noviembre 2024 – octubre 2026',
        description: [
          'Sitios en Wix Studio y Velo, automatizaciones en Make (entre ellas un pipeline de facturas con IA) y desarrollo potenciado por IA con Claude Code desde junio de 2026.'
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
    readMore: 'Leer más...',
    readMoreLabel: 'Leer más sobre {title}',
    accomplishments: 'Logros:',
    items: {
      portfolio: {
        title: 'Portfolio',
        shortDescription: 'Sitio personal hecho en React',
        description: 'El sitio en el que estás. Es el mejor lugar para ver mi evolución a lo largo de los años.',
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
        description: 'Al comparar el costo por conversión entre campañas, encontré que la inversión y las conversiones se correlacionan mucho más dentro del público correcto (r 0,58 → 0,82).',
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
      make: 'Integraciones entre Notion, Google Sheets y APIs',
      uchat: 'Plantillas de WhatsApp y alertas de errores a Slack',
      notionDb: 'Bases que leen y escriben los escenarios de Make',
      claudeCode: 'Herramientas, controles de calidad y pipelines',
      llms: 'ChatGPT, Gemini, Claude: automatización y uso diario',
      python: 'Scripts de datos, escritos y ejecutados con Claude Code',
      playwright: 'Extracción de estilos y verificación visual de sitios',
      react: 'Interfaces por componentes, empezando por este sitio',
      html: 'Marcado semántico y accesible, con auditoría WCAG',
      css: 'Estilos a medida, más allá de los límites de Wix',
      javascript: 'Código Velo: lógica, consultas al CMS y APIs',
      git: 'Versionado de código, de scripts y de documentos',
      github: 'Repos públicos, archivados y deploys de sitios',
      figma: 'Diseños llevados a páginas, con tres breakpoints',
      sql: 'Consultas a datos, como en el caso de las campañas'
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
      wixStudio: 'Creación y gestión de sitios profesionales en Wix Studio, la plataforma del trabajo con clientes.',
      makeIntermediate: 'Escenarios de automatización intermedios en Make, la herramienta detrás de las automatizaciones para clientes.',
      wixVelo: 'La capa de JavaScript para código a medida, lógica del CMS y APIs en sitios Wix.',
      wixAccessibility: 'Creación de sitios accesibles, hoy también verificados automáticamente con WCAG.',
      codoACodo: 'Programa de 208 horas en Node.js y Express, con una tienda online hecha en equipo.',
      chatgptPrompting: 'Uso de modelos de lenguaje desde código para resumir, extraer y transformar texto.',
      fccJavascript: 'Fundamentos de JavaScript, algoritmos y estructuras de datos, unas 300 horas.',
      fccResponsive: 'Programa de 300 horas en HTML y CSS, centrado en diseños responsive.',
      argentinaPrograma: 'Trayecto junior en Angular y Spring Boot. El Portfolio anterior fue su proyecto final.',
      googleDataAnalytics: 'Programa de análisis de datos de ocho cursos; de él salió el caso de estudio de campañas de Proyectos.',
      cambridgeFce: 'Examen de nivel intermedio alto, B2 del MCER, aprobado con Grade B y 176 puntos.'
    }
  },
  contact: {
    heading: 'Contacto',
    lead: 'Si algo de aquí te llamó la atención, el correo y LinkedIn están abiertos. Siempre dispuesto a conversar sobre web, automatización e IA.',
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
