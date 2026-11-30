/**
 * KAELION - Digital Art | Servidor Puente de Publicación Multi-Red
 * Soporta: Facebook Page, Instagram Business, X (Twitter), YouTube y TikTok
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Directorio temporal para archivos subidos (imágenes / videos)
const uploadDir = path.join(__dirname, 'tmp_uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 250 * 1024 * 1024 } // Hasta 250 MB para videos
});

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN ? [process.env.ALLOWED_ORIGIN, 'http://localhost:8080', 'http://127.0.0.1:8080'] : '*'
}));
app.use(express.json());

// Servir archivos temporales públicamente si se requiere URL pública (ej. Instagram/TikTok)
app.use('/media', express.static(uploadDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'KAELION Social Publisher', timestamp: new Date().toISOString() });
});

/**
 * Publicar en Facebook Page (Meta Graph API v19.0)
 */
async function publishFacebook({ pageId, token, text, file }) {
  if (!pageId || !token) return { ok: false, error: 'Falta Page ID o Page Access Token' };

  if (file && file.mimetype.startsWith('image/')) {
    const form = new FormData();
    form.append('caption', text);
    form.append('access_token', token);
    form.append('source', new Blob([fs.readFileSync(file.path)], { type: file.mimetype }), file.originalname);

    const res = await fetch(`https://graph.facebook.com/v19.0/${pageId}/photos`, { method: 'POST', body: form });
    const data = await res.json();
    return res.ok ? { ok: true, id: data.id } : { ok: false, error: data.error?.message || 'Error en Facebook Photos' };
  }

  if (file && file.mimetype.startsWith('video/')) {
    const form = new FormData();
    form.append('description', text);
    form.append('access_token', token);
    form.append('source', new Blob([fs.readFileSync(file.path)], { type: file.mimetype }), file.originalname);

    const res = await fetch(`https://graph.facebook.com/v19.0/${pageId}/videos`, { method: 'POST', body: form });
    const data = await res.json();
    return res.ok ? { ok: true, id: data.id } : { ok: false, error: data.error?.message || 'Error en Facebook Videos' };
  }

  const res = await fetch(`https://graph.facebook.com/v19.0/${pageId}/feed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: text, access_token: token })
  });
  const data = await res.json();
  return res.ok ? { ok: true, id: data.id } : { ok: false, error: data.error?.message || 'Error en Facebook Feed' };
}

/**
 * Publicar en Instagram Business (Meta Graph API v19.0)
 * Nota: Requiere imagen o video accesible mediante URL pública.
 */
async function publishInstagram({ igId, token, text, publicMediaUrl, file }) {
  if (!igId || !token) return { ok: false, error: 'Falta IG Business ID o Access Token' };
  if (!file || !publicMediaUrl) {
    return { ok: false, error: 'Instagram requiere una imagen o video con URL pública accesible' };
  }

  const isVideo = file.mimetype.startsWith('video/');
  const containerPayload = isVideo
    ? { media_type: 'REELS', video_url: publicMediaUrl, caption: text, access_token: token }
    : { image_url: publicMediaUrl, caption: text, access_token: token };

  const createRes = await fetch(`https://graph.facebook.com/v19.0/${igId}/media`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(containerPayload)
  });
  const containerData = await createRes.json();
  if (!createRes.ok || !containerData.id) {
    return { ok: false, error: containerData.error?.message || 'Error creando contenedor en Instagram' };
  }

  const pubRes = await fetch(`https://graph.facebook.com/v19.0/${igId}/media_publish`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ creation_id: containerData.id, access_token: token })
  });
  const pubData = await pubRes.json();
  return pubRes.ok ? { ok: true, id: pubData.id } : { ok: false, error: pubData.error?.message || 'Error publicando en Instagram' };
}

/**
 * Publicar en X / Twitter (API v2)
 */
async function publishX({ token, text }) {
  if (!token) return { ok: false, error: 'Falta Bearer / OAuth 2.0 Access Token de X' };
  const tweetText = text.slice(0, 280);

  const res = await fetch('https://api.twitter.com/2/tweets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text: tweetText })
  });
  const data = await res.json();
  return res.ok ? { ok: true, id: data.data?.id } : { ok: false, error: data.detail || data.title || 'Error en X API v2' };
}

/**
 * Publicar Video en YouTube (YouTube Data API v3)
 */
async function publishYouTube({ token, title, text, file }) {
  if (!token) return { ok: false, error: 'Falta OAuth 2.0 Access Token de YouTube' };
  if (!file || !file.mimetype.startsWith('video/')) {
    return { ok: false, error: 'YouTube requiere adjuntar un archivo de video' };
  }

  const metadata = {
    snippet: {
      title: title || 'KAELION - Digital Art',
      description: text,
      categoryId: '22'
    },
    status: {
      privacyStatus: 'public'
    }
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', new Blob([fs.readFileSync(file.path)], { type: file.mimetype }), file.originalname);

  const res = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?part=snippet,status&uploadType=multipart', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: form
  });
  const data = await res.json();
  return res.ok ? { ok: true, id: data.id } : { ok: false, error: data.error?.message || 'Error en YouTube API v3' };
}

/**
 * Publicar Video en TikTok (Content Posting API v2)
 */
async function publishTikTok({ token, title, text, publicMediaUrl, file }) {
  if (!token) return { ok: false, error: 'Falta Access Token de TikTok' };
  if (!file || !file.mimetype.startsWith('video/') || !publicMediaUrl) {
    return { ok: false, error: 'TikTok requiere un video con URL pública accesible' };
  }

  const res = await fetch('https://open.tiktokapis.com/v2/post/publish/video/init/', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify({
      post_info: {
        title: (title || text).slice(0, 150),
        privacy_level: 'PUBLIC_TO_EVERYONE'
      },
      source_info: {
        source: 'PULL_FROM_URL',
        video_url: publicMediaUrl
      }
    })
  });
  const data = await res.json();
  return res.ok && data.error?.code === 'ok'
    ? { ok: true, id: data.data?.publish_id }
    : { ok: false, error: data.error?.message || 'Error en TikTok Content Posting API' };
}

/**
 * Endpoint principal: POST /api/publish
 */
app.post('/api/publish', upload.single('media'), async (req, res) => {
  const file = req.file || null;
  try {
    const networks = JSON.parse(req.body.networks || '[]');
    const creds = JSON.parse(req.body.credentials || '{}');
    const title = req.body.title || '';
    const text = req.body.text || '';

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const publicMediaUrl = file ? `${baseUrl}/media/${file.filename}` : null;

    const tasks = {};
    if (networks.includes('facebook')) {
      tasks.facebook = publishFacebook({
        pageId: process.env.FB_PAGE_ID || creds.fbId,
        token: process.env.FB_PAGE_TOKEN || creds.fbToken,
        text,
        file
      });
    }
    if (networks.includes('instagram')) {
      tasks.instagram = publishInstagram({
        igId: process.env.IG_BUSINESS_ID || creds.igId,
        token: process.env.IG_ACCESS_TOKEN || creds.igToken,
        text,
        publicMediaUrl,
        file
      });
    }
    if (networks.includes('x')) {
      tasks.x = publishX({
        token: process.env.X_BEARER_TOKEN || creds.xToken,
        text
      });
    }
    if (networks.includes('youtube')) {
      tasks.youtube = publishYouTube({
        token: process.env.YT_ACCESS_TOKEN || creds.ytToken,
        title,
        text,
        file
      });
    }
    if (networks.includes('tiktok')) {
      tasks.tiktok = publishTikTok({
        token: process.env.TT_ACCESS_TOKEN || creds.ttToken,
        title,
        text,
        publicMediaUrl,
        file
      });
    }

    const keys = Object.keys(tasks);
    const settled = await Promise.all(Object.values(tasks));
    const results = {};
    keys.forEach((k, idx) => { results[k] = settled[idx]; });

    res.json({ ok: true, results });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  } finally {
    // Limpieza diferida del archivo temporal (después de 2 minutos para dar tiempo a IG/TikTok de descargarlo)
    if (file) {
      setTimeout(() => {
        fs.unlink(file.path, () => {});
      }, 120000);
    }
  }
});

/* ==========================================================================
   Pasarelas de Pago: Stripe Checkout & Mercado Pago Checkout Pro
   ========================================================================== */
const SERVICES_CATALOG = {
  flyers: {
    id: 'flyers',
    title: 'Diseño Gráfico de Flyers — KAELION Digital Art',
    description: 'Propuesta inicial en 3 días, ajustes y entrega en PNG, JPG y editables (PDF, PSD, AI).',
    priceMxn: 360,
    mpFallbackUrl: 'https://mpago.la/1hZGYGx'
  },
  logotipos: {
    id: 'logotipos',
    title: 'Diseño Original de Logotipos — KAELION Digital Art',
    description: 'Geometría áurea, Fibonacci, entrega en 4 días hábiles y pack vectorial (PNG, JPG, PDF, PSD, AI, SVG).',
    priceMxn: 700,
    mpFallbackUrl: 'https://mpago.la/2KFCWQS'
  },
  web: {
    id: 'web',
    title: 'Diseño de Página Web (Landing Page) — KAELION Digital Art',
    description: 'Incluye dominio .com y hosting por 1 año, 2 rondas de ajustes y entrega de repositorio editable.',
    priceMxn: 1850,
    mpFallbackUrl: 'https://mpago.la/1SLUq37'
  }
};

app.get('/api/payments/status', (_req, res) => {
  res.json({
    ok: true,
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
    mercadoPagoConfigured: Boolean(process.env.MP_ACCESS_TOKEN)
  });
});

/**
 * Crear sesión de Stripe Checkout
 */
app.post('/api/payments/stripe', async (req, res) => {
  try {
    const service = SERVICES_CATALOG[req.body.serviceId];
    if (!service) return res.status(400).json({ ok: false, error: 'Servicio no válido' });

    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
      return res.status(400).json({
        ok: false,
        error: 'STRIPE_SECRET_KEY no configurada en el servidor.'
      });
    }

    const Stripe = require('stripe');
    const stripe = new Stripe(secretKey);
    const siteUrl = req.body.returnUrl || process.env.SITE_URL || 'http://localhost:8080';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'mxn',
            product_data: {
              name: service.title,
              description: service.description
            },
            unit_amount: service.priceMxn * 100
          },
          quantity: 1
        }
      ],
      success_url: `${siteUrl}?pago=exito&pasarela=stripe&servicio=${service.id}#servicios`,
      cancel_url: `${siteUrl}?pago=cancelado&pasarela=stripe&servicio=${service.id}#servicios`,
      locale: 'es'
    });

    res.json({ ok: true, url: session.url, id: session.id });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

/**
 * Crear preferencia de Mercado Pago Checkout Pro (con respaldo a links oficiales mpago.la)
 */
app.post('/api/payments/mercadopago', async (req, res) => {
  try {
    const service = SERVICES_CATALOG[req.body.serviceId];
    if (!service) return res.status(400).json({ ok: false, error: 'Servicio no válido' });

    const mpToken = process.env.MP_ACCESS_TOKEN;
    if (!mpToken) {
      return res.json({ ok: true, url: service.mpFallbackUrl, mode: 'link_oficial' });
    }

    const siteUrl = req.body.returnUrl || process.env.SITE_URL || 'http://localhost:8080';
    const mpRes = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${mpToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        items: [
          {
            id: service.id,
            title: service.title,
            description: service.description,
            quantity: 1,
            currency_id: 'MXN',
            unit_price: service.priceMxn
          }
        ],
        payment_methods: {
          installments: 3
        },
        back_urls: {
          success: `${siteUrl}?pago=exito&pasarela=mercadopago&servicio=${service.id}#servicios`,
          failure: `${siteUrl}?pago=error&pasarela=mercadopago&servicio=${service.id}#servicios`,
          pending: `${siteUrl}?pago=pendiente&pasarela=mercadopago&servicio=${service.id}#servicios`
        },
        auto_return: 'approved'
      })
    });

    const data = await mpRes.json();
    if (!mpRes.ok || !data.init_point) {
      return res.json({ ok: true, url: service.mpFallbackUrl, mode: 'link_oficial_fallback' });
    }

    res.json({ ok: true, url: data.init_point, id: data.id, mode: 'checkout_pro' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`KAELION Social & Payment Server escuchando en http://localhost:${PORT}`);
});
