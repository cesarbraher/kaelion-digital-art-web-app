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

  /* ========================================================================
     Acceso Redes & Centro de Publicación Multi-Red
     ======================================================================== */
  const AUTH_USER = 'ABUN';
  const AUTH_PASS = 'ABBA';
  const SESSION_KEY = 'kaelion_social_auth';
  const CONFIG_KEY = 'kaelion_social_config';
  const HISTORY_KEY = 'kaelion_social_history';

  const openAccessBtn = document.getElementById('open-social-access');
  const loginModal = document.getElementById('social-login-modal');
  const loginCloseBtn = document.getElementById('login-modal-close');
  const loginForm = document.getElementById('social-login-form');
  const loginError = document.getElementById('login-error');
  const socialHub = document.getElementById('social-hub');
  const hubCloseBtn = document.getElementById('hub-close-btn');
  const hubLogoutBtn = document.getElementById('hub-logout-btn');
  const hubBadge = document.getElementById('hub-connected-badge');

  function openSocialHub() {
    if (loginModal) loginModal.classList.remove('is-open');
    if (socialHub) {
      socialHub.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      loadSavedApiConfig();
      renderHistory();
    }
  }

  function closeSocialHub() {
    if (socialHub) {
      socialHub.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  if (openAccessBtn) {
    openAccessBtn.addEventListener('click', () => {
      if (sessionStorage.getItem(SESSION_KEY) === 'authenticated') {
        openSocialHub();
      } else if (loginModal) {
        if (loginError) loginError.classList.remove('is-visible');
        loginModal.classList.add('is-open');
        const userInput = document.getElementById('login-user');
        if (userInput) setTimeout(() => userInput.focus(), 80);
      }
    });
  }

  if (loginCloseBtn && loginModal) {
    loginCloseBtn.addEventListener('click', () => loginModal.classList.remove('is-open'));
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) loginModal.classList.remove('is-open');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('login-user').value.trim();
      const pass = document.getElementById('login-pass').value;
      if (user === AUTH_USER && pass === AUTH_PASS) {
        sessionStorage.setItem(SESSION_KEY, 'authenticated');
        loginForm.reset();
        openSocialHub();
      } else if (loginError) {
        loginError.classList.add('is-visible');
      }
    });
  }

  if (hubCloseBtn) hubCloseBtn.addEventListener('click', closeSocialHub);
  if (hubLogoutBtn) {
    hubLogoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem(SESSION_KEY);
      closeSocialHub();
    });
  }

  // Tabs internos del Social Hub
  const hubTabs = document.querySelectorAll('[data-hub-tab]');
  const hubPanels = {
    composer: document.getElementById('hub-panel-composer'),
    connections: document.getElementById('hub-panel-connections'),
    payments: document.getElementById('hub-panel-payments'),
    history: document.getElementById('hub-panel-history')
  };

  hubTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      hubTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      Object.values(hubPanels).forEach((p) => p && p.classList.remove('is-active'));
      const target = hubPanels[tab.dataset.hubTab];
      if (target) target.classList.add('is-active');
    });
  });

  // Selector de Redes y Tipo de Post
  const networkCheckboxes = document.querySelectorAll('input[name="target-network"]');
  const previewTargets = document.getElementById('preview-targets');
  const postTypeBtns = document.querySelectorAll('[data-post-type]');
  let currentPostType = 'texto';

  function updateNetworkSelectionUI() {
    const selectedLabels = [];
    networkCheckboxes.forEach((cb) => {
      const label = cb.closest('.network-toggle');
      if (cb.checked) {
        label && label.classList.add('is-checked');
        selectedLabels.push(label ? label.querySelector('span').textContent : cb.value);
      } else {
        label && label.classList.remove('is-checked');
      }
    });
    if (previewTargets) {
      previewTargets.textContent = selectedLabels.length ? selectedLabels.join(' · ') : 'Ninguna red seleccionada';
    }
  }

  networkCheckboxes.forEach((cb) => cb.addEventListener('change', updateNetworkSelectionUI));

  postTypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      postTypeBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentPostType = btn.dataset.postType;
    });
  });

  // Vista previa en vivo y contador de X
  const postTitleInput = document.getElementById('post-title');
  const postTextInput = document.getElementById('post-text');
  const postHashtagsInput = document.getElementById('post-hashtags');
  const previewTextEl = document.getElementById('preview-text-content');
  const xCharCount = document.getElementById('x-char-count');
  const xCharCounter = document.getElementById('x-char-counter');

  function updateLivePreview() {
    const title = postTitleInput ? postTitleInput.value.trim() : '';
    const body = postTextInput ? postTextInput.value : '';
    const tags = postHashtagsInput ? postHashtagsInput.value.trim() : '';
    const combined = [title, body, tags].filter(Boolean).join('\n\n');
    if (previewTextEl) {
      previewTextEl.textContent = combined || 'Tu texto aparecerá aquí en tiempo real...';
    }
    const xLen = [body, tags].filter(Boolean).join(' ').length;
    if (xCharCount) xCharCount.textContent = `${xLen} / 280`;
    if (xCharCounter) xCharCounter.classList.toggle('is-over', xLen > 280);
  }

  [postTitleInput, postTextInput, postHashtagsInput].forEach((el) => {
    if (el) el.addEventListener('input', updateLivePreview);
  });

  // Manejo de archivo multimedia (Imagen o Video)
  const mediaFileInput = document.getElementById('post-media-file');
  const mediaPreviewBox = document.getElementById('media-preview-box');
  const mediaPreviewImg = document.getElementById('media-preview-img');
  const mediaPreviewVideo = document.getElementById('media-preview-video');
  const previewMediaClone = document.getElementById('preview-media-clone');
  const clearMediaBtn = document.getElementById('clear-media-btn');
  let selectedFile = null;
  let selectedMediaDataUrl = null;

  function clearMediaSelection() {
    selectedFile = null;
    selectedMediaDataUrl = null;
    if (mediaFileInput) mediaFileInput.value = '';
    if (mediaPreviewBox) mediaPreviewBox.classList.remove('is-visible');
    if (mediaPreviewImg) { mediaPreviewImg.style.display = 'none'; mediaPreviewImg.src = ''; }
    if (mediaPreviewVideo) { mediaPreviewVideo.style.display = 'none'; mediaPreviewVideo.src = ''; }
    if (previewMediaClone) previewMediaClone.innerHTML = '';
  }

  if (clearMediaBtn) clearMediaBtn.addEventListener('click', clearMediaSelection);

  if (mediaFileInput) {
    mediaFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      selectedFile = file;
      const objectUrl = URL.createObjectURL(file);
      mediaPreviewBox.classList.add('is-visible');

      if (file.type.startsWith('image/')) {
        mediaPreviewImg.src = objectUrl;
        mediaPreviewImg.style.display = 'block';
        mediaPreviewVideo.style.display = 'none';
        previewMediaClone.innerHTML = `<img src="${objectUrl}" alt="Vista previa multimedia" style="max-height:200px;border-radius:6px;border:1px solid var(--grafito);" />`;
        const reader = new FileReader();
        reader.onload = () => { selectedMediaDataUrl = reader.result; };
        reader.readAsDataURL(file);
      } else if (file.type.startsWith('video/')) {
        mediaPreviewVideo.src = objectUrl;
        mediaPreviewVideo.style.display = 'block';
        mediaPreviewImg.style.display = 'none';
        previewMediaClone.innerHTML = `<video src="${objectUrl}" controls style="max-height:200px;width:100%;border-radius:6px;border:1px solid var(--grafito);"></video>`;
      }
    });
  }

  // Configuración de APIs y Webhook
  function getSavedConfig() {
    try {
      return JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function loadSavedApiConfig() {
    const cfg = getSavedConfig();
    const fields = {
      'api-webhook-url': cfg.webhookUrl || '',
      'cfg-fb-id': cfg.fbId || '',
      'cfg-fb-token': cfg.fbToken || '',
      'cfg-ig-id': cfg.igId || '',
      'cfg-ig-token': cfg.igToken || '',
      'cfg-x-key': cfg.xKey || '',
      'cfg-x-token': cfg.xToken || '',
      'cfg-yt-channel': cfg.ytChannel || '',
      'cfg-yt-token': cfg.ytToken || '',
      'cfg-tt-key': cfg.ttKey || '',
      'cfg-tt-token': cfg.ttToken || ''
    };
    Object.entries(fields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });

    const connectedCount = [
      cfg.fbId && cfg.fbToken,
      cfg.igId && cfg.igToken,
      cfg.xKey && cfg.xToken,
      cfg.ytChannel && cfg.ytToken,
      cfg.ttKey && cfg.ttToken
    ].filter(Boolean).length;

    if (hubBadge) {
      hubBadge.textContent = cfg.webhookUrl
        ? `${connectedCount} / 5 APIs · Webhook activo`
        : `${connectedCount} / 5 redes conectadas`;
    }
  }

  function saveApiConfig() {
    const cfg = {
      webhookUrl: (document.getElementById('api-webhook-url')?.value || '').trim(),
      fbId: (document.getElementById('cfg-fb-id')?.value || '').trim(),
      fbToken: (document.getElementById('cfg-fb-token')?.value || '').trim(),
      igId: (document.getElementById('cfg-ig-id')?.value || '').trim(),
      igToken: (document.getElementById('cfg-ig-token')?.value || '').trim(),
      xKey: (document.getElementById('cfg-x-key')?.value || '').trim(),
      xToken: (document.getElementById('cfg-x-token')?.value || '').trim(),
      ytChannel: (document.getElementById('cfg-yt-channel')?.value || '').trim(),
      ytToken: (document.getElementById('cfg-yt-token')?.value || '').trim(),
      ttKey: (document.getElementById('cfg-tt-key')?.value || '').trim(),
      ttToken: (document.getElementById('cfg-tt-token')?.value || '').trim()
    };
    localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
    loadSavedApiConfig();
    alert('Configuración guardada correctamente.');
  }

  const saveWebhookBtn = document.getElementById('save-webhook-btn');
  const saveAllApisBtn = document.getElementById('save-all-apis-btn');
  if (saveWebhookBtn) saveWebhookBtn.addEventListener('click', saveApiConfig);
  if (saveAllApisBtn) saveAllApisBtn.addEventListener('click', saveApiConfig);

  // Historial de publicaciones
  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function renderHistory() {
    const listEl = document.getElementById('publish-history-list');
    if (!listEl) return;
    const history = getHistory();
    if (!history.length) {
      listEl.innerHTML = '<p style="color: var(--ceniza-muted); font-size: 0.92rem;">Aún no hay publicaciones registradas.</p>';
      return;
    }
    listEl.innerHTML = history.map((item) => `
      <div class="history-item">
        <div>
          <strong style="color: var(--ceniza-bright); display: block; margin-bottom: 4px;">${item.title || 'Publicación Multi-Red'} (${item.type.toUpperCase()})</strong>
          <p style="font-size: 0.88rem; color: var(--ceniza); margin-bottom: 6px;">${item.text.slice(0, 140)}${item.text.length > 140 ? '...' : ''}</p>
          <span style="font-size: 0.78rem; color: var(--ceniza-muted);">Redes: ${item.networks.join(', ')} · ${item.date}</span>
        </div>
        <span class="status-pill ${item.dispatched ? 'status-pill--ok' : 'status-pill--pending'}">
          ${item.dispatched ? 'Enviado' : 'Guardado / Local'}
        </span>
      </div>
    `).join('');
  }

  const clearHistoryBtn = document.getElementById('clear-history-btn');
  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
    });
  }

  // Envío / Publicación Simultánea
  const publishForm = document.getElementById('social-publish-form');
  const publishResultsEl = document.getElementById('publish-results');

  if (publishForm) {
    publishForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const targets = Array.from(networkCheckboxes).filter((cb) => cb.checked).map((cb) => cb.value);
      if (!targets.length) {
        alert('Selecciona al menos una red social para publicar.');
        return;
      }

      const title = postTitleInput ? postTitleInput.value.trim() : '';
      const text = postTextInput ? postTextInput.value.trim() : '';
      const hashtags = postHashtagsInput ? postHashtagsInput.value.trim() : '';
      const cfg = getSavedConfig();

      publishResultsEl.classList.add('is-visible');
      publishResultsEl.innerHTML = '<div class="result-row"><span>Procesando envío simultáneo...</span></div>';

      let webhookDispatched = false;
      let serverResults = null;
      if (cfg.webhookUrl) {
        try {
          const formData = new FormData();
          formData.append('networks', JSON.stringify(targets));
          formData.append('type', currentPostType);
          formData.append('title', title);
          formData.append('text', `${text}\n\n${hashtags}`.trim());
          formData.append('credentials', JSON.stringify(cfg));
          if (selectedFile) formData.append('media', selectedFile);

          const res = await fetch(cfg.webhookUrl, { method: 'POST', body: formData });
          webhookDispatched = res.ok;
          const json = await res.json().catch(() => null);
          if (json && json.results) serverResults = json.results;
        } catch {
          webhookDispatched = false;
        }
      }

      const networkNames = {
        facebook: 'Facebook (kaeliondigitalart)',
        instagram: 'Instagram (@kaelionart)',
        x: 'X / Twitter (@kaleionart)',
        youtube: 'YouTube (@kaleionart)',
        tiktok: 'TikTok (@kaleionart)'
      };

      const rowsHtml = targets.map((net) => {
        if (serverResults && serverResults[net]) {
          const r = serverResults[net];
          return `
            <div class="result-row">
              <span>${networkNames[net] || net}</span>
              <span class="status-pill ${r.ok ? 'status-pill--ok' : 'status-pill--pending'}">
                ${r.ok ? `Publicado (ID: ${r.id || 'OK'})` : r.error}
              </span>
            </div>
          `;
        }

        const hasCreds =
          (net === 'facebook' && cfg.fbId && cfg.fbToken) ||
          (net === 'instagram' && cfg.igId && cfg.igToken) ||
          (net === 'x' && cfg.xKey && cfg.xToken) ||
          (net === 'youtube' && cfg.ytChannel && cfg.ytToken) ||
          (net === 'tiktok' && cfg.ttKey && cfg.ttToken);

        const ok = webhookDispatched || hasCreds;
        return `
          <div class="result-row">
            <span>${networkNames[net] || net}</span>
            <span class="status-pill ${ok ? 'status-pill--ok' : 'status-pill--pending'}">
              ${webhookDispatched ? 'Enviado vía Webhook' : hasCreds ? 'Credenciales listas (requiere Webhook/Backend)' : 'Falta configurar API'}
            </span>
          </div>
        `;
      }).join('');

      publishResultsEl.innerHTML = rowsHtml;

      const history = getHistory();
      history.unshift({
        title,
        type: currentPostType,
        text: `${text} ${hashtags}`.trim(),
        networks: targets,
        dispatched: webhookDispatched,
        date: new Date().toLocaleString('es-MX')
      });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 30)));
      renderHistory();
    });
  }

  /* ========================================================================
     Pasarelas de Pago: Stripe & Mercado Pago
     ======================================================================== */
  const PAYMENTS_KEY = 'kaelion_payments_config';
  const OFFICIAL_MP_LINKS = {
    flyers: 'https://mpago.la/1hZGYGx',
    logotipos: 'https://mpago.la/2KFCWQS',
    web: 'https://mpago.la/1SLUq37'
  };
  const SERVICE_LABELS = {
    flyers: 'Diseño Gráfico de Flyers ($360 MXN)',
    logotipos: 'Diseño Original de Logotipos ($700 MXN)',
    web: 'Diseño de Página Web / Landing Page ($1,850 MXN)'
  };

  function getPaymentsConfig() {
    try {
      return JSON.parse(localStorage.getItem(PAYMENTS_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function loadPaymentsConfig() {
    const cfg = getPaymentsConfig();
    const map = {
      'pay-server-url': cfg.serverUrl || '',
      'pay-stripe-flyers': cfg.stripeFlyers || '',
      'pay-stripe-logos': cfg.stripeLogos || '',
      'pay-stripe-web': cfg.stripeWeb || ''
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });
  }

  loadPaymentsConfig();

  const savePaymentsBtn = document.getElementById('save-payments-btn');
  if (savePaymentsBtn) {
    savePaymentsBtn.addEventListener('click', () => {
      const cfg = {
        serverUrl: (document.getElementById('pay-server-url')?.value || '').trim().replace(/\/+$/, ''),
        stripeFlyers: (document.getElementById('pay-stripe-flyers')?.value || '').trim(),
        stripeLogos: (document.getElementById('pay-stripe-logos')?.value || '').trim(),
        stripeWeb: (document.getElementById('pay-stripe-web')?.value || '').trim()
      };
      localStorage.setItem(PAYMENTS_KEY, JSON.stringify(cfg));
      alert('Configuración de pagos (Stripe & Mercado Pago) guardada.');
    });
  }

  // Manejo de botones de pago en las tarjetas de servicio
  document.querySelectorAll('[data-pay-gateway]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const gateway = btn.dataset.payGateway;
      const serviceId = btn.dataset.service;
      const cfg = getPaymentsConfig();
      const originalText = btn.textContent;

      if (gateway === 'mercadopago') {
        if (cfg.serverUrl) {
          try {
            btn.disabled = true;
            btn.textContent = 'Conectando con Mercado Pago...';
            const res = await fetch(`${cfg.serverUrl}/api/payments/mercadopago`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ serviceId, returnUrl: window.location.origin + window.location.pathname })
            });
            const data = await res.json();
            if (data && data.url) {
              window.open(data.url, '_blank', 'noopener,noreferrer');
              return;
            }
          } catch {
            // Respaldo automático al enlace oficial
          } finally {
            btn.disabled = false;
            btn.textContent = originalText;
          }
        }
        window.open(OFFICIAL_MP_LINKS[serviceId], '_blank', 'noopener,noreferrer');
        return;
      }

      if (gateway === 'stripe') {
        if (cfg.serverUrl) {
          try {
            btn.disabled = true;
            btn.textContent = 'Abriendo Stripe Checkout...';
            const res = await fetch(`${cfg.serverUrl}/api/payments/stripe`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ serviceId, returnUrl: window.location.origin + window.location.pathname })
            });
            const data = await res.json();
            if (res.ok && data && data.url) {
              window.location.href = data.url;
              return;
            }
          } catch {
            // Si falla el servidor, intenta enlace directo
          } finally {
            btn.disabled = false;
            btn.textContent = originalText;
          }
        }

        const directLinks = {
          flyers: cfg.stripeFlyers,
          logotipos: cfg.stripeLogos,
          web: cfg.stripeWeb
        };
        if (directLinks[serviceId]) {
          window.open(directLinks[serviceId], '_blank', 'noopener,noreferrer');
          return;
        }

        const msg = encodeURIComponent(
          `¡Saludos! Me gustaría pagar con Stripe (tarjeta internacional) el servicio: ${SERVICE_LABELS[serviceId] || serviceId}.`
        );
        window.open(`https://wa.me/525664213308?text=${msg}`, '_blank', 'noopener,noreferrer');
      }
    });
  });

  // Mostrar confirmación si regresa de Stripe o Mercado Pago
  const params = new URLSearchParams(window.location.search);
  const pagoStatus = params.get('pago');
  const pasarela = params.get('pasarela');
  const servicio = params.get('servicio');
  const statusBanner = document.getElementById('payment-status-banner');
  if (pagoStatus && statusBanner) {
    statusBanner.style.display = 'flex';
    const gatewayLabel = pasarela === 'stripe' ? 'Stripe' : 'Mercado Pago';
    if (pagoStatus === 'exito') {
      statusBanner.innerHTML = `
        <div class="guarantee-banner__info">
          <p><strong>¡Pago confirmado vía ${gatewayLabel}!</strong> Gracias por contratar <em>${SERVICE_LABELS[servicio] || 'tu servicio'}</em>. Envíanos tu comprobante por WhatsApp para iniciar de inmediato.</p>
        </div>
        <a href="https://wa.me/525664213308?text=${encodeURIComponent('¡Saludos! Acabo de realizar mi pago vía ' + gatewayLabel + ' para ' + (SERVICE_LABELS[servicio] || 'mi proyecto') + '.')}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Enviar Comprobante por WhatsApp</a>
      `;
    } else {
      statusBanner.innerHTML = `
        <div class="guarantee-banner__info">
          <p><strong>Pago no completado (${gatewayLabel}):</strong> Si tuviste algún inconveniente con tu tarjeta o enlace, contáctanos por WhatsApp y te ayudamos al instante.</p>
        </div>
        <a href="https://wa.me/525664213308" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">Ayuda por WhatsApp</a>
      `;
    }
  }
});

