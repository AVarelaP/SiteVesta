# Vesta — Sitio Web Corporativo

Plataforma de orquestación inteligente de supply chain para Centroamérica.

---

## Estructura del proyecto

```
vesta-web/
├── index.html              ← Home (listo)
├── servicios.html          ← Servicios Logísticos (pendiente)
├── soluciones.html         ← Soluciones de Cadena (pendiente)
├── trading.html            ← Suministro de Materias Primas (pendiente)
├── nosotros.html           ← Sobre Nosotros (pendiente)
├── rse.html                ← Responsabilidad Social (pendiente)
├── talento.html            ← Talento Humano (pendiente)
├── certificaciones.html    ← Certificaciones (pendiente)
├── noticias.html           ← Noticias (pendiente)
├── privacidad.html         ← Política de Privacidad (pendiente)
│
├── css/
│   ├── design-system.css   ← Tokens, base, botones, animaciones (compartido por TODAS las páginas)
│   └── home.css            ← Estilos específicos de la Home
│
├── js/
│   └── main.js             ← Nav, slider, reveal, newsletter (compartido)
│
└── assets/
    ├── hero-port.png
    ├── hero-aerial.jpg
    └── team-vesta.jpg
```

---

## Sistema de diseño

### Regla del 8
Todos los espaciados, tamaños y márgenes son múltiplos de 8px.
Variables disponibles: `--s-4`, `--s-8`, `--s-16`, `--s-24`, `--s-32`, `--s-40`, `--s-48`, `--s-56`, `--s-64`, `--s-72`, `--s-80`, `--s-96`, `--s-120`, `--s-160`

### Colores principales
- `--red: #D62B2B` — Acento de marca
- `--navy: #0A1628` — Fondo oscuro
- `--off-white: #F8F7F5` — Fondo claro alternativo
- `--white: #FFFFFF`

### Tipografía
- Display / Títulos: **Syne** (Google Fonts)
- Cuerpo: **DM Sans** (Google Fonts)

---

## Cómo añadir una nueva página

1. Copia este bloque base como `nueva-pagina.html`:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vesta — Nombre de la Página</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/design-system.css" />
  <link rel="stylesheet" href="css/nueva-pagina.css" />  <!-- CSS propio -->
</head>
<body>

  <!-- Pega aquí el bloque <header class="nav"> de index.html -->

  <main>
    <!-- Contenido de la página -->
  </main>

  <!-- Pega aquí el bloque <footer class="footer"> de index.html -->

  <script src="js/main.js"></script>
</body>
</html>
```

2. Crea `css/nueva-pagina.css` para los estilos propios de esa página.
3. El `main.js` ya maneja: nav scroll, mobile menu, scroll reveal y newsletter para todas las páginas.

---

## Componentes reutilizables

### Botones
```html
<a href="#" class="btn btn--primary">Acción principal →</a>
<a href="#" class="btn btn--ghost">Acción secundaria</a>
<a href="#" class="btn btn--outline">Acción terciaria</a>
<a href="#" class="btn btn--lg">Versión grande</a>
```

### Reveal al scroll
Añade `class="reveal"` a cualquier elemento para que aparezca al hacer scroll.
Para listas con stagger, envuelve en `class="reveal-stagger"` y añade `class="reveal-item"` a cada hijo.

### Eyebrow (etiqueta de sección)
```html
<p class="eyebrow">Texto de contexto</p>
<p class="eyebrow eyebrow--light">Sobre fondo oscuro</p>
```

---

## Deploy en GitHub Pages

1. Sube el repositorio a GitHub
2. Ve a Settings → Pages → Source: `main` / `root`
3. Tu sitio estará en `https://tuusuario.github.io/vesta-web/`

> **Nota:** Las imágenes en `assets/` deben estar en el repositorio. Si usas imágenes externas, actualiza las rutas en el HTML.

---

## Fuentes verificadas del contenido
- Sitio actual: grupovesta.com (verificado junio 2026)
- Copy propuesto: basado en benchmark estratégico vs Maersk SCM
- Tagline "Iluminamos su cadena de suministro": propiedad actual de Vesta, conservado en footer
