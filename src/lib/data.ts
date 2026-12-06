export const PERSONAL = {
  name: "Felipe Salazar",
  firstName: "Felipe",
  role: "IA, automatización y software para empresas",
  email: "hola@felipesalazar.cl",
  whatsapp: "https://wa.me/56949290943",
  github: "https://github.com/felipeisj",
  linkedin: "https://www.linkedin.com/in/felipe-salazar-jimenez/",
  location: "Los Ríos, Chile · Remoto",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#top" },
  { label: "Asistente IA", href: "#asistente" },
  { label: "Servicios", href: "#services" },
  { label: "Casos", href: "#clientes" },
  { label: "Sobre mí", href: "#about" },
  { label: "Contacto", href: "#contact" },
];

// Textos en translations.ts (services.items, mismo orden). Acá van imagen y color.
export const SERVICES = [
  {
    title: "Asistente de WhatsApp",
    subtitle: "Un bot con IA que atiende, califica y deriva a tus clientes.",
    href: "#asistente",
    imageSrc: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    tag: "Producto · Mensualidad",
    actionText: "Ver cómo funciona",
    color: "#4640de",
    features: [] as string[],
  },
  {
    title: "Automatización con IA",
    subtitle: "Informes, documentos y sistemas que trabajan solos.",
    href: "#contact",
    imageSrc: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    tag: "IA aplicada",
    actionText: "Contarte mi caso",
    color: "#2c27a8",
    features: [] as string[],
  },
  {
    title: "Software para tu operación",
    subtitle: "Sistemas internos y apps de terreno, incluso sin señal.",
    href: "#contact",
    imageSrc: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop",
    tag: "A medida",
    actionText: "Conversar el proyecto",
    color: "#0f766e",
    features: [] as string[],
  },
];

export const EXPERIENCE = [
  {
    period: "Ago 2024 — Presente",
    role: "Fundador & Tech Lead",
    org: "Pololitos",
    description:
      "Único desarrollador a cargo de la arquitectura, la app móvil, el backoffice y la infraestructura cloud de una plataforma de gig economy en producción en App Store y Google Play.",
  },
  {
    period: "Ene 2023 — Jul 2023",
    role: "QA Engineer & Software Developer",
    org: "Flöid",
    description:
      "Automatización de pruebas con Selenium, scripts en Python para extracción de datos, y análisis de grandes volúmenes con BigQuery para detectar anomalías en producción.",
  },
  {
    period: "Ene 2022 — Dic 2022",
    role: "Software Developer",
    org: "AltaVenta ERP",
    description:
      "Desarrollo full-stack de funcionalidades para plataformas de ecommerce: APIs en Node.js y frontends en React, con servidores UNIX/Linux administrados vía Docker.",
  },
];

type Project = {
  slug: string;
  name: string;
  featured?: boolean;
  category: string;
  period?: string;
  description: string;
  highlights?: string[];
  stack: string[];
  url?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  domain?: string;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "pololitos",
    name: "Pololitos",
    featured: true,
    category: "Producto propio · Gig economy",
    period: "2024 — Presente",
    description:
      "App de economía colaborativa que conecta clientes con técnicos independientes en tiempo real. Único desarrollador a cargo del desarrollo móvil (iOS/Android), el backend y la infraestructura en AWS.",
    highlights: [
      "Una sola cuenta con UX dual (HIRE / WORK) vía Zustand + MMKV y Expo Router",
      "Pagos con custodia (escrow) dentro de la app, integrando Transbank Webpay y Floid",
      "CI/CD con GitHub Actions + EAS Build, monitoreo con Sentry y Firebase Analytics",
    ],
    stack: ["React Native", "Node.js", "AWS", "Next.js", "MySQL"],
    playStoreUrl: "https://pololitos.cl",
    appStoreUrl: "https://pololitos.cl",
    accent: "#4640DE",
  },
  {
    slug: "sarcarnico",
    name: "Sarcárnico",
    category: "Freelance · E-commerce de Carnes",
    description:
      "Catálogo digital interactivo premium con panel de administración para actualización instantánea de stock, precios de oferta y destacado de productos.",
    stack: ["Next.js", "Supabase", "Cloudinary", "Tailwind CSS"],
    url: "https://sarcarnico.cl",
    domain: "sarcarnico.cl",
    accent: "#DC2626",
  },
  {
    slug: "licitaciones-ia",
    name: "Plataforma de Licitaciones con IA",
    category: "Freelance · SaaS con IA",
    description:
      "Sistema que analiza licitaciones públicas con IA y estructura las variables clave para la toma de decisiones, sobre una arquitectura de microservicios con NestJS.",
    stack: ["Python", "Supabase", "Claude API", "Railway"],
    accent: "#2C27A8",
  },
  {
    slug: "vilugron-propiedades",
    name: "Vilugron Propiedades",
    category: "Portal inmobiliario",
    description:
      "Sitio de corretaje con filtros de propiedades avanzados, mapas interactivos georreferenciados y animaciones fluidas con GSAP.",
    stack: ["Next.js", "GSAP", "Cloudinary"],
    url: "https://vilugronpropiedades.cl",
    domain: "vilugronpropiedades.cl",
    accent: "#C4965A",
  },
  {
    slug: "fleetcore",
    name: "FleetCore",
    category: "SaaS · Gestión de flotas",
    description:
      "Producto propio de gestión de flota para minería y construcción: GPS, mantenimiento predictivo y consumo de combustible en un solo panel corporativo.",
    stack: ["Next.js", "TypeScript"],
    url: "https://fleetcore.cl",
    domain: "fleetcore.cl",
    accent: "#D97706",
  },
  {
    slug: "metal-austral",
    name: "Metal Austral",
    category: "Construcción industrial",
    description:
      "Sitio corporativo para una empresa de construcción de galpones industriales con más de 15 años de experiencia en Chile.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    url: "https://metalaustral.cl",
    domain: "metalaustral.cl",
    accent: "#4640DE",
  },
];

export const STACK = [
  "IA / LLMs",
  "WhatsApp Cloud API",
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Python",
  "AWS",
  "Supabase",
  "Firebase",
  "PostgreSQL",
  "Docker",
];
