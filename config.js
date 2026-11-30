/**
 * KAELION - Digital Art | Panel de Configuración y Publicación Multi-Red (/config)
 */

document.addEventListener('DOMContentLoaded', () => {
  const CONFIG_PASS = 'abbun';
  const SESSION_KEY = 'kaelion_config_auth';
  const CONFIG_KEY = 'kaelion_social_config';
  const HISTORY_KEY = 'kaelion_social_history';
  const PAYMENTS_KEY = 'kaelion_payments_config';

  const loginScreen = document.getElementById('config-login-screen');
  const loginForm = document.getElementById('config-login-form');
  const loginError = document.getElementById('config-login-error');
  const passInput = document.getElementById('config-pass-input');
  const socialHub = document.getElementById('social-hub');
  const hubLogoutBtn = document.getElementById('hub-logout-btn');
  const hubBadge = document.getElementById('hub-connected-badge');

  function unlockConfigPanel() {
    if (loginScreen) loginScreen.style.display = 'none';
    if (socialHub) socialHub.classList.add('is-open');
    loadSavedApiConfig();
    loadPaymentsConfig();
    renderHistory();
  }

  function lockConfigPanel() {
    sessionStorage.removeItem(SESSION_KEY);
    if (socialHub) socialHub.classList.remove('is-open');
    if (loginScreen) loginScreen.style.display = 'flex';
    if (passInput) {
      passInput.value = '';
      passInput.focus();
    }
  }

  if (sessionStorage.getItem(SESSION_KEY) === 'authenticated') {
    unlockConfigPanel();
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = passInput ? passInput.value : '';
      if (pass === CONFIG_PASS) {
        sessionStorage.setItem(SESSION_KEY, 'authenticated');
        if (loginError) loginError.classList.remove('is-visible');
        unlockConfigPanel();
      } else if (loginError) {
        loginError.classList.add('is-visible');
      }
    });
  }

  if (hubLogoutBtn) {
    hubLogoutBtn.addEventListener('click', lockConfigPanel);
  }

  // Tabs internos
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

  function clearMediaSelection() {
    selectedFile = null;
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
    alert('Configuración de redes guardada correctamente.');
  }

  const saveWebhookBtn = document.getElementById('save-webhook-btn');
  const saveAllApisBtn = document.getElementById('save-all-apis-btn');
  if (saveWebhookBtn) saveWebhookBtn.addEventListener('click', saveApiConfig);
  if (saveAllApisBtn) saveAllApisBtn.addEventListener('click', saveApiConfig);

  // Configuración de Pagos (Stripe & Mercado Pago)
  function loadPaymentsConfig() {
    try {
      const cfg = JSON.parse(localStorage.getItem(PAYMENTS_KEY) || '{}');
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
    } catch {
      // ignore
    }
  }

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
      listEl.innerHTML = '<p style="color: var(--ceniza-muted); font-size: 0.92rem;">Aún no hay publicaciones registradas en esta sesión.</p>';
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
});
