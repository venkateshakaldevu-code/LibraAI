import React, { useState } from 'react'
import BookCard from '../../components/BookCard'
import { mockBooks } from '../../utils/mockData'
import { Book } from '../../types'
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX, FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'

const emptyBook: Partial<Book> = {
  title: '', author: '', publisher: '', isbn: '', category: '', description: '',
  coverImage: '', totalCopies: 1, shelfLocation: '', language: 'English', pages: 0,
  publishedYear: new Date().getFullYear(), tags: [], availability: 'available', isFeatured: false, isNewArrival: false, isTrending: false,
}

export default function AdminBooks() {
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editBook, setEditBook] = useState<Partial<Book>>(emptyBook)
  const [editMode, setEditMode] = useState<'create' | 'edit'>('create')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table')

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.isbn.includes(search)
  )

  const openCreate = () => { setEditBook({ ...emptyBook }); setEditMode('create'); setShowForm(true) }
  const openEdit = (book: Book) => { setEditBook({ ...book }); setEditMode('edit'); setShowForm(true) }

  const handleSave = () => {
    if (!editBook.title || !editBook.author) { toast.error('Title and author are required'); return }
    if (editMode === 'create') {
      const newBook: Book = {
        ...emptyBook, ...editBook, id: String(Date.now()),
        rating: 0, reviewCount: 0, availableCopies: editBook.totalCopies || 1,
        borrowedCopies: 0, reservedCopies: 0, authors: [], categories: [],
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
        isFeatured: false, isNewArrival: true, isTrending: false,
      } as Book
      setBooks(prev => [newBook, ...prev])
      toast.success('Book added!')
    } else {
      setBooks(prev => prev.map(b => b.id === editBook.id ? { ...b, ...editBook } as Book : b))
      toast.success('Book updated!')
    }
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this book?')) return
    setBooks(prev => prev.filter(b => b.id !== id))
    toast.success('Book deleted')
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Manage Books</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{books.length} books in library</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2"><FiPlus size={18} /> Add Book</button>
      </div>

      {/* Search & view toggle */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books…" className="input-field pl-10" />
        </div>
        <button onClick={() => setViewMode(v => v === 'grid' ? 'table' : 'grid')} className="btn-secondary text-sm">
          {viewMode === 'grid' ? '⊞ Table' : '⊟ Grid'}
        </button>
      </div>

      {/* Modal form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-dark-surface rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-dark-border">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">{editMode === 'create' ? 'Add New Book' : 'Edit Book'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 p-1"><FiX size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: 'Title *',       key: 'title',        type: 'text' },
                { label: 'Author *',      key: 'author',       type: 'text' },
                { label: 'Publisher',     key: 'publisher',    type: 'text' },
                { label: 'ISBN',          key: 'isbn',         type: 'text' },
                { label: 'Category',      key: 'category',     type: 'text' },
                { label: 'Cover URL',     key: 'coverImage',   type: 'url' },
                { label: 'Shelf',         key: 'shelfLocation',type: 'text' },
                { label: 'Pages',         key: 'pages',        type: 'number' },
                { label: 'Total Copies',  key: 'totalCopies',  type: 'number' },
              ].map(field => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    value={String(editBook[field.key as keyof typeof editBook] || '')}
                    onChange={e => setEditBook(p => ({ ...p, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }))}
                    className="input-field"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editBook.description || ''}
                  onChange={e => setEditBook(p => ({ ...p, description: e.target.value }))}
                  className="input-field resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-gray-100 dark:border-dark-border">
              <button onClick={() => setShowForm(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2"><FiSave size={16} /> {editMode === 'create' ? 'Add Book' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

      {/* Table view */}
      {viewMode === 'table' ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-dark-card border-b border-gray-200 dark:border-dark-border">
                <tr>
                  {['Title', 'Author', 'Category', 'ISBN', 'Shelf', 'Copies', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
                {filtered.map(book => (
                  <tr key={book.id} className="hover:bg-gray-50 dark:hover:bg-dark-card transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white max-w-[180px] truncate">{book.title}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300 truncate max-w-[120px]">{book.author}</td>
                    <td className="px-4 py-3"><span className="badge-blue text-xs">{book.category}</span></td>
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs">{book.isbn.slice(0, 13)}</td>
                    <td className="px-4 py-3 text-gray-400">{book.shelfLocation}</td>
                    <td className="px-4 py-3"><span className="font-semibold text-gray-900 dark:text-white">{book.availableCopies}</span><span className="text-gray-400">/{book.totalCopies}</span></td>
                    <td className="px-4 py-3">
                      <span className={`badge capitalize ${book.availability === 'available' ? 'badge-green' : book.availability === 'borrowed' ? 'badge-yellow' : 'badge-blue'}`}>
                        {book.availability}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(book)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"><FiEdit2 size={14} /></button>
                        <button onClick={() => handleDelete(book.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"><FiTrash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-gray-100 dark:border-dark-border text-sm text-gray-500 dark:text-gray-400">
            Showing {filtered.length} of {books.length} books
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.map(book => <BookCard key={book.id} book={book} compact />)}
        </div>
      )}
    </div>
  )
}
