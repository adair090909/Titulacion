# NutriTips

Proyecto web institucional profesional para nutricion y bienestar.

## Estructura

- client/: Frontend con React 19 + Vite + Tailwind + Router + Framer Motion + Swiper
- netlify/functions/: Funciones serverless (contact.js)

## Variables de entorno (Netlify)

Configura estas variables en el panel de Netlify:

```env
EMAIL_USER=
EMAIL_PASS=
EMAIL_TO=juanadaircruz@gmail.com
```

## API

### POST /.netlify/functions/contact

Body esperado:

```json
{
  "nombre": "",
  "correo": "",
  "telefono": "",
  "mensaje": ""
}
```

La funcion valida datos y envia un correo profesional a `EMAIL_TO` usando Nodemailer.

## Produccion

Despliegue unificado en Netlify:

1. Build command: `cd client && npm install && npm run build`
2. Publish directory: `client/dist`
3. Functions directory: `netlify/functions`
4. Variables de entorno: `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`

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
