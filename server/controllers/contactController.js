const { sendContactEmail } = require('../services/mailService')

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }

  return req.socket?.remoteAddress || ''
}

function validateContact(data) {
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

async function sendContact(req, res) {
  const error = validateContact(req.body)
  if (error) {
    return res.status(400).json({ ok: false, message: error })
  }

  const payload = {
    ...req.body,
    ip: getClientIp(req),
  }

  try {
    await sendContactEmail(payload)
    return res.status(200).json({ ok: true, message: 'Mensaje enviado correctamente.' })
  } catch (mailError) {
    return res.status(500).json({ ok: false, message: 'No se pudo enviar el correo.', error: mailError.message })
  }
}

module.exports = { sendContact }
