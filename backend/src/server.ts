import 'express-async-errors'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import path from 'path'
import { store } from './store'

dotenv.config()

// Routes
import authRoutes           from './routes/auth'
import bookRoutes           from './routes/books'
import userRoutes           from './routes/users'
import reservationRoutes    from './routes/reservations'
import reviewRoutes         from './routes/reviews'
import notificationRoutes   from './routes/notifications'
import recommendationRoutes from './routes/recommendations'
import analyticsRoutes      from './routes/analytics'
import studyPlanRoutes      from './routes/studyPlans'
import chatRoutes           from './routes/chat'

import { errorHandler } from './middleware/errorHandler'
import { notFound }     from './middleware/notFound'

const app  = express()
const PORT = process.env.PORT || 5000

// ─── Security / parsing ────────────────────────────────────────────────────────
app.use(helmet({ crossOriginEmbedderPolicy: false, contentSecurityPolicy: false }))
app.use(cors({
  origin: [process.env.FRONTEND_URL || 'http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET','POST','PUT','DELETE','PATCH','OPTIONS'],
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// ─── Health ────────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ success:true, status:'healthy', version:'1.0.0', mode:'in-memory', timestamp: new Date().toISOString() }))

// ─── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/v1/auth',            authRoutes)
app.use('/api/v1/books',           bookRoutes)
app.use('/api/v1/users',           userRoutes)
app.use('/api/v1/reservations',    reservationRoutes)
app.use('/api/v1/reviews',         reviewRoutes)
app.use('/api/v1/notifications',   notificationRoutes)
app.use('/api/v1/recommendations', recommendationRoutes)
app.use('/api/v1/analytics',       analyticsRoutes)
app.use('/api/v1/study-plans',     studyPlanRoutes)
app.use('/api/v1/chat',            chatRoutes)

app.use(notFound)
app.use(errorHandler)

// ─── Boot ──────────────────────────────────────────────────────────────────────
store.seed().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 LibraAI API  →  http://localhost:${PORT}/api/v1`)
    console.log(`   Mode         →  in-memory (no database required)`)
    console.log(`   Health       →  http://localhost:${PORT}/health\n`)
  })
})

export default app
