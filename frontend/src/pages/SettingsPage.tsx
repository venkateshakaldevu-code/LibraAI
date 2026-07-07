import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { FiSettings, FiMoon, FiSun, FiBell, FiGlobe, FiShield, FiUser, FiCheck, FiChevronRight } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'

const LANGUAGES = [
  { code: 'en', label: 'English',  flag: '🇺🇸' },
  { code: 'es', label: 'Español',  flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch',  flag: '🇩🇪' },
  { code: 'ar', label: 'العربية',  flag: '🇸🇦' },
  { code: 'zh', label: '中文',     flag: '🇨🇳' },
]

interface ToggleProps { checked: boolean; onChange: (v: boolean) => void; label: string; desc?: string }
function Toggle({ checked, onChange, label, desc }: ToggleProps) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
        {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-primary-600' : 'bg-gray-300 dark:bg-gray-600'}`}
        role="switch"
        aria-checked={checked}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { user } = useAuth()
  const { i18n } = useTranslation()

  const [prefs, setPrefs] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyDigest: true,
    moodTracking: true,
    showAvailableFirst: true,
    autoRecommend: true,
    dataSaving: false,
    twoFactor: false,
  })

  const togglePref = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }))
  const changeLang = (code: string) => { i18n.changeLanguage(code); localStorage.setItem('libra_language', code); toast.success('Language updated') }
  const saveSettings = () => toast.success('Settings saved!')

  return (
    <div className="page-container animate-fade-in space-y-8">
      <div>
        <h1 className="section-title flex items-center gap-2"><FiSettings className="text-primary-500" /> Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Customize your LibraAI experience</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left / main settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appearance */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                {theme === 'dark' ? <FiMoon className="text-primary-500" size={16} /> : <FiSun className="text-primary-500" size={16} />}
              </div>
              Appearance
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {(['light', 'dark', 'system'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setTheme(t === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t)}
                  className={`p-3 rounded-xl border text-sm font-medium transition-colors capitalize flex flex-col items-center gap-2 ${theme === t || (t === 'system') ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : 'border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-300 hover:border-primary-300'}`}
                >
                  {t === 'dark' ? <FiMoon size={18} /> : t === 'light' ? <FiSun size={18} /> : <span className="text-lg">⚙️</span>}
                  {t}
                  {theme === t && <FiCheck size={12} className="text-primary-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-50 dark:bg-orange-900/30 rounded-lg flex items-center justify-center"><FiBell className="text-orange-500" size={16} /></div>
              Notifications
            </h3>
            <div className="divide-y divide-gray-100 dark:divide-dark-border">
              <Toggle checked={prefs.emailNotifications} onChange={() => togglePref('emailNotifications')} label="Email Notifications" desc="Receive book availability and due date alerts via email" />
              <Toggle checked={prefs.pushNotifications} onChange={() => togglePref('pushNotifications')} label="Push Notifications" desc="Browser notifications for real-time alerts" />
              <Toggle checked={prefs.weeklyDigest} onChange={() => togglePref('weeklyDigest')} label="Weekly Digest" desc="A curated list of new books and recommendations every Monday" />
            </div>
          </div>

          {/* Personalization */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-50 dark:bg-purple-900/30 rounded-lg flex items-center justify-center"><FiUser className="text-purple-500" size={16} /></div>
              Personalization
            </h3>
            <div className="divide-y divide-gray-100 dark:divide-dark-border">
              <Toggle checked={prefs.moodTracking} onChange={() => togglePref('moodTracking')} label="Mood Tracking" desc="Allow LibraAI to use mood data for better recommendations" />
              <Toggle checked={prefs.showAvailableFirst} onChange={() => togglePref('showAvailableFirst')} label="Show Available First" desc="Prioritize books that are currently in stock" />
              <Toggle checked={prefs.autoRecommend} onChange={() => togglePref('autoRecommend')} label="Auto Recommendations" desc="Automatically update recommendations based on reading activity" />
              <Toggle checked={prefs.dataSaving} onChange={() => togglePref('dataSaving')} label="Data Saving Mode" desc="Reduce image quality to save bandwidth" />
            </div>
          </div>

          {/* Security */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-green-50 dark:bg-green-900/30 rounded-lg flex items-center justify-center"><FiShield className="text-green-500" size={16} /></div>
              Security
            </h3>
            <Toggle checked={prefs.twoFactor} onChange={() => togglePref('twoFactor')} label="Two-Factor Authentication" desc="Add an extra layer of security to your account" />
            <div className="mt-4 space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-card transition-colors text-sm text-gray-700 dark:text-gray-200">
                Change Password <FiChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-card transition-colors text-sm text-gray-700 dark:text-gray-200">
                Active Sessions <FiChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-sm text-red-600 dark:text-red-400">
                Delete Account <FiChevronRight size={16} className="text-red-400" />
              </button>
            </div>
          </div>

          <button onClick={saveSettings} className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2">
            <FiCheck size={17} /> Save All Settings
          </button>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Language */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiGlobe size={16} className="text-primary-500" /> Language</h3>
            <div className="space-y-1">
              {LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => changeLang(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${i18n.language === lang.code ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800' : 'hover:bg-gray-50 dark:hover:bg-dark-card text-gray-700 dark:text-gray-200'}`}
                >
                  <span className="flex items-center gap-2">{lang.flag} {lang.label}</span>
                  {i18n.language === lang.code && <FiCheck size={14} className="text-primary-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Account info */}
          <div className="card p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Account Info</h3>
            <div className="space-y-3 text-sm">
              <div><p className="text-gray-400 text-xs">Email</p><p className="font-medium text-gray-900 dark:text-white">{user?.email}</p></div>
              <div><p className="text-gray-400 text-xs">Role</p><span className="badge-blue capitalize">{user?.role?.replace('_', ' ')}</span></div>
              <div><p className="text-gray-400 text-xs">Member since</p><p className="font-medium text-gray-900 dark:text-white">{user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString('en', { year: 'numeric', month: 'long' }) : '—'}</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
