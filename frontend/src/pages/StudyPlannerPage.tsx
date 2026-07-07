import React, { useState } from 'react'
import { mockBooks } from '../utils/mockData'
import BookCard from '../components/BookCard'
import { FiCalendar, FiPlus, FiX, FiDownload, FiBook, FiClock } from 'react-icons/fi'
import toast from 'react-hot-toast'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

interface PlanDay { day: string; book: string; chapters: string; duration: string }

export default function StudyPlannerPage() {
  const [selectedBooks, setSelectedBooks] = useState<typeof mockBooks>([])
  const [startDate, setStartDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [endDate, setEndDate]  = useState(() => {
    const d = new Date(); d.setMonth(d.getMonth() + 1)
    return d.toISOString().slice(0, 10)
  })
  const [plan, setPlan] = useState<PlanDay[]>([])
  const [generated, setGenerated] = useState(false)

  const addBook = (book: typeof mockBooks[0]) => {
    if (selectedBooks.find(b => b.id === book.id)) return
    setSelectedBooks(prev => [...prev, book])
  }

  const removeBook = (id: string) => setSelectedBooks(prev => prev.filter(b => b.id !== id))

  const generatePlan = () => {
    if (selectedBooks.length === 0) { toast.error('Please add at least one book'); return }
    const weeks = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (7 * 24 * 60 * 60 * 1000))
    const schedule: PlanDay[] = []
    let bookIdx = 0
    for (let w = 0; w < Math.min(weeks, 4); w++) {
      days.slice(0, 5).forEach(day => {
        const book = selectedBooks[bookIdx % selectedBooks.length]
        schedule.push({ day: `Week ${w + 1} – ${day}`, book: book.title, chapters: `Chapter ${w * 2 + 1}–${w * 2 + 2}`, duration: '45 min' })
        bookIdx++
      })
    }
    setPlan(schedule)
    setGenerated(true)
    toast.success('Study plan generated!')
  }

  return (
    <div className="page-container animate-fade-in space-y-8">
      <div>
        <h1 className="section-title flex items-center gap-2"><FiCalendar className="text-primary-500" /> Study Planner</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Build a personalized reading schedule for your books</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Setup */}
        <div className="lg:col-span-1 space-y-5">
          {/* Date range */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Date Range</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">End Date</label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="input-field" />
              </div>
            </div>
          </div>

          {/* Book picker */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Add Books ({selectedBooks.length})</h3>
            <div className="space-y-2 max-h-52 overflow-y-auto">
              {mockBooks.map(book => {
                const added = selectedBooks.some(b => b.id === book.id)
                return (
                  <div key={book.id} className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-colors ${added ? 'border-primary-300 bg-primary-50 dark:bg-primary-900/20 dark:border-primary-700' : 'border-gray-100 dark:border-dark-border hover:border-primary-200 hover:bg-gray-50 dark:hover:bg-dark-card'}`}
                    onClick={() => added ? removeBook(book.id) : addBook(book)}>
                    <FiBook className={added ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'} size={16} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium truncate ${added ? 'text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-gray-200'}`}>{book.title}</p>
                      <p className="text-[10px] text-gray-400 truncate">{book.pages} pages</p>
                    </div>
                    {added ? <FiX size={14} className="text-primary-500 flex-shrink-0" /> : <FiPlus size={14} className="text-gray-400 flex-shrink-0" />}
                  </div>
                )
              })}
            </div>
          </div>

          <button onClick={generatePlan} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
            <FiCalendar size={18} /> Generate Plan
          </button>
        </div>

        {/* Plan output */}
        <div className="lg:col-span-2">
          {!generated ? (
            <div className="card p-10 flex flex-col items-center justify-center text-center h-full min-h-64">
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No plan yet</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Add books and set your date range, then click Generate Plan</p>
            </div>
          ) : (
            <div className="card p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 dark:text-white">Your Study Plan</h3>
                <button onClick={() => toast.success('Plan exported!')} className="btn-secondary text-xs py-1.5 flex items-center gap-1.5">
                  <FiDownload size={13} /> Export
                </button>
              </div>

              {/* Summary */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="card p-3 text-center bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/40">
                  <p className="text-lg font-bold text-blue-700 dark:text-blue-300">{selectedBooks.length}</p>
                  <p className="text-xs text-gray-500">Books</p>
                </div>
                <div className="card p-3 text-center bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-900/40">
                  <p className="text-lg font-bold text-purple-700 dark:text-purple-300">{plan.length}</p>
                  <p className="text-xs text-gray-500">Sessions</p>
                </div>
                <div className="card p-3 text-center bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-900/40">
                  <p className="text-lg font-bold text-green-700 dark:text-green-300">{plan.length * 45} min</p>
                  <p className="text-xs text-gray-500">Total Time</p>
                </div>
              </div>

              {/* Schedule */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {plan.map((session, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-dark-card hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{session.day}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{session.book}</p>
                      <p className="text-xs text-gray-400">{session.chapters}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                      <FiClock size={11} /> {session.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
