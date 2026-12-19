"""Genera el CV de Josué Tamayo en español e inglés (ReportLab).
Uso (desde la raíz): uv run --no-project --with reportlab python scripts/make_cv.py public/cv
"""
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, HRFlowable,
)

TEAL = HexColor("#0F766E")
INK = HexColor("#18181B")
MUTED = HexColor("#52525B")
LINE = HexColor("#D4D4D8")

base = dict(fontName="Helvetica", fontSize=9.4, leading=12.6, textColor=INK)
S = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=24, leading=27, textColor=INK),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=12.2, leading=16, textColor=TEAL),
    "contact": ParagraphStyle("contact", **{**base, "textColor": MUTED, "fontSize": 9}),
    "h": ParagraphStyle("h", fontName="Helvetica-Bold", fontSize=10.2, leading=13, textColor=TEAL, spaceBefore=9),
    "body": ParagraphStyle("body", **base),
    "job": ParagraphStyle("job", **{**base, "fontName": "Helvetica-Bold", "fontSize": 10}),
    "right": ParagraphStyle("right", **{**base, "textColor": MUTED, "alignment": 2, "fontSize": 8.8}),
    "bullet": ParagraphStyle("bullet", **{**base, "leftIndent": 10, "bulletIndent": 1}),
    "stack": ParagraphStyle("stack", **{**base, "fontSize": 8.8, "textColor": MUTED}),
    "skill_k": ParagraphStyle("sk", **{**base, "fontName": "Helvetica-Bold"}),
}


def link(url, text=None):
    return f'<a href="https://{url}" color="#0F766E">{text or url}</a>'


def section(title):
    return [
        Paragraph(title.upper(), S["h"]),
        HRFlowable(width="100%", thickness=0.6, color=LINE, spaceBefore=1, spaceAfter=4),
    ]


def row(left, right):
    t = Table([[Paragraph(left, S["job"]), Paragraph(right, S["right"])]], colWidths=["72%", "28%"])
    t.setStyle(TableStyle([
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
        ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
    ]))
    return t


def bullets(items):
    return [Paragraph(i, S["bullet"], bulletText="•") for i in items]


def project(title, kind, items, stack):
    head = f'{title} <font name="Helvetica" size="8.8" color="#52525B">· {kind}</font>'
    return KeepTogether([
        Spacer(1, 4), Paragraph(head, S["job"]), *bullets(items),
        Paragraph(stack, S["stack"]),
    ])


CONTENT = {
    "es": {
        "file": "josue-tamayo-cv.pdf",
        "title": "CV · Josué Tamayo",
        "role": "Desarrollador Full Stack · Python, TypeScript, React · Automatización e IA",
        "contact": "Cuba · remoto o presencial",
        "sections": ["Perfil", "Experiencia", "Proyectos", "Habilidades técnicas", "Formación", "Idiomas"],
        "profile": (
            "Desarrollador full stack con más de 3 años construyendo productos de software para negocios. "
            "Llevo proyectos de principio a fin: modelo de datos, APIs con Python (FastAPI) y PostgreSQL/Supabase, "
            "interfaces con React y TypeScript, y aplicaciones offline para Android y escritorio. Cada vez más de mi "
            "trabajo está en automatización: bots de Telegram, webhooks, integraciones con APIs y agentes con IA "
            "conectados a datos reales con control de permisos. Escribo pruebas automáticas y documento las "
            "decisiones técnicas. Busco empleo como desarrollador full stack, backend o de automatización."
        ),
        "job": ("Desarrollador Full Stack freelance · JA CubanCode", "2023 – actualidad · Remoto"),
        "job_items": [
            "Diseño y desarrollo de productos completos para negocios: sistemas de gestión, automatizaciones, bots y sitios con panel de administración.",
            "Creador de VendeFlex, plataforma SaaS multiempresa con más de 160 commits, publicada como PWA, Android y escritorio.",
            "Integraciones con APIs de Telegram, WhatsApp Cloud, Claude (Anthropic) y Cloudinary; tareas programadas con pg_cron y Edge Functions.",
            "Seguridad en la base de datos con Row Level Security, auditoría de permisos y validación en la frontera de la API.",
            "Despliegue en Vercel y Supabase, SEO técnico y acompañamiento después del lanzamiento.",
        ],
        "projects": [
            ("VendeFlex", "SaaS multiempresa · en producción y evolución", [
                "Bot de Telegram que trabaja como un empleado: resumen diario, cobro de fiados, recordatorios de citas con confirmación y bandeja de salida con reintentos.",
                "Agente con IA (Claude) que responde preguntas en texto libre sobre ventas, caja y stock, en solo lectura y con los permisos de cada puesto.",
                "Sincronización offline entre dispositivos con inventario por movimientos; contabilidad de partida doble, multimoneda y nómina.",
                "Pruebas en tres niveles: reglas puras, SQL real en Postgres embebido (PGlite) y pruebas de propiedades con miles de operaciones al azar.",
            ], "Stack: React, TypeScript, Supabase (PostgreSQL, RLS, Edge Functions, pg_cron), Dexie, Capacitor, Tauri | " + link("vendeflexapp.vercel.app")),
            ("PlanFlex", "planificador con IA · full stack · en desarrollo", [
                "Convierte texto en lenguaje natural en un horario por bloques. El modelo de lenguaje solo interpreta y devuelve JSON validado; un planificador determinista coloca los bloques.",
                "Algoritmo voraz que compara dos estrategias y nunca sacrifica una tarea más prioritaria; probado con pytest sin red.",
                "API REST con FastAPI y Pydantic, SQLAlchemy con migraciones Alembic, restricciones en la BD y registro de decisiones técnicas.",
            ], "Stack: Python, FastAPI, SQLAlchemy, Alembic, pytest, React, TypeScript estricto, Vitest, Testing Library"),
            ("Marianne Houses", "web inmobiliaria con publicación automatizada mediante IA · en producción", [
                "Bot de Telegram que convierte fotos y un texto en una propiedad publicada, con aprobación humana antes de salir a la web.",
                "Flujo completo: webhook serverless en Vercel, Redis, GitHub Actions, Cloudinary y despliegue continuo.",
                "Integración de Claude para extraer los datos, con una validación que descarta los datos clave que no aparecen en el texto original.",
                "Sitemap y optimización de imágenes automatizados (una portada pasó de 153 KB a 62 KB).",
            ], "Stack: React, TypeScript, Node.js, Telegram API, Claude, GitHub Actions, Redis, Vercel, Cloudinary, Firebase | " + link("mariannehouses.com")),
            ("Smart Event Planner", "app de escritorio · entorno hospitalario", [
                "Motor de reglas que valida capacidad y turnos de recursos, personal requerido por sala e incompatibilidades clínicas, y busca automáticamente los próximos huecos válidos.",
            ], "Stack: Python, Flet · contraseñas con hash PBKDF2"),
            ("Instinct Simulator", "compilador e intérprete · proyecto universitario", [
                "Lenguaje propio con lexer, parser hacia AST e intérprete escritos desde cero; errores de compilación y de ejecución con número de línea.",
                "Simulación determinista por ticks con interfaz en Tkinter y 60 tests con unittest.",
            ], "Stack: Python, Tkinter, unittest | " + link("github.com/josuetamayo05/INSTINCT-SIMULATOR", "código en GitHub")),
        ],
        "others": (
            "<b>Otros:</b> bot de alertas de mercado con datos de MetaTrader 5, SQLite, alertas en Telegram y reporte diario en PDF (Python); "
            "laboratorio interactivo de Matemática Numérica con los métodos implementados a mano en TypeScript; "
            "app móvil de agenda de citas (Flutter, Supabase); webs y tiendas online para clientes."
        ),
        "skills": [
            ("Lenguajes", "TypeScript, JavaScript, Python, SQL, Dart, C#"),
            ("Backend y datos", "FastAPI, Node.js, PostgreSQL, Supabase (RLS, Edge Functions, pg_cron), SQLAlchemy, Alembic, Firebase, APIs REST"),
            ("Automatización e IA", "Telegram Bot API, Claude API, WhatsApp Cloud API, webhooks, Cloudinary API, salidas JSON validadas"),
            ("Frontend", "React, Tailwind CSS, Zustand, Vite, PWA, IndexedDB (Dexie)"),
            ("Multiplataforma", "Capacitor (Android), Tauri (escritorio), Flutter, Python + Flet, Tkinter"),
            ("Calidad", "pytest, Vitest, Testing Library, PGlite, pruebas de propiedades, Git, GitHub"),
        ],
        "edu": "<b>Licenciatura en Ciencias de la Computación</b> · Universidad de La Habana (MATCOM) · en curso",
        "langs": "<b>Español</b> nativo · <b>Inglés</b> intermedio",
    },
    "en": {
        "file": "josue-tamayo-cv-en.pdf",
        "title": "Resume · Josué Tamayo",
        "role": "Full Stack Developer · Python, TypeScript, React · Automation & AI",
        "contact": "Cuba · remote or on-site",
        "sections": ["Summary", "Experience", "Projects", "Technical skills", "Education", "Languages"],
        "profile": (
            "Full stack developer with 3+ years building software products for businesses. I own projects end to end: "
            "data modeling, Python (FastAPI) and PostgreSQL/Supabase APIs, React and TypeScript interfaces, and "
            "offline-first apps for Android and desktop. A growing share of my work is automation: Telegram bots, "
            "webhooks, API integrations and AI agents connected to real data with permission checks. I write automated "
            "tests and document technical decisions. Looking for full stack, backend or automation roles."
        ),
        "job": ("Freelance Full Stack Developer · JA CubanCode", "2023 – present · Remote"),
        "job_items": [
            "Design and build complete products for businesses: management systems, automations, bots and websites with admin panels.",
            "Creator of VendeFlex, a multi-tenant SaaS platform (160+ commits) shipped as a PWA, Android and desktop app.",
            "Integrations with the Telegram, WhatsApp Cloud, Claude (Anthropic) and Cloudinary APIs; scheduled jobs with pg_cron and Edge Functions.",
            "Database-level security with Row Level Security, permission auditing and validation at the API boundary.",
            "Deployment on Vercel and Supabase, technical SEO and post-launch support.",
        ],
        "projects": [
            ("VendeFlex", "multi-tenant SaaS · in production and evolving", [
                "Telegram bot that works like a staff member: daily summary, debt collection reminders, appointment reminders with confirmation, and an outbox with retries.",
                "AI agent (Claude) that answers free-text questions about sales, cash and stock, read-only and scoped to each role's permissions.",
                "Offline sync across devices with movement-based inventory; double-entry accounting, multi-currency and payroll.",
                "Three-level test suite: pure rules, real SQL on embedded Postgres (PGlite) and property-based tests with thousands of random operations.",
            ], "Stack: React, TypeScript, Supabase (PostgreSQL, RLS, Edge Functions, pg_cron), Dexie, Capacitor, Tauri | " + link("vendeflexapp.vercel.app")),
            ("PlanFlex", "AI-assisted planner · full stack · in progress", [
                "Turns natural-language plans into a time-blocked schedule. The LLM only interprets and returns validated JSON; a deterministic scheduler places the blocks.",
                "Greedy algorithm that compares two strategies and never sacrifices a higher-priority task; tested with pytest, no network needed.",
                "REST API with FastAPI and Pydantic, SQLAlchemy with Alembic migrations, database constraints and a written decision log.",
            ], "Stack: Python, FastAPI, SQLAlchemy, Alembic, pytest, React, strict TypeScript, Vitest, Testing Library"),
            ("Marianne Houses", "real estate website with AI-automated publishing · in production", [
                "Telegram bot that turns photos and a text into a published property listing, with human approval before it goes live.",
                "End-to-end pipeline: serverless webhook on Vercel, Redis, GitHub Actions, Cloudinary and continuous deployment.",
                "Claude integration for data extraction, with validation that discards key facts not found in the original text.",
                "Automated sitemap and image optimization (one cover image went from 153 KB to 62 KB).",
            ], "Stack: React, TypeScript, Node.js, Telegram API, Claude, GitHub Actions, Redis, Vercel, Cloudinary, Firebase | " + link("mariannehouses.com")),
            ("Smart Event Planner", "desktop app · hospital setting", [
                "Rules engine that validates resource capacity and shifts, required staff per room and clinical incompatibilities, and finds the next valid time slots automatically.",
            ], "Stack: Python, Flet · PBKDF2 password hashing"),
            ("Instinct Simulator", "compiler and interpreter · university project", [
                "Custom language with a hand-written lexer, parser to AST and interpreter; compile-time and runtime errors reported with line numbers.",
                "Deterministic tick-based simulation with a Tkinter UI and 60 unittest tests.",
            ], "Stack: Python, Tkinter, unittest | " + link("github.com/josuetamayo05/INSTINCT-SIMULATOR", "code on GitHub")),
        ],
        "others": (
            "<b>Other:</b> market alert bot with MetaTrader 5 data, SQLite, Telegram alerts and a daily PDF report (Python); "
            "interactive Numerical Analysis lab with methods implemented by hand in TypeScript; "
            "appointment booking mobile app (Flutter, Supabase); websites and online stores for clients."
        ),
        "skills": [
            ("Languages", "TypeScript, JavaScript, Python, SQL, Dart, C#"),
            ("Backend & data", "FastAPI, Node.js, PostgreSQL, Supabase (RLS, Edge Functions, pg_cron), SQLAlchemy, Alembic, Firebase, REST APIs"),
            ("Automation & AI", "Telegram Bot API, Claude API, WhatsApp Cloud API, webhooks, Cloudinary API, validated JSON outputs"),
            ("Frontend", "React, Tailwind CSS, Zustand, Vite, PWA, IndexedDB (Dexie)"),
            ("Cross-platform", "Capacitor (Android), Tauri (desktop), Flutter, Python + Flet, Tkinter"),
            ("Quality", "pytest, Vitest, Testing Library, PGlite, property-based testing, Git, GitHub"),
        ],
        "edu": "<b>B.Sc. in Computer Science</b> · University of Havana (MATCOM) · in progress",
        "langs": "<b>Spanish</b> native · <b>English</b> intermediate",
    },
}


def build(lang, outdir):
    c = CONTENT[lang]
    doc = SimpleDocTemplate(
        f"{outdir}/{c['file']}", pagesize=A4,
        leftMargin=17 * mm, rightMargin=17 * mm, topMargin=14 * mm, bottomMargin=13 * mm,
        title=c["title"], author="Josué Tamayo",
    )
    sec = c["sections"]
    contact = (
        f"{c['contact']}  |  {link('mailto:jacubancode@gmail.com'.replace('https://', ''), 'jacubancode@gmail.com')}  |  +53 5012 1476<br/>"
        f"{link('jacubancode.com')}  |  {link('github.com/josuetamayo05')}"
    ).replace('href="https://mailto:', 'href="mailto:')
    story = [
        Paragraph("Josué Tamayo", S["name"]),
        Paragraph(c["role"], S["role"]),
        Spacer(1, 2),
        Paragraph(contact, S["contact"]),
        *section(sec[0]), Paragraph(c["profile"], S["body"]),
        *section(sec[1]), row(*c["job"]), *bullets(c["job_items"]),
        *section(sec[2]),
    ]
    for title, kind, items, stack in c["projects"]:
        story.append(project(title, kind, items, stack))
    story += [Spacer(1, 5), Paragraph(c["others"], S["body"])]
    skills = Table(
        [[Paragraph(k, S["skill_k"]), Paragraph(v, S["body"])] for k, v in c["skills"]],
        colWidths=[38 * mm, None],
    )
    skills.setStyle(TableStyle([
        ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 1), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]))
    story += [KeepTogether([*section(sec[3]), skills]), *section(sec[4]), Paragraph(c["edu"], S["body"]),
              *section(sec[5]), Paragraph(c["langs"], S["body"])]
    doc.build(story)


if __name__ == "__main__":
    for lang in ("es", "en"):
        build(lang, sys.argv[1])
