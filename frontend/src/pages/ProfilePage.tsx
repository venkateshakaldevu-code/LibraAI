import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { mockUser, mockBooks } from '../utils/mockData'
import { FiUser, FiMail, FiPhone, FiBook, FiEdit2, FiSave, FiCamera, FiAward, FiBookOpen } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', bio: mockUser.bio || '', phone: mockUser.phone || '', institution: mockUser.institution || '', department: user?.department || '' })

  const handleSave = () => { setEditing(false); toast.success('Profile updated!') }

  const readingStats = [
    { label: 'Books Read',    value: 24 },
    { label: 'In Progress',   value: 3  },
    { label: 'Wishlist',      value: 12 },
    { label: 'Reviews',       value: 8  },
  ]

  return (
    <div className="page-container animate-fade-in space-y-8">
      {/* ── Profile header ─────────────────────────────────────────────────── */}
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-full flex items-center justify-center shadow text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-surface transition-colors">
              <FiCamera size={14} />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1">
            {editing ? (
              <input
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="input-field text-xl font-bold mb-2 max-w-xs"
              />
            ) : (
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</h1>
            )}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="badge-blue capitalize">{user?.role?.replace('_', ' ')}</span>
              {user?.isVerified && <span className="badge-green flex items-center gap-1"><FiAward size={11} /> Verified</span>}
              {user?.department && <span className="badge-purple">{user.department}</span>}
            </div>
            {editing ? (
              <textarea
                value={form.bio}
                onChange={e => setForm(p => ({ ...p, bio: e.target.value }))}
                rows={2}
                className="input-field mt-3 text-sm resize-none"
                placeholder="Tell us about yourself…"
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">{mockUser.bio}</p>
            )}
          </div>

          <button
            onClick={() => editing ? handleSave() : setEditing(true)}
            className={editing ? 'btn-primary flex items-center gap-2' : 'btn-secondary flex items-center gap-2'}
          >
            {editing ? <><FiSave size={15} /> Save</> : <><FiEdit2 size={15} /> Edit</>}
          </button>
        </div>
      </div>

      {/* Reading stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {readingStats.map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-gradient">{s.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Details */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personal info */}
        <div className="card p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2"><FiUser size={18} className="text-primary-500" /> Personal Information</h3>
          <div className="space-y-4">
            {[
              { icon: FiMail,    label: 'Email',       value: user?.email,        field: null },
              { icon: FiPhone,   label: 'Phone',       value: form.phone,         field: 'phone' },
              { icon: FiBook,    label: 'Institution', value: form.institution,   field: 'institution' },
              { icon: FiBookOpen,label: 'Department',  value: form.department,    field: 'department' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gray-50 dark:bg-dark-border flex items-center justify-center text-gray-500 dark:text-gray-400 flex-shrink-0">
                  <item.icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{item.label}</p>
                  {editing && item.field ? (
                    <input
                      value={form[item.field as keyof typeof form]}
                      onChange={e => setForm(p => ({ ...p, [item.field!]: e.target.value }))}
                      className="input-field mt-0.5 py-1.5 text-sm"
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.value || '—'}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="card p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2"><FiBook size={18} className="text-secondary-500" /> Reading Interests</h3>
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Academic Interests</p>
            <div className="flex flex-wrap gap-2">
              {mockUser.interests?.map(interest => (
                <span key={interest} className="badge-blue">{interest}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Favorite Genres</p>
            <div className="flex flex-wrap gap-2">
              {mockUser.favoriteGenres?.map(genre => (
                <span key={genre} className="badge-purple">{genre}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recently read */}
      <div className="card p-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-5">Recently Read</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {mockBooks.slice(0, 6).map(book => (
            <div key={book.id} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className="w-full aspect-[2/3] rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/30 dark:to-secondary-900/30 overflow-hidden">
                {book.coverImage ? (
                  <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><FiBook className="text-primary-300" size={24} /></div>
                )}
              </div>
              <p className="text-xs text-center text-gray-700 dark:text-gray-300 font-medium line-clamp-2">{book.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
