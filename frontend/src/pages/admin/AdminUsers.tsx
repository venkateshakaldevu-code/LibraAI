import React, { useState } from 'react'
import { mockUser } from '../../utils/mockData'
import { User, UserRole } from '../../types'
import { FiSearch, FiShield, FiTrash2, FiUser, FiCheck } from 'react-icons/fi'
import toast from 'react-hot-toast'

const mockUsers: User[] = [
  { ...mockUser, id: 'u1', name: 'Alex Johnson',  email: 'alex@uni.edu',   role: 'student',       department: 'Computer Science' },
  { ...mockUser, id: 'u2', name: 'Dr. Maria Chen', email: 'maria@uni.edu',  role: 'faculty',        department: 'Mathematics' },
  { ...mockUser, id: 'u3', name: 'James Research', email: 'james@uni.edu',  role: 'researcher',     department: 'Physics' },
  { ...mockUser, id: 'u4', name: 'Sarah Librarian',email: 'sarah@uni.edu',  role: 'librarian',      department: 'Library' },
  { ...mockUser, id: 'u5', name: 'Gen Reader',      email: 'gen@email.com',  role: 'general_reader', department: undefined },
  { ...mockUser, id: 'u6', name: 'Admin User',      email: 'admin@uni.edu',  role: 'admin',          department: 'IT' },
]

const roleColors: Record<UserRole, string> = {
  student:       'badge-blue',
  faculty:       'badge-purple',
  researcher:    'badge-green',
  librarian:     'badge-yellow',
  general_reader:'badge-blue',
  admin:         'badge-red',
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all')

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole   = roleFilter === 'all' || u.role === roleFilter
    return matchSearch && matchRole
  })

  const updateRole = (id: string, role: UserRole) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role } : u))
    toast.success('Role updated')
  }

  const toggleActive = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, isActive: !u.isActive } : u))
  }

  const deleteUser = (id: string) => {
    if (!window.confirm('Delete this user?')) return
    setUsers(prev => prev.filter(u => u.id !== id))
    toast.success('User deleted')
  }

  const ROLES: UserRole[] = ['student', 'faculty', 'researcher', 'librarian', 'general_reader', 'admin']

  return (
    <div className="p-6 lg:p-8 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Manage Users</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{users.length} registered users</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative max-w-xs">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users…" className="input-field pl-10" />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setRoleFilter('all')} className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${roleFilter === 'all' ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300'}`}>All</button>
          {ROLES.map(r => (
            <button key={r} onClick={() => setRoleFilter(r)} className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors capitalize ${roleFilter === r ? 'bg-primary-600 text-white border-primary-600' : 'bg-white dark:bg-dark-card border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300'}`}>
              {r.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {ROLES.map(r => (
          <div key={r} className="card p-3 text-center">
            <p className="text-xl font-bold text-primary-600 dark:text-primary-400">{users.filter(u => u.role === r).length}</p>
            <p className="text-xs text-gray-400 capitalize mt-0.5">{r.replace('_', ' ')}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-dark-card border-b border-gray-200 dark:border-dark-border">
              <tr>
                {['User', 'Email', 'Role', 'Department', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-dark-card transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{u.name}</p>
                        {u.isVerified && <span className="text-xs text-green-500 flex items-center gap-0.5"><FiCheck size={10} />Verified</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      onChange={e => updateRole(u.id, e.target.value as UserRole)}
                      className="text-xs border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-gray-700 dark:text-gray-200 rounded-lg px-2 py-1"
                    >
                      {ROLES.map(r => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{u.department || '—'}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleActive(u.id)} className={`badge cursor-pointer transition-colors ${u.isActive ? 'badge-green hover:bg-green-200' : 'badge-red hover:bg-red-200'}`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><FiUser size={14} /></button>
                      <button className="p-1.5 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg"><FiShield size={14} /></button>
                      <button onClick={() => deleteUser(u.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><FiTrash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-gray-100 dark:border-dark-border text-sm text-gray-500">
          Showing {filtered.length} of {users.length} users
        </div>
      </div>
    </div>
  )
}
