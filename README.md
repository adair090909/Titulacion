# NutriTips

Proyecto web institucional profesional para nutricion y bienestar.

## Estructura

- client/: Frontend con React 19 + Vite + Tailwind + Router + Framer Motion + Swiper
- server/: Backend con Node.js + Express + Nodemailer

## Requisitos

- Node.js 20+
- npm 10+

## Instalacion

1. Instalar dependencias del frontend:

```bash
cd client
npm install
```

2. Instalar dependencias del backend:

```bash
cd ../server
npm install
```

3. Configurar variables de entorno en backend:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

4. Editar `.env` con tus datos SMTP:

```env
PORT=5000
EMAIL_USER=
EMAIL_PASS=
EMAIL_TO=juanadaircruz@gmail.com
```

## Ejecucion local

1. Iniciar backend (puerto 5000):

```bash
cd server
npm run dev
```

2. Iniciar frontend (puerto 5173):

```bash
cd client
npm run dev
```

3. Abrir `http://localhost:5173`.

## API

### POST /api/contact

Body esperado:

```json
{
  "nombre": "",
  "correo": "",
  "telefono": "",
  "mensaje": ""
}
```

La API valida datos y envia un correo profesional a `EMAIL_TO` usando Nodemailer.

## Produccion

### Frontend en Netlify

1. Build command: `npm run build`
2. Publish directory: `client/dist`
3. Base directory: `client`

### Backend en Render o Railway

1. Root directory: `server`
2. Start command: `npm start`
3. Variables de entorno: `PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`
4. Habilitar CORS para tu dominio frontend en `server/index.js`

## Accesibilidad y SEO incluidos

- aria-label y alt en imagenes
- focus visible
- contraste alto
- title y meta description
- Open Graph basico
- favicon personalizado

## Notas

- El formulario no usa base de datos.
- El envio de mensajes depende de la configuracion SMTP valida.
