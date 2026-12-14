# Mi web: cómo publicarla y actualizarla

## Publicar
1. En https://github.com/new crea un repositorio **público** llamado exactamente `MarcosMartinezFernandez.github.io`.
2. En el repositorio vacío, pulsa "uploading an existing file" y arrastra **todo el contenido** de esta carpeta (incluidas `_data` y `assets`). Pulsa "Commit changes".
3. En Settings > Pages comprueba que la fuente es "Deploy from a branch", rama `main`, carpeta `/ (root)`.
4. En unos minutos estará en https://marcosmartinezfernandez.github.io

## Actualizar
- Correo de contacto: `_config.yml`, línea `email`.
- Artículos: `_data/publications.yml`. Divulgación: `_data/outreach.yml`.
- Sección DAAD y textos: `index.html`.

## Para que te encuentren
- Añade la dirección de la web en ORCID, Google Scholar ("Homepage"), ResearchGate, LinkedIn, X y GitHub.
- Pide a tus grupos que enlacen a la web desde sus páginas de miembros.
- Da de alta la web y el sitemap en Google Search Console y Bing Webmaster Tools.

## Ver la web en tu ordenador
`index.html` es una plantilla: las líneas con {% ... %} las rellena GitHub al publicar.
Para verla antes, abre con doble clic `vista-previa.html` (no la subas a GitHub).

## Logos y mapa
- Logos de las instituciones: carpeta `assets/logos/`.
- Chinchetas del mapa: `_data/places.yml`.

## Imágenes de las estructuras
- Fondo y carrusel: `assets/cof-*.webp`, `assets/prot-*.webp`. Panales de los títulos: `assets/honeycomb-spin.webp`.
- Tu foto: `assets/foto.jpg`.
- Tipografía: DotGothic16 (licencia OFL en `assets/fonts/LICENSE.txt`).
