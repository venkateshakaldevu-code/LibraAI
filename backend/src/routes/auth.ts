import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import { store, User } from '../store'
import { AppError } from '../middleware/errorHandler'
import { authenticateToken, AuthRequest } from '../middleware/auth'

const router = Router()
const SECRET  = () => process.env.JWT_SECRET  || 'libra-secret'
const REFRESH = () => process.env.JWT_REFRESH_SECRET || 'libra-refresh'
const EXPIRES = () => process.env.JWT_EXPIRES_IN || '7d'

function tokens(userId: string, role: string) {
  const token        = jwt.sign({ userId, role }, SECRET(),  { expiresIn: EXPIRES() as jwt.SignOptions['expiresIn'] })
  const refreshToken = jwt.sign({ userId, role }, REFRESH(), { expiresIn: '30d' })
  return { token, refreshToken }
}

function safeUser(u: User) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { passwordHash: _, ...safe } = u
  return safe
}

// POST /auth/register
router.post('/register', async (req, res) => {
  const { name, email, password, role = 'student', department = '', institution = '' } = req.body
  if (!name || !email || !password) throw new AppError('name, email and password are required', 400)
  if (store.findUserByEmail(email)) throw new AppError('Email already registered', 409)

  const hash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_SALT_ROUNDS || '10'))
  const user: User = {
    id: uuid(), name, email: email.toLowerCase(), passwordHash: hash,
    role: role || 'student', avatar: '', bio: '', phone: '',
    department: department || '', institution: institution || '', semester: 1,
    interests: [], favoriteGenres: [],
    isVerified: false, isActive: true, joinedAt: new Date().toISOString(),
  }
  store.users.push(user)

  // Welcome notification
  store.notifications.push({
    id: uuid(), userId: user.id, type: 'system',
    title: 'Welcome to LibraAI! 🎉',
    message: `Hi ${name}! Explore thousands of books and get AI-powered recommendations.`,
    isRead: false, createdAt: new Date().toISOString(),
  })

  const { token, refreshToken } = tokens(user.id, user.role)
  res.status(201).json({ success:true, data:{ user: safeUser(user), token, refreshToken } })
})

// POST /auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) throw new AppError('Email and password required', 400)
  const user = store.findUserByEmail(email)
  if (!user) throw new AppError('Invalid email or password', 401)
  if (!user.isActive) throw new AppError('Account is deactivated', 403)
  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) throw new AppError('Invalid email or password', 401)
  const { token, refreshToken } = tokens(user.id, user.role)
  res.json({ success:true, data:{ user: safeUser(user), token, refreshToken } })
})

// GET /auth/me
router.get('/me', authenticateToken, (req: AuthRequest, res) => {
  const user = store.findUser(req.userId!)
  if (!user) throw new AppError('User not found', 404)
  res.json({ success:true, data: safeUser(user) })
})

// POST /auth/refresh
router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body
  if (!refreshToken) throw new AppError('Refresh token required', 400)
  try {
    const d = jwt.verify(refreshToken, REFRESH()) as { userId:string; role:string }
    const { token, refreshToken: newR } = tokens(d.userId, d.role)
    res.json({ success:true, data:{ token, refreshToken: newR } })
  } catch { throw new AppError('Invalid refresh token', 401) }
})

// POST /auth/logout
router.post('/logout', (req, res) => {
  res.json({ success:true, message:'Logged out' })
})

// POST /auth/forgot-password  (mock — just returns success)
router.post('/forgot-password', (req, res) => {
  res.json({ success:true, message:'If that email exists, a reset link has been sent.' })
})

export default router
