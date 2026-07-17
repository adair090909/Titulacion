const nodemailer = require('nodemailer')

const CONTACT_RECIPIENT = process.env.EMAIL_TO || 'juanadaircruz@gmail.com'

function getClientIp(headers = {}) {
  const forwarded = headers['x-forwarded-for'] || headers['x-nf-client-connection-ip']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }

  return ''
}

function validateContact(data = {}) {
  const { nombre, correo, telefono, mensaje } = data

  if (!nombre || !correo || !telefono || !mensaje) {
    return 'Todos los campos son obligatorios.'
  }

  const emailOk = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/u.test(correo)
  if (!emailOk) {
    return 'Correo invalido.'
  }

  if (mensaje.trim().length < 12) {
    return 'El mensaje debe tener al menos 12 caracteres.'
  }

  return ''
}

function formatEmailHtml({ nombre, correo, telefono, mensaje, ip }) {
  const now = new Date().toLocaleString('es-EC', { hour12: false })

  return `
  <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1f2937;">
    <h2 style="color: #047857;">Nuevo mensaje desde la pagina de NutriTips</h2>
    <p style="margin-bottom: 20px;">Se ha recibido una nueva solicitud desde el formulario de contacto.</p>
    <table style="width: 100%; border-collapse: collapse;">
      <tbody>
        <tr><td style="padding: 8px; font-weight: bold;">Nombre:</td><td style="padding: 8px;">${nombre}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Correo:</td><td style="padding: 8px;">${correo}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Telefono:</td><td style="padding: 8px;">${telefono}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Mensaje:</td><td style="padding: 8px;">${mensaje}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Fecha:</td><td style="padding: 8px;">${now}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">IP:</td><td style="padding: 8px;">${ip || 'No disponible'}</td></tr>
      </tbody>
    </table>
  </div>
  `
}

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
    body: JSON.stringify(body),
  }
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return response(204, {})
  }

  if (event.httpMethod !== 'POST') {
    return response(405, { ok: false, message: 'Metodo no permitido.' })
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return response(500, { ok: false, message: 'Faltan variables de entorno para envio de correo.' })
  }

  let data
  try {
    data = JSON.parse(event.body || '{}')
  } catch {
    return response(400, { ok: false, message: 'JSON invalido.' })
  }

  const error = validateContact(data)
  if (error) {
    return response(400, { ok: false, message: error })
  }

  const payload = {
    ...data,
    ip: getClientIp(event.headers || {}),
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: `"NutriTips Web" <${process.env.EMAIL_USER}>`,
      to: CONTACT_RECIPIENT,
      subject: 'Nuevo mensaje desde la pagina de NutriTips',
      html: formatEmailHtml(payload),
    })

    return response(200, { ok: true, message: 'Mensaje enviado correctamente.' })
  } catch (mailError) {
    return response(500, {
      ok: false,
      message: 'No se pudo enviar el correo.',
      error: mailError.message,
    })
  }
}
