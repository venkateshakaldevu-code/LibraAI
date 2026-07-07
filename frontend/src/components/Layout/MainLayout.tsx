import React, { useState, useRef, useEffect } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { mockNotifications } from '../../utils/mockData'
import {
  FiHome, FiSearch, FiBookOpen, FiStar, FiSmile, FiUpload,
  FiBookmark, FiMessageSquare, FiBell, FiUser, FiSettings,
  FiMoon, FiSun, FiLogOut, FiMenu, FiX, FiChevronDown,
  FiTrendingUp, FiCalendar, FiGlobe
} from 'react-icons/fi'

const navItems = [
  { to: '/dashboard',       icon: FiHome,          label: 'Dashboard' },
  { to: '/search',          icon: FiSearch,         label: 'Search' },
  { to: '/recommendations', icon: FiStar,           label: 'Recommendations' },
  { to: '/mood',            icon: FiSmile,          label: 'Mood Books' },
  { to: '/syllabus',        icon: FiUpload,         label: 'Syllabus' },
  { to: '/reservations',    icon: FiBookmark,       label: 'Reservations' },
  { to: '/study-planner',   icon: FiCalendar,       label: 'Study Planner' },
  { to: '/notifications',   icon: FiBell,           label: 'Notifications' },
]

export default function MainLayout() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)

  const unreadCount = mockNotifications.filter(n => !n.isRead).length

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) setUserMenuOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const getRoleColor = () => {
    switch (user?.role) {
      case 'admin':     return 'badge-red'
      case 'librarian': return 'badge-purple'
      case 'faculty':   return 'badge-blue'
      case 'researcher':return 'badge-green'
      default:          return 'badge-yellow'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg flex">
      {/* ── Sidebar Overlay (mobile) ─────────────────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 z-40 
          bg-white dark:bg-dark-surface border-r border-gray-200 dark:border-dark-border
          flex flex-col transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-dark-border">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center">
              <FiBookOpen className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold text-gradient">LibraAI</span>
          </div>
          <button
            className="lg:hidden text-gray-400 hover:text-gray-600"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}

          {/* Role-specific links */}
          {(user?.role === 'admin') && (
            <>
              <div className="pt-3 pb-1 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Admin</div>
              <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
                <FiTrendingUp size={18} /><span>Admin Panel</span>
              </NavLink>
            </>
          )}
          {(user?.role === 'librarian' || user?.role === 'admin') && (
            <>
              <div className="pt-3 pb-1 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Librarian</div>
              <NavLink to="/librarian" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
                <FiBookOpen size={18} /><span>Librarian Dashboard</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* User card */}
        <div className="p-4 border-t border-gray-100 dark:border-dark-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-dark-card">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
              <span className={`text-xs ${getRoleColor()}`}>{user?.role}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        {/* ── Header ──────────────────────────────────────────────────────────── */}
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-gray-200 dark:border-dark-border">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            {/* Hamburger */}
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu size={22} />
            </button>

            {/* Page title – empty space on desktop */}
            <div className="flex-1 lg:pl-2" />

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>

              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen(p => !p)}
                  className="relative p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
                >
                  <FiBell size={18} />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 card shadow-xl overflow-hidden animate-slide-up">
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-dark-border flex items-center justify-between">
                      <span className="font-semibold text-gray-900 dark:text-white text-sm">Notifications</span>
                      <button
                        className="text-xs text-primary-600 hover:underline"
                        onClick={() => { navigate('/notifications'); setNotifOpen(false) }}
                      >View all</button>
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-dark-border">
                      {mockNotifications.slice(0, 4).map(n => (
                        <div key={n.id} className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-dark-card cursor-pointer ${!n.isRead ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{n.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User menu */}
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(p => !p)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-200 max-w-[120px] truncate">{user?.name}</span>
                  <FiChevronDown size={14} className="text-gray-400 hidden sm:block" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 card shadow-xl py-2 animate-slide-up">
                    <NavLink to="/profile" className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-card" onClick={() => setUserMenuOpen(false)}>
                      <FiUser size={16} /> Profile
                    </NavLink>
                    <NavLink to="/settings" className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-card" onClick={() => setUserMenuOpen(false)}>
                      <FiSettings size={16} /> Settings
                    </NavLink>
                    <NavLink to="/about" className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-dark-card" onClick={() => setUserMenuOpen(false)}>
                      <FiGlobe size={16} /> About
                    </NavLink>
                    <div className="border-t border-gray-100 dark:border-dark-border my-1" />
                    <button
                      className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={() => { logout(); setUserMenuOpen(false) }}
                    >
                      <FiLogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* ── Page content ────────────────────────────────────────────────────── */}
        <main className="flex-1 overflow-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
