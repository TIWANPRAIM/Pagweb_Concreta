# Concreta Desarrollos — Diseño Web
**Fecha:** 2026-06-01  
**Stack:** HTML5 + CSS3 + Vanilla JS + GSAP 3 + Swiper + GLightbox  
**Tipo:** Híbrido (One-pager principal + páginas de proyecto individuales)

---

## 1. Empresa y Contexto

- **Nombre:** Concreta Desarrollos
- **Rubro:** Constructora / Desarrolladora inmobiliaria
- **Ubicación:** San Nicolás de los Garza, Nuevo León
- **Dirección:** Ignacio López Rayón 202 norte, Centro
- **WhatsApp:** (81) 2874-0060
- **Trayectoria:** +10 años, +4,000 viviendas construidas
- **Facebook:** facebook.com/concretadesarrollos

### Proyectos activos
| Proyecto | Municipio | Precio desde |
|---|---|---|
| Cerradas de Rinconada | Apodaca | $3,500,000 MXN |
| Vistas de las Mitras | García | $720,000 MXN |
| Villas de Alcalá | Ciénega de Flores | Preventa |

### Equipo
Rosario Otero · Anabel González · Karla Infante · Adriana Sánchez · Ilda Elizalde

---

## 2. Paleta de Colores

```css
--bg-primary:     #0A0A0A   /* Negro profundo — fondo base */
--bg-secondary:   #141414   /* Carbón — secciones alternas */
--bg-card:        #1E1E1E   /* Superficies elevadas (cards) */
--accent-gold:    #C9A84C   /* Oro industrial — acento principal */
--accent-light:   #E8C96B   /* Hover states del acento */
--text-primary:   #F5F5F5   /* Texto principal */
--text-secondary: #A0A0A0   /* Texto secundario / subtítulos */
--border:         #2A2A2A   /* Bordes sutiles */
--gradient-hero:  linear-gradient(to bottom, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.85) 100%)
```

---

## 3. Tipografía

| Uso | Fuente | Peso |
|---|---|---|
| Headlines H1-H2 | Playfair Display | 700, 900 |
| Body / UI | Inter | 300, 400, 600 |
| Stats / Labels | Bebas Neue | 400 |

---

## 4. Estructura de Archivos

```
Pagina web_Concreta/
├── index.html
├── desarrollos/
│   ├── cerradas-de-rinconada.html
│   ├── vistas-de-las-mitras.html
│   └── villas-de-alcala.html
├── css/
│   ├── main.css            ← Variables, reset, nav, footer, utilidades
│   ├── hero.css            ← Hero section
│   ├── sections.css        ← Todas las secciones del one-pager
│   └── animations.css      ← Clases de animación, keyframes
├── js/
│   ├── main.js             ← Init, nav scroll, WhatsApp float
│   ├── hero.js             ← GSAP timeline del hero
│   ├── scroll.js           ← ScrollTrigger reveals, parallax, counters
│   └── calculator.js       ← Calculadora de enganche interactiva
└── assets/
    ├── images/
    └── video/
```

---

## 5. Secciones — index.html

### 5.1 Nav
- Fijo, transparente sobre hero → transición a `#0A0A0A` con blur al hacer scroll >80px
- Logo izquierda (SVG blanco), links derecha
- Hamburger menu en mobile con overlay fullscreen
- Links: Nosotros · Desarrollos · Proceso · Equipo · Galería · Contacto

### 5.2 Hero (inspirado en NEST)
- **Background:** video de stock (construcción / ciudad NL / arquitectura) en loop, muted, autoplay
- **Overlay:** `--gradient-hero` + noise texture CSS encima
- **Contenido centrado-izquierda:**
  - Label badge: "San Nicolás de los Garza, N.L." con línea dorada
  - H1: "CONSTRUIMOS / TU FUTURO." — Playfair Display 700, ~96px desktop
  - Línea decorativa dorada (width 80px) que crece con GSAP
  - Subtítulo: "Más de 10 años transformando familias en propietarios."
  - 2 CTAs: [Ver Desarrollos] (filled gold) + [Contáctanos] (ghost)
- **Scroll indicator:** flecha animada bounce
- **Parallax:** video se desplaza 0.3x velocidad scroll

**Timeline GSAP al load:**
```
t=0.0s  overlay + video appear
t=0.3s  logo fade-in desde Y=-20
t=0.6s  nav links stagger desde Y=-10
t=1.0s  SplitText H1 letra por letra (stagger 0.04s)
t=1.8s  línea dorada width 0→80px
t=2.0s  subtítulo fade-up
t=2.3s  botones slide-up stagger
t=2.6s  scroll indicator bounce
```

### 5.3 Stats
- 4 números sobre fondo `--bg-secondary`
- CountUp.js cuando entra viewport: `+10 Años · +4,000 Viviendas · 3 Desarrollos · 5 Asesoras`
- Bebas Neue 72px, separador línea dorada vertical

### 5.4 Nosotros
- Split layout: imagen izquierda (parallax -0.2x) / texto derecha
- Timeline horizontal de hitos de la empresa (SVG animado)
- Copy: misión, visión, valores (innovación, seguridad, comunidad, acompañamiento)

### 5.5 Desarrollos
- 3 cards en grid, hover: scale 1.03 + imagen reveal desde bottom
- Cada card: imagen, nombre, municipio, precio desde, amenidades badge
- Filtro por: Todos / Disponible / Preventa
- CTA "Ver Desarrollo" → página individual del proyecto

### 5.6 Proceso
- 4 pasos en línea horizontal: Asesoría → Proyecto → Construcción → Entrega
- Línea conectora SVG que se dibuja con ScrollTrigger drawSVG
- Iconos animados en secuencia

### 5.7 Amenidades
- Grid 2x4 de iconos con etiqueta: Palapa, Cancha de Fútbol, Área de Juegos,
  Fraccionamiento Privado, Seguridad 24h, Áreas Verdes, Estacionamiento, Iluminación LED
- Aparecen en cascada con stagger 0.1s

### 5.8 Equipo
- 5 cards flip: frente (foto, nombre) → reverso (rol, contacto WhatsApp directo)
- Hover flip 3D CSS

### 5.9 Galería
- Masonry grid CSS (no JS) con imágenes de proyectos de concretadesarrollos.com
- Click → GLightbox con navegación y descripción
- Categorías: Interiores · Exteriores · Amenidades

### 5.10 Calculadora de Enganche *(Feature nueva)*
- Sliders interactivos: Precio del inmueble / % Enganche / Plazo en años / Tasa de interés
- Output en tiempo real: Enganche total / Mensualidad estimada / Total del crédito
- CTA "Hablar con un asesor" → WhatsApp

### 5.11 Mapa *(Feature nueva)*
- Google Maps embed con 3 marcadores de proyectos
- Sidebar con listado clickeable de proyectos

### 5.12 Contacto
- Formulario: Nombre, Email, Teléfono, Desarrollo de interés (select), Mensaje
- Botón WhatsApp flotante (fixed, bottom-right) visible en toda la página
- Dirección + horario de atención

### 5.13 Footer
- Logo + tagline
- Links rápidos por columnas
- Redes sociales: Facebook (+ Instagram/LinkedIn como placeholders)
- Aviso de privacidad · © 2024 Concreta Desarrollos

---

## 6. Páginas de Proyecto (desarrollos/*.html)

Cada página incluye:
- Hero con imagen full-width + nombre del proyecto
- Galería de imágenes Swiper (slider horizontal)
- Descripción completa + características
- Tabla de modelos y precios
- Amenidades específicas del desarrollo
- Mapa de ubicación
- Formulario de contacto pre-completado con el proyecto
- CTA WhatsApp con mensaje pre-escrito

---

## 7. Animaciones (decisiones técnicas)

| Animación | Librería | Técnica |
|---|---|---|
| Hero text reveal | GSAP SplitText | `chars` stagger |
| Scroll reveals | GSAP ScrollTrigger | `from {y:60, opacity:0}` |
| Counters | GSAP CountTo | `onUpdate` callback |
| Parallax | GSAP ScrollTrigger | `scrub: 1` |
| SVG line draw | GSAP DrawSVG | `drawSVG: "0% 100%"` |
| Card 3D hover | CSS transforms | `rotateY(180deg)` |
| Nav scroll | Vanilla JS + CSS | `classList.add('scrolled')` |
| Masonry | CSS Grid | `grid-template-rows: masonry` |

Performance: `will-change: transform` solo en elementos activos, IntersectionObserver para lazy load imágenes, `prefers-reduced-motion` media query respetado.

---

## 8. Responsive Breakpoints

```css
Mobile:  < 768px   (nav hamburger, stacks, 1-col grid)
Tablet:  768-1024px (2-col grid, hero texto más pequeño)
Desktop: > 1024px  (diseño completo)
```

---

## 9. SEO y Performance

- `<meta>` tags: title, description, OG tags por página
- Imágenes con `loading="lazy"` y `alt` descriptivos
- Semántica HTML5: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`
- Google Fonts con `display=swap`
- Video con `preload="none"` en mobile
