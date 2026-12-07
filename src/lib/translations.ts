export const translations = {
  es: {
    nav: {
      home: "Inicio",
      assistant: "Asistente IA",
      services: "Soluciones",
      clients: "Casos",
      about: "Sobre mí",
      contact: "Contacto",
      cta: "Hablemos",
    },
    hero: {
      eyebrow: "Software · Automatización · IA",
      title: "Software y automatización a medida para empresas.",
      subtitle: "Hola, soy Felipe, desarrollador full stack senior. Construyo sistemas internos, automatizaciones con IA y herramientas de atención para empresas que necesitan ordenar su operación. Hoy funcionan en constructoras, empresas de maquinaria e inmobiliarias.",
      whatsappCTA: "Hablemos por WhatsApp",
      emailCTA: "Escríbeme un correo",
      linkedinCTA: "LinkedIn",
      howCTA: "Ver soluciones",
      whatsappMessage: "¡Hola Felipe! Quiero conversar sobre un proyecto de software para mi empresa.",
    },
    assistant: {
      label: "Solución destacada · Atención por WhatsApp",
      title: "Cada consulta respondida en segundos, a cualquier hora.",
      subtitle: "Muchas ventas se pierden porque nadie contesta el WhatsApp a tiempo. El asistente atiende, entiende qué necesita el cliente y le pasa a tu equipo una solicitud lista para cotizar.",
      features: [
        {
          title: "Responde 24/7 con IA",
          description: "Contesta en el tono de tu empresa, con tus productos, precios de referencia y disponibilidad.",
        },
        {
          title: "Califica antes de derivar",
          description: "Pregunta lo necesario (qué, cuándo, dónde) para que el vendedor reciba el caso completo.",
        },
        {
          title: "Reparte entre tus vendedores",
          description: "Asigna cada cliente por turnos, te avisa y recuerda a quién le habló antes.",
        },
        {
          title: "Sabes qué anuncio vendió",
          description: "Une Google Ads y Meta con cada conversación: ves cuánto te costó cada cliente.",
        },
      ],
      note: "Implementación en 2 a 4 semanas y una mensualidad fija que incluye soporte y mejoras.",
      cta: "Quiero verlo funcionando",
      whatsappMessage: "¡Hola Felipe! Me interesa el asistente de WhatsApp con IA. ¿Me muestras cómo funciona?",
      chat: {
        header: "Arriendos del Sur",
        status: "en línea",
        customer1: "Hola, necesito una retroexcavadora para la próxima semana en Paillaco",
        bot1: "¡Hola! Claro que sí 🙌 ¿Por cuántos días la necesitas y la quieres con operador?",
        customer2: "5 días, con operador",
        bot2: "Perfecto. Tengo disponibilidad desde el lunes. Un ejecutivo te contactará en minutos con la cotización.",
        leadTitle: "Nuevo lead calificado",
        leadSource: "Origen: Google Ads",
        leadDetail: "Retroexcavadora · 5 días · con operador · Paillaco",
        leadAssigned: "Asignado a ventas",
      },
    },
    services: {
      label: "Soluciones",
      actionTextMobile: "Consultar",
      items: [
        {
          title: "Software para tu operación",
          subtitle: "Sistemas internos y apps que funcionan en terreno, incluso sin señal: flota, obras, inventario, combustible y reportes.",
          tag: "A medida",
          actionText: "Conversar el proyecto",
          features: [],
          whatsappMessage: "¡Hola Felipe! Necesito un sistema para ordenar la operación de mi empresa.",
        },
        {
          title: "Automatización con IA",
          subtitle: "Saco de tu equipo las tareas repetitivas: informes que se arman solos, documentos que se leen y clasifican, sistemas que se hablan entre sí.",
          tag: "IA aplicada",
          actionText: "Contarte mi caso",
          features: [],
          whatsappMessage: "¡Hola Felipe! Tengo un proceso que quiero automatizar con IA.",
        },
        {
          title: "Atención por WhatsApp",
          subtitle: "Un asistente con IA que responde, califica y deriva a tus clientes, con un panel para ver cada conversación.",
          tag: "Mensualidad",
          actionText: "Ver cómo funciona",
          features: [],
          whatsappMessage: "¡Hola Felipe! Me interesa el asistente de WhatsApp con IA para mi empresa.",
        },
      ],
    },
    process: {
      label: "Cómo trabajo",
      title: "De la primera conversación a algo funcionando",
      subtitle: "Trabajo directo contigo, sin intermediarios. Empiezo por lo que te hace perder plata o tiempo, no por la tecnología.",
      videoCTA: "Ver video (30 segundos)",
      videoSubtitle: '"Te explico en corto cómo trabajo."',
      videoClose: "✕ Cerrar",
      steps: [
        {
          title: "1. Diagnóstico de 30 minutos (gratis)",
          description: "Revisamos cómo llegan hoy tus clientes y dónde se pierden ventas u horas. Sales con una propuesta concreta y un precio fijo.",
        },
        {
          title: "2. Implementación en semanas, no meses",
          description: "Conecto el asistente o el sistema con tu WhatsApp, tus anuncios y tus datos. Cada semana ves el avance funcionando.",
        },
        {
          title: "3. Mensualidad con soporte y mejoras",
          description: "Me hago cargo de que siga funcionando, lo ajusto con lo que vamos aprendiendo y te muestro los resultados.",
        },
      ],
    },
    clients: {
      label: "Casos",
      title: "Software en producción, usado todos los días",
      subtitle: "Sistemas que hoy usan empresas en Chile, desde la oficina hasta faenas sin señal.",
      items: {
        "mpf-rental": {
          description: "Asistente de WhatsApp con IA que atiende y califica solicitudes de arriendo de maquinaria, con CRM y reportes de anuncios.",
          badgeText: "Asistente IA",
          highlights: ["Bot de WhatsApp 24/7", "Leads calificados", "Google y Meta Ads"],
        },
        "mpf-ingenieria": {
          description: "Reportes de obra, rendimientos y control de combustible para una constructora con faenas en el sur y el norte de Chile.",
          badgeText: "Ingeniería y obras",
          highlights: ["Control de combustible", "Reportes de terreno", "Funciona sin señal"],
        },
        fleetcore: {
          description: "Plataforma de gestión de flota y obra: mantenciones, combustible, personal y finanzas en un solo panel.",
          badgeText: "SaaS de flota",
          highlights: ["Control de flota", "Mantenciones", "Multiempresa"],
        },
        "metal-austral": {
          description: "Sitio y CRM con asistente de WhatsApp para una empresa de galpones y estructuras metálicas.",
          badgeText: "Estructuras metálicas",
          highlights: ["Captación de leads", "CRM", "Panel autoadministrable"],
        },
        lumarty: {
          description: "Plataforma e-commerce B2B con integraciones de inventario.",
          badgeText: "E-commerce y stock",
          highlights: ["Sincronización de stock", "Facturación automática", "Panel B2B"],
        },
        "vilugron-propiedades": {
          description: "Portal inmobiliario con buscador georreferenciado y captación de leads.",
          badgeText: "Inmobiliaria",
          highlights: ["Buscador en mapa", "Captación de leads", "Panel autoadministrable"],
        },
        pololitos: {
          description: "App móvil que conecta técnicos independientes con servicios del hogar en tiempo real.",
          badgeText: "App de servicios",
          highlights: ["Geolocalización", "Pagos integrados", "Chat in-app"],
        },
      },
    },
    about: {
      title: "Sobre mí",
      paragraph1: "Soy Ingeniero Civil en Informática de la Universidad Austral de Chile y desarrollador full stack senior. Hoy trabajo para una agencia de software de Estados Unidos, donde me encargo de tareas de IA, automatización e innovación para un SaaS estadounidense. En paralelo construyo y opero software para empresas chilenas, siempre partiendo de su operación real.",
      paragraph2: "Viví y trabajé un año en Australia, así que tengo inglés C1 y fluidez para trabajar con clientes internacionales. Si deseas revisar en detalle mi trayectoria técnica y laboral completa, puedes ver mi Portafolio Profesional / CV.",
      cvLinkText: "Portafolio Profesional / CV",
      paragraph3: "Además de mis proyectos para clientes, gestiono directamente las campañas de Google Ads que promocionan este sitio a través de un panel interno propio (Felipe Salazar) que se conecta de forma segura vía OAuth a la API de Google Ads para consultar métricas de rendimiento (clics, costo, conversiones) de mis propias campañas.",
    },
    contact: {
      title: "Contacto",
      text: "¿Quieres ver si esto sirve para tu empresa? Escríbeme.",
      whatsapp: "WhatsApp",
      email: "Enviar Correo",
      formTitle: "Conversemos tu proyecto",
      formSubtitle: "Cuéntame qué necesitas resolver: un sistema, un proceso que quieres automatizar o algo que ya tienes y hay que mejorar. Te respondo en menos de 24 horas.",
      whatsappCTA: "Hablemos por WhatsApp",
      emailCTA: "Enviar correo electrónico",
      fieldName: "Nombre completo *",
      fieldEmail: "Correo electrónico *",
      fieldPhone: "WhatsApp (Opcional)",
      fieldBudget: "¿Qué te interesa?",
      budgetOption1: "Software a medida",
      budgetOption2: "Automatizar un proceso con IA",
      budgetOption3: "Atención por WhatsApp con IA",
      budgetOption4: "Soporte y mejoras de un sistema que ya tengo",
      fieldMessage: "Cuéntame de tu empresa *",
      placeholderName: "Ej. Juan Pérez",
      placeholderEmail: "juan@empresa.com",
      placeholderPhone: "Ej. +569 1234 5678",
      placeholderMessage: "Ej: llevamos el control de combustible y mantenciones en planillas Excel y queremos tenerlo en un sistema que usen los operadores en terreno.",
      submitButton: "Enviar",
      submittingButton: "Enviando...",
      successMessage: "¡Mensaje recibido! Te contactaré en breve para coordinar.",
      errorMessage: "Ocurrió un error. Por favor inténtalo de nuevo o háblame por WhatsApp.",
    },
    footer: {
      location: "Los Ríos, Chile · Remoto",
    },
  },
  en: {
    nav: {
      home: "Home",
      assistant: "AI Assistant",
      services: "Solutions",
      clients: "Work",
      about: "About me",
      contact: "Contact",
      cta: "Let's talk",
    },
    hero: {
      eyebrow: "Software · Automation · AI",
      title: "Custom software and automation for businesses.",
      subtitle: "Hi, I'm Felipe, a senior full stack developer. I build internal systems, AI automations and customer service tools for companies that need to get their operations in order. They run today at construction, heavy machinery and real estate companies.",
      whatsappCTA: "Chat on WhatsApp",
      emailCTA: "Send me an email",
      linkedinCTA: "LinkedIn",
      howCTA: "See solutions",
      whatsappMessage: "Hi Felipe! I'd like to talk about a software project for my company.",
    },
    assistant: {
      label: "Featured solution · WhatsApp customer service",
      title: "Every inquiry answered in seconds, at any hour.",
      subtitle: "Many sales are lost because nobody answers WhatsApp in time. The assistant replies, understands what the customer needs and hands your team a request that is ready to quote.",
      features: [
        {
          title: "Replies 24/7 with AI",
          description: "Answers in your company's voice, with your products, reference prices and availability.",
        },
        {
          title: "Qualifies before handing off",
          description: "Asks what matters (what, when, where) so your sales rep gets the full picture.",
        },
        {
          title: "Routes to your sales team",
          description: "Assigns each customer in turn, notifies you and remembers who they spoke with before.",
        },
        {
          title: "Know which ad sold",
          description: "Links Google Ads and Meta to every conversation, so you see what each customer cost.",
        },
      ],
      note: "Set up in 2 to 4 weeks, then a fixed monthly fee that includes support and improvements.",
      cta: "I want to see it working",
      whatsappMessage: "Hi Felipe! I'm interested in the AI WhatsApp assistant. Can you show me how it works?",
      chat: {
        header: "Arriendos del Sur",
        status: "online",
        customer1: "Hi, I need a backhoe next week in Paillaco",
        bot1: "Hi! Sure 🙌 How many days do you need it, and do you want it with an operator?",
        customer2: "5 days, with operator",
        bot2: "Great. It's available from Monday. A sales rep will contact you in a few minutes with the quote.",
        leadTitle: "New qualified lead",
        leadSource: "Source: Google Ads",
        leadDetail: "Backhoe · 5 days · with operator · Paillaco",
        leadAssigned: "Assigned to sales",
      },
    },
    services: {
      label: "Solutions",
      actionTextMobile: "Ask",
      items: [
        {
          title: "Operations Software",
          subtitle: "Internal systems and field apps that work even without signal: fleet, job sites, inventory, fuel and reports.",
          tag: "Custom",
          actionText: "Discuss the project",
          features: [],
          whatsappMessage: "Hi Felipe! I need a system to organize my company's operations.",
        },
        {
          title: "AI Automation",
          subtitle: "I take repetitive work off your team: reports that build themselves, documents read and sorted automatically, systems that talk to each other.",
          tag: "Applied AI",
          actionText: "Tell you my case",
          features: [],
          whatsappMessage: "Hi Felipe! I have a process I'd like to automate with AI.",
        },
        {
          title: "WhatsApp Customer Service",
          subtitle: "An AI assistant that answers, qualifies and routes your customers, with a dashboard to see every conversation.",
          tag: "Monthly",
          actionText: "See how it works",
          features: [],
          whatsappMessage: "Hi Felipe! I'm interested in the AI WhatsApp assistant for my company.",
        },
      ],
    },
    process: {
      label: "How I work",
      title: "From the first call to something that works",
      subtitle: "You work directly with me, no middlemen. I start with what is costing you money or time, not with the technology.",
      videoCTA: "Watch video (30 seconds)",
      videoSubtitle: '"A short explanation of how I work."',
      videoClose: "✕ Close",
      steps: [
        {
          title: "1. 30-minute diagnosis (free)",
          description: "We look at how your customers reach you today and where sales or hours are lost. You get a concrete proposal with a fixed price.",
        },
        {
          title: "2. Live in weeks, not months",
          description: "I connect the assistant or system to your WhatsApp, your ads and your data. Every week you see working progress.",
        },
        {
          title: "3. Monthly plan with support and improvements",
          description: "I keep it running, tune it with what we learn and show you the results.",
        },
      ],
    },
    clients: {
      label: "Work",
      title: "Software in production, used every day",
      subtitle: "Systems that companies in Chile use today, from the office to remote job sites with no signal.",
      items: {
        "mpf-rental": {
          description: "AI WhatsApp assistant that answers and qualifies heavy machinery rental requests, with a CRM and ad reporting.",
          badgeText: "AI Assistant",
          highlights: ["24/7 WhatsApp bot", "Qualified leads", "Google & Meta Ads"],
        },
        "mpf-ingenieria": {
          description: "Job site reports, productivity and fuel control for a construction company working across southern and northern Chile.",
          badgeText: "Engineering & Construction",
          highlights: ["Fuel control", "Field reports", "Works offline"],
        },
        fleetcore: {
          description: "Fleet and job site management platform: maintenance, fuel, staff and finance in one dashboard.",
          badgeText: "Fleet SaaS",
          highlights: ["Fleet control", "Maintenance", "Multi-company"],
        },
        "metal-austral": {
          description: "Website and CRM with a WhatsApp assistant for an industrial buildings and steel structures company.",
          badgeText: "Steel Structures",
          highlights: ["Lead capture", "CRM", "Self-managed panel"],
        },
        lumarty: {
          description: "B2B e-commerce platform with inventory integrations.",
          badgeText: "E-commerce & Stock",
          highlights: ["Stock sync", "Automated invoicing", "B2B panel"],
        },
        "vilugron-propiedades": {
          description: "Real estate portal with a map-based search and lead capture.",
          badgeText: "Real Estate",
          highlights: ["Map search", "Lead capture", "Self-managed panel"],
        },
        pololitos: {
          description: "Mobile app connecting independent technicians with home services in real time.",
          badgeText: "Services App",
          highlights: ["Geolocation", "Integrated payments", "In-app chat"],
        },
      },
    },
    about: {
      title: "About me",
      paragraph1: "I'm a Computer Engineer from Universidad Austral de Chile and a senior full stack developer. I currently work for a US software agency, where I handle AI, automation and innovation work for a US SaaS product. Alongside that, I build and run software for Chilean companies, always starting from their real operations.",
      paragraph2: "I lived and worked in Australia for a year, so I have C1 level English and absolute fluency to work with international clients. If you would like to review my full technical and work history in detail, you can check my Professional Portfolio / CV.",
      cvLinkText: "Professional Portfolio / CV",
      paragraph3: "In addition to client projects, I directly manage the Google Ads campaigns promoting this site through my own internal dashboard (Felipe Salazar), which securely connects via OAuth to the Google Ads API to query performance metrics (clicks, cost, conversions) for my campaigns.",
    },
    contact: {
      title: "Contact",
      text: "Want to see if this fits your company? Write to me.",
      whatsapp: "WhatsApp",
      email: "Send Email",
      formTitle: "Let's talk about your project",
      formSubtitle: "Tell me what you need to solve: a system, a process to automate or something you already have that needs improving. I reply within 24 hours.",
      whatsappCTA: "Chat on WhatsApp",
      emailCTA: "Send an email",
      fieldName: "Full name *",
      fieldEmail: "Email address *",
      fieldPhone: "WhatsApp (Optional)",
      fieldBudget: "What are you interested in?",
      budgetOption1: "Custom software",
      budgetOption2: "Automate a process with AI",
      budgetOption3: "AI WhatsApp customer service",
      budgetOption4: "Support and improvements for an existing system",
      fieldMessage: "Tell me about your company *",
      placeholderName: "e.g. John Doe",
      placeholderEmail: "john@company.com",
      placeholderPhone: "e.g. +1 555 123 4567",
      placeholderMessage: "e.g. we track fuel and maintenance in Excel and want a system our operators can use in the field.",
      submitButton: "Send",
      submittingButton: "Sending...",
      successMessage: "Message received! I'll get back to you shortly.",
      errorMessage: "An error occurred. Please try again or chat with me on WhatsApp.",
    },
    footer: {
      location: "Los Ríos, Chile · Remote",
    },
  },
};

export type TranslationKey =
  | "nav.home" | "nav.assistant" | "nav.services" | "nav.clients" | "nav.about" | "nav.contact" | "nav.cta"
  | "hero.eyebrow" | "hero.title" | "hero.subtitle" | "hero.whatsappCTA" | "hero.emailCTA" | "hero.linkedinCTA" | "hero.howCTA" | "hero.whatsappMessage"
  | "assistant.label" | "assistant.title" | "assistant.subtitle" | "assistant.features" | "assistant.note" | "assistant.cta" | "assistant.whatsappMessage"
  | "assistant.chat.header" | "assistant.chat.status" | "assistant.chat.customer1" | "assistant.chat.bot1" | "assistant.chat.customer2" | "assistant.chat.bot2"
  | "assistant.chat.leadTitle" | "assistant.chat.leadSource" | "assistant.chat.leadDetail" | "assistant.chat.leadAssigned"
  | "services.label" | "services.actionTextMobile" | "services.items"
  | "process.label" | "process.title" | "process.subtitle" | "process.videoCTA" | "process.videoSubtitle" | "process.videoClose" | "process.steps"
  | "clients.label" | "clients.title" | "clients.subtitle"
  | "about.title" | "about.paragraph1" | "about.paragraph2" | "about.cvLinkText" | "about.paragraph3"
  | "contact.title" | "contact.text" | "contact.whatsapp" | "contact.email"
  | "contact.formTitle" | "contact.formSubtitle" | "contact.whatsappCTA" | "contact.emailCTA"
  | "contact.fieldName" | "contact.fieldEmail" | "contact.fieldPhone" | "contact.fieldBudget" | "contact.fieldMessage"
  | "contact.budgetOption1" | "contact.budgetOption2" | "contact.budgetOption3" | "contact.budgetOption4"
  | "contact.placeholderName" | "contact.placeholderEmail" | "contact.placeholderPhone" | "contact.placeholderMessage"
  | "contact.submitButton" | "contact.submittingButton" | "contact.successMessage" | "contact.errorMessage"
  | "footer.location";
