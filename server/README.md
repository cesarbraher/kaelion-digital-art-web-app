# KAELION - Digital Art | Servidor Puente Multi-Red

Este servidor Node.js (`Express`) recibe el contenido desde el panel **Acceso Redes** del sitio web y lo publica de forma simultánea en:
- **Facebook Page** (`Meta Graph API v19.0`)
- **Instagram Business** (`Meta Graph API v19.0`)
- **X / Twitter** (`X API v2`)
- **YouTube** (`YouTube Data API v3`)
- **TikTok** (`Content Posting API v2`)

## Instalación y Uso Local

```bash
cd server
npm install
cp .env.example .env
# Edita .env con tus tokens oficiales (opcional si los envías desde el panel web)
npm start
```

El servidor quedará activo en `http://localhost:3001` y su endpoint de publicación será:
`http://localhost:3001/api/publish`

## Despliegue en Producción (Render, Railway o VPS)

1. Sube la carpeta `server/` a tu servicio Node.js favorito (por ejemplo **Render.com** o **Railway.app**).
2. Configura las variables de entorno de `.env.example` en el panel de tu hosting.
3. Copia la URL pública resultante, por ejemplo:
   `https://api-redes.kaelion.art/api/publish`
4. En tu sitio web, entra a **Acceso Redes** (`ABUN` / `ABBA`) → **Conexiones y APIs** → pega esa URL en **URL del Webhook / Endpoint de Publicación** y haz clic en **Guardar Webhook**.
