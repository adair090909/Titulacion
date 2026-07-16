const nodemailer = require('nodemailer')

const CONTACT_RECIPIENT = 'juanadaircruz@gmail.com'

function createTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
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

async function sendContactEmail(payload) {
  const transporter = createTransporter()

  await transporter.sendMail({
    from: `"NutriTips Web" <${process.env.EMAIL_USER}>`,
    to: CONTACT_RECIPIENT,
    subject: 'Nuevo mensaje desde la pagina de NutriTips',
    html: formatEmailHtml(payload),
  })
}

module.exports = { sendContactEmail }
