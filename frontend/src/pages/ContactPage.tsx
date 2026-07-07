import React, { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiBookOpen, FiMessageSquare } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useForm } from 'react-hook-form'

interface ContactForm { name: string; email: string; subject: string; message: string }

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>()

  const onSubmit = async (_data: ContactForm) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    toast.success('Message sent! We\'ll get back to you within 24 hours.')
    reset()
  }

  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-700 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <FiMessageSquare className="mx-auto mb-4" size={40} />
          <h1 className="text-4xl font-extrabold mb-3">Contact Us</h1>
          <p className="text-primary-100 text-lg">We'd love to hear from you. Our team usually responds within 24 hours.</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h2>
          <div className="space-y-5">
            {[
              { icon: FiMail,    label: 'Email',   value: 'support@libraai.com',     link: 'mailto:support@libraai.com' },
              { icon: FiPhone,   label: 'Phone',   value: '+1 (555) 234-5678',       link: 'tel:+15552345678' },
              { icon: FiMapPin,  label: 'Address', value: '123 Library Lane, Tech City, TC 10001', link: null },
              { icon: FiBookOpen,label: 'Hours',   value: 'Mon–Fri, 9am–6pm (EST)',  link: null },
            ].map(item => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase">{item.label}</p>
                  {item.link ? (
                    <a href={item.link} className="text-gray-700 dark:text-gray-200 hover:text-primary-600 transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-gray-700 dark:text-gray-200">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">Send a Message</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
              <input {...register('name', { required: true })} className={`input-field ${errors.name ? 'border-red-400' : ''}`} placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" {...register('email', { required: true })} className={`input-field ${errors.email ? 'border-red-400' : ''}`} placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
            <input {...register('subject', { required: true })} className={`input-field ${errors.subject ? 'border-red-400' : ''}`} placeholder="How can we help?" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
            <textarea {...register('message', { required: true, minLength: 10 })} rows={5} className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`} placeholder="Your message…" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSend size={16} />}
            {loading ? 'Sending…' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  )
}
