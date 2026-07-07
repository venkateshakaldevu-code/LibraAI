import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockReservations } from '../utils/mockData'
import { Reservation, ReservationStatus } from '../types'
import { FiBookmark, FiCheck, FiX, FiClock, FiBook, FiAlertCircle, FiCalendar } from 'react-icons/fi'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const statusBadge: Record<ReservationStatus, { cls: string; icon: typeof FiCheck; label: string }> = {
  pending:   { cls: 'badge-yellow', icon: FiClock,       label: 'Pending' },
  active:    { cls: 'badge-green',  icon: FiCheck,       label: 'Active' },
  completed: { cls: 'bg-gray-100 dark:bg-dark-border text-gray-500 dark:text-gray-400 badge', icon: FiCheck, label: 'Returned' },
  cancelled: { cls: 'badge-red',    icon: FiX,           label: 'Cancelled' },
  expired:   { cls: 'badge-red',    icon: FiAlertCircle, label: 'Expired' },
}

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>(mockReservations)
  const [filter, setFilter] = useState<'all' | ReservationStatus>('all')

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter)

  const cancelReservation = (id: string) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'cancelled' as const } : r))
    toast.success('Reservation cancelled')
  }

  const isOverdue = (res: Reservation) => res.dueDate && new Date(res.dueDate) < new Date() && res.status === 'active'

  return (
    <div className="page-container animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-title flex items-center gap-2"><FiBookmark className="text-primary-500" /> My Reservations</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track your borrowed and reserved books</p>
        </div>
        <Link to="/search" className="btn-primary text-sm py-2 flex items-center gap-2">
          <FiBook size={15} /> Browse Books
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'active', 'pending', 'completed', 'cancelled'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors capitalize ${filter === f ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-primary-400'}`}
          >
            {f === 'all' ? `All (${reservations.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${reservations.filter(r => r.status === f).length})`}
          </button>
        ))}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total',     value: reservations.length,                                       color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
          { label: 'Active',    value: reservations.filter(r => r.status === 'active').length,    color: 'bg-green-50 dark:bg-green-900/20 text-green-600' },
          { label: 'Pending',   value: reservations.filter(r => r.status === 'pending').length,   color: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600' },
          { label: 'Completed', value: reservations.filter(r => r.status === 'completed').length, color: 'bg-gray-50 dark:bg-dark-border text-gray-600' },
        ].map(s => (
          <div key={s.label} className={`card p-4 text-center ${s.color.includes('bg-') ? '' : ''}`}>
            <p className={`text-2xl font-bold ${s.color.split(' ')[2]}`}>{s.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Reservation list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-3">📚</div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No reservations found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-5">Browse the library to reserve books</p>
          <Link to="/search" className="btn-primary">Browse Books</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(res => {
            const badge = statusBadge[res.status]
            const overdue = isOverdue(res)
            return (
              <div
                key={res.id}
                className={`card p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${overdue ? 'border-red-200 dark:border-red-900/50 bg-red-50/30 dark:bg-red-900/10' : ''}`}
              >
                {/* Cover */}
                <div className="w-16 h-20 rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center flex-shrink-0">
                  <FiBook className="text-primary-400" size={22} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Link to={`/books/${res.bookId}`} className="font-bold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors truncate max-w-[200px]">
                      {res.book.title}
                    </Link>
                    <span className={badge.cls}><badge.icon size={11} className="mr-1" />{badge.label}</span>
                    {overdue && <span className="badge-red">⚠ Overdue</span>}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{res.book.author}</p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><FiCalendar size={12} /> Reserved: {format(new Date(res.reservedAt), 'MMM d, yyyy')}</span>
                    {res.dueDate && <span className={`flex items-center gap-1 ${overdue ? 'text-red-500 font-semibold' : ''}`}><FiClock size={12} /> Due: {format(new Date(res.dueDate), 'MMM d, yyyy')}</span>}
                    {res.returnedAt && <span className="flex items-center gap-1 text-green-500"><FiCheck size={12} /> Returned: {format(new Date(res.returnedAt), 'MMM d, yyyy')}</span>}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2 sm:flex-shrink-0">
                  <Link to={`/books/${res.bookId}`} className="btn-secondary text-xs py-2 px-4">View Book</Link>
                  {res.status === 'active' || res.status === 'pending' ? (
                    <button onClick={() => cancelReservation(res.id)} className="text-xs py-2 px-4 rounded-xl border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                      Cancel
                    </button>
                  ) : null}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
