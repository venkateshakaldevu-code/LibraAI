import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import BookCard from '../components/BookCard'
import StatCard from '../components/StatCard'
import SearchBar from '../components/SearchBar'
import { mockBooks, mockRecommendations, mockNotifications, mockReservations } from '../utils/mockData'
import {
  FiBook, FiBookmark, FiStar, FiTrendingUp, FiBell, FiArrowRight, FiSmile,
  FiCalendar, FiUsers, FiUpload
} from 'react-icons/fi'

export default function DashboardPage() {
  const { user } = useAuth()

  const trendingBooks  = mockBooks.filter(b => b.isTrending)
  const newArrivals    = mockBooks.filter(b => b.isNewArrival)
  const featuredBooks  = mockBooks.filter(b => b.isFeatured).slice(0, 4)
  const unreadNotifs   = mockNotifications.filter(n => !n.isRead).length
  const activeReservations = mockReservations.filter(r => r.status === 'active')

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="page-container space-y-8 animate-fade-in">
      {/* ── Welcome Banner ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-secondary-700 p-6 sm:p-8 text-white">
        <div className="absolute -top-8 -right-8 w-40 h-40 bg-white/5 rounded-full" />
        <div className="absolute -bottom-6 right-20 w-24 h-24 bg-white/5 rounded-full" />
        <div className="relative">
          <p className="text-primary-200 font-medium mb-1">{greeting()},</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold mb-2">{user?.name}! 👋</h1>
          <p className="text-primary-100 text-sm sm:text-base max-w-lg">
            {user?.role === 'student'
              ? `Semester ${user.semester ?? ''} | ${user.department ?? ''} — Ready to discover today's reading?`
              : `Welcome to LibraAI. Explore your personalized recommendations below.`}
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link to="/search"          className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <FiStar size={15} /> AI Recommend
            </Link>
            <Link to="/mood"            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <FiSmile size={15} /> Mood Books
            </Link>
            <Link to="/syllabus"        className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <FiUpload size={15} /> Upload Syllabus
            </Link>
            <Link to="/study-planner"   className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <FiCalendar size={15} /> Study Planner
            </Link>
          </div>
        </div>
      </div>

      {/* ── Search ─────────────────────────────────────────────────────────── */}
      <div>
        <SearchBar large placeholder="Ask AI: Recommend books for Machine Learning..." />
      </div>

      {/* ── Stats ──────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Available Books" value="50,234"  icon={<FiBook size={20} />}      color="blue"   trend={{ value: 5.2,  label: 'this month' }} />
        <StatCard title="Active Borrows"  value={activeReservations.length} icon={<FiBookmark size={20} />} color="orange" subtitle="Your current borrows" />
        <StatCard title="Recommendations" value={mockRecommendations.length} icon={<FiStar size={20} />}   color="purple" subtitle="Personalized for you" />
        <StatCard title="Notifications"   value={unreadNotifs} icon={<FiBell size={20} />}  color="green"  subtitle="Unread alerts" />
      </div>

      {/* ── AI Recommendations ─────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="section-title flex items-center gap-2"><FiStar className="text-primary-500" /> Recommended for You</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Based on your interests & reading history</p>
          </div>
          <Link to="/recommendations" className="btn-ghost text-sm flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockRecommendations.slice(0, 4).map(rec => (
            <div key={rec.book.id} className="relative">
              <BookCard book={rec.book} />
              <div className="absolute bottom-16 left-3 right-3">
                <div className="bg-primary-600/90 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-lg line-clamp-1">
                  💡 {rec.reason}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Trending ───────────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title flex items-center gap-2"><FiTrendingUp className="text-orange-500" /> Trending Now</h2>
          <Link to="/search?filter=trending" className="btn-ghost text-sm flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {trendingBooks.slice(0, 4).map(book => <BookCard key={book.id} book={book} />)}
        </div>
      </section>

      {/* ── New Arrivals ───────────────────────────────────────────────────── */}
      {newArrivals.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title flex items-center gap-2">✨ New Arrivals</h2>
            <Link to="/search?filter=new" className="btn-ghost text-sm flex items-center gap-1">
              View all <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newArrivals.map(book => <BookCard key={book.id} book={book} />)}
          </div>
        </section>
      )}

      {/* ── Featured ───────────────────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title flex items-center gap-2"><FiUsers className="text-secondary-500" /> Featured Books</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredBooks.map(book => <BookCard key={book.id} book={book} />)}
        </div>
      </section>

      {/* ── Active Reservations ────────────────────────────────────────────── */}
      {activeReservations.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title flex items-center gap-2"><FiBookmark className="text-blue-500" /> Continue Reading</h2>
            <Link to="/reservations" className="btn-ghost text-sm flex items-center gap-1">
              Manage <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-3">
            {activeReservations.map(res => (
              <div key={res.id} className="card p-4 flex items-center gap-4">
                <div className="w-12 h-16 rounded-lg bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 flex items-center justify-center flex-shrink-0">
                  <FiBook className="text-primary-400" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-white truncate">{res.book.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{res.book.author}</p>
                  {res.dueDate && (
                    <p className="text-xs text-orange-500 mt-1">Due: {new Date(res.dueDate).toLocaleDateString()}</p>
                  )}
                </div>
                <span className="badge-green">Active</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Quick Links ────────────────────────────────────────────────────── */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { to: '/mood',          icon: FiSmile,     color: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400',    title: 'Mood-Based Reading',  desc: 'Books matched to how you feel' },
          { to: '/syllabus',      icon: FiUpload,    color: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400', title: 'Syllabus Analysis',   desc: 'Upload PDF, get book list instantly' },
          { to: '/study-planner', icon: FiCalendar,  color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',    title: 'Study Planner',       desc: 'Build your personalized schedule' },
        ].map(item => (
          <Link key={item.to} to={item.to} className="card p-5 flex items-center gap-4 hover:scale-[1.02] transition-transform">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
              <item.icon size={22} />
            </div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
            </div>
            <FiArrowRight className="ml-auto text-gray-300 dark:text-gray-600" size={18} />
          </Link>
        ))}
      </section>
    </div>
  )
}
