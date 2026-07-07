import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { mockBooks } from '../utils/mockData'
import ReviewCard from '../components/ReviewCard'
import BookCard from '../components/BookCard'
import { FiStar, FiMapPin, FiBook, FiBookmark, FiShare2, FiHeart, FiArrowLeft, FiCheck, FiAlertCircle, FiUsers, FiTag, FiGlobe } from 'react-icons/fi'
import toast from 'react-hot-toast'

const mockReviews = [
  { id: 'rv1', userId: 'u2', bookId: '1', user: { id: 'u2', name: 'Maria Rodriguez', avatar: '', role: 'student' as const }, rating: 5, content: 'This book completely changed how I write code. Essential reading for any developer who wants to write clean, maintainable code. The examples are very practical.', likes: 24, isLiked: false, isReported: false, createdAt: '2024-10-15T10:00:00Z', updatedAt: '2024-10-15T10:00:00Z' },
  { id: 'rv2', userId: 'u3', bookId: '1', user: { id: 'u3', name: 'James Kim',       avatar: '', role: 'faculty' as const },  rating: 4, content: "Excellent principles and concepts. Some examples feel dated but the core ideas are timeless. I recommend this to all my students.", likes: 18, isLiked: true,  isReported: false, createdAt: '2024-09-22T14:00:00Z', updatedAt: '2024-09-22T14:00:00Z' },
  { id: 'rv3', userId: 'u4', bookId: '1', user: { id: 'u4', name: 'Aisha Patel',     avatar: '', role: 'researcher' as const },rating: 5, content: 'A must-read. The chapter on meaningful names alone is worth the price. Highly recommend to beginners and experienced devs alike.', likes: 31, isLiked: false, isReported: false, createdAt: '2024-08-05T09:00:00Z', updatedAt: '2024-08-05T09:00:00Z' },
]

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const book = mockBooks.find(b => b.id === id) || mockBooks[0]
  const similar = mockBooks.filter(b => b.id !== book.id && b.category === book.category).slice(0, 4)

  const [reserved, setReserved]   = useState(false)
  const [waitlisted, setWaitlisted] = useState(false)
  const [tab, setTab]             = useState<'about' | 'reviews' | 'summary'>('about')
  const [activeRating, setActiveRating] = useState(0)
  const [reviewText, setReviewText] = useState('')

  const handleReserve = () => {
    if (book.availability !== 'available') { setWaitlisted(true); toast.success("Added to waitlist!"); return }
    setReserved(true)
    toast.success(`"${book.title}" reserved successfully!`)
  }

  const handleSubmitReview = () => {
    if (!activeRating) { toast.error('Please select a rating'); return }
    if (!reviewText.trim()) { toast.error('Please write a review'); return }
    toast.success('Review submitted!')
    setActiveRating(0); setReviewText('')
  }

  const availBadge = {
    available:    { cls: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400', icon: FiCheck,        label: 'Available' },
    borrowed:     { cls: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400', icon: FiAlertCircle, label: 'Borrowed' },
    reserved:     { cls: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400', icon: FiBookmark,     label: 'Reserved' },
    out_of_stock: { cls: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400', icon: FiAlertCircle,  label: 'Out of Stock' },
  }
  const ba = availBadge[book.availability]

  return (
    <div className="page-container animate-fade-in">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-6 transition-colors">
        <FiArrowLeft size={16} /> Back
      </button>

      {/* ── Hero section ───────────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Cover */}
        <div className="lg:col-span-1">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/30 dark:to-secondary-900/30 aspect-[3/4] max-w-xs mx-auto lg:max-w-full">
            {book.coverImage ? (
              <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <FiBook className="text-primary-300 text-6xl" />
              </div>
            )}
            {book.isNewArrival && (
              <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-lg">NEW</div>
            )}
          </div>

          {/* Action buttons */}
          <div className="mt-5 space-y-3">
            {!reserved ? (
              <button
                onClick={handleReserve}
                className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${book.availability === 'available' ? 'btn-primary' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-800 hover:bg-orange-200 dark:hover:bg-orange-900/50'}`}
              >
                <FiBookmark size={17} />
                {book.availability === 'available' ? 'Reserve Book' : (waitlisted ? '✓ On Waitlist' : 'Join Waitlist')}
              </button>
            ) : (
              <div className="w-full py-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold flex items-center justify-center gap-2 border border-green-200 dark:border-green-800">
                <FiCheck size={17} /> Reserved Successfully
              </div>
            )}
            <div className="flex gap-3">
              <button className="flex-1 btn-secondary py-2.5 flex items-center justify-center gap-2 text-sm">
                <FiHeart size={16} /> Wishlist
              </button>
              <button className="flex-1 btn-secondary py-2.5 flex items-center justify-center gap-2 text-sm" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!') }}>
                <FiShare2 size={16} /> Share
              </button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="badge-blue">{book.category}</span>
            {book.difficulty && <span className="badge-purple capitalize">{book.difficulty}</span>}
            <span className={`badge ${ba.cls}`}><ba.icon size={11} className="mr-1" />{ba.label}</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{book.title}</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">by {book.authors.map(a => a.name).join(', ')}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} size={18} className={i < Math.floor(book.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'} />
              ))}
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white">{book.rating}</span>
            <span className="text-gray-400 text-sm">({book.reviewCount.toLocaleString()} reviews)</span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">{book.description}</p>

          {/* Meta grid */}
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {[
              { icon: FiBook,    label: 'Publisher',  value: book.publisher },
              { icon: FiBook,    label: 'Year',        value: book.publishedYear },
              { icon: FiBook,    label: 'ISBN',        value: book.isbn },
              { icon: FiBook,    label: 'Pages',       value: `${book.pages} pages` },
              { icon: FiGlobe,   label: 'Language',    value: book.language },
              { icon: FiMapPin,  label: 'Shelf',       value: book.shelfLocation },
              { icon: FiUsers,   label: 'Total Copies',value: book.totalCopies },
              { icon: FiCheck,   label: 'Available',   value: book.availableCopies },
            ].map(m => (
              <div key={m.label} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-card rounded-xl">
                <m.icon className="text-primary-400" size={16} />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{m.label}</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{String(m.value)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <FiTag className="text-gray-400 mt-0.5" size={16} />
            {book.tags.map(tag => (
              <Link key={tag} to={`/search?q=${tag}`} className="text-xs px-3 py-1 bg-gray-100 dark:bg-dark-border text-gray-600 dark:text-gray-300 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors">
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs ───────────────────────────────────────────────────────────── */}
      <div className="border-b border-gray-200 dark:border-dark-border mb-6 flex gap-1">
        {(['about', 'reviews', 'summary'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors capitalize ${tab === t ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400' : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
          >
            {t === 'reviews' ? `Reviews (${mockReviews.length})` : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'about' && (
        <div className="animate-fade-in space-y-6">
          <div className="card p-6">
            <h3 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">About This Book</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{book.description}</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: 'Total Copies',     value: book.totalCopies },
              { label: 'Currently Borrowed', value: book.borrowedCopies },
              { label: 'Reserved',         value: book.reservedCopies },
            ].map(s => (
              <div key={s.label} className="card p-4 text-center">
                <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">{s.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="animate-fade-in space-y-5">
          {/* Write review */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Write a Review</h3>
            <div className="flex items-center gap-2 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <button key={i} onClick={() => setActiveRating(i + 1)}>
                  <FiStar size={22} className={`transition-colors ${i < activeRating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-300'}`} />
                </button>
              ))}
              {activeRating > 0 && <span className="text-sm text-gray-500">{['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][activeRating]}</span>}
            </div>
            <textarea
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
              rows={3}
              className="input-field resize-none"
              placeholder="Share your thoughts about this book…"
            />
            <button onClick={handleSubmitReview} className="btn-primary mt-3">Submit Review</button>
          </div>
          {/* Existing reviews */}
          {mockReviews.map(r => (
            <ReviewCard key={r.id} review={r} onLike={id => console.log('like', id)} onReport={id => console.log('report', id)} />
          ))}
        </div>
      )}

      {tab === 'summary' && (
        <div className="animate-fade-in card p-6">
          <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">AI-Generated Summary</h3>
          <div className="space-y-4">
            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-900/40 rounded-xl p-4">
              <p className="text-sm font-semibold text-primary-700 dark:text-primary-300 mb-2">Overview</p>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{book.description}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="card p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Difficulty</p>
                <span className="badge-purple capitalize">{book.difficulty || 'Intermediate'}</span>
              </div>
              <div className="card p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Best For</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">Software engineers, CS students, developers</p>
              </div>
              <div className="card p-4 sm:col-span-2">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Key Learning Outcomes</p>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2"><FiCheck className="text-green-500 mt-0.5 flex-shrink-0" size={14} />Write clean, readable, and maintainable code</li>
                  <li className="flex items-start gap-2"><FiCheck className="text-green-500 mt-0.5 flex-shrink-0" size={14} />Apply professional software craftsmanship principles</li>
                  <li className="flex items-start gap-2"><FiCheck className="text-green-500 mt-0.5 flex-shrink-0" size={14} />Refactor existing code with confidence</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Similar Books ──────────────────────────────────────────────────── */}
      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="section-title mb-5">Similar Books</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {similar.map(b => <BookCard key={b.id} book={b} />)}
          </div>
        </section>
      )}
    </div>
  )
}
