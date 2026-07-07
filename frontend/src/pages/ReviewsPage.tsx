import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import ReviewCard from '../components/ReviewCard'
import { mockBooks } from '../utils/mockData'
import { Review } from '../types'
import { FiStar, FiMessageSquare } from 'react-icons/fi'

const mockReviewsData: Review[] = [
  { id: 'rv1', userId: 'u2', bookId: '1', user: { id: 'u2', name: 'Maria Rodriguez', avatar: '', role: 'student' }, rating: 5, content: 'Absolutely transformed how I think about writing code. The advice here is practical and directly applicable.', likes: 24, isLiked: false, isReported: false, createdAt: '2024-10-15T10:00:00Z', updatedAt: '2024-10-15T10:00:00Z' },
  { id: 'rv2', userId: 'u3', bookId: '1', user: { id: 'u3', name: 'James Kim',       avatar: '', role: 'faculty' },  rating: 4, content: 'Great fundamentals. Some chapters are a bit repetitive but overall an excellent resource.', likes: 18, isLiked: true,  isReported: false, createdAt: '2024-09-22T14:00:00Z', updatedAt: '2024-09-22T14:00:00Z' },
  { id: 'rv3', userId: 'u4', bookId: '1', user: { id: 'u4', name: 'Aisha Patel',     avatar: '', role: 'researcher' }, rating: 5, content: 'A timeless classic. Every developer should read this at least once. The naming chapter alone is worth it.', likes: 31, isLiked: false, isReported: false, createdAt: '2024-08-05T09:00:00Z', updatedAt: '2024-08-05T09:00:00Z' },
  { id: 'rv4', userId: 'u5', bookId: '1', user: { id: 'u5', name: 'Carlos Lima',     avatar: '', role: 'general_reader' }, rating: 3, content: 'Good content but some examples feel outdated. Still worthwhile for the core principles.', likes: 9, isLiked: false, isReported: false, createdAt: '2024-07-20T11:00:00Z', updatedAt: '2024-07-20T11:00:00Z' },
]

const ratingDist = [5, 4, 3, 2, 1]

export default function ReviewsPage() {
  const { bookId } = useParams<{ bookId: string }>()
  const book = mockBooks.find(b => b.id === bookId) || mockBooks[0]
  const [reviews, setReviews] = useState<Review[]>(mockReviewsData)
  const [newRating, setNewRating] = useState(0)
  const [newText, setNewText] = useState('')
  const [hovered, setHovered] = useState(0)
  const [sortBy, setSortBy] = useState<'newest' | 'helpful' | 'rating'>('newest')

  const sorted = [...reviews].sort((a, b) => {
    if (sortBy === 'helpful') return b.likes - a.likes
    if (sortBy === 'rating')  return b.rating - a.rating
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  const submitReview = () => {
    if (!newRating || !newText.trim()) return
    const review: Review = {
      id: `rv${Date.now()}`, userId: 'u1', bookId: book.id,
      user: { id: 'u1', name: 'Alex Johnson', avatar: '', role: 'student' },
      rating: newRating, content: newText.trim(), likes: 0, isLiked: false, isReported: false,
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    }
    setReviews(prev => [review, ...prev])
    setNewRating(0); setNewText('')
  }

  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
  const ratingCounts = ratingDist.map(r => ({ r, count: reviews.filter(rev => rev.rating === r).length }))

  return (
    <div className="page-container animate-fade-in space-y-8">
      <div>
        <h1 className="section-title flex items-center gap-2"><FiMessageSquare className="text-primary-500" /> Reviews</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{book.title}</p>
      </div>

      {/* Rating summary */}
      <div className="card p-6 grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col items-center justify-center gap-2 border-r border-gray-100 dark:border-dark-border">
          <p className="text-6xl font-extrabold text-gradient">{avgRating.toFixed(1)}</p>
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} size={20} className={i < Math.round(avgRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'} />
            ))}
          </div>
          <p className="text-sm text-gray-500">{reviews.length} reviews</p>
        </div>
        <div className="space-y-2">
          {ratingCounts.map(({ r, count }) => (
            <div key={r} className="flex items-center gap-2 text-xs">
              <span className="w-3 text-gray-600 dark:text-gray-400 text-right">{r}</span>
              <FiStar className="text-yellow-400 fill-yellow-400" size={11} />
              <div className="flex-1 h-2 bg-gray-100 dark:bg-dark-border rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full" style={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : '0%' }} />
              </div>
              <span className="w-4 text-gray-400">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write review */}
      <div className="card p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Write a Review</h3>
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <button key={i} onMouseEnter={() => setHovered(i + 1)} onMouseLeave={() => setHovered(0)} onClick={() => setNewRating(i + 1)}>
              <FiStar size={24} className={`transition-colors ${i < (hovered || newRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
            </button>
          ))}
          {newRating > 0 && <span className="ml-2 text-sm text-gray-500">{['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][newRating]}</span>}
        </div>
        <textarea
          value={newText}
          onChange={e => setNewText(e.target.value)}
          rows={3}
          placeholder="Share your thoughts and experience with this book…"
          className="input-field resize-none"
        />
        <button onClick={submitReview} disabled={!newRating || !newText.trim()} className="btn-primary mt-3 disabled:opacity-50 disabled:cursor-not-allowed">
          Post Review
        </button>
      </div>

      {/* Sort + reviews */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">{reviews.length} Reviews</h3>
          <div className="flex gap-2">
            {(['newest', 'helpful', 'rating'] as const).map(s => (
              <button key={s} onClick={() => setSortBy(s)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors capitalize ${sortBy === s ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-300' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-500 hover:border-primary-300'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {sorted.map(r => (
            <ReviewCard key={r.id} review={r} onLike={id => setReviews(prev => prev.map(rv => rv.id === id ? { ...rv, likes: rv.likes + 1, isLiked: true } : rv))} />
          ))}
        </div>
      </div>
    </div>
  )
}
