export type Lang = 'es' | 'en';

// Bio lines use {key} placeholders that Intro.astro renders as inline chips
// (see the `chips` map there): {nelyvo}, {keando}, {cargaya}, {terna}.
export const translations = {
  es: {
    meta: {
      title: 'Neftali Hernández | Full Stack Developer',
      description: 'Full Stack Developer. Construyo Nelyvo, una app de cobranza para academias y escuelas en México. React, Next.js, TypeScript, Node.js y Go.',
    },
    theme: {
      ariaLabel: 'Cambiar tema',
    },
    lang: {
      ariaLabel: 'Switch to English',
      label: 'EN',
      switchTo: '/en/',
    },
    intro: {
      role: 'Full Stack Developer',
      bio: [
        'Hola, soy Neftali. Construyo productos completos, del backend a la interfaz. Hoy estoy construyendo {nelyvo}, una app de cobranza para academias y escuelas en México.',
        'Antes hice agentes con IA en {keando}, pagos para fintech en {cargaya} y e-commerce en {terna}.',
      ],
    },
    now: {
      title: 'Ahora',
      name: 'Nelyvo',
      tagline: 'Cobranza para academias y escuelas',
      years: '2026 – hoy',
      summary: 'Ves quién debe y le cobras en un clic, por WhatsApp o con CoDi. API en Go y panel en TanStack, construido de punta a punta por\u00a0mí\u00a0(y\u00a0Claude).',
      description: 'App de cobranza para academias, clubes deportivos y escuelas en México. Responde una pregunta: ¿quién me debe?',
      tags: ['Go', 'PostgreSQL', 'TanStack', 'Fly.io', 'Cloudflare', 'CoDi'],
      url: 'https://nelyvo.app',
      imageAlt: 'Landing de Nelyvo: Cobra tus mensualidades con CoDi',
    },
    experience: {
      title: 'Experiencia',
      jobs: [
        {
          company: 'Keando',
          summary: 'Agentes con IA (LLMs, MCPs y RAG)',
          years: '2023 – 2025',
          role: 'Full Stack Developer · Jul 2023 – Nov 2025',
          points: [
            'Construí agentes conversacionales con LLMs (GPT-4, Claude) y RAG para más de 10 clientes, reduciendo el tiempo medio de primera respuesta en un 65%.',
            'Entregué más de 15 aplicaciones web a medida para retail, salud y logística, con bases de datos en producción de más de 5,000 usuarios activos.',
          ],
        },
        {
          company: 'CargaYa',
          summary: 'Pagos para una fintech en Colombia',
          years: '2022 – 2023',
          role: 'Full Stack Developer · Nov 2022 – Jul 2023',
          points: [
            'Implementé pagos digitales (PSE, Bancolombia y billeteras) para una fintech de transporte con más de 200 transportadores activos, con un 99.5% de transacciones exitosas.',
            'Construí dashboards con informes generados con IA que redujeron el tiempo de reporte de 2 horas a 5 minutos.',
          ],
        },
        {
          company: 'Terna Labs',
          summary: 'E-commerce y punto de venta',
          years: '2020 – 2022',
          role: 'Full Stack Developer & Freelance · Feb 2020 – Oct 2022',
          points: [
            'Desarrollé tiendas de e-commerce desde cero, con pagos con Stripe y una conversión promedio del 2.8%.',
            'Construí un sistema de punto de venta (POS) con control de inventario que redujo las discrepancias de stock en un 75%.',
          ],
        },
      ],
    },
    experiments: {
      title: 'Experimentos',
      code: 'Ver código',
      items: [
        {
          title: 'PageKeys',
          summary: 'Atajos de teclado para cualquier sitio',
          stack: 'Chrome',
          description: 'Extensión de Chrome (Manifest V3) para crear atajos de teclado en cualquier sitio web: señalas el botón con el mouse, eliges la tecla y listo, sin escribir código ni selectores CSS. Genera selectores robustos que siguen funcionando aunque el sitio cambie su diseño, y soporta secuencias de teclas estilo Gmail como "g i".',
          tags: ['JavaScript', 'Chrome Extension', 'Manifest V3', 'chrome.storage API'],
          githubUrl: 'https://github.com/NNeshz/pagekeys',
        },
        {
          title: 'know-cli',
          summary: 'RAG desde la terminal',
          stack: 'Python',
          description: 'CLI en Python que indexa una carpeta de documentos y responde preguntas en lenguaje natural citando sus fuentes. Tiene dos modos de búsqueda con la misma interfaz, léxico (TF-IDF, sin API) y semántico (embeddings de Gemini), y se niega a inventar cuando la respuesta no está en los documentos.',
          tags: ['Python', 'RAG', 'Typer', 'Gemini', 'Embeddings', 'NumPy'],
          githubUrl: 'https://github.com/NNeshz/know-cli',
        },
      ],
    },
    contact: {
      title: 'Saluda',
    },
  },
  en: {
    meta: {
      title: 'Neftali Hernández | Full Stack Developer',
      description: 'Full Stack Developer. I build Nelyvo, a payment collection app for academies and schools in Mexico. React, Next.js, TypeScript, Node.js, and Go.',
    },
    theme: {
      ariaLabel: 'Toggle theme',
    },
    lang: {
      ariaLabel: 'Cambiar a Español',
      label: 'ES',
      switchTo: '/',
    },
    intro: {
      role: 'Full Stack Developer',
      bio: [
        "Hi, I'm Neftali. I build complete products, from the backend to the interface. Right now I'm building {nelyvo}, payment collection for academies and schools in Mexico.",
        'Before that I built AI agents at {keando}, fintech payments at {cargaya} and e-commerce at {terna}.',
      ],
    },
    now: {
      title: 'Now',
      name: 'Nelyvo',
      tagline: 'Payment collection for academies and schools',
      years: '2026 – now',
      summary: 'See who owes and collect in one click, by WhatsApp or CoDi. Go API, TanStack dashboard, built end to end by\u00a0me\u00a0(and\u00a0Claude).',
      description: 'Payment collection app for academies, sports clubs, and schools in Mexico. It answers one question: who owes me?',
      tags: ['Go', 'PostgreSQL', 'TanStack', 'Fly.io', 'Cloudflare', 'CoDi'],
      url: 'https://nelyvo.app',
      imageAlt: 'Nelyvo landing page: Collect monthly fees with CoDi',
    },
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'Keando',
          summary: 'AI agents with LLMs, MCPs, and RAG',
          years: '2023 – 2025',
          role: 'Full Stack Developer · Jul 2023 – Nov 2025',
          points: [
            'Built LLM-powered conversational agents (GPT-4, Claude) with RAG for 10+ clients, reducing average first-response time by 65%.',
            'Delivered 15+ custom web applications across retail, healthcare, and logistics, with production databases serving 5,000+ active users.',
          ],
        },
        {
          company: 'CargaYa',
          summary: 'Fintech payments in Colombia',
          years: '2022 – 2023',
          role: 'Full Stack Developer · Nov 2022 – Jul 2023',
          points: [
            'Implemented digital payments (PSE, Bancolombia, and wallets) for a cargo transport fintech with 200+ active transporters, at a 99.5% transaction success rate.',
            'Built dashboards with AI-generated reports that cut reporting time from 2 hours to 5 minutes.',
          ],
        },
        {
          company: 'Terna Labs',
          summary: 'E-commerce and point of sale',
          years: '2020 – 2022',
          role: 'Full Stack Developer & Freelance · Feb 2020 – Oct 2022',
          points: [
            'Built e-commerce stores from scratch, with Stripe payments and an average 2.8% conversion rate.',
            'Built a point-of-sale (POS) system with inventory control that reduced stock discrepancies by 75%.',
          ],
        },
      ],
    },
    experiments: {
      title: 'Experiments',
      code: 'View code',
      items: [
        {
          title: 'PageKeys',
          summary: 'Keyboard shortcuts for any site',
          stack: 'Chrome',
          description: 'Chrome extension (Manifest V3) to create keyboard shortcuts on any website: point at a button with the mouse, pick a key, and you\'re done, no code or CSS selectors required. It generates robust selectors that keep working when the site changes its layout, and supports Gmail-style key sequences like "g i".',
          tags: ['JavaScript', 'Chrome Extension', 'Manifest V3', 'chrome.storage API'],
          githubUrl: 'https://github.com/NNeshz/pagekeys',
        },
        {
          title: 'know-cli',
          summary: 'RAG from the terminal',
          stack: 'Python',
          description: "Python CLI that indexes a folder of documents and answers natural-language questions while citing its sources. It has two retrieval modes behind the same interface, lexical (TF-IDF, no API) and semantic (Gemini embeddings), and it refuses to make things up when the answer isn't in the documents.",
          tags: ['Python', 'RAG', 'Typer', 'Gemini', 'Embeddings', 'NumPy'],
          githubUrl: 'https://github.com/NNeshz/know-cli',
        },
      ],
    },
    contact: {
      title: 'Say hi',
    },
  },
} as const;
