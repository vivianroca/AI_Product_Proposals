# AI Product Lab

Sitio académico construido con Quarto Website para comparar tres propuestas de inteligencia artificial aplicada en un curso de Maestría en Ciencia de Datos. Las propuestas son Music DNA (descubrimiento musical), MindTrace (análisis de entrevistas) y Tactical IQ (análisis táctico de fútbol).

El objetivo es que un equipo de dos integrantes evalúe problemas, fuentes de datos, métodos, restricciones, riesgos y planes para un MVP de siete días. La página comparativa incluye una matriz de decisión multicriterio con puntuaciones cualitativas editables; no declara un proyecto ganador.

## Estructura

```text
AI_Product_Proposals/
├── _quarto.yml
├── index.qmd
├── music_dna.qmd
├── mindtrace.qmd
├── tactical_iq.qmd
├── comparison.qmd
├── references.bib
├── assets/
│   ├── css/styles.css
│   ├── js/prototypes.js
│   └── images/
├── docs/                  # HTML estático renderizado
└── README.md
```

## Requisitos

- Quarto 1.9 o compatible.
- Python 3 para servir los HTML estáticos localmente (opcional si se usa `quarto preview`).
- Git para guardar/publicar cambios.

No requiere Shiny, backend, claves, modelos ejecutándose ni llamadas a APIs. Los prototipos son simulaciones locales con HTML, CSS y JavaScript; no son productos implementados y no procesan datos reales.

## Renderizado

Desde la raíz del repositorio:

```sh
quarto render
```

Quarto Website escribe las cinco páginas HTML y sus recursos en `docs/`.

## Visualización local

Vista de desarrollo Quarto:

```sh
quarto preview
```

Para servir el resultado estático tal como se publicaría:

```sh
python3 -m http.server 8000 --directory docs
```

Abre `http://localhost:8000` en el navegador.

## Publicación con GitHub Pages

1. Renderiza el sitio: `quarto render`.
2. Publica la rama `main` en un repositorio GitHub.
3. En **Settings → Pages**, selecciona **Deploy from a branch**, rama `main` y carpeta `/docs`.
4. Espera a que el despliegue termine y abre la URL que muestra Settings → Pages.

El contenido publicado será público. Revisa que el repositorio no contenga datos personales, credenciales, tokens ni material cuyo permiso no permita publicación. `.env` y sus variantes se excluyen de Git; `.env.example` puede versionarse si solo contiene nombres/valores de ejemplo.
