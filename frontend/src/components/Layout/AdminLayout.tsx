import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import {
  FiBookOpen, FiHome, FiBook, FiUsers, FiBarChart2,
  FiLogOut, FiMoon, FiSun, FiSettings, FiArrowLeft
} from 'react-icons/fi'

const adminNav = [
  { to: '/admin',       icon: FiHome,      label: 'Overview' },
  { to: '/admin/books', icon: FiBook,      label: 'Books' },
  { to: '/admin/users', icon: FiUsers,     label: 'Users' },
  { to: '/admin/analytics', icon: FiBarChart2, label: 'Analytics' },
  { to: '/admin/settings',  icon: FiSettings,  label: 'Settings' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-dark-bg">
      <aside className="w-60 flex-shrink-0 bg-gray-900 dark:bg-dark-surface flex flex-col">
        <div className="flex items-center gap-2.5 p-5 border-b border-gray-700">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center">
            <FiBookOpen className="text-white text-lg" />
          </div>
          <div>
            <span className="text-xl font-bold text-white">LibraAI</span>
            <p className="text-xs text-gray-400">Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {adminNav.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700 space-y-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:text-white rounded-xl hover:bg-gray-700 transition-colors"
          >
            <FiArrowLeft size={16} /> Back to App
          </button>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-300 hover:text-white rounded-xl hover:bg-gray-700 transition-colors"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:text-red-300 rounded-xl hover:bg-gray-700 transition-colors"
          >
            <FiLogOut size={16} /> Logout
          </button>
          <div className="flex items-center gap-2 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white text-sm font-bold">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <p className="text-sm text-white font-medium">{user?.name}</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto animate-fade-in">
        <Outlet />
      </main>
    </div>
  )
}
