import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FiBookOpen, FiMail, FiArrowLeft, FiCheck } from 'react-icons/fi'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<{ email: string }>()

  const onSubmit = async (_data: { email: string }) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-dark-bg dark:via-dark-surface dark:to-dark-bg p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
            <FiBookOpen className="text-white text-2xl" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Reset Password</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm text-center">Enter your email and we'll send you a reset link</p>
        </div>

        {sent ? (
          <div className="card p-8 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCheck className="text-green-600 dark:text-green-400" size={28} />
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Check your inbox</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              We've sent a password reset link to your email. It expires in 30 minutes.
            </p>
            <Link to="/login" className="btn-primary inline-flex items-center gap-2 mt-6">
              <FiArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="card p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email address</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="email"
                  {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
                  className={`input-field pl-10 ${errors.email ? 'border-red-400' : ''}`}
                  placeholder="you@university.edu"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Sending…</> : 'Send Reset Link'}
            </button>
          </form>
        )}

        <p className="text-center mt-5">
          <Link to="/login" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 flex items-center justify-center gap-1">
            <FiArrowLeft size={14} /> Back to login
          </Link>
        </p>
      </div>
    </div>
  )
}
