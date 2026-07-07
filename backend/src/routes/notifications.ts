import { Router } from 'express'
import { store } from '../store'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { AppError } from '../middleware/errorHandler'
import { v4 as uuid } from 'uuid'

const router = Router()
router.use(authenticateToken)

// GET /notifications
router.get('/', (req: AuthRequest, res) => {
  const notifs = store.notifications.filter(n => n.userId === req.userId).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0,50)
  res.json({ success:true, data: notifs })
})

// PUT /notifications/:id/read
router.put('/:id/read', (req: AuthRequest, res) => {
  const n = store.notifications.find(n => n.id === req.params.id && n.userId === req.userId)
  if (!n) throw new AppError('Not found', 404)
  n.isRead = true
  res.json({ success:true })
})

// PUT /notifications/read-all
router.put('/read-all', (req: AuthRequest, res) => {
  store.notifications.filter(n => n.userId === req.userId).forEach(n => n.isRead = true)
  res.json({ success:true, message:'All read' })
})

// DELETE /notifications/:id
router.delete('/:id', (req: AuthRequest, res) => {
  const idx = store.notifications.findIndex(n => n.id === req.params.id && n.userId === req.userId)
  if (idx === -1) throw new AppError('Not found', 404)
  store.notifications.splice(idx, 1)
  res.json({ success:true })
})

export const pushNotification = (userId: string, type: string, title: string, message: string, link?: string) => {
  store.notifications.push({ id:uuid(), userId, type, title, message, link, isRead:false, createdAt:new Date().toISOString() })
}

export default router
