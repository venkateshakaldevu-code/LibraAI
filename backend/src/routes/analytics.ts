import { Router } from 'express'
import { store } from '../store'
import { requireRole, AuthRequest } from '../middleware/auth'

const router = Router()

// GET /analytics/admin
router.get('/admin', requireRole('admin'), (_req, res) => {
  const totalBooks   = store.books.length
  const totalUsers   = store.users.length
  const activeBorrows= store.reservations.filter(r => r.status === 'active').length
  const totalReviews = store.reviews.length
  const overdue      = store.reservations.filter(r => r.status === 'active' && new Date(r.dueDate) < new Date()).length

  const catCounts: Record<string,number> = {}
  store.books.forEach(b => { catCounts[b.category] = (catCounts[b.category]||0)+1 })
  const popularCategories = Object.entries(catCounts).map(([category, count]) => ({ category, count })).sort((a,b)=>b.count-a.count)

  const months = ['Jun','Jul','Aug','Sep','Oct','Nov']
  const borrowTrends = months.map((month,i) => ({ month, count: 280 + i*40 + Math.floor(Math.random()*60) }))
  const userGrowth   = months.map((month,i) => ({ month, count: 900 + i*200 + Math.floor(Math.random()*100) }))
  const topBooks     = [...store.books].sort((a,b)=>b.reviewCount-a.reviewCount).slice(0,5)

  res.json({ success:true, data:{ totalBooks, totalUsers, totalReservations:activeBorrows, totalReviews, activeBorrows, overdueBooks:overdue, popularCategories, borrowTrends, userGrowth, topBooks } })
})

// GET /analytics/librarian
router.get('/librarian', requireRole('admin','librarian'), (_req, res) => {
  const totalBorrowed   = store.reservations.filter(r=>r.status==='active').length
  const overdueCount    = store.reservations.filter(r=>r.status==='active' && new Date(r.dueDate)<new Date()).length
  const pendingApprovals= store.reservations.filter(r=>r.status==='pending').length
  const popularBooks    = [...store.books].sort((a,b)=>b.borrowedCopies-a.borrowedCopies).slice(0,10).map(b=>({ title:b.title, author:b.author, borrowedCopies:b.borrowedCopies, totalCopies:b.totalCopies }))
  res.json({ success:true, data:{ totalBorrowed, overdueCount, pendingApprovals, popularBooks } })
})

export default router
