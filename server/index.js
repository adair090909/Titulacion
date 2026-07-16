const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const contactRoutes = require('./routes/contactRoutes')

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 5000

function maskEmail(email = '') {
  const [name, domain] = email.split('@')
  if (!name || !domain) {
    return 'no-configurado'
  }

  const prefix = name.slice(0, 2)
  return `${prefix}***@${domain}`
}

app.use(
  cors({
    origin: ['http://localhost:5173'],
  }),
)
app.use(express.json())

app.get('/api/health', (_, res) => {
  res.json({ ok: true, message: 'NutriTips API activa' })
})

app.use('/api', contactRoutes)

app.listen(PORT, () => {
  console.log(`Servidor NutriTips corriendo en http://localhost:${PORT}`)
  console.log(`Destino de contacto configurado: ${maskEmail(process.env.EMAIL_TO)}`)
})
