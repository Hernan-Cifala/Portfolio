// Every text the site shows or announces, in English: the reference language.
// Every key here is a key the Spanish dictionary has to fill.
//
// Plain text only, never markup: the components render these as React text, so
// nothing in a translation can inject HTML. Placeholders in braces ({title}) are
// filled by format().
//
// What does not change with the language stays in the components: names of
// people, companies, tools and credentials, URLs, the email address and figures.
const en = {
  // The title goes to the tab, search results and link previews; the description
  // to search results and link previews only. public/index.html carries the
  // English pair for the root page (a test keeps them equal), and the build
  // writes the Spanish pair into the /es/ page.
  meta: {
    title: 'Hernán Cifalá | LowCode Web Developer',
    description: 'Hernán Cifalá, LowCode web developer. Wix Studio sites, Make automations and AI-augmented development, built end to end.'
  },
  skipLink: 'Skip to content',
  header: {
    siteName: 'Hernán Cifalá | Developer',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact'
    }
  },
  hero: {
    eyebrow: 'LowCode Web Developer',
    title: 'Building systems that work for you.',
    subtitle: 'Three years working remotely, managing my own time. I look for the real problem and check my work before it goes live.',
    chipsLabel: 'Main stack',
    primaryAction: 'See the work',
    secondaryAction: 'Get in touch'
  },
  stats: {
    label: 'In numbers',
    items: {
      wixSites: 'Wix websites worked on since 2023',
      automations: 'Years of automations running live',
      demos: 'Site demos built with an AI pipeline',
      checks: 'Automated checks for sites and code'
    }
  },
  about: {
    heading: 'About',
    name: 'Hernán Cifalá | Developer',
    subheading: 'How I work',
    paragraphs: [
      "I develop websites, automations and the AI tooling behind them. For three years I worked at a close-knit tech company, where projects shipped to production and then had to be maintained. Almost everything I build comes down to solving, inside a closed platform, something that platform never planned for.",
      "Before building, I measure what's already there: more than once, the real job was fixing what existed. Afterwards, I test: I wrote accessibility, performance and responsive layout checks, for new work and for sites already live.",
      'And I write it down: reports on what was done, how and why, for anyone to follow. AI speeds up drafting, but I check the facts and get the tone right before it goes out.'
    ],
    emailLabel: 'Email Hernán Cifalá (opens your email app)',
    linkedinLabel: 'Hernán Cifalá on LinkedIn (opens in a new tab)',
    githubLabel: 'Hernán Cifalá on GitHub (opens in a new tab)'
  },
  experience: {
    heading: 'Experience',
    positions: {
      ssrLowCode: {
        title: 'Ssr. LowCode Developer',
        type: 'Part-time Remote',
        dates: 'November 2024 – November 2026',
        description: [
          'Wix Studio and Velo sites, Make automations including an AI invoice pipeline, and AI-augmented development with Claude Code since June 2026, also for migrations to Wix from other platforms.'
        ]
      },
      juniorNoCode: {
        title: 'Junior NoCode Developer',
        type: 'Part-time Remote',
        dates: 'November 2023 – October 2024',
        description: [
          'Wix sites built from Figma, Make automations across Notion and third-party APIs, and UChat flows for WhatsApp messaging and error reporting, still in use.'
        ]
      }
    }
  },
  projects: {
    heading: 'Projects',
    groups: {
      metodica: 'Sites built at Metódica',
      personal: 'Personal projects'
    },
    screenshotAlt: 'Home page of {title}',
    readMore: 'Read more...',
    readMoreLabel: 'Read more about {title}',
    accomplishments: 'Accomplishments:',
    items: {
      ajeUruguay: {
        title: 'AJE Uruguay',
        shortDescription: "Young entrepreneurs' association, 2026",
        description: "Built in Wix Studio in two phases. The first was a virtual campus with free courses. The second added the association's institutional site to the live campus, from a mockup I made with AI tools. In the second, I used Claude Code to model and load the CMS collections by API, and for the redirects from the old WordPress site.",
        highlights: [
          'Virtual campus with free courses',
          'Site mockup made with AI',
          'Redirects from the old WordPress site'
        ],
        links: {
          site: 'Visit the Site'
        }
      },
      inmobiliariaMignone: {
        title: 'Inmobiliaria Mignone',
        shortDescription: 'Real estate agency in Uruguay, 2026',
        description: 'Developed from scratch in Wix Studio, with a property search coded in Velo: its multiple filters load dynamically from the properties in the CMS. I used Claude Code to load the property catalog by API, and to create and test a data hook that simplifies what the client has to enter for each property. The work also included redirecting the old URLs, training the client and supporting them after launch.',
        highlights: [
          'Custom property search in Velo',
          'Catalog loaded by API',
          'Data hook that simplifies CMS entry'
        ],
        links: {
          site: 'Visit the Site'
        }
      },
      rebelNuts: {
        title: 'Rebel Nuts',
        shortDescription: 'Plant‑based snack brand, 2025–2026',
        description: "The most challenging site I've built. It was made in Wix Studio and, on desktop, the home page scrolls sideways in an infinite loop, with a bar that shows where you are and takes you to each section. I developed animations, effects and interactions across the site: ingredient and blog sections browsed vertically with arrows, rows of labels in an infinite loop that pause one at a time and show a tooltip on hover, FAQs loaded from the CMS with a character for each product that animates on hover and on click, and a contact form with buttons that start the message from the reason chosen. The store page is built with code instead of the default Wix Stores component, to achieve a custom design: it displays the app's products and connects to its regular purchase flow.",
        highlights: [
          'Horizontal scroll with infinite loop',
          'Store page built with code',
          'Custom-made animations and effects'
        ],
        links: {
          site: 'Visit the Site'
        }
      },
      portfolio: {
        title: 'Portfolio',
        shortDescription: 'Personal site built in React',
        description: "The site you're on. It's the best place to see my growth over the years.",
        highlights: [
          'Online since November 2024',
          'Redesigned with Claude Code',
          'Deployed on GitHub Pages'
        ],
        links: {
          code: 'View the Code'
        }
      },
      legacyPortfolio: {
        title: 'Legacy Portfolio',
        shortDescription: 'First web app, built with Angular',
        description: 'My first web development project. Both of its repositories are still public, to show where I started.',
        highlights: [
          'Front end, back end and database',
          'Archived on GitHub in 2026',
          "Replaced by the site you're on"
        ],
        links: {
          frontEnd: 'View FrontEnd',
          backEnd: 'View BackEnd'
        }
      },
      salesConversion: {
        title: 'Sales Conversion Optimization',
        shortDescription: 'Google Data Analytics case study, 2022',
        description: 'Comparing cost per conversion between campaigns, I found that ad spend and conversions correlate far more strongly within the right audience (r 0.58 → 0.82).',
        highlights: [
          '1,143 ads from three campaigns',
          'Analyzed with Excel, SQLite and R',
          'Findings presented in 18 slides'
        ],
        links: {
          presentation: 'Watch the Presentation'
        }
      }
    }
  },
  tools: {
    heading: 'Stack',
    groups: {
      lowCode: 'LowCode',
      ai: 'AI',
      web: 'Web',
      tools: 'Tools'
    },
    lines: {
      wixStudio: 'Sites built end to end, with the CMS and Velo code',
      make: 'Automated workflows across Notion, Google Sheets and APIs',
      uchat: 'WhatsApp templates and Slack alerts for errors',
      notionDb: 'Tasks, projects and time, managed as a team',
      claudeCode: 'Internal tools, quality checks and site pipelines',
      llms: 'ChatGPT, Gemini, Claude: automations and daily tasks',
      python: 'Data scripts, written and run through Claude Code',
      playwright: 'Style extraction and visual verification of sites',
      react: 'Component-based UIs, in this site and other projects',
      html: 'Semantic, accessible markup, audited against WCAG',
      css: "Custom styling beyond Wix's built-in design limits",
      javascript: 'Velo code: custom logic, CMS queries and API calls',
      git: 'Version control for code, tooling and documentation',
      github: 'Repositories, public archives and static deploys',
      figma: 'Designs turned into pages, three breakpoints each',
      sql: 'Querying datasets, as in the ad campaign case study'
    }
  },
  education: {
    heading: 'Education',
    carouselLabel: 'Certifications',
    previous: 'Previous certification',
    next: 'Next certification',
    pause: 'Pause',
    resume: 'Resume',
    pauseLabel: 'Pause the certifications carousel',
    resumeLabel: 'Resume the certifications carousel',
    badgeLabel: '{title}. {issuer}, {year}. Open details',
    officialBadgeAlt: '{issuer} official badge for {title}',
    certificateAlt: '{title} certificate',
    descriptions: {
      claudeCodeInAction: 'Developing with Claude Code, the agentic coding tool in daily use since June 2026.',
      modelContextProtocol: 'The open protocol that connects AI models to external tools and data.',
      anthropicApi: 'Calling Claude from code through the Anthropic API, to build on the model directly.',
      agentSkills: 'Packaged instructions and resources that Claude loads for specific tasks.',
      googlePrompting: 'Writing effective prompts for everyday work with generative AI.',
      wixStudio: 'Building and managing professional sites on Wix Studio, the platform I used for client work.',
      makeIntermediate: 'Intermediate automation scenarios in Make, the tool behind the client automations I built.',
      wixVelo: 'The JavaScript layer for custom code, CMS logic and APIs on Wix sites.',
      wixAccessibility: 'Building accessible websites, now also checked automatically against WCAG.',
      codoACodo: '208-hour Node.js and Express program, with an online store built as a team. My part: the site structure, the responsive design and the views.',
      chatgptPrompting: 'Prompting language models from code to summarize, extract and transform text.',
      fccJavascript: 'JavaScript fundamentals, algorithms and data structures, about 300 hours.',
      fccResponsive: '300-hour program in HTML and CSS, focused on responsive layouts.',
      argentinaPrograma: 'Junior track in Angular and Spring Boot. The Legacy Portfolio was its final project, and I built it on my own.',
      unityExpert: '120-hour university extension course, taken online. It follows the introductory level.',
      unityIntro: '60-hour university extension course, taken online and passed with a grade of Excellent.',
      seProgramar: 'First steps in programming from the Argentina Programa plan, covering basic concepts, before #YoProgramo.',
      googleDataAnalytics: 'Eight-course data analysis program; the Sales Conversion Optimization project came from it.',
      cambridgeFce: 'Upper-intermediate exam at CEFR level B2, passed at Grade B with a score of 176.'
    }
  },
  contact: {
    heading: 'Contact',
    lead: "If something here caught your eye, reach me by email, or find me on LinkedIn. I'm looking for my next role in AI-powered process automation and low-code web development.",
    emailLabel: 'Email {email} (opens your email app)',
    linkedinLabel: 'Hernán Cifalá on LinkedIn (opens in a new tab)',
    githubLabel: 'Hernán Cifalá on GitHub (opens in a new tab)'
  },
  modal: {
    close: 'Close',
    externalLinkLabel: '{text} (opens in a new tab)'
  }
};

export default en;
