import React from 'react'
import { Link } from 'react-router-dom'
import { FiBookOpen, FiArrowLeft } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow">
          <FiBookOpen className="text-white text-3xl" />
        </div>
        <h1 className="text-8xl font-extrabold text-gradient mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Page not found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/" className="btn-primary flex items-center justify-center gap-2">
            <FiArrowLeft size={16} /> Back to Home
          </Link>
          <Link to="/dashboard" className="btn-secondary flex items-center justify-center gap-2">
            <FiBookOpen size={16} /> Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
