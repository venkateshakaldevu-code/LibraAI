import { Router } from 'express'
import { store } from '../store'
import { AppError } from '../middleware/errorHandler'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { v4 as uuid } from 'uuid'

const router = Router()

// Use token on all user routes
router.use(authenticateToken)

// GET /users
router.get('/', requireRole('admin'), (_req, res) => {
  const users = store.users.map(u => { const { passwordHash: _h, ...safe } = u; return safe })
  res.json({ success:true, data:{ data: users, total: users.length, page:1, limit:50, totalPages:1 } })
})

// GET /users/:id
router.get('/:id', (req: AuthRequest, res) => {
  const target = req.params.id === 'me' ? req.userId : req.params.id
  if (target !== req.userId && req.userRole !== 'admin') throw new AppError('Forbidden', 403)
  const user = store.findUser(target!)
  if (!user) throw new AppError('User not found', 404)
  const { passwordHash: _, ...safe } = user
  res.json({ success:true, data: safe })
})

// PUT /users/profile
router.put('/profile', (req: AuthRequest, res) => {
  const idx = store.users.findIndex(u => u.id === req.userId)
  if (idx === -1) throw new AppError('User not found', 404)
  const { passwordHash: _h, id: _id, email: _e, ...allowed } = req.body
  store.users[idx] = { ...store.users[idx], ...allowed }
  const { passwordHash: _, ...safe } = store.users[idx]
  res.json({ success:true, data: safe })
})

// POST /users/avatar
router.post('/avatar', (req: AuthRequest, res) => {
  const url = `/uploads/avatars/${uuid()}.jpg`
  const idx = store.users.findIndex(u => u.id === req.userId)
  if (idx !== -1) store.users[idx].avatar = url
  res.json({ success:true, data:{ url } })
})

// PUT /users/:id/role
router.put('/:id/role', requireRole('admin'), (req: AuthRequest, res) => {
  const idx = store.users.findIndex(u => u.id === req.params.id)
  if (idx === -1) throw new AppError('User not found', 404)
  store.users[idx].role = req.body.role
  const { passwordHash: _, ...safe } = store.users[idx]
  res.json({ success:true, data: safe })
})

// DELETE /users/:id
router.delete('/:id', requireRole('admin'), (req, res) => {
  const idx = store.users.findIndex(u => u.id === req.params.id)
  if (idx === -1) throw new AppError('User not found', 404)
  store.users.splice(idx, 1)
  res.json({ success:true, message:'User deleted' })
})

export default router
