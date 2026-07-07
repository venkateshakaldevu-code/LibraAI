import { Router } from 'express'
import { store } from '../store'
import { authenticateToken, AuthRequest } from '../middleware/auth'
import { v4 as uuid } from 'uuid'

const router = Router()
router.use(authenticateToken)

// POST /study-plans/generate
router.post('/generate', (req: AuthRequest, res) => {
  const { bookIds = [], startDate, endDate } = req.body
  const books = store.books.filter(b => bookIds.includes(b.id))
  const start = new Date(startDate || Date.now())
  const end   = new Date(endDate   || Date.now() + 30*24*60*60*1000)
  const totalDays  = Math.max(1, Math.ceil((end.getTime()-start.getTime())/(24*60*60*1000)))
  const daysPerBook= Math.max(1, Math.floor(totalDays/Math.max(books.length,1)))

  const schedule = books.map((book, idx) => ({
    week: idx+1, book: book.title,
    pagesPerDay: Math.ceil(book.pages / daysPerBook),
    startDate: new Date(start.getTime() + idx*daysPerBook*24*60*60*1000).toISOString().slice(0,10),
    duration: `${daysPerBook} days`,
  }))

  res.status(201).json({ success:true, data:{ id:uuid(), schedule, totalDays, daysPerBook, books: books.map(b=>({ id:b.id, title:b.title, pages:b.pages })) } })
})

// GET /study-plans/my
router.get('/my', (req: AuthRequest, res) => {
  res.json({ success:true, data:[] })
})

export default router
