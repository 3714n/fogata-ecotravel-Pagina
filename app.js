/* ==========================================================================
   Fogata Ecotravel — Interactive Catalog, Modals, Lightbox & CAPTCHA Engine
   ========================================================================== */

const WHATSAPP_NUMBER = '573113976688';
const CONTACT_EMAIL = 'ecotravelpb@gmail.com';

const TOURS = [
  {
    id: 'cascada-la-tranquilidad',
    name: 'Cascada "La Tranquilidad"',
    category: 'cascadas',
    categoryLabel: 'Cascadas',
    price: 70000,
    difficulty: 'Medio Alta',
    difficultyClass: 'diff-alta',
    difficultyNote: 'Medio Alta (Sin acceso a vehículos)',
    startTime: '06:00 AM',
    duration: '4 a 6 horas',
    distance: '2.5 km',
    terrain: 'Montañoso',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Caminata guiada por senderos naturales donde se aprecia flora, fauna y paisajes únicos de la Sierra Nevada, finalizando en una de las 7 cascadas de La Tranquilidad.',
    includes: [
      'Guía turístico local',
      'Hidratación y refrigerio',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados',
      'Souvenir oficial'
    ],
    tags: ['Guía local', 'Refrigerio', 'Seguro médico', 'Souvenir'],
    recommendations:
      'Usar ropa cómoda, tenis o botas de senderismo, gorra, bloqueador solar y/o repelente de mosquitos.',
    restrictions:
      'No apto para personas con movilidad reducida o problemas cardíacos.',
    images: [
      'assets/img/tour-tranquilidad-1.jpg',
      'assets/img/tour-tranquilidad-2.jpg',
      'assets/img/tour-tranquilidad-3.jpg'
    ]
  },
  {
    id: 'las-3-cascadas',
    name: 'Cascada "Las 3 Cascadas"',
    category: 'cascadas',
    categoryLabel: 'Cascadas',
    price: 70000,
    difficulty: 'Media',
    difficultyClass: 'diff-media',
    difficultyNote: 'Media (Sin acceso a vehículos)',
    startTime: '07:00 AM',
    duration: '4 a 6 horas',
    distance: '1.5 km',
    terrain: 'Montañoso y selvático',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Caminata guiada por antiguos caminos de herradura entre bosque vivo. Durante el recorrido se realizan paradas en tres estaciones para admirar distintas cascadas, finalizando en la majestuosa Cascada Escondida.',
    includes: [
      'Guía turístico local',
      'Hidratación y refrigerio',
      'Transporte hasta el punto de salida',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados',
      'Souvenir oficial'
    ],
    tags: ['Transporte', 'Refrigerio', 'Seguro médico', 'Souvenir'],
    recommendations:
      'Usar ropa cómoda, tenis o botas de buen agarre, gorra, bloqueador solar y/o repelente de mosquitos.',
    restrictions:
      'No apto para personas con movilidad reducida o problemas cardíacos.',
    images: [
      'assets/img/tour-3cascadas-1.jpg',
      'assets/img/tour-3cascadas-2.jpg',
      'assets/img/tour-perdida-1.jpg'
    ]
  },
  {
    id: 'cascada-perdida',
    name: 'Cascada "Perdida"',
    category: 'cascadas',
    categoryLabel: 'Cascadas',
    price: 50000,
    difficulty: 'Baja',
    difficultyClass: 'diff-baja',
    difficultyNote: 'Baja (Sin acceso a vehículos)',
    startTime: '08:00 AM',
    duration: '1 a 3 horas',
    distance: '0.5 km',
    terrain: 'Caminos artesanales de piedra y de herradura',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Caminata guiada por senderos naturales donde podrás apreciar la fauna de la región. Conocerás el Pozo de la Fertilidad, la Finca La Helenita y, como cierre, la imponente Cascada Perdida.',
    includes: [
      'Guía turístico local',
      'Hidratación',
      'Transporte hasta el punto de salida',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados'
    ],
    tags: ['Apto todo público', 'Transporte', 'Seguro médico'],
    recommendations:
      'Usar ropa cómoda, tenis o botas, gorra, bloqueador solar y/o repelente de mosquitos.',
    restrictions: 'Apto para todo público.',
    images: [
      'assets/img/tour-perdida-1.jpg',
      'assets/img/tour-perdida-2.jpg',
      'assets/img/tour-3cascadas-1.jpg'
    ]
  },
  {
    id: 'mirador-al-cielo',
    name: 'Mirador "Al Cielo"',
    category: 'miradores',
    categoryLabel: 'Miradores',
    price: 60000,
    difficulty: 'Baja',
    difficultyClass: 'diff-baja',
    difficultyNote: 'Baja (Sin acceso a vehículos)',
    startTime: '06:00 AM / 02:00 PM',
    duration: '1 a 3 horas',
    distance: '0.5 km',
    terrain: 'Caminos artesanales de piedra y de herradura',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Caminata por antiguos caminos de herradura ascendiendo a la montaña El Cielo, donde desde el inicio disfrutarás de vistas panorámicas inigualables sobre Pueblo Bello y la Sierra Nevada.',
    includes: [
      'Guía turístico local',
      'Hidratación',
      'Transporte hasta el punto de salida',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados',
      'Merienda y almuerzo incluidos'
    ],
    tags: ['Merienda y almuerzo', 'Transporte', 'Seguro médico'],
    recommendations:
      'Usar ropa cómoda, tenis o botas, gorra, bloqueador solar y/o repelente de mosquitos.',
    restrictions: 'No apto para personas con movilidad reducida.',
    images: [
      'assets/img/tour-alcielo-1.jpg',
      'assets/img/tour-alcielo-2.jpg',
      'assets/img/tour-alcielo-3.jpg'
    ]
  },
  {
    id: 'mirador-montes-grandes',
    name: 'Mirador "Montes Grandes"',
    category: 'miradores',
    categoryLabel: 'Miradores',
    price: 60000,
    difficulty: 'Media',
    difficultyClass: 'diff-media',
    difficultyNote: 'Media (Sin acceso a vehículos a la cascada)',
    startTime: '08:00 AM / 02:00 PM',
    duration: '1 a 3 horas',
    distance: '3.5 km',
    terrain: 'Carretera pavimentada, caminos artesanales de piedra y herradura',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Recorrido motorizado hasta el emblemático Mirador Montes Grandes, famoso por sus vistas de montaña y escenarios fotográficos. Incluye caminata por sendero natural hasta una encantadora cascada.',
    includes: [
      'Guía turístico local',
      'Hidratación',
      'Transporte hasta el mirador',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados'
    ],
    tags: ['Mirador icónico', 'Transporte', 'Cascada', 'Seguro médico'],
    recommendations:
      'Usar ropa cómoda, tenis o botas, gorra, bloqueador solar y/o repelente de mosquitos.',
    restrictions: 'Apto para todo público hasta el mirador.',
    images: [
      'assets/img/tour-montes-mano.jpg',
      'assets/img/tour-montes-corazon.jpg',
      'assets/img/tour-alcielo-1.jpg'
    ]
  },
  {
    id: 'ruta-magica-pueblo-bello',
    name: 'Ruta Mágica en Pueblo Bello',
    category: 'cultura',
    categoryLabel: 'Cultura y Pueblo',
    price: 60000,
    difficulty: 'Baja',
    difficultyClass: 'diff-baja',
    difficultyNote: 'Baja (Recorrido en vehículo)',
    startTime: '09:00 AM / 02:00 PM',
    duration: '1 a 3 horas',
    distance: '1.5 km',
    terrain: 'Recorrido en Motocarro',
    meetingPoint: 'Hotel en Pueblo Bello',
    description:
      'Recorrido turístico por el municipio para conocer los hoteles campestres con convenio y vivir un valioso diálogo con autoridades de las comunidades indígenas sobre su cultura, cosmovisión y tradiciones.',
    includes: [
      'Guía turístico local',
      'Transporte en motocarro durante el recorrido',
      'Seguro de asistencia médica (en caso de accidentes)',
      'Permisos de ingreso a espacios privados'
    ],
    tags: ['En motocarro', 'Diálogo cultural', 'Apto todo público'],
    recommendations: 'Usar ropa cómoda, tenis, gorra y bloqueador solar.',
    restrictions: 'Apto para todo público.',
    images: [
      'assets/img/tour-pueblo-bohio.jpg',
      'assets/img/tour-pueblo-cafe.jpg',
      'assets/img/tour-pueblo-cuatrimoto.jpg'
    ]
  }
];

const GALLERY_PHOTOS = [
  {
    src: 'assets/img/tour-montes-mano.jpg',
    caption: 'Mirador Montes Grandes — Vistas de la Sierra Nevada',
    className: 'tall'
  },
  {
    src: 'assets/img/tour-alcielo-1.jpg',
    caption: 'Atardecer desde el Mirador Al Cielo sobre Pueblo Bello',
    className: 'span-2'
  },
  {
    src: 'assets/img/tour-tranquilidad-1.jpg',
    caption: 'Cascada La Tranquilidad — Agua pura de montaña',
    className: ''
  },
  {
    src: 'assets/img/tour-3cascadas-1.jpg',
    caption: 'Sendero selvático hacia Las 3 Cascadas',
    className: ''
  },
  {
    src: 'assets/img/tour-montes-corazon.jpg',
    caption: 'Arco mirador rodeado de vegetación en Montes Grandes',
    className: ''
  },
  {
    src: 'assets/img/tour-pueblo-bohio.jpg',
    caption: 'Arquitectura tradicional y hoteles campestres en Pueblo Bello',
    className: ''
  },
  {
    src: 'assets/img/tour-perdida-1.jpg',
    caption: 'Arcoíris natural en las cascadas de la Sierra',
    className: ''
  },
  {
    src: 'assets/img/tour-3cascadas-2.jpg',
    caption: 'Cascada Escondida — Experiencia Fogata Ecotravel',
    className: 'span-2'
  },
  {
    src: 'assets/img/tour-pueblo-cafe.jpg',
    caption: 'Café de origen cultivado en la Sierra Nevada',
    className: ''
  },
  {
    src: 'assets/img/tour-tranquilidad-3.jpg',
    caption: 'Aventura guiada en las 7 cascadas de La Tranquilidad',
    className: ''
  }
];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatCOP(amount) {
  return '$' + amount.toLocaleString('es-CO') + ' COP';
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   1. Sticky Header & Mobile Menu
   ========================================================================== */
const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function updateHeaderOnScroll() {
  if (window.scrollY > 36) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ==========================================================================
   2. Render Filterable Tour Cards
   ========================================================================== */
const toursGrid = document.getElementById('toursGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderTours(filter = 'all') {
  const list = filter === 'all' ? TOURS : TOURS.filter((t) => t.category === filter);

  toursGrid.innerHTML = list
    .map((tour) => {
      const waQuick = buildWhatsAppUrl(
        `Hola Fogata Ecotravel, estoy interesado(a) en el tour ${tour.name} (${formatCOP(tour.price)} por persona). ¿Me brindan disponibilidad?`
      );
      const safeName = escapeAttr(tour.name);
      return `
        <article class="tour-card" data-category="${tour.category}">
          <div class="tour-media">
            <img src="${tour.images[0]}" alt="${safeName} - Fogata Ecotravel Pueblo Bello" loading="lazy" />
            <div class="tour-badges">
              <span class="badge-cat">${tour.categoryLabel}</span>
              <span class="badge-diff ${tour.difficultyClass}">Dificultad ${tour.difficulty}</span>
            </div>
            <div class="tour-price-tag">
              <strong>$${tour.price.toLocaleString('es-CO')}</strong>
              <span>COP / persona</span>
            </div>
          </div>

          <div class="tour-body">
            <h3 class="tour-title">${tour.name}</h3>
            <p class="tour-desc">${tour.description}</p>

            <div class="tour-specs">
              <div class="spec-item">
                <small>Duración</small>
                <span>${tour.duration}</span>
              </div>
              <div class="spec-item">
                <small>Distancia</small>
                <span>${tour.distance}</span>
              </div>
              <div class="spec-item">
                <small>Inicio</small>
                <span>${tour.startTime}</span>
              </div>
            </div>

            <div class="tour-tags">
              ${tour.tags.map((tag) => `<span class="tour-tag">✓ ${tag}</span>`).join('')}
            </div>

            <div class="tour-card-actions">
              <button type="button" class="btn btn-subtle" data-open-tour="${tour.id}">
                Ver detalle completo
              </button>
              <a href="${waQuick}" target="_blank" rel="noopener noreferrer" class="btn-icon-wa" title="Reservar ${safeName} por WhatsApp" aria-label="Reservar ${safeName} por WhatsApp">
                <svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Z"/></svg>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  toursGrid.querySelectorAll('[data-open-tour]').forEach((btn) => {
    btn.addEventListener('click', () => openTourModal(btn.dataset.openTour));
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderTours(btn.dataset.filter);
  });
});

renderTours('all');

/* ==========================================================================
   3. Tour Detail Modal with Live Price Calculator
   ========================================================================== */
const tourModal = document.getElementById('tourModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openTourModal(tourId) {
  const tour = TOURS.find((t) => t.id === tourId);
  if (!tour) return;

  let people = 2;

  const safeName = escapeAttr(tour.name);
  modalBody.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-main">
        <img src="${tour.images[0]}" alt="${safeName}" />
      </div>
      <div class="modal-hero-side">
        <img src="${tour.images[1] || tour.images[0]}" alt="${safeName} vista 2" />
        <img src="${tour.images[2] || tour.images[0]}" alt="${safeName} vista 3" />
      </div>
    </div>

    <div class="modal-body-pad">
      <div class="modal-header-row">
        <div>
          <span class="eyebrow">${tour.categoryLabel} · Dificultad ${tour.difficulty}</span>
          <h2 id="modalTitle">${tour.name}</h2>
        </div>
        <div class="modal-price-pill">
          <strong>${formatCOP(tour.price)}</strong>
          <span>Valor único por persona</span>
        </div>
      </div>

      <p style="margin:0;color:var(--ink-muted);">${tour.description}</p>

      <div class="modal-meta-grid">
        <div class="meta-chip">
          <small>Hora de inicio</small>
          <strong>${tour.startTime}</strong>
        </div>
        <div class="meta-chip">
          <small>Duración</small>
          <strong>${tour.duration}</strong>
        </div>
        <div class="meta-chip">
          <small>Distancia</small>
          <strong>${tour.distance}</strong>
        </div>
        <div class="meta-chip">
          <small>Encuentro</small>
          <strong>${tour.meetingPoint}</strong>
        </div>
      </div>

      <div class="modal-details-cols">
        <div class="modal-box">
          <h4>¿Qué incluye?</h4>
          <ul>
            ${tour.includes.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-box">
          <h4>Terreno y recomendaciones</h4>
          <ul>
            <li><strong>Terreno:</strong> ${tour.terrain}.</li>
            <li><strong>Nivel:</strong> ${tour.difficultyNote}.</li>
            <li><strong>Llevar:</strong> ${tour.recommendations}</li>
          </ul>
        </div>
      </div>

      <div class="modal-alert">
        <strong>Restricciones y seguridad:</strong> ${tour.restrictions}
      </div>

      <div class="modal-booking-bar">
        <div class="stepper-wrap">
          <div class="stepper" aria-label="Cantidad de personas">
            <button type="button" id="modalMinus" aria-label="Menos personas">−</button>
            <span id="modalPeople">2</span>
            <button type="button" id="modalPlus" aria-label="Más personas">+</button>
          </div>
          <div class="total-calc">
            <span>Total estimado</span>
            <strong id="modalTotal">${formatCOP(tour.price * 2)}</strong>
          </div>
        </div>

        <a id="modalWaLink" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
          Reservar por WhatsApp
        </a>
      </div>
    </div>
  `;

  const minusBtn = document.getElementById('modalMinus');
  const plusBtn = document.getElementById('modalPlus');
  const peopleEl = document.getElementById('modalPeople');
  const totalEl = document.getElementById('modalTotal');
  const waLink = document.getElementById('modalWaLink');

  function syncBookingCalc() {
    peopleEl.textContent = String(people);
    const total = tour.price * people;
    totalEl.textContent = formatCOP(total);
    const msg =
      `Hola Fogata Ecotravel 👋, quiero reservar la experiencia:\n` +
      `• Tour: ${tour.name}\n` +
      `• Personas: ${people}\n` +
      `• Total estimado: ${formatCOP(total)}\n` +
      `¿Me confirman disponibilidad por favor?`;
    waLink.href = buildWhatsAppUrl(msg);
  }

  minusBtn.addEventListener('click', () => {
    if (people > 1) {
      people--;
      syncBookingCalc();
    }
  });
  plusBtn.addEventListener('click', () => {
    if (people < 40) {
      people++;
      syncBookingCalc();
    }
  });

  syncBookingCalc();
  tourModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeTourModal() {
  tourModal.hidden = true;
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeTourModal);
tourModal.addEventListener('click', (e) => {
  if (e.target === tourModal) closeTourModal();
});

/* ==========================================================================
   4. Photo Gallery & Lightbox
   ========================================================================== */
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

galleryGrid.innerHTML = GALLERY_PHOTOS.map(
  (photo, index) => `
    <button type="button" class="gallery-item ${photo.className}" data-photo-index="${index}" aria-label="Ver fotografía: ${photo.caption}">
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
      <span class="gallery-caption">${photo.caption}</span>
    </button>
  `
).join('');

galleryGrid.querySelectorAll('[data-photo-index]').forEach((item) => {
  item.addEventListener('click', () => {
    const photo = GALLERY_PHOTOS[Number(item.dataset.photoIndex)];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!tourModal.hidden) closeTourModal();
    if (!privacyModal.hidden) closePrivacyModal();
    if (!lightbox.hidden) closeLightbox();
  }
});

/* ==========================================================================
   4b. Privacy Policy Modal (Ley 1581 de 2012 — Habeas Data)
   ========================================================================== */
const privacyModal = document.getElementById('privacyModal');
const privacyModalClose = document.getElementById('privacyModalClose');
const acceptPrivacyBtn = document.getElementById('acceptPrivacyBtn');
const printPrivacyBtn = document.getElementById('printPrivacyBtn');
const privacyConsent = document.getElementById('privacyConsent');

function openPrivacyModal() {
  privacyModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closePrivacyModal() {
  privacyModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-privacy]').forEach((trigger) => {
  trigger.addEventListener('click', openPrivacyModal);
});

privacyModalClose.addEventListener('click', closePrivacyModal);
privacyModal.addEventListener('click', (e) => {
  if (e.target === privacyModal) closePrivacyModal();
});

acceptPrivacyBtn.addEventListener('click', () => {
  if (privacyConsent) {
    privacyConsent.checked = true;
  }
  closePrivacyModal();
});

printPrivacyBtn.addEventListener('click', () => {
  const content = document.getElementById('privacyPolicyContent').innerHTML;
  const win = window.open('', '_blank', 'width=820,height=900');
  if (!win) {
    window.print();
    return;
  }
  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Política de Privacidad — Fogata Ecotravel (ECOTRAVEL PB S.A.S.)</title>
  <style>
    body { font-family: Georgia, serif; color: #1F1814; max-width: 760px; margin: 36px auto; padding: 0 24px; line-height: 1.65; }
    h1 { font-size: 24px; margin: 0 0 6px; color: #1C4A38; }
    .meta { font-family: Arial, sans-serif; font-size: 13px; color: #5C5048; margin-bottom: 24px; padding-bottom: 14px; border-bottom: 2px solid #1C4A38; }
    h3 { font-size: 16px; color: #1C4A38; margin: 20px 0 6px; }
    p, li { font-family: Arial, sans-serif; font-size: 14px; color: #2b2420; }
    ul { padding-left: 20px; }
    li { margin-bottom: 6px; }
  </style>
</head>
<body>
  <h1>Política de Privacidad y Tratamiento de Datos Personales</h1>
  <div class="meta"><strong>ECOTRAVEL PB S.A.S.</strong> (Fogata Ecotravel) · NIT 901795856-7 · RNT N.º 194964 · Cr 4 # 8-6, Barrio El Carmen, Pueblo Bello, Cesar · ecotravelpb@gmail.com · (+57) 311 397 6688</div>
  ${content}
</body>
</html>`);
  win.document.close();
  win.focus();
  win.print();
});

/* ==========================================================================
   5. Anti-Spam Visual & Math Canvas CAPTCHA + Booking Form
   ========================================================================== */
const captchaCanvas = document.getElementById('captchaCanvas');
const captchaInput = document.getElementById('captchaInput');
const captchaHint = document.getElementById('captchaHint');
const captchaRefreshBtn = document.getElementById('captchaRefreshBtn');
const captchaModeBtn = document.getElementById('captchaModeBtn');
const bookingForm = document.getElementById('bookingForm');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const formFeedback = document.getElementById('formFeedback');
const travelDateInput = document.getElementById('travelDate');

// Set minimum selectable date to today
const todayISO = new Date().toISOString().split('T')[0];
if (travelDateInput) {
  travelDateInput.min = todayISO;
}

let captchaMode = 'code'; // 'code' or 'math'
let expectedAnswer = '';
const formLoadedAt = Date.now();

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateCaptcha() {
  const ctx = captchaCanvas.getContext('2d');
  const w = 210;
  const h = 62;
  ctx.setTransform(2, 0, 0, 2, 0, 0);

  // Warm parchment background
  ctx.clearRect(0, 0, w, h);
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#FFF8EE');
  grad.addColorStop(1, '#F1E4D3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Organic anti-OCR curves
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(28, 74, 56, 0.22)' : 'rgba(216, 78, 27, 0.2)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(randomInt(0, 25), randomInt(0, h));
    ctx.bezierCurveTo(
      randomInt(40, 100),
      randomInt(0, h),
      randomInt(110, 170),
      randomInt(0, h),
      randomInt(w - 25, w),
      randomInt(0, h)
    );
    ctx.stroke();
  }

  // Subtle noise dots
  for (let i = 0; i < 42; i++) {
    ctx.fillStyle = 'rgba(30, 20, 16, 0.16)';
    ctx.beginPath();
    ctx.arc(randomInt(4, w - 4), randomInt(4, h - 4), randomInt(1, 2), 0, Math.PI * 2);
    ctx.fill();
  }

  let displayChars = [];
  if (captchaMode === 'code') {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += alphabet[randomInt(0, alphabet.length - 1)];
    }
    expectedAnswer = code;
    displayChars = code.split('');
    captchaInput.placeholder = 'Escribe los 6 caracteres';
    captchaHint.textContent = 'No distingue mayúsculas/minúsculas.';
    captchaModeBtn.textContent = 'Cambiar a suma';
  } else {
    const a = randomInt(4, 15);
    const b = randomInt(2, 12);
    expectedAnswer = String(a + b);
    displayChars = `${a} + ${b} = ?`.split('');
    captchaInput.placeholder = 'Escribe el resultado numérico';
    captchaHint.textContent = 'Resuelve la suma para continuar.';
    captchaModeBtn.textContent = 'Cambiar a código';
  }

  const palette = ['#1E1410', '#1C4A38', '#B53D11', '#4A2C1E'];
  const spacing = (w - 28) / displayChars.length;

  displayChars.forEach((ch, i) => {
    ctx.save();
    const x = 18 + i * spacing + spacing * 0.3;
    const y = h / 2 + randomInt(-5, 6);
    ctx.translate(x, y);
    ctx.rotate((randomInt(-16, 16) * Math.PI) / 180);
    ctx.font = `800 ${captchaMode === 'code' ? randomInt(23, 27) : 22}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = palette[i % palette.length];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });

  captchaInput.value = '';
}

captchaRefreshBtn.addEventListener('click', () => {
  generateCaptcha();
  setFeedback('', '');
});

captchaModeBtn.addEventListener('click', () => {
  captchaMode = captchaMode === 'code' ? 'math' : 'code';
  generateCaptcha();
  setFeedback('', '');
});

function setFeedback(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = 'form-feedback' + (type ? ` ${type}` : '');
}

function validateAndCollectForm() {
  // 1. Honeypot & bot speed guard
  const hp = document.getElementById('website_url').value.trim();
  if (hp !== '') {
    setFeedback('Solicitud bloqueada por protección anti-spam.', 'error');
    return null;
  }
  if (Date.now() - formLoadedAt < 1200) {
    setFeedback('Por favor tómate un momento para completar el formulario.', 'error');
    return null;
  }

  // 2. Required fields
  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const tour = document.getElementById('tourSelect').value;
  const date = document.getElementById('travelDate').value;
  const people = document.getElementById('peopleCount').value;
  const notes = document.getElementById('notes').value.trim();

  if (!fullName || !phone || !tour || !date || !people) {
    setFeedback('Por favor completa todos los campos obligatorios marcados con *.', 'error');
    return null;
  }

  // 3. Privacy Policy consent
  if (privacyConsent && !privacyConsent.checked) {
    setFeedback('Debes aceptar la Política de Privacidad y Tratamiento de Datos para continuar.', 'error');
    privacyConsent.focus();
    return null;
  }

  // 4. CAPTCHA verification
  const userAnswer = captchaInput.value.trim().toUpperCase();
  if (!userAnswer) {
    setFeedback('Por favor completa la verificación CAPTCHA anti-spam.', 'error');
    captchaInput.focus();
    return null;
  }
  if (userAnswer !== expectedAnswer.toUpperCase()) {
    setFeedback('El código CAPTCHA no coincide. Se generó uno nuevo, inténtalo nuevamente.', 'error');
    generateCaptcha();
    captchaInput.focus();
    return null;
  }

  return { fullName, phone, email, tour, date, people, notes };
}

function buildBookingSummaryText(data) {
  return (
    `Hola Fogata Ecotravel 👋, deseo solicitar una reserva / cotización:\n\n` +
    `• Nombre: ${data.fullName}\n` +
    `• Teléfono: ${data.phone}\n` +
    (data.email ? `• Correo: ${data.email}\n` : '') +
    `• Experiencia: ${data.tour}\n` +
    `• Fecha tentativa: ${data.date}\n` +
    `• Personas: ${data.people}\n` +
    (data.notes ? `• Comentarios: ${data.notes}\n` : '') +
    `\nEnviado desde la web oficial de Fogata Ecotravel.`
  );
}

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = validateAndCollectForm();
  if (!data) return;

  const waUrl = buildWhatsAppUrl(buildBookingSummaryText(data));
  setFeedback('¡Verificación correcta! Abriendo WhatsApp con tu solicitud lista para enviar...', 'success');
  generateCaptcha();
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

sendEmailBtn.addEventListener('click', () => {
  const data = validateAndCollectForm();
  if (!data) return;

  const subject = `Cotización Web — ${data.tour} (${data.fullName})`;
  const body = buildBookingSummaryText(data);
  const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setFeedback('¡Verificación correcta! Abriendo tu correo con los datos listos...', 'success');
  generateCaptcha();
  window.location.href = mailUrl;
});

generateCaptcha();

// Footer year
const yearEl = document.getElementById('currentYear');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
