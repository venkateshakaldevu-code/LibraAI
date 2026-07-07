import React, { useState } from 'react'
import StatCard from '../../components/StatCard'
import BookCard from '../../components/BookCard'
import { mockBooks, mockNotifications } from '../../utils/mockData'
import {
  FiBook, FiUsers, FiBookmark, FiStar, FiAlertCircle, FiTrendingUp,
  FiBarChart2, FiActivity
} from 'react-icons/fi'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const borrowTrend = [
  { month: 'Jun', borrows: 320 }, { month: 'Jul', borrows: 380 },
  { month: 'Aug', borrows: 290 }, { month: 'Sep', borrows: 490 },
  { month: 'Oct', borrows: 560 }, { month: 'Nov', borrows: 430 },
]
const userGrowth = [
  { month: 'Jun', users: 800 }, { month: 'Jul', users: 950 },
  { month: 'Aug', users: 1100 }, { month: 'Sep', users: 1380 },
  { month: 'Oct', users: 1700 }, { month: 'Nov', users: 2100 },
]
const categoryData = [
  { name: 'Software Eng.', value: 45, color: '#3b82f6' },
  { name: 'CS',            value: 67, color: '#a855f7' },
  { name: 'Self-Help',     value: 32, color: '#10b981' },
  { name: 'ML / AI',       value: 28, color: '#f59e0b' },
  { name: 'Programming',   value: 89, color: '#ef4444' },
]

const recentActivity = [
  { user: 'Sarah Chen',   action: 'Reserved',    book: 'Clean Code',        time: '2 min ago' },
  { user: 'James Kim',    action: 'Returned',     book: 'Atomic Habits',     time: '15 min ago' },
  { user: 'Priya Sharma', action: 'Reviewed',     book: 'Deep Learning',     time: '1 hr ago' },
  { user: 'Carlos Lima',  action: 'Joined waitlist', book: 'CLRS',           time: '2 hr ago' },
  { user: 'Aisha Patel',  action: 'Borrowed',     book: 'System Design',     time: '3 hr ago' },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState<'overview' | 'activity'>('overview')

  return (
    <div className="p-6 lg:p-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Real-time overview of the LibraAI system</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Books"  value={50234} icon={<FiBook size={20} />}      color="blue"   trend={{ value: 3.2,  label: 'this month' }} />
        <StatCard title="Total Users"  value={12547} icon={<FiUsers size={20} />}     color="purple" trend={{ value: 8.5,  label: 'this month' }} />
        <StatCard title="Active Borrows" value={1230} icon={<FiBookmark size={20} />} color="green"  trend={{ value: -2.1, label: 'vs last month' }} />
        <StatCard title="Overdue"      value={47}    icon={<FiAlertCircle size={20} />} color="red"  subtitle="Require attention" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Reviews This Week" value={243}  icon={<FiStar size={20} />}       color="orange" />
        <StatCard title="New Users (7d)"    value={189}  icon={<FiTrendingUp size={20} />} color="teal"   trend={{ value: 12.3, label: 'vs prev week' }} />
        <StatCard title="Avg. Rating"       value="4.6★" icon={<FiBarChart2 size={20} />}  color="purple" />
        <StatCard title="Notifications Sent" value="1.2k" icon={<FiActivity size={20} />} color="blue" />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-dark-border flex gap-2">
        {[{ id: 'overview', label: 'Charts & Analytics' }, { id: 'activity', label: 'Recent Activity' }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id as typeof tab)}
            className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === t.id ? 'border-primary-600 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Borrow trend */}
          <div className="lg:col-span-2 card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Monthly Borrow Trend</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={borrowTrend}>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="borrows" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category pie */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Books by Category</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                  {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {categoryData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-gray-600 dark:text-gray-300">{d.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* User growth */}
          <div className="lg:col-span-3 card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">User Growth</h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={userGrowth}>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                <Line type="monotone" dataKey="users" stroke="#a855f7" strokeWidth={2.5} dot={{ r: 4, fill: '#a855f7' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Top books */}
          <div className="lg:col-span-3">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Top Performing Books</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {mockBooks.slice(0, 4).map(book => <BookCard key={book.id} book={book} compact />)}
            </div>
          </div>
        </div>
      )}

      {tab === 'activity' && (
        <div className="card p-5 animate-fade-in">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-gray-100 dark:border-dark-border last:border-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {a.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    <span>{a.user}</span> <span className="text-gray-500 dark:text-gray-400 font-normal">{a.action}</span> <span className="font-semibold">{a.book}</span>
                  </p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
