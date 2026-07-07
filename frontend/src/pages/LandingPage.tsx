import React from 'react'
import { Link } from 'react-router-dom'
import { FiBookOpen, FiSearch, FiStar, FiUsers, FiArrowRight, FiBook, FiTrendingUp, FiMic, FiUpload } from 'react-icons/fi'

const features = [
  { icon: FiSearch,    title: 'Natural Language Search', desc: 'Ask in plain English: "Recommend Java books for beginners" or "Find OS textbooks".' },
  { icon: FiStar,      title: 'AI Recommendations', desc: 'Personalized suggestions based on your academic needs, mood, and reading history.' },
  { icon: FiUpload,    title: 'Syllabus Analysis', desc: 'Upload your syllabus PDF and instantly get all required and reference books.' },
  { icon: FiMic,       title: 'Voice Search', desc: 'Speak your search query — LibraAI understands and responds in real-time.' },
  { icon: FiTrendingUp,title: 'Study Planner', desc: 'Generate personalized weekly and monthly reading schedules for any book list.' },
  { icon: FiBook,      title: 'Book Summaries', desc: 'AI-generated summaries with key concepts, difficulty level, and learning outcomes.' },
]

const stats = [
  { label: 'Books Available',     value: '50,000+' },
  { label: 'Active Students',     value: '12,500+' },
  { label: 'Categories',          value: '200+' },
  { label: 'Daily Searches',      value: '8,000+' },
]

const testimonials = [
  { name: 'Sarah Chen',    role: 'CS Student',          text: 'LibraAI found exactly the books I needed for my Machine Learning course in seconds. Incredible!' },
  { name: 'Dr. James Obi', role: 'Faculty, Engineering', text: 'The syllabus analysis feature saved me hours. It found every required text automatically.' },
  { name: 'Priya Sharma',  role: 'Researcher',           text: 'The mood-based recommendations helped me find motivating reads during a stressful research period.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-bg text-gray-900 dark:text-white">
      {/* ── Header ────────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-gray-100 dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center">
              <FiBookOpen className="text-white text-lg" />
            </div>
            <span className="text-xl font-bold text-gradient">LibraAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#stats"    className="hover:text-primary-600 transition-colors">Stats</a>
            <Link to="/about"   className="hover:text-primary-600 transition-colors">About</Link>
            <Link to="/contact" className="hover:text-primary-600 transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login"    className="btn-secondary text-sm py-2 px-4">Login</Link>
            <Link to="/register" className="btn-primary  text-sm py-2 px-4">Get Started</Link>
          </div>
        </div>
      </header>

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-mesh py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-950/30 dark:via-dark-bg dark:to-secondary-950/30" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold mb-8 border border-primary-200 dark:border-primary-800">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            AI-Powered Digital Library
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Discover Books with
            <br />
            <span className="text-gradient">Intelligent AI</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
            LibraAI is your intelligent library companion — search naturally, get personalized recommendations,
            analyze syllabi, and discover the perfect book for every mood and subject.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-base px-8 py-3.5 flex items-center gap-2 w-full sm:w-auto justify-center">
              Start Exploring Free <FiArrowRight />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3.5 flex items-center gap-2 w-full sm:w-auto justify-center">
              <FiBook /> Browse Library
            </Link>
          </div>

          {/* Demo search bar */}
          <div className="mt-14 max-w-2xl mx-auto">
            <div className="glass-card rounded-2xl p-4 flex items-center gap-3 border border-primary-100 dark:border-primary-900/40">
              <FiSearch className="text-primary-500 flex-shrink-0" size={22} />
              <span className="text-gray-400 dark:text-gray-500 text-sm sm:text-base flex-1 text-left">
                Try: "Suggest Machine Learning books for beginners"…
              </span>
              <span className="badge-blue">AI</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────────── */}
      <section id="stats" className="py-16 bg-gray-50 dark:bg-dark-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-4xl font-extrabold text-gradient">{s.value}</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────────────────────── */}
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Everything You Need to <span className="text-gradient">Read Smarter</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
              Powered by AI, LibraAI understands your academic needs, mood, and goals to surface exactly the right books.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="card p-6 hover:scale-[1.02] transition-transform duration-200 group">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 dark:bg-dark-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            Loved by <span className="text-gradient">Students & Faculty</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="card p-6 glass-card">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className="text-yellow-400 fill-yellow-400" size={14} />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ready to Transform Your Reading?</h2>
          <p className="text-primary-100 mb-8 text-lg">Join thousands of students and researchers using LibraAI today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="bg-white text-primary-700 font-bold px-8 py-3.5 rounded-xl hover:bg-primary-50 transition-colors flex items-center gap-2 justify-center">
              Create Free Account <FiArrowRight />
            </Link>
            <Link to="/contact" className="border border-white/40 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2 justify-center">
              <FiUsers /> Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center">
              <FiBookOpen className="text-white" size={16} />
            </div>
            <span className="font-bold text-white">LibraAI</span>
          </div>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} LibraAI. All rights reserved.</p>
          <div className="flex gap-5 text-sm">
            <Link to="/about"   className="hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
