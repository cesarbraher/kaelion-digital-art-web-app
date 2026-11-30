/**
 * KAELION - Digital Art | Lógica interactiva de la Landing Page
 */

const PORTFOLIO_LOGOS = [
  { file: 'aifesa-construcciones.svg', name: 'AIFESA Construcciones', category: 'industria', label: 'Industria & Construcción' },
  { file: 'alta-linea.svg', name: 'Alta Línea', category: 'industria', label: 'Industria & Construcción' },
  { file: 'balsa-ingenieria-y-gruas.svg', name: 'Balsa Ingeniería y Grúas', category: 'industria', label: 'Industria & Construcción' },
  { file: 'ipar-automatizacion-industrial.svg', name: 'IPAR Automatización', category: 'industria', label: 'Industria & Construcción' },
  { file: 'ir-rentals.svg', name: 'IR Rentals', category: 'industria', label: 'Industria & Construcción' },
  { file: 'rumbo-autotransporte.svg', name: 'Rumbo Autotransporte', category: 'industria', label: 'Industria & Construcción' },
  { file: 'tesla-transformadores.svg', name: 'Tesla Transformadores', category: 'industria', label: 'Industria & Construcción' },

  { file: 'cheve-ya.svg', name: 'Cheve Ya', category: 'gastronomia', label: 'Gastronomía & Bebidas' },
  { file: 'espiritu-de-mi-terra.svg', name: 'Espíritu de mi Terra', category: 'gastronomia', label: 'Gastronomía & Bebidas' },
  { file: 'finca-tellez-mezcal.svg', name: 'Finca Téllez Mezcal', category: 'gastronomia', label: 'Gastronomía & Bebidas' },
  { file: 'los-apaches-tequila.svg', name: 'Los Apaches Tequila', category: 'gastronomia', label: 'Gastronomía & Bebidas' },
  { file: 'salon-mexico.svg', name: 'Salón México', category: 'gastronomia', label: 'Gastronomía & Bebidas' },
  { file: 'suzzete.svg', name: 'Suzzete', category: 'gastronomia', label: 'Gastronomía & Bebidas' },

  { file: 'daniella-cano-psicologa.svg', name: 'Daniella Cano Psicóloga', category: 'corporativo', label: 'Corporativo & Servicios' },
  { file: 'distvbax.svg', name: 'Distvbax', category: 'corporativo', label: 'Corporativo & Servicios' },
  { file: 'maciel-y-asociados.svg', name: 'Maciel y Asociados', category: 'corporativo', label: 'Corporativo & Servicios' },
  { file: 'n4x-nacion-forex.svg', name: 'N4X Nación Forex', category: 'corporativo', label: 'Corporativo & Servicios' },
  { file: 'soonpro.svg', name: 'SoonPro', category: 'corporativo', label: 'Corporativo & Servicios' },
  { file: 'vivayah.svg', name: 'Vivayah', category: 'corporativo', label: 'Corporativo & Servicios' },

  { file: 'dj-montera.svg', name: 'DJ Montera', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'estambul-arte-y-decoracion.svg', name: 'Estambul Arte y Decoración', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'imperial-azteca.svg', name: 'Imperial Azteca', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'quinta-las-puertas.svg', name: 'Quinta Las Puertas', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'ramadar-santuario-forestal.svg', name: 'Ramadar Santuario Forestal', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'sky-p-ecualizador.svg', name: 'Sky-P Ecualizador', category: 'cultura', label: 'Música, Arte & Eventos' },
  { file: 'sky-p-onda.svg', name: 'Sky-P Onda', category: 'cultura', label: 'Música, Arte & Eventos' },

  { file: 'elecciones-queretaro.svg', name: 'Elecciones Querétaro', category: 'institucional', label: 'Institucional & Social' },
  { file: 'unidos-somos-mas-grandes.svg', name: 'Unidos Somos Más Grandes', category: 'institucional', label: 'Institucional & Social' }
];

const PROCESS_DATA = {
  logotipos: [
    {
      num: '01',
      title: 'Asesoría Inicial',
      desc: 'Solicitas información a través de nuestros canales oficiales y recibes todos los detalles previos a tu contratación.'
    },
    {
      num: '02',
      title: 'Compra y Garantía',
      desc: 'Adquieres el servicio por Mercado Pago (hasta 3 MSI) o PayPal y envías tu comprobante por WhatsApp. Retención de garantía por 3 días.'
    },
    {
      num: '03',
      title: 'Cuestionario Estratégico',
      desc: 'Definimos las características de tu logotipo, imagotipo, isologo o isotipo recopilando ideas, especificaciones y referencias.'
    },
    {
      num: '04',
      title: 'Bocetaje y Propuesta',
      desc: 'En un máximo de 4 días hábiles desarrollamos la propuesta inicial combinando geometría áurea, Adobe Creative Suite e IA.'
    },
    {
      num: '05',
      title: 'Ajustes y Entrega Vectorial',
      desc: 'Aplicamos ajustes a detalle y en máximo 3 días hábiles entregamos tus archivos finales: PNG, JPG, PDF, PSD, AI y SVG.'
    }
  ],
  web: [
    {
      num: '01',
      title: 'Contacto y Asesoría',
      desc: 'Conversamos sobre los objetivos de tu empresa o proyecto para definir el alcance ideal de tu Landing Page.'
    },
    {
      num: '02',
      title: 'Compra Segura',
      desc: 'Realizas el pago mediante el enlace oficial de Mercado Pago o PayPal con garantía de retención de hasta 3 días.'
    },
    {
      num: '03',
      title: 'Briefing y Materiales',
      desc: 'Envías tu comprobante por WhatsApp y completas el cuestionario con textos, logotipos, paleta, multimedia y enlaces.'
    },
    {
      num: '04',
      title: 'Desarrollo y Revisión',
      desc: 'En máximo 8 días hábiles publicamos la propuesta en tu dominio. Cuentas con 2 rondas de ajustes (hasta 3 propuestas).'
    },
    {
      num: '05',
      title: 'Entrega de Activos',
      desc: 'Recibes el repositorio completo editable, titularidad del dominio .com por 1 año y todos los recursos gráficos generados.'
    }
  ],
  flyers: [
    {
      num: '01',
      title: 'Contacto Directo',
      desc: 'Te comunicas vía WhatsApp Business para solicitar información o iniciar el diseño de tu flyer digital o impreso.'
    },
    {
      num: '02',
      title: 'Compra y Garantía',
      desc: 'Aclaramos dudas y realizas el pago mediante Mercado Pago o PayPal con respaldo de garantía por 3 días.'
    },
    {
      num: '03',
      title: 'Briefing y Recursos',
      desc: 'Envías descripción, formatos, medidas, fotografías, logotipos, paleta de colores y manual de identidad si cuentas con él.'
    },
    {
      num: '04',
      title: 'Propuesta Inicial',
      desc: 'En un plazo máximo de 3 días recibes la propuesta en alta resolución (PNG y JPG) para solicitar ajustes en una ocasión.'
    },
    {
      num: '05',
      title: 'Entrega Final',
      desc: 'En máximo 3 días hábiles tras tus observaciones enviamos PNG, JPG y editables (PDF, PSD, AI) por correo y WhatsApp.'
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const portfolioGrid = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const processGrid = document.getElementById('process-grid');
  const processTabs = document.querySelectorAll('[data-process]');

  // Navegación móvil
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Renderizado del Portafolio de Logotipos
  function renderPortfolio(category = 'all') {
    if (!portfolioGrid) return;
    const filtered = category === 'all'
      ? PORTFOLIO_LOGOS
      : PORTFOLIO_LOGOS.filter((item) => item.category === category);

    portfolioGrid.innerHTML = '';
    filtered.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'logo-card';
      card.setAttribute('aria-label', `Ver logotipo de ${item.name}`);
      card.innerHTML = `
        <div class="logo-card__stage">
          <img class="logo-card__img" src="assets/portafolio/${item.file}" alt="Logotipo ${item.name}" loading="lazy" />
        </div>
        <span class="logo-card__name">${item.name}</span>
        <span class="logo-card__cat">${item.label}</span>
      `;
      card.addEventListener('click', () => openModal(item));
      portfolioGrid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPortfolio(btn.dataset.filter);
    });
  });

  renderPortfolio('all');

  // Renderizado del Proceso de Trabajo
  function renderProcess(key = 'logotipos') {
    if (!processGrid) return;
    const steps = PROCESS_DATA[key] || PROCESS_DATA.logotipos;
    processGrid.innerHTML = steps.map((step) => `
      <article class="process-step">
        <span class="process-step__num">${step.num}</span>
        <h4>${step.title}</h4>
        <p>${step.desc}</p>
      </article>
    `).join('');
  }

  processTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      processTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      renderProcess(tab.dataset.process);
    });
  });

  renderProcess('logotipos');

  // Lightbox Modal para Logotipos
  const modal = document.getElementById('logo-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCat = document.getElementById('modal-category');
  const modalImg = document.getElementById('modal-img');
  const modalStage = document.getElementById('modal-stage');
  const modalCta = document.getElementById('modal-cta');
  const modalClose = document.getElementById('modal-close');
  const surfaceBtns = document.querySelectorAll('[data-surface]');

  function openModal(item) {
    if (!modal) return;
    modalTitle.textContent = item.name;
    modalCat.textContent = item.label;
    modalImg.src = `assets/portafolio/${item.file}`;
    modalImg.alt = `Logotipo oficial ${item.name}`;
    const msg = encodeURIComponent(`¡Saludos! Vi el logotipo de "${item.name}" en el portafolio de KAELION Digital Art y me gustaría cotizar un diseño de identidad similar.`);
    modalCta.href = `https://wa.me/525664213308?text=${msg}`;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  surfaceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      surfaceBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (btn.dataset.surface === 'ceniza') {
        modalStage.classList.add('is-light');
      } else {
        modalStage.classList.remove('is-light');
      }
    });
  });

  // Formulario de Contacto -> WhatsApp Business y Correo
  const contactForm = document.getElementById('contact-form');
  const emailSendBtn = document.getElementById('send-email-btn');

  function buildContactPayload() {
    const name = document.getElementById('contact-name').value.trim();
    const service = document.getElementById('contact-service').value;
    const message = document.getElementById('contact-message').value.trim();
    return {
      name: name || 'Cliente interesado',
      service,
      message: message || 'Solicito información y asesoría para mi proyecto.'
    };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, service, message } = buildContactPayload();
      const text = encodeURIComponent(
        `¡Saludos! Soy ${name}. Me interesa el servicio de: ${service}.\n\nDetalles de mi proyecto:\n${message}`
      );
      window.open(`https://wa.me/525664213308?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }

  if (emailSendBtn) {
    emailSendBtn.addEventListener('click', () => {
      const { name, service, message } = buildContactPayload();
      const subject = encodeURIComponent(`Solicitud de Cotización: ${service} — ${name}`);
      const body = encodeURIComponent(
        `Hola equipo de KAELION Digital Art,\n\nMi nombre es ${name} y estoy interesado(a) en: ${service}.\n\nDetalles:\n${message}\n\nQuedo atento(a) a su respuesta.`
      );
      window.location.href = `mailto:me@kaelion.art?subject=${subject}&body=${body}`;
    });
  }
});
