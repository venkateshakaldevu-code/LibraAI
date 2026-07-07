import React, { useState } from 'react'
import BookCard from '../components/BookCard'
import { moodBooks } from '../utils/mockData'
import { Mood } from '../types'
import { FiArrowRight } from 'react-icons/fi'

const MOODS: { id: Mood; emoji: string; label: string; desc: string; gradient: string; books: string }[] = [
  { id: 'happy',       emoji: '😊', label: 'Happy',       desc: 'Light, joyful reads to match your energy',    gradient: 'from-yellow-400 to-orange-400',  books: 'Uplifting & Inspirational' },
  { id: 'motivated',   emoji: '💪', label: 'Motivated',   desc: 'Fuel your drive with powerful books',          gradient: 'from-green-400 to-teal-500',     books: 'Productivity & Self-Help' },
  { id: 'curious',     emoji: '🧐', label: 'Curious',     desc: 'Explore fascinating ideas and deep dives',     gradient: 'from-blue-400 to-indigo-500',    books: 'Science & Technology' },
  { id: 'stressed',    emoji: '😰', label: 'Stressed',    desc: 'Find calm with mindfulness and easy reads',    gradient: 'from-purple-400 to-violet-500',  books: 'Wellness & Mindfulness' },
  { id: 'relaxed',     emoji: '😌', label: 'Relaxed',     desc: 'Light fiction and inspiring stories',          gradient: 'from-teal-400 to-cyan-500',      books: 'Fiction & Stories' },
  { id: 'sad',         emoji: '😔', label: 'Sad',         desc: 'Books that uplift and offer perspective',      gradient: 'from-slate-400 to-blue-500',     books: 'Inspirational & Comforting' },
  { id: 'excited',     emoji: '🚀', label: 'Excited',     desc: 'Match your energy with high-impact books',     gradient: 'from-pink-400 to-rose-500',      books: 'Adventure & Achievement' },
  { id: 'adventurous', emoji: '🌍', label: 'Adventurous', desc: 'Travel, explore, and discover new worlds',     gradient: 'from-amber-400 to-yellow-500',   books: 'Travel & Discovery' },
]

export default function MoodPage() {
  const [selected, setSelected]   = useState<Mood | null>(null)
  const [loading, setLoading]     = useState(false)
  const [books, setBooks]         = useState<ReturnType<typeof Object.values>[0]>([])

  const handleSelect = (mood: Mood) => {
    setSelected(mood)
    setLoading(true)
    setTimeout(() => {
      setBooks(moodBooks[mood] || [])
      setLoading(false)
    }, 600)
  }

  const selectedMood = MOODS.find(m => m.id === selected)

  return (
    <div className="page-container animate-fade-in space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2">😊 Mood-Based Books</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Tell us how you're feeling — LibraAI will recommend the perfect books for your mood.
        </p>
      </div>

      {/* Mood grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {MOODS.map(mood => (
          <button
            key={mood.id}
            onClick={() => handleSelect(mood.id)}
            className={`relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-200 hover:scale-[1.03] ${
              selected === mood.id
                ? 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-dark-bg shadow-glow scale-[1.03]'
                : 'hover:shadow-md'
            }`}
            style={{ background: selected === mood.id ? undefined : 'var(--card-bg)' }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-${selected === mood.id ? '100' : '0 group-hover:opacity-10'}`} />
            {selected === mood.id && <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient}`} />}
            <div className="relative">
              <div className={`text-4xl mb-2 transition-transform duration-200 ${selected === mood.id ? 'scale-110' : ''}`}>{mood.emoji}</div>
              <p className={`font-bold text-sm ${selected === mood.id ? 'text-white' : 'text-gray-900 dark:text-white'}`}>{mood.label}</p>
              <p className={`text-xs mt-0.5 line-clamp-2 ${selected === mood.id ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>{mood.desc}</p>
              {selected === mood.id && (
                <div className="mt-2 inline-flex items-center gap-1 text-white/90 text-xs font-medium">
                  <FiArrowRight size={12} /> {mood.books}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Results */}
      {selected && (
        <div className="animate-slide-up">
          {loading ? (
            <div className="space-y-4">
              <div className="skeleton h-6 w-48 rounded" />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="card overflow-hidden">
                    <div className="skeleton h-48" />
                    <div className="p-4 space-y-2"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-3 w-1/2" /></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="section-title">
                    {selectedMood?.emoji} Books for when you're feeling {selectedMood?.label}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{selectedMood?.desc}</p>
                </div>
                <span className={`badge bg-gradient-to-r ${selectedMood?.gradient} text-white`}>{books.length} books</span>
              </div>
              {books.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-4xl mb-3">📚</p>
                  <p className="text-gray-500">No specific books for this mood yet. Check back soon!</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  {(books as any[]).map((book: import('../types').Book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {!selected && (
        <div className="text-center py-12 text-gray-400 dark:text-gray-500">
          <p className="text-5xl mb-3">☝️</p>
          <p className="font-medium">Select a mood above to get personalized recommendations</p>
        </div>
      )}
    </div>
  )
}
