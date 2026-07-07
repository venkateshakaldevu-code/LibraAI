import React, { useState } from 'react'
import BookCard from '../components/BookCard'
import SearchBar from '../components/SearchBar'
import { mockRecommendations, mockBooks } from '../utils/mockData'
import { Recommendation } from '../types'
import { FiStar, FiRefreshCw, FiInfo, FiSliders } from 'react-icons/fi'

const subjects = ['Machine Learning', 'Data Structures', 'Operating Systems', 'Java Programming', 'Web Development', 'Mathematics', 'Database Systems', 'Computer Networks']
const moods    = ['Happy 😊', 'Curious 🧐', 'Motivated 💪', 'Stressed 😰', 'Relaxed 😌', 'Excited 🚀', 'Sad 😔', 'Adventurous 🌍']

export default function RecommendationsPage() {
  const [activeTab, setActiveTab]     = useState<'personalized' | 'subject' | 'ai'>('personalized')
  const [selectedSubject, setSubject] = useState('')
  const [aiQuery, setAiQuery]         = useState('')
  const [results, setResults]         = useState<Recommendation[]>(mockRecommendations)
  const [loading, setLoading]         = useState(false)
  const [confidence, setConfidence]   = useState(true)

  const simulate = (items: Recommendation[]) => {
    setLoading(true)
    setTimeout(() => { setResults(items); setLoading(false) }, 800)
  }

  const handleSubject = (sub: string) => {
    setSubject(sub)
    const filtered = mockBooks.filter(b => b.category.toLowerCase().includes(sub.toLowerCase()) || b.tags.some(t => sub.toLowerCase().includes(t))).slice(0, 4)
    simulate(filtered.map(b => ({ book: b, reason: `Highly relevant to ${sub} studies`, confidence: 0.85 + Math.random() * 0.1, tags: b.tags.slice(0, 2) })))
  }

  const handleAiSearch = (q: string) => {
    setAiQuery(q)
    simulate(mockRecommendations.slice().sort(() => 0.5 - Math.random()).slice(0, 4))
  }

  return (
    <div className="page-container animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-title flex items-center gap-2"><FiStar className="text-primary-500" /> Recommendations</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Personalized book suggestions powered by AI</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 cursor-pointer">
            <input type="checkbox" checked={confidence} onChange={e => setConfidence(e.target.checked)} className="rounded text-primary-600" />
            Show confidence
          </label>
          <button onClick={() => simulate(mockRecommendations)} className="btn-secondary text-sm flex items-center gap-2 py-2">
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-dark-border flex gap-1">
        {[
          { id: 'personalized', label: 'Personalized',  icon: FiStar },
          { id: 'subject',      label: 'By Subject',    icon: FiSliders },
          { id: 'ai',           label: 'Ask AI',        icon: FiInfo },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => { setActiveTab(t.id as typeof activeTab); if (t.id === 'personalized') simulate(mockRecommendations) }}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === t.id ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {/* Subject selector */}
      {activeTab === 'subject' && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-sm text-gray-600 dark:text-gray-300">Select a subject to get tailored recommendations:</p>
          <div className="flex flex-wrap gap-3">
            {subjects.map(s => (
              <button
                key={s}
                onClick={() => handleSubject(s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${selectedSubject === s ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-200 hover:border-primary-400'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* AI search */}
      {activeTab === 'ai' && (
        <div className="space-y-4 animate-fade-in">
          <div className="card p-5 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 border-primary-100 dark:border-primary-900/40">
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">Ask AI Anything</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Describe what you're looking for in plain language</p>
            <SearchBar
              onSearch={handleAiSearch}
              placeholder="e.g. 'Recommend books for a beginner in machine learning'"
            />
            {aiQuery && <p className="text-xs text-gray-400 mt-2">Showing results for: "<em>{aiQuery}</em>"</p>}
          </div>
          {/* Mood shortcuts */}
          <div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Or select your mood:</p>
            <div className="flex flex-wrap gap-2">
              {moods.map(m => (
                <button key={m} onClick={() => handleAiSearch(`Books for when I'm feeling ${m.split(' ')[0]}`)}
                  className="px-4 py-2 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl text-sm hover:border-primary-400 hover:text-primary-600 transition-colors">
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="skeleton h-48" />
              <div className="p-4 space-y-2"><div className="skeleton h-4 w-3/4" /><div className="skeleton h-3 w-1/2" /></div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <h2 className="font-bold text-gray-900 dark:text-white mb-4">
            {results.length} Recommendation{results.length !== 1 ? 's' : ''} found
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {results.map((rec, i) => (
              <div key={i} className="flex flex-col gap-3">
                <BookCard book={rec.book} />
                <div className="card p-3 bg-primary-50/50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/30">
                  <p className="text-xs text-primary-700 dark:text-primary-300 leading-snug">💡 {rec.reason}</p>
                  {confidence && (
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Match score</span>
                        <span>{Math.round(rec.confidence * 100)}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                          style={{ width: `${rec.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
