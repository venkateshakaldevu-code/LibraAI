import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import BookCard from '../components/BookCard'
import { mockBooks } from '../utils/mockData'
import { Book } from '../types'
import { FiUpload, FiFile, FiX, FiCheck, FiLoader, FiInfo } from 'react-icons/fi'

interface SyllabusResult {
  subjects: string[]
  textbooks: Book[]
  references: Book[]
  advanced: Book[]
}

const SAMPLE_SUBJECTS = ['Data Structures', 'Algorithm Design', 'Operating Systems', 'Computer Networks', 'Database Management', 'Software Engineering']

export default function SyllabusPage() {
  const [file, setFile]         = useState<File | null>(null)
  const [loading, setLoading]   = useState(false)
  const [results, setResults]   = useState<SyllabusResult | null>(null)
  const [step, setStep]         = useState<'upload' | 'analyzing' | 'done'>('upload')
  const [activeTab, setActiveTab] = useState<'textbooks' | 'references' | 'advanced'>('textbooks')
  const [progress, setProgress] = useState(0)

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted.length > 0) {
      setFile(accepted[0])
      setResults(null)
      setStep('upload')
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  const analyze = () => {
    if (!file) return
    setStep('analyzing')
    setLoading(true)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 90) { clearInterval(interval); return p }
        return p + Math.random() * 15
      })
    }, 400)

    setTimeout(() => {
      clearInterval(interval)
      setProgress(100)
      setResults({
        subjects: SAMPLE_SUBJECTS,
        textbooks: mockBooks.slice(0, 3),
        references: mockBooks.slice(2, 5),
        advanced: mockBooks.slice(4, 7),
      })
      setStep('done')
      setLoading(false)
    }, 3000)
  }

  const reset = () => { setFile(null); setResults(null); setStep('upload'); setProgress(0) }

  return (
    <div className="page-container animate-fade-in space-y-8">
      {/* Header */}
      <div>
        <h1 className="section-title flex items-center gap-2"><FiUpload className="text-primary-500" /> Syllabus Analysis</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Upload your course syllabus PDF and get instant book recommendations for every subject</p>
      </div>

      {/* Upload area */}
      {step !== 'done' && (
        <div className="card p-6 space-y-4">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 ${
              isDragActive
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : file
                ? 'border-green-400 bg-green-50 dark:bg-green-900/10'
                : 'border-gray-200 dark:border-dark-border hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-dark-card'
            }`}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <FiFile className="text-green-600 dark:text-green-400" size={26} />
                </div>
                <p className="font-semibold text-gray-900 dark:text-white">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); reset() }}
                  className="text-xs text-red-500 hover:underline flex items-center gap-1"
                >
                  <FiX size={12} /> Remove file
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
                  <FiUpload className="text-primary-500" size={26} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Drop your syllabus here</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">or click to browse • PDF or TXT • Max 10MB</p>
                </div>
              </div>
            )}
          </div>

          {/* Progress */}
          {loading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
                <span className="flex items-center gap-2"><FiLoader className="animate-spin" size={14} /> Analyzing syllabus with AI…</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-center text-gray-400">
                <div className={`py-2 px-3 rounded-lg border ${progress >= 33 ? 'border-primary-300 text-primary-600 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-dark-border'}`}>
                  {progress >= 33 ? '✓' : '○'} Extracting text
                </div>
                <div className={`py-2 px-3 rounded-lg border ${progress >= 66 ? 'border-primary-300 text-primary-600 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-dark-border'}`}>
                  {progress >= 66 ? '✓' : '○'} Identifying subjects
                </div>
                <div className={`py-2 px-3 rounded-lg border ${progress >= 100 ? 'border-green-300 text-green-600 bg-green-50 dark:bg-green-900/20' : 'border-gray-200 dark:border-dark-border'}`}>
                  {progress >= 100 ? '✓' : '○'} Matching books
                </div>
              </div>
            </div>
          )}

          <button
            onClick={analyze}
            disabled={!file || loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? <><FiLoader className="animate-spin" size={18} /> Analyzing…</>
              : <><FiUpload size={18} /> Analyze Syllabus</>
            }
          </button>

          {/* Info banner */}
          <div className="flex gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl">
            <FiInfo className="text-blue-500 flex-shrink-0 mt-0.5" size={16} />
            <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
              LibraAI will extract course subjects from your syllabus and recommend textbooks, reference books, and advanced reading materials available in the library.
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {step === 'done' && results && (
        <div className="space-y-6 animate-slide-up">
          {/* Success banner */}
          <div className="card p-5 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border-green-100 dark:border-green-900/40 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
              <FiCheck className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <div>
              <p className="font-bold text-green-800 dark:text-green-300">Syllabus analyzed successfully!</p>
              <p className="text-sm text-green-700 dark:text-green-400 mt-0.5">
                Found <strong>{results.subjects.length} subjects</strong> and <strong>{results.textbooks.length + results.references.length + results.advanced.length} books</strong>
              </p>
            </div>
            <button onClick={reset} className="ml-auto btn-secondary text-xs py-1.5 px-3">Re-upload</button>
          </div>

          {/* Detected subjects */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Detected Subjects ({results.subjects.length})</h3>
            <div className="flex flex-wrap gap-2">
              {results.subjects.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm font-medium border border-primary-100 dark:border-primary-900/40">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Book tabs */}
          <div>
            <div className="border-b border-gray-200 dark:border-dark-border mb-5 flex gap-1">
              {[
                { id: 'textbooks',  label: `Textbooks (${results.textbooks.length})`,   icon: '📖' },
                { id: 'references', label: `References (${results.references.length})`,  icon: '🔖' },
                { id: 'advanced',   label: `Advanced (${results.advanced.length})`,      icon: '🚀' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === t.id ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {(activeTab === 'textbooks' ? results.textbooks : activeTab === 'references' ? results.references : results.advanced).map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
