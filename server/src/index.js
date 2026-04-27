import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import assetsRouter from './routes/assets.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000'

app.use(
  cors({
    origin: corsOrigin,
  }),
)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.use('/api/assets', assetsRouter)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(port, () => {
  console.log(`Assets API listening on port ${port}`)
})
