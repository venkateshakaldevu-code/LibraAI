import { Router } from 'express'
import { store, Review } from '../store'
import { AppError } from '../middleware/errorHandler'
import { authenticateToken, optionalAuth, AuthRequest } from '../middleware/auth'
import { v4 as uuid } from 'uuid'

const router = Router()

function withUser(r: Review) {
  const user = store.findUser(r.userId)
  return { ...r, user: user ? { id:user.id, name:user.name, avatar:user.avatar, role:user.role } : { id:r.userId, name:'Anonymous', avatar:'', role:'student' } }
}

// GET /reviews/book/:bookId
router.get('/book/:bookId', optionalAuth, (req: AuthRequest, res) => {
  const reviews = store.reviews.filter(r => r.bookId === req.params.bookId).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const withLiked = reviews.map(r => ({ ...withUser(r), isLiked: false }))
  res.json({ success:true, data: withLiked })
})

// POST /reviews
router.post('/', authenticateToken, (req: AuthRequest, res) => {
  const { bookId, rating, content } = req.body
  if (!bookId || !rating || !content) throw new AppError('bookId, rating, and content required', 400)
  if (rating < 1 || rating > 5) throw new AppError('Rating must be 1–5', 400)
  if (content.trim().length < 5) throw new AppError('Review must be at least 5 characters', 400)
  if (store.reviews.find(r => r.userId === req.userId && r.bookId === bookId)) throw new AppError('You have already reviewed this book', 409)

  const review: Review = { id:uuid(), userId:req.userId!, bookId, rating:parseInt(rating), content:content.trim(), likes:0, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() }
  store.reviews.push(review)

  // Update book rating
  const bookReviews = store.reviews.filter(r => r.bookId === bookId)
  const book = store.findBook(bookId)
  if (book) { book.rating = Math.round((bookReviews.reduce((s,r)=>s+r.rating,0)/bookReviews.length)*10)/10; book.reviewCount = bookReviews.length }

  res.status(201).json({ success:true, data: withUser(review) })
})

// PUT /reviews/:id
router.put('/:id', authenticateToken, (req: AuthRequest, res) => {
  const idx = store.reviews.findIndex(r => r.id === req.params.id)
  if (idx === -1) throw new AppError('Review not found', 404)
  if (store.reviews[idx].userId !== req.userId) throw new AppError('Forbidden', 403)
  if (req.body.rating) store.reviews[idx].rating = parseInt(req.body.rating)
  if (req.body.content) store.reviews[idx].content = req.body.content.trim()
  store.reviews[idx].updatedAt = new Date().toISOString()
  res.json({ success:true, data: withUser(store.reviews[idx]) })
})

// DELETE /reviews/:id
router.delete('/:id', authenticateToken, (req: AuthRequest, res) => {
  const idx = store.reviews.findIndex(r => r.id === req.params.id)
  if (idx === -1) throw new AppError('Review not found', 404)
  if (store.reviews[idx].userId !== req.userId && req.userRole !== 'admin') throw new AppError('Forbidden', 403)
  store.reviews.splice(idx, 1)
  res.json({ success:true, message:'Review deleted' })
})

// POST /reviews/:id/like
router.post('/:id/like', authenticateToken, (req, res) => {
  const rev = store.reviews.find(r => r.id === req.params.id)
  if (!rev) throw new AppError('Review not found', 404)
  rev.likes++
  res.json({ success:true, data:{ likes: rev.likes } })
})

export default router
