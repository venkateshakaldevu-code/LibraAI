import React, { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'
import SearchBar from '../components/SearchBar'
import { mockBooks } from '../utils/mockData'
import { Book, BookAvailability, DifficultyLevel } from '../types'
import { FiFilter, FiX, FiGrid, FiList, FiChevronDown } from 'react-icons/fi'

const CATEGORIES = ['All', 'Software Engineering', 'Computer Science', 'Machine Learning', 'Self-Help', 'Programming', 'Operating Systems', 'Mathematics', 'Data Science']
const AVAILABILITY: { value: BookAvailability | 'all'; label: string }[] = [
  { value: 'all', label: 'All' }, { value: 'available', label: 'Available' },
  { value: 'borrowed', label: 'Borrowed' }, { value: 'reserved', label: 'Reserved' },
]
const DIFFICULTY: { value: DifficultyLevel | 'all'; label: string }[] = [
  { value: 'all', label: 'All Levels' }, { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' }, { value: 'advanced', label: 'Advanced' },
]
const SORT = [
  { value: 'relevance', label: 'Relevance' }, { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest First' }, { value: 'title', label: 'A–Z' },
]

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery]           = useState(searchParams.get('q') || '')
  const [results, setResults]       = useState<Book[]>(mockBooks)
  const [loading, setLoading]       = useState(false)
  const [category, setCategory]     = useState('All')
  const [availability, setAvail]    = useState<'all' | BookAvailability>('all')
  const [difficulty, setDifficulty] = useState<'all' | DifficultyLevel>('all')
  const [sortBy, setSortBy]         = useState('relevance')
  const [viewMode, setViewMode]     = useState<'grid' | 'list'>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const runSearch = useCallback((q: string) => {
    setLoading(true)
    setTimeout(() => {
      let filtered = [...mockBooks]
      if (q) {
        const lower = q.toLowerCase()
        filtered = filtered.filter(b =>
          b.title.toLowerCase().includes(lower) ||
          b.author.toLowerCase().includes(lower) ||
          b.description.toLowerCase().includes(lower) ||
          b.tags.some(t => t.toLowerCase().includes(lower)) ||
          b.category.toLowerCase().includes(lower)
        )
      }
      if (category !== 'All') filtered = filtered.filter(b => b.category === category)
      if (availability !== 'all') filtered = filtered.filter(b => b.availability === availability)
      if (difficulty !== 'all') filtered = filtered.filter(b => b.difficulty === difficulty)
      switch (sortBy) {
        case 'rating':  filtered.sort((a, b) => b.rating - a.rating); break
        case 'newest':  filtered.sort((a, b) => new Date(b.publishedYear).getTime() - new Date(a.publishedYear).getTime()); break
        case 'title':   filtered.sort((a, b) => a.title.localeCompare(b.title)); break
      }
      setResults(filtered)
      setLoading(false)
    }, 500)
  }, [category, availability, difficulty, sortBy])

  useEffect(() => {
    const q = searchParams.get('q') || ''
    setQuery(q)
    runSearch(q)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  useEffect(() => { runSearch(query) }, [category, availability, difficulty, sortBy, runSearch, query])

  const handleSearch = (q: string) => {
    setQuery(q)
    setSearchParams({ q })
  }

  const clearFilters = () => {
    setCategory('All'); setAvail('all'); setDifficulty('all'); setSortBy('relevance')
  }

  const hasFilters = category !== 'All' || availability !== 'all' || difficulty !== 'all'

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6">
        <h1 className="section-title mb-4">Search Books</h1>
        <SearchBar large onSearch={handleSearch} placeholder="Try: 'Java books for beginners' or 'Robert C. Martin'" />
      </div>

      {/* ── Filter bar ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button
          onClick={() => setFiltersOpen(p => !p)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${filtersOpen || hasFilters ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-200 hover:border-primary-400'}`}
        >
          <FiFilter size={15} /> Filters {hasFilters && <span className="w-5 h-5 bg-white/20 rounded-full text-xs flex items-center justify-center">!</span>}
        </button>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.slice(0, 6).map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${category === c ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-300 dark:border-primary-700' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-primary-300'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 rounded-xl px-3 py-2 appearance-none pr-8 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
              {SORT.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            <FiChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>

          {/* View mode */}
          <div className="flex border border-gray-200 dark:border-dark-border rounded-xl overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600' : 'bg-white dark:bg-dark-card text-gray-500'}`}><FiGrid size={16} /></button>
            <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600' : 'bg-white dark:bg-dark-card text-gray-500'}`}><FiList size={16} /></button>
          </div>
        </div>
      </div>

      {/* Advanced filters panel */}
      {filtersOpen && (
        <div className="card p-5 mb-6 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Advanced Filters</h3>
            <div className="flex gap-2">
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-red-500 hover:underline flex items-center gap-1"><FiX size={12} />Clear all</button>
              )}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Availability</label>
              <div className="flex flex-wrap gap-2">
                {AVAILABILITY.map(a => (
                  <button key={a.value} onClick={() => setAvail(a.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${availability === a.value ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-300' : 'bg-gray-50 dark:bg-dark-border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-primary-300'}`}>
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">Difficulty</label>
              <div className="flex flex-wrap gap-2">
                {DIFFICULTY.map(d => (
                  <button key={d.value} onClick={() => setDifficulty(d.value as DifficultyLevel | 'all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${difficulty === d.value ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-300' : 'bg-gray-50 dark:bg-dark-border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-purple-300'}`}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase mb-2">All Categories</label>
              <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                {CATEGORIES.map(c => (
                  <button key={c} onClick={() => setCategory(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${category === c ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300' : 'bg-gray-50 dark:bg-dark-border border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-blue-300'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Results ────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {loading ? 'Searching…' : `${results.length} result${results.length !== 1 ? 's' : ''}${query ? ` for "${query}"` : ''}`}
        </p>
      </div>

      {loading ? (
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'}`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="skeleton h-48" />
              <div className="p-4 space-y-2">
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No books found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Try a different search or clear your filters.</p>
          <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
        </div>
      ) : (
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1'}`}>
          {results.map(book => <BookCard key={book.id} book={book} compact={viewMode === 'list'} />)}
        </div>
      )}
    </div>
  )
}
