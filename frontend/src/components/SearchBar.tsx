import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiMic, FiX, FiLoader } from 'react-icons/fi'

const suggestions = [
  'Recommend Java books for beginners',
  'Suggest books for Machine Learning',
  'Find books by Robert C. Martin',
  'Books for Operating Systems',
  'Motivational self-help books',
  'Books for Data Structures and Algorithms',
  'Best books for system design interviews',
]

interface SearchBarProps {
  large?: boolean
  placeholder?: string
  onSearch?: (query: string) => void
}

export default function SearchBar({ large = false, placeholder, onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  const filteredSuggestions = query.length > 1
    ? suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : suggestions.slice(0, 5)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSearch = (q?: string) => {
    const searchQuery = q || query
    if (!searchQuery.trim()) return
    setLoading(true)
    setShowSuggestions(false)
    setTimeout(() => { setLoading(false) }, 300)
    if (onSearch) {
      onSearch(searchQuery)
    } else {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search not supported in this browser')
      return
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any
    const SR = w.webkitSpeechRecognition || w.SpeechRecognition
    if (!SR) return
    const recognition = new SR()
    recognition.lang = 'en-US'
    recognition.onstart = () => setIsListening(true)
    recognition.onend   = () => setIsListening(false)
    recognition.onresult = (e: { results: { 0: { transcript: string } }[] }) => {
      const transcript = e.results[0][0].transcript
      setQuery(transcript)
      handleSearch(transcript)
    }
    recognition.start()
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div className={`flex items-center bg-white dark:bg-dark-card border ${showSuggestions ? 'border-primary-400 ring-2 ring-primary-100 dark:ring-primary-900/30' : 'border-gray-200 dark:border-dark-border'} rounded-2xl shadow-sm transition-all duration-200 ${large ? 'h-14' : 'h-11'}`}>
        <div className="pl-4 flex-shrink-0">
          {loading
            ? <FiLoader className="text-primary-500 animate-spin" size={large ? 22 : 18} />
            : <FiSearch className="text-gray-400" size={large ? 22 : 18} />
          }
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setShowSuggestions(true) }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder={placeholder || 'Search books, authors, topics... (natural language!)'}
          className={`flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 px-3 ${large ? 'text-base' : 'text-sm'}`}
          aria-label="Search"
          aria-autocomplete="list"
        />
        <div className="flex items-center gap-1 pr-3">
          {query && (
            <button
              onClick={() => { setQuery(''); inputRef.current?.focus() }}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-lg"
              aria-label="Clear search"
            >
              <FiX size={16} />
            </button>
          )}
          <button
            onClick={handleVoice}
            className={`p-1.5 rounded-lg transition-colors ${isListening ? 'text-red-500 bg-red-50 dark:bg-red-900/20 animate-pulse' : 'text-gray-400 hover:text-primary-600 hover:bg-gray-100 dark:hover:bg-dark-border'}`}
            aria-label="Voice search"
          >
            <FiMic size={large ? 20 : 16} />
          </button>
          <button
            onClick={() => handleSearch()}
            className="btn-primary py-1.5 px-3 text-sm rounded-xl ml-1"
          >
            Search
          </button>
        </div>
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 card shadow-xl overflow-hidden z-50 animate-slide-up">
          <div className="px-4 py-2 border-b border-gray-100 dark:border-dark-border">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Suggestions</span>
          </div>
          {filteredSuggestions.map((s, i) => (
            <button
              key={i}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-primary-50 dark:hover:bg-primary-900/20 flex items-center gap-2 transition-colors"
              onClick={() => { setQuery(s); handleSearch(s) }}
            >
              <FiSearch size={14} className="text-gray-400 flex-shrink-0" />
              <span>{s}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
