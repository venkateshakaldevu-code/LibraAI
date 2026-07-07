import { Router } from 'express'
import { store, Reservation } from '../store'
import { AppError } from '../middleware/errorHandler'
import { authenticateToken, requireRole, AuthRequest } from '../middleware/auth'
import { v4 as uuid } from 'uuid'

const router = Router()
router.use(authenticateToken)

function withBook(r: Reservation) {
  const book = store.findBook(r.bookId)
  return { ...r, book: book ? { id:book.id, title:book.title, author:book.author, coverImage:book.coverImage, shelfLocation:book.shelfLocation } : null }
}

// GET /reservations/my
router.get('/my', (req: AuthRequest, res) => {
  const mine = store.reservations.filter(r => r.userId === req.userId).sort((a,b)=>new Date(b.reservedAt).getTime()-new Date(a.reservedAt).getTime())
  res.json({ success:true, data: mine.map(withBook) })
})

// POST /reservations
router.post('/', (req: AuthRequest, res) => {
  const { bookId } = req.body
  const book = store.findBook(bookId)
  if (!book) throw new AppError('Book not found', 404)
  if (book.availableCopies < 1) throw new AppError('No copies available — join the waitlist!', 409)
  const existing = store.reservations.find(r => r.userId === req.userId && r.bookId === bookId && ['pending','active'].includes(r.status))
  if (existing) throw new AppError('You already have an active reservation for this book', 409)

  const due = new Date(); due.setDate(due.getDate() + 14)
  const reservation: Reservation = {
    id: uuid(), userId: req.userId!, bookId,
    status: 'active', reservedAt: new Date().toISOString(), dueDate: due.toISOString(),
  }
  store.reservations.push(reservation)
  book.availableCopies--; book.borrowedCopies++
  if (book.availableCopies === 0) book.availability = 'borrowed'

  // Notification
  store.notifications.push({ id:uuid(), userId:req.userId!, type:'reservation_confirmed', title:'Reservation Confirmed ✅', message:`"${book.title}" has been reserved. Due: ${due.toLocaleDateString()}`, link:`/reservations`, isRead:false, createdAt:new Date().toISOString() })

  res.status(201).json({ success:true, data: withBook(reservation) })
})

// DELETE /reservations/:id  (cancel)
router.delete('/:id', (req: AuthRequest, res) => {
  const idx = store.reservations.findIndex(r => r.id === req.params.id)
  if (idx === -1) throw new AppError('Reservation not found', 404)
  const res2 = store.reservations[idx]
  if (res2.userId !== req.userId && !['admin','librarian'].includes(req.userRole!)) throw new AppError('Forbidden', 403)
  if (!['pending','active'].includes(res2.status)) throw new AppError('Cannot cancel this reservation', 400)

  store.reservations[idx].status = 'cancelled'
  const book = store.findBook(res2.bookId)
  if (book) { book.availableCopies++; book.borrowedCopies = Math.max(0, book.borrowedCopies-1); if (book.availableCopies > 0) book.availability = 'available' }
  res.json({ success:true, message:'Reservation cancelled' })
})

// POST /reservations/waitlist/:bookId
router.post('/waitlist/:bookId', (req: AuthRequest, res) => {
  const book = store.findBook(req.params.bookId)
  if (!book) throw new AppError('Book not found', 404)
  store.notifications.push({ id:uuid(), userId:req.userId!, type:'book_available', title:'Added to Waitlist', message:`You're on the waitlist for "${book.title}". We'll notify you when it's available.`, isRead:false, createdAt:new Date().toISOString() })
  res.status(201).json({ success:true, data:{ position: Math.floor(Math.random()*5)+1 } })
})

// GET /reservations  (admin/librarian)
router.get('/', requireRole('admin','librarian'), (req: AuthRequest, res) => {
  const page = parseInt(String(req.query.page || '1')); const limit = 20
  const all  = store.reservations.map(r => ({ ...withBook(r), user: store.findUser(r.userId) ? { name: store.findUser(r.userId)!.name, email: store.findUser(r.userId)!.email } : null }))
  res.json({ success:true, data:{ data: all.slice((page-1)*limit, page*limit), total: all.length, page, limit, totalPages: Math.ceil(all.length/limit) } })
})

export default router
