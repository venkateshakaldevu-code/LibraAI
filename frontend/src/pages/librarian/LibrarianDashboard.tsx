import React, { useState } from 'react'
import StatCard from '../../components/StatCard'
import BookCard from '../../components/BookCard'
import { mockBooks, mockReservations } from '../../utils/mockData'
import { FiBookOpen, FiCheckCircle, FiAlertCircle, FiClock, FiTrendingUp, FiPackage, FiList, FiBook } from 'react-icons/fi'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const overdueItems = [
  { id: 'ob1', user: 'Alex Johnson', book: 'Clean Code', dueDate: '2024-11-05', daysOverdue: 7 },
  { id: 'ob2', user: 'Maria Chen',   book: 'CLRS',       dueDate: '2024-11-08', daysOverdue: 4 },
  { id: 'ob3', user: 'James Lee',    book: 'OS Concepts', dueDate: '2024-11-10', daysOverdue: 2 },
]

const inventoryData = [
  { category: 'CS',      available: 40, borrowed: 20 },
  { category: 'SWE',     available: 25, borrowed: 15 },
  { category: 'ML',      available: 18, borrowed: 8  },
  { category: 'Math',    available: 30, borrowed: 10 },
  { category: 'Self-Help', available: 45, borrowed: 12 },
]

export default function LibrarianDashboard() {
  const [tab, setTab] = useState<'overview' | 'overdue' | 'reservations'>('overview')
  const [reservations, setReservations] = useState(mockReservations)

  const approveReservation = (id: string) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'active' as const } : r))
    toast.success('Reservation approved')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg">
      {/* Header */}
      <div className="bg-gradient-to-r from-secondary-700 to-primary-700 text-white p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <FiBookOpen size={24} />
            <h1 className="text-2xl font-extrabold">Librarian Dashboard</h1>
          </div>
          <p className="text-primary-200 text-sm">Manage library inventory, reservations, and monitor overdue books</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Inventory"   value={50234}  icon={<FiPackage size={20} />}      color="blue"   />
          <StatCard title="Borrowed Books"    value={1230}   icon={<FiBook size={20} />}          color="orange" subtitle="Currently out" />
          <StatCard title="Overdue"           value={overdueItems.length} icon={<FiAlertCircle size={20} />} color="red" subtitle="Need follow-up" />
          <StatCard title="Pending Approvals" value={reservations.filter(r => r.status === 'pending').length} icon={<FiClock size={20} />} color="purple" />
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-dark-border flex gap-2">
          {[
            { id: 'overview',     label: 'Overview',         icon: FiTrendingUp },
            { id: 'overdue',      label: `Overdue (${overdueItems.length})`, icon: FiAlertCircle },
            { id: 'reservations', label: 'Reservations',     icon: FiList },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id as typeof tab)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === t.id ? 'border-secondary-600 text-secondary-600 dark:text-secondary-400 dark:border-secondary-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              <t.icon size={15} />{t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Inventory chart */}
              <div className="card p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiPackage size={18} />Inventory by Category</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={inventoryData}>
                    <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                    <Bar dataKey="available" fill="#10b981" name="Available" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="borrowed"  fill="#f59e0b" name="Borrowed"  radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Most popular */}
              <div className="card p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiTrendingUp size={18} />Most Popular Books</h3>
                <div className="space-y-3">
                  {mockBooks.slice(0, 5).map((book, i) => (
                    <div key={book.id} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{book.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="h-1.5 bg-gray-200 dark:bg-dark-border rounded-full flex-1">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: `${((book.borrowedCopies / book.totalCopies) * 100)}%` }} />
                          </div>
                          <span className="text-xs text-gray-400">{book.borrowedCopies}/{book.totalCopies}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* New arrivals */}
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Additions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {mockBooks.filter(b => b.isNewArrival).concat(mockBooks.slice(0, 2)).slice(0, 4).map(book => (
                  <BookCard key={book.id} book={book} compact />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Overdue */}
        {tab === 'overdue' && (
          <div className="space-y-4 animate-fade-in">
            <div className="card p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/40 flex items-center gap-3">
              <FiAlertCircle className="text-red-500 flex-shrink-0" size={20} />
              <p className="text-sm text-red-700 dark:text-red-300">
                <strong>{overdueItems.length} books</strong> are overdue. Contact borrowers immediately.
              </p>
            </div>
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-dark-card border-b border-gray-200 dark:border-dark-border">
                  <tr>
                    {['Borrower', 'Book', 'Due Date', 'Days Overdue', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {overdueItems.map(item => (
                    <tr key={item.id} className="bg-red-50/30 dark:bg-red-900/5">
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{item.user}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{item.book}</td>
                      <td className="px-4 py-3 text-gray-500">{format(new Date(item.dueDate), 'MMM d, yyyy')}</td>
                      <td className="px-4 py-3"><span className="badge-red">{item.daysOverdue} days</span></td>
                      <td className="px-4 py-3">
                        <button onClick={() => toast.success(`Reminder sent to ${item.user}`)} className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-200 transition-colors">Send Reminder</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reservations */}
        {tab === 'reservations' && (
          <div className="space-y-4 animate-fade-in">
            <div className="card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-dark-card border-b border-gray-200 dark:border-dark-border">
                  <tr>
                    {['Book', 'Reserved Date', 'Due Date', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                  {reservations.map(res => (
                    <tr key={res.id} className="hover:bg-gray-50 dark:hover:bg-dark-card transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{res.book.title}</td>
                      <td className="px-4 py-3 text-gray-500">{format(new Date(res.reservedAt), 'MMM d, yyyy')}</td>
                      <td className="px-4 py-3 text-gray-500">{res.dueDate ? format(new Date(res.dueDate), 'MMM d, yyyy') : '—'}</td>
                      <td className="px-4 py-3">
                        <span className={`badge capitalize ${res.status === 'active' ? 'badge-green' : res.status === 'pending' ? 'badge-yellow' : res.status === 'completed' ? 'bg-gray-100 dark:bg-dark-border text-gray-500 badge' : 'badge-red'}`}>
                          {res.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {res.status === 'pending' && (
                          <button onClick={() => approveReservation(res.id)} className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-3 py-1.5 rounded-lg hover:bg-green-200 transition-colors flex items-center gap-1">
                            <FiCheckCircle size={12} /> Approve
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
