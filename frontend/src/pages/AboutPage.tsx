import React from 'react'
import { Link } from 'react-router-dom'
import { FiBookOpen, FiUsers, FiSearch, FiStar, FiShield, FiHeart, FiArrowRight } from 'react-icons/fi'

const timeline = [
  { year: '2022', event: 'LibraAI founded with a vision to revolutionize digital libraries' },
  { year: '2023', event: 'Launched AI-powered search and mood-based recommendations' },
  { year: '2024', event: 'Reached 50,000 books and 12,500 active users' },
]

const values = [
  { icon: FiSearch, title: 'Intelligence',   desc: 'AI-driven recommendations that understand context, not just keywords.' },
  { icon: FiHeart,  title: 'Accessibility',  desc: 'Every student deserves equal access to knowledge, regardless of background.' },
  { icon: FiShield, title: 'Privacy',        desc: 'Your reading data is yours. We never sell or misuse personal information.' },
  { icon: FiUsers,  title: 'Community',      desc: 'Building a global community of curious, lifelong learners.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-600 to-secondary-700 text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FiBookOpen className="text-white text-2xl" />
          </div>
          <h1 className="text-5xl font-extrabold mb-4">About LibraAI</h1>
          <p className="text-primary-100 text-xl max-w-2xl mx-auto">
            We believe every learner deserves an intelligent companion that understands what they need to read and why.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Our Mission</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          LibraAI transforms how students, researchers, and readers discover and access books. By combining the depth of a digital library with the intelligence of AI, we make finding the right book as easy as having a conversation. We're building the future of knowledge access — personalized, inclusive, and always available.
        </p>
      </section>

      {/* Values */}
      <section className="bg-gray-50 dark:bg-dark-surface py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="card p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="text-white text-xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-12">Our Journey</h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 to-secondary-500" />
          <div className="space-y-8">
            {timeline.map(t => (
              <div key={t.year} className="flex items-start gap-6 pl-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 relative z-10">
                  {t.year.slice(2)}
                </div>
                <div className="card p-4 flex-1">
                  <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-1">{t.year}</p>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-700 py-16 text-center text-white">
        <h2 className="text-3xl font-extrabold mb-4">Join Our Community</h2>
        <p className="text-primary-100 mb-8">Start your AI-powered reading journey today.</p>
        <div className="flex justify-center gap-4">
          <Link to="/register" className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors flex items-center gap-2">
            Get Started <FiArrowRight />
          </Link>
          <Link to="/contact" className="border border-white/40 px-8 py-3 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2">
            <FiUsers /> Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
