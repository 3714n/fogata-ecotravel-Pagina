# Sitio Web Oficial — Fogata Ecotravel (ECOTRAVEL PB S.A.S.)

Sitio web profesional, responsive y listo para publicar para **Fogata Ecotravel**, agencia de viajes y operador turístico en **Pueblo Bello, Cesar (Sierra Nevada de Santa Marta)**.

## Qué incluye
- **Identidad oficial:** Logo de Fogata Ecotravel, sello **Colombia Destinos de Paz** y certificado **RNT N.º 194964** consultable en PDF.
- **Catálogo interactivo de las 6 experiencias:** Cascada La Tranquilidad, Las 3 Cascadas, Cascada Perdida, Mirador Al Cielo, Mirador Montes Grandes y Ruta Mágica en Pueblo Bello, con fotos reales extraídas del brochure oficial, filtros por categoría y ventana de detalle con calculadora en COP.
- **Reservas directas por WhatsApp (`+57 311 397 6688`)**: En cada tarjeta, modal, encabezado y botón flotante.
- **Formulario de cotización con CAPTCHA anti-spam:** Incluye desafío visual en `<canvas>` (con modo alternativo de suma matemática), campo honeypot oculto y validación temporal anti-bots.
- **Galería con Lightbox y sección de videos de redes sociales** enlazada a TikTok (`@fogata_ecotravel`), Instagram (`@turismo_sierra_nevada`) y Facebook (`Fogata Ecotravel`).

## Estructura del proyecto
- `index.html` — Estructura principal de la página.
- `styles.css` — Diseño editorial responsive inspirado en la Sierra Nevada y los colores de la marca.
- `app.js` — Datos de paquetes, filtros, calculadora de reserva, lightbox y motor CAPTCHA.
- `assets/img/` — Logo, imagen principal, sello *Colombia Destinos de Paz* y fotografías reales de los recorridos.
- `assets/docs/` — Certificado RNT (`RNT-194964-Ecotravel-PB.pdf`) y Catálogo oficial (`Catalogo-Fogata-Ecotravel.pdf`).

## Cómo abrirlo o publicarlo
1. **Verlo en tu computador:** Abre `index.html` directamente en Chrome/Edge, o inicia un servidor local (por ejemplo `npx serve .`).
2. **Publicarlo gratis en internet:** Sube esta carpeta completa a **Netlify Drop** (`app.netlify.com/drop`), **Vercel** o **GitHub Pages**, y luego conecta tu dominio propio (ej. `fogataecotravel.com`).
