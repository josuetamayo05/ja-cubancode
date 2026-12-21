import {
  Bot,
  LayoutDashboard,
  Monitor,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { SiteData } from "./siteData.types";

/**
 * Todo el contenido del sitio vive aquí.
 * Para añadir un proyecto, copia uno de la lista `projects` y cambia los datos.
 * Las imágenes van en /public/projects y se referencian como "/projects/archivo.jpg".
 */
export const siteData: SiteData = {
  person: {
    name: "Josué Tamayo",
    role: "Desarrollador Full Stack",
    location: "Cuba · remoto o presencial",
    availability: "Disponible para proyectos freelance y empleo",
    photo: { src: "/foto/josue-tamayo.jpg", alt: "Retrato de Josué Tamayo" },
    email: "jacubancode@gmail.com",
    // linkedin: "https://www.linkedin.com/in/...",
    cvUrl: "/cv/josue-tamayo-cv.pdf",
    cvUrlEn: "/cv/josue-tamayo-cv-en.pdf",
  },

  brand: {
    name: "JA CubanCode",
    siteUrl: "https://jacubancode.com",
    whatsappNumber: "5350121476",
    whatsappDisplay: "+53 5012 1476",
    instagram: "https://www.instagram.com/jacubancode",
    facebook: "https://www.facebook.com/share/1GbdQ6hftM/",
    github: "https://github.com/josuetamayo05",
  },

  hero: {
    eyebrow: "Disponible para proyectos y empleo",
    headline: "Software full stack, automatizaciones e IA para negocios reales.",
    intro:
      "Soy Josué Tamayo, desarrollador full stack. Diseño y construyo productos completos: aplicaciones con sincronización offline, APIs, bots de Telegram, agentes con IA y algoritmos de planificación, con pruebas automáticas y en producción.",
    stats: [
      { value: "3+", label: "años desarrollando" },
      { value: "10+", label: "proyectos construidos" },
      { value: "4", label: "plataformas: web, Android, escritorio, bots" },
    ],
  },

  about: {
    paragraphs: [
      "Soy desarrollador de software y estudiante de Ciencias de la Computación en la Universidad de La Habana. Desde 2023 trabajo como freelance bajo la marca JA CubanCode, creando productos reales para negocios: sistemas de gestión, automatizaciones, bots, sitios con panel de administración y aplicaciones a medida.",
      "Me gusta el trabajo completo: entender cómo funciona el negocio, modelar los datos, diseñar la arquitectura y llevarlo a producción con pruebas. Trabajo con React y TypeScript en el frontend; Python (FastAPI), PostgreSQL y Supabase en el backend; y empaqueto para Android y escritorio con Capacitor, Tauri y Flutter.",
      "Ahora mismo estoy llevando VendeFlex a un SaaS multiempresa con un bot de Telegram que hace de recepcionista, cobrador y asistente, y un agente con IA que consulta los datos del negocio respetando permisos. En paralelo construyo PlanFlex, que combina un modelo de lenguaje con un planificador determinista. Para Marianne Houses desarrollé un bot que convierte fotos y un texto enviados por Telegram en una propiedad publicada en la web.",
    ],
    facts: [
      { label: "Ubicación", value: "Cuba · remoto o presencial" },
      { label: "Formación", value: "Ciencias de la Computación (en curso)" },
      { label: "Experiencia", value: "3+ años · freelance" },
      { label: "Busco", value: "Proyectos y empleo full stack" },
    ],
  },

  skills: [
    {
      title: "Frontend",
      items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "Zustand", "React Router", "Vite", "PWA"],
    },
    {
      title: "Backend y datos",
      items: ["Python", "FastAPI", "Node.js", "PostgreSQL", "Supabase (RLS)", "SQLAlchemy", "SQLite", "Firebase", "APIs REST"],
    },
    {
      title: "Móvil y escritorio",
      items: ["Capacitor (Android)", "Tauri", "PWA offline", "Flutter", "Python + Flet", "Tkinter"],
    },
    {
      title: "IA y automatización",
      items: ["Bots de Telegram", "Agentes con IA (Claude)", "Webhooks", "Supabase Edge Functions", "pg_cron", "Salidas JSON validadas", "Reportes automáticos en PDF"],
    },
    {
      title: "Calidad y herramientas",
      items: ["pytest", "Vitest", "Pruebas de propiedades", "PGlite", "Alembic", "Git", "Vercel", "C#"],
    },
  ],

  projects: [
    {
      slug: "vendeflex",
      title: "VendeFlex",
      kind: "SaaS multiempresa · PWA, Android y escritorio",
      category: "software",
      year: "2026",
      status: "En evolución",
      featured: true,
      summary:
        "Plataforma de gestión para pequeños negocios (tiendas, importadores, restaurantes, salones): punto de venta, inventario, contabilidad, nómina y un bot de Telegram con IA que automatiza el trabajo diario. Funciona sin conexión y se sincroniza entre equipos.",
      logo: { src: "/projects/vendeflex-logo.svg", alt: "Logo de VendeFlex" },
      tech: ["React", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Telegram API", "Claude API", "Dexie", "Capacitor", "Tauri"],
      cover: {
        src: "/projects/vendeflex-dashboard.jpg",
        alt: "Dashboard de VendeFlex con caja, patrimonio, ganancia del día y stock",
      },
      gallery: [
        {
          src: "/projects/vendeflex-onboarding.jpg",
          alt: "Pantalla de bienvenida de VendeFlex, paso 1 de 7",
        },
      ],
      liveUrl: "https://vendeflexapp.vercel.app",
      caseStudy: {
        context:
          "Muchos vendedores llevan su negocio de importación en hojas de Excel: compras en varias monedas, envíos que hay que repartir entre productos, ventas fiadas y un margen real que casi nadie conoce con exactitud.",
        solution:
          "VendeFlex empezó convirtiendo ese Excel en una app y hoy es una plataforma con un núcleo común (empresas, permisos, inventario por movimientos, contabilidad de partida doble y sincronización offline) y módulos que se activan según el tipo de negocio. Encima corre un bot de Telegram que trabaja como un empleado más: avisa, cobra, agenda y resume el día.",
        highlights: [
          "Bot de Telegram sobre webhooks y Edge Functions: resumen diario, cobro de fiados, recordatorios de citas con confirmación y bandeja de salida con reintentos",
          "Agente con IA (Claude) que responde preguntas en texto libre sobre ventas, caja y stock, solo lectura y con los mismos permisos del servidor",
          "Sincronización offline entre dispositivos con inventario por movimientos: dos cajas vendiendo sin conexión se suman, no se pisan",
          "Seguridad en la base de datos: Row Level Security por empresa y puesto, auditoría de cambios de permisos con aviso por Telegram",
          "Pruebas automáticas en tres niveles, incluido el SQL real en Postgres embebido (PGlite) y pruebas de propiedades con miles de operaciones al azar",
          "Multimoneda (USD, CUP, MLC) con tasa automática, contabilidad de partida doble y nómina",
          "Una sola base de código publicada como PWA, app de Android (Capacitor) y de escritorio (Tauri)",
        ],
        role: "Producto completo: idea, arquitectura, modelo de datos, backend, bot, integración de IA e interfaz.",
        next: "Planes de suscripción conectados a los módulos de cada empresa y canal de WhatsApp para el bot (ya preparado con webhook firmado).",
      },
    },
    {
      slug: "planflex",
      title: "PlanFlex",
      featured: true,
      kind: "App web con IA · Full stack",
      category: "software",
      year: "2026",
      status: "En desarrollo",
      summary:
        "Planificador que convierte lo que escribes en lenguaje natural (\u201cquiero leer 1 hora por la mañana\u201d) en un horario por bloques sin choques, ordenado por prioridad.",
      tech: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "pytest", "React", "TypeScript", "Tailwind CSS", "Vitest", "LLM"],
      cover: {
        src: "/projects/planflex.jpg",
        alt: "PlanFlex en iPhone: horario de hoy por bloques, resumen de la semana y planificación con IA (en desarrollo)",
      },
      gallery: [
        {
          src: "/projects/planflex-planificar.jpg",
          alt: "PlanFlex en iPhone: pantalla de bienvenida y pantalla Planificar con tareas y eventos fijos",
        },
      ],
      caseStudy: {
        context:
          "Organizar la semana en un calendario es tedioso: hay que decidir a mano a qué hora va cada cosa, encajarla alrededor de clases o trabajo y rehacerlo todo cuando algo cambia.",
        solution:
          "El usuario escribe sus planes como hablaría. Un modelo de lenguaje solo interpreta el texto y lo traduce a tareas en JSON validado; el usuario las confirma o corrige antes de guardar nada. Después, un planificador determinista (sin IA) coloca los bloques respetando eventos fijos, prioridades y franjas preferidas, y explica lo que no cupo.",
        highlights: [
          "Separación IA / lógica: el horario es reproducible y se prueba con pytest sin red",
          "Planificador voraz que compara dos estrategias y nunca sacrifica una tarea más prioritaria",
          "API REST con FastAPI y Pydantic: esquemas Create/Update/Read y protección contra asignación masiva",
          "Base de datos con SQLAlchemy y migraciones Alembic, con restricciones también en la BD",
          "Frontend React + TypeScript estricto, con tests de Vitest y Testing Library",
          "Registro de decisiones técnicas documentado en el repositorio",
        ],
        role: "Producto completo: arquitectura, backend, planificador, integración con IA y frontend.",
        next: "Integración del modelo de lenguaje, interfaz móvil final y autenticación con JWT.",
      },
    },
    {
      slug: "smart-event-planner",
      title: "Smart Event Planner",
      client: "Planificador de Eventos",
      kind: "App de escritorio",
      category: "software",
      summary:
        "Planificador de eventos y recursos para un entorno hospitalario: calendario, validación de restricciones entre recursos y acceso por usuario.",
      tech: ["Python", "Flet"],
      // repoUrl: "https://github.com/josuetamayo05/Smart-Event-Planner",
      cover: {
        src: "/projects/smart-planner.jpg",
        alt: "Dashboard del planificador hospitalario con total de eventos, recursos y próximos eventos",
      },
      caseStudy: {
        context:
          "En un hospital, cada cirugía o prueba depende de que coincidan sala, equipo y personal. Planificarlo a mano lleva a horarios superpuestos, recursos asignados dos veces y procedimientos programados sin el personal necesario.",
        solution:
          "Una aplicación de escritorio que reúne eventos, recursos y calendario. Un motor de reglas valida cada evento: comprueba la capacidad y los turnos de los recursos, exige el personal que necesita cada sala e impide combinaciones incompatibles. Si hay un conflicto, explica el motivo.",
        highlights: [
          "Detección de solapamientos según las unidades disponibles de cada recurso",
          "Requisitos por sala: un quirófano exige cirujano, anestesiólogo y dos enfermeras",
          "Incompatibilidades clínicas, como tomógrafo y radioterapia a la vez",
          "Disponibilidad semanal y bloqueos por recurso",
          "Búsqueda automática de los próximos huecos que cumplen todas las reglas",
          "Calendario diario con franjas seleccionables y búsqueda global",
          "Inicio de sesión local con contraseñas protegidas con hash (PBKDF2)",
        ],
        role: "Diseño de la interfaz, modelo de datos, motor de validación y desarrollo completo.",
      },
    },
    {
      slug: "marianne-houses",
      title: "Marianne Houses",
      client: "Inmobiliaria · La Habana",
      kind: "Web inmobiliaria · Automatización",
      category: "web",
      summary:
        "Web inmobiliaria en producción para una agencia de La Habana, con un bot de Telegram que usa IA para convertir fotos y un texto en una propiedad publicada, con aprobación humana antes de salir a la web.",
      tech: ["React", "TypeScript", "Node.js", "Telegram API", "Claude", "GitHub Actions", "Redis", "Vercel", "Cloudinary API", "Firebase", "Python"],
      cover: {
        src: "/projects/marianne-houses.jpg",
        alt: "Portada de Marianne Houses: Exclusividad y elegancia en La Habana",
      },
      liveUrl: "https://mariannehouses.com",
      repoUrl: "https://github.com/josuetamayo05/Real-Estate-Project",
      caseStudy: {
        context:
          "La inmobiliaria necesitaba un catálogo propio, con una imagen a la altura de sus propiedades, que su equipo pudiera actualizar sin depender de un programador.",
        solution:
          "Diseñé una web de estética premium y un panel de administración con acceso protegido para crear y editar propiedades. Las imágenes se sirven optimizadas desde Cloudinary y cada propiedad tiene su propia página, lista para compartir y posicionar en buscadores. Para publicar sin tocar código desarrollé un bot de Telegram: un webhook serverless en Vercel guarda las fotos y el texto en Redis, GitHub Actions ejecuta a Claude para extraer los datos y, tras la confirmación, sube las fotos a Cloudinary, compila y despliega.",
        highlights: [
          "Catálogo con filtros por zona y tipo de operación (venta o renta)",
          "Ficha de propiedad con galería y contacto directo por WhatsApp",
          "Panel de administración con inicio de sesión (Firebase)",
          "Script que importa las fotos recibidas por WhatsApp, las ordena y las reduce antes de subirlas",
          "Carga masiva a la API de Cloudinary con Python",
          "Bot de Telegram que convierte fotos y un texto en una propiedad publicada, con un resumen para aprobar o cancelar antes de salir a la web",
          "Validación contra datos inventados: precio, zona, habitaciones, baños, garaje y metros se descartan si la cita que los respalda no está en el texto original",
          "Privilegios mínimos: el modelo corre sin herramientas ni acceso a las demás claves, y el webhook exige un secreto y atiende a un solo usuario",
          "Tolerancia a fallos: sin mensajes duplicados ni publicaciones dobles, con aviso y opción de reintentar",
          "Imágenes adaptadas a cada dispositivo: una portada pasó de 153 KB a 62 KB",
          "SEO técnico: metadatos por página, robots.txt y sitemap regenerado en cada build",
        ],
        role: "Diseño, desarrollo, panel de administración, automatizaciones y despliegue.",
        next: "Abrir el bot a la clienta para que publique desde su propio teléfono; hoy atiende a un solo usuario autorizado.",
      },
    },
    {
      slug: "agenda-citas",
      title: "Agenda de citas",
      kind: "App móvil",
      category: "app",
      summary:
        "App para profesionales que trabajan con citas: agenda diaria, tipos de servicio, horario laboral y bloqueos recurrentes, con detección de solapamientos.",
      tech: ["Flutter", "Dart", "Riverpod", "Supabase"],
      repoUrl: "https://github.com/josuetamayo05/Flutter-App",
    },
    {
      slug: "bot-trading",
      title: "Bot de alertas de mercado",
      kind: "Automatización",
      category: "software",
      summary:
        "Descarga automática de datos de EUR/USD desde MetaTrader 5, análisis por sesiones, alertas en Telegram y un reporte diario en PDF con gráficas.",
      tech: ["Python", "MetaTrader 5", "SQLite", "Telegram API"],
      repoUrl: "https://github.com/josuetamayo05/Bot-MetaTrader-5",
    },
    {
      slug: "instinct-simulator",
      title: "Instinct Simulator",
      client: "Proyecto universitario · Ciencias de la Computación",
      kind: "Compilador e intérprete",
      category: "software",
      summary:
        "Lenguaje de programación propio, con lexer, parser e intérprete escritos desde cero, para programar el comportamiento de criaturas en un mundo simulado.",
      tech: ["Python", "Lexer", "Parser", "AST", "Tkinter", "unittest"],
      cover: {
        src: "/projects/instinct-simulator.jpg",
        alt: "Instinct Simulator en ejecución: mapa con criaturas y registro de eventos",
      },
      repoUrl: "https://github.com/josuetamayo05/INSTINCT-SIMULATOR",
      caseStudy: {
        context:
          "El proyecto pedía diseñar un lenguaje con el que cada especie define su \u201cinstinto\u201d (moverse, atacar, comer, reproducirse) según lo que percibe, y un simulador que ejecute a todas las criaturas turno a turno.",
        solution:
          "Implementé el pipeline completo de un lenguaje: análisis léxico, análisis sintáctico hacia un árbol de sintaxis (AST), validación en tiempo de carga e intérprete. El mundo se simula por ticks con semilla fija, así cada partida es reproducible, y una interfaz en Tkinter permite preparar el mapa y ver la ejecución en vivo.",
        highlights: [
          "Lexer, parser con AST e intérprete propios, sin librerías de parsing",
          "Errores de compilación con número de línea: etiquetas inexistentes, aridad incorrecta, asignar a una percepción",
          "Errores de ejecución aislados: matan a la criatura y quedan en el registro sin detener la simulación",
          "Percepciones, acciones y funciones del lenguaje conectadas al estado del mundo",
          "Simulación determinista con semilla: reiniciar repite la partida idéntica",
          "60 tests con unittest sobre lexer, parser y simulación",
        ],
        role: "Diseño del lenguaje, compilador, intérprete, simulación e interfaz.",
      },
    },
  ],

  services: [
    {
      slug: "web",
      title: "Webs y tiendas online",
      desc: "Webs corporativas, landing pages, catálogos y tiendas con pedidos por WhatsApp o pago en línea.",
      icon: Monitor,
      details: {
        subtitle:
          "Una web que carga rápido, explica tu oferta en segundos y convierte visitas en mensajes o ventas.",
        features: [
          "Landing pages y webs corporativas",
          "Catálogos y tiendas online con carrito",
          "Pedidos por WhatsApp, formulario o pago en línea",
          "Panel para gestionar productos, propiedades o contenido",
          "Diseño mobile‑first, rendimiento y accesibilidad",
          "SEO técnico: metadatos, sitemap e indexación",
        ],
        deliverables: [
          "Diseño de la interfaz adaptado a tu marca",
          "Desarrollo completo y publicación con dominio",
          "Guía para actualizar el contenido",
          "Acompañamiento después del lanzamiento",
        ],
        faq: [
          {
            q: "¿Necesito tener hosting y dominio?",
            a: "No. Te asesoro y lo dejo configurado, o me adapto a lo que ya tengas.",
          },
          {
            q: "¿Puede ser solo catálogo, sin pagos en línea?",
            a: "Sí. Es lo más común: catálogo profesional con el pedido enviado por WhatsApp.",
          },
        ],
      },
    },
    {
      slug: "saas",
      title: "Aplicaciones web y SaaS",
      desc: "Sistemas de gestión, paneles y plataformas con usuarios, roles, reportes y suscripciones.",
      icon: LayoutDashboard,
      details: {
        subtitle:
          "Cuando una hoja de Excel ya no alcanza: aplicaciones a medida para operar tu negocio o para venderlas como producto.",
        features: [
          "Sistemas de gestión: inventario, ventas, clientes, finanzas",
          "Dashboards con métricas del negocio",
          "Usuarios, roles y permisos",
          "Apps instalables (PWA) que funcionan sin conexión",
          "Plataformas multiusuario con suscripciones",
          "Importación y exportación de datos (Excel, PDF)",
        ],
        deliverables: [
          "Definición de módulos y flujos con el cliente",
          "Entregas por etapas con demo funcional",
          "Despliegue y configuración de base de datos",
          "Documentación de uso",
        ],
        faq: [
          {
            q: "¿Puedo empezar con algo pequeño y crecer después?",
            a: "Sí, y es lo recomendable. Empezamos por el módulo que más valor da y se amplía por etapas.",
          },
        ],
      },
    },
    {
      slug: "apps",
      title: "Apps móviles y de escritorio",
      desc: "Apps Android/iOS con Flutter y aplicaciones de escritorio con Python para uso interno.",
      icon: Smartphone,
      details: {
        subtitle:
          "Tu negocio en el bolsillo de tus clientes, o una herramienta de escritorio para tu equipo.",
        features: [
          "Apps multiplataforma (Android e iOS) con Flutter",
          "Aplicaciones de escritorio con Python",
          "Login, perfiles y sincronización con la nube",
          "Funcionamiento sin conexión cuando hace falta",
          "Integración con tu backend o con uno nuevo",
        ],
        deliverables: [
          "Diseño de pantallas y flujo de navegación",
          "App funcional por etapas, con builds de prueba",
          "Publicación o instaladores según el caso",
        ],
        faq: [
          {
            q: "¿Android e iOS con el mismo proyecto?",
            a: "Sí. Con Flutter se trabaja con una sola base de código para ambas plataformas.",
          },
        ],
      },
    },
    {
      slug: "backend",
      title: "Backend, APIs e integraciones",
      desc: "APIs, bases de datos, autenticación e integraciones con pagos, mensajería y servicios externos.",
      icon: Server,
      details: {
        subtitle:
          "La parte que no se ve: datos, reglas de negocio e integraciones que hacen que todo funcione.",
        features: [
          "APIs REST claras y documentadas",
          "Autenticación y roles",
          "Bases de datos PostgreSQL, Supabase, Firebase o SQLite",
          "Integraciones con WhatsApp, Telegram, pagos y email",
          "Validaciones, manejo de errores y registros",
        ],
        deliverables: [
          "Modelo de datos y diseño de endpoints",
          "API documentada",
          "Despliegue en producción",
        ],
      },
    },
    {
      slug: "automatizacion-ia",
      title: "Automatización e IA",
      desc: "Bots, asistentes con IA y flujos automáticos que ahorran horas de trabajo manual.",
      icon: Bot,
      badge: "Nuevo",
      details: {
        subtitle:
          "Tareas repetitivas que hoy hace una persona, resueltas por software: más rápido, sin errores y a cualquier hora.",
        features: [
          "Chatbots con IA para WhatsApp, Telegram o tu web",
          "Asistentes que responden con la información de tu negocio",
          "Extracción de datos de facturas, PDF y documentos",
          "Reportes y alertas automáticas",
          "Integración de modelos de IA en tu producto",
          "Automatización de procesos entre tus herramientas",
        ],
        deliverables: [
          "Análisis del proceso a automatizar",
          "Prototipo funcional para validar",
          "Implementación, despliegue y monitoreo",
        ],
        faq: [
          {
            q: "¿Cómo sé si mi proceso se puede automatizar?",
            a: "Si se repite, sigue pasos parecidos cada vez o consiste en leer y mover información, probablemente sí. Cuéntamelo y lo evaluamos juntos.",
          },
        ],
      },
    },
    {
      slug: "mantenimiento",
      title: "Mantenimiento y mejoras",
      desc: "Corrección de errores, nuevas funciones y optimización de proyectos existentes.",
      icon: Wrench,
      details: {
        subtitle:
          "Después de publicar, lo importante es mantener tu producto rápido, seguro y actualizado.",
        features: [
          "Corrección de errores y mejoras evolutivas",
          "Optimización de rendimiento",
          "Actualización de dependencias y seguridad",
          "Mejoras de diseño a partir del feedback de usuarios",
        ],
        deliverables: [
          "Diagnóstico inicial del proyecto",
          "Plan de mejoras por prioridad",
          "Cambios entregados y verificados",
        ],
        faq: [
          {
            q: "¿Trabajas sobre proyectos que no hiciste tú?",
            a: "Normalmente sí. Primero reviso el código y el estado del proyecto para estimar el esfuerzo.",
          },
        ],
      },
    },
  ],

  process: [
    {
      step: "01",
      title: "Entender",
      desc: "Conversamos sobre tu negocio y tu objetivo. Definimos alcance y prioridades.",
    },
    {
      step: "02",
      title: "Proponer",
      desc: "Te presento una propuesta con etapas, tiempos y entregables claros.",
    },
    {
      step: "03",
      title: "Construir",
      desc: "Desarrollo por etapas con demos frecuentes para que veas el avance real.",
    },
    {
      step: "04",
      title: "Lanzar y acompañar",
      desc: "Publicación, ajustes finales y soporte para que el producto siga creciendo.",
    },
  ],

  faq: [
    {
      q: "¿Trabajas en remoto con clientes de otros países?",
      a: "Sí. Trabajo 100% remoto, por etapas y con demos, para que veas el progreso antes de cada entrega.",
    },
    {
      q: "¿Cómo empezamos?",
      a: "Escríbeme por WhatsApp y cuéntame la idea. Te hago algunas preguntas y te envío una propuesta con alcance, etapas y tiempos.",
    },
    {
      q: "¿Entregas el código del proyecto?",
      a: "Sí. Recibes el repositorio, los accesos a lo publicado y una guía básica de uso.",
    },
    {
      q: "¿Estás abierto a ofertas de empleo?",
      a: "Sí. Además de proyectos freelance, me interesan posiciones como desarrollador full stack o frontend con React y TypeScript.",
    },
  ],
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${siteData.brand.whatsappNumber}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;
