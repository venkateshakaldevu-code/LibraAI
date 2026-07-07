import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockNotifications } from '../utils/mockData'
import { Notification, NotificationType } from '../types'
import { FiBell, FiCheck, FiTrash2, FiBookOpen, FiPackage, FiClock, FiAlertCircle, FiCheckCircle } from 'react-icons/fi'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const typeIcons: Record<NotificationType, React.ReactNode> = {
  book_available:       <FiPackage className="text-green-500" size={18} />,
  new_arrival:         <FiBookOpen className="text-blue-500" size={18} />,
  due_date:            <FiClock className="text-orange-500" size={18} />,
  reservation_confirmed: <FiCheckCircle className="text-primary-500" size={18} />,
  system:              <FiAlertCircle className="text-purple-500" size={18} />,
}

const typeBg: Record<NotificationType, string> = {
  book_available:       'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-900/40',
  new_arrival:         'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/40',
  due_date:            'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-900/40',
  reservation_confirmed: 'bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-900/40',
  system:              'bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-900/40',
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all')

  const filtered = filter === 'all' ? notifications : notifications.filter(n => filter === 'unread' ? !n.isRead : n.isRead)
  const unreadCount = notifications.filter(n => !n.isRead).length

  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  const markAllRead = () => { setNotifications(prev => prev.map(n => ({ ...n, isRead: true }))); toast.success('All notifications marked as read') }
  const deleteNotif = (id: string) => { setNotifications(prev => prev.filter(n => n.id !== id)); toast.success('Notification deleted') }

  return (
    <div className="page-container animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-title flex items-center gap-2">
            <FiBell className="text-primary-500" /> Notifications
            {unreadCount > 0 && <span className="ml-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{unreadCount}</span>}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Stay updated on your books and reservations</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary text-sm py-2 flex items-center gap-2">
            <FiCheck size={14} /> Mark all read
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {(['all', 'unread', 'read'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border capitalize transition-colors ${filter === f ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-primary-400'}`}
          >
            {f === 'all' ? `All (${notifications.length})` : f === 'unread' ? `Unread (${unreadCount})` : `Read (${notifications.length - unreadCount})`}
          </button>
        ))}
      </div>

      {/* Notification list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-3">🔔</div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No notifications</h3>
          <p className="text-gray-500 dark:text-gray-400">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(notif => (
            <div
              key={notif.id}
              className={`card p-4 border flex items-start gap-4 transition-all ${!notif.isRead ? typeBg[notif.type] : ''}`}
              onClick={() => markRead(notif.id)}
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-dark-card shadow-sm flex items-center justify-center flex-shrink-0">
                {typeIcons[notif.type]}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-semibold text-sm ${!notif.isRead ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}>
                    {notif.title}
                    {!notif.isRead && <span className="ml-2 w-2 h-2 bg-primary-500 rounded-full inline-block" />}
                  </p>
                  <span className="text-xs text-gray-400 flex-shrink-0">{format(new Date(notif.createdAt), 'MMM d, h:mm a')}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{notif.message}</p>
                {notif.link && (
                  <Link to={notif.link} className="text-xs text-primary-600 dark:text-primary-400 hover:underline mt-1 inline-block" onClick={e => e.stopPropagation()}>
                    View details →
                  </Link>
                )}
              </div>

              {/* Delete */}
              <button
                onClick={e => { e.stopPropagation(); deleteNotif(notif.id) }}
                className="p-1.5 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 flex-shrink-0"
              >
                <FiTrash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
