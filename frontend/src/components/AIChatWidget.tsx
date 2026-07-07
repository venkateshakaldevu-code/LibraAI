import React, { useState, useRef, useEffect } from 'react'
import { FiMessageCircle, FiX, FiSend, FiLoader, FiMic, FiMicOff, FiBookOpen, FiMinimize2, FiMaximize2 } from 'react-icons/fi'
import api from '../utils/api'
import ReactMarkdown from 'react-markdown'

interface Msg { id: string; role: 'user' | 'assistant'; content: string; ts: string }

const QUICK_PROMPTS = [
  'Recommend ML books',
  'Best books for beginners',
  'Books by Robert C. Martin',
  'I\'m feeling stressed 😰',
  'Java programming books',
  'Study plan for CS',
]

export default function AIChatWidget() {
  const [open, setOpen]           = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [msgs, setMsgs]           = useState<Msg[]>([
    { id:'0', role:'assistant', content:'Hi! 👋 I\'m **LibraAI Assistant**. Ask me anything about books, recommendations, or your reading needs!\n\nTry: *"Recommend Python books for beginners"* or *"I\'m feeling curious today"*', ts: new Date().toISOString() }
  ])
  const [input, setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const [listening, setListening] = useState(false)
  const [unread, setUnread]   = useState(0)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef  = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) { setUnread(0); setTimeout(() => inputRef.current?.focus(), 100) }
  }, [open])

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, open])

  const send = async (text?: string) => {
    const content = (text || input).trim()
    if (!content || loading) return
    setInput('')

    const userMsg: Msg = { id: Date.now().toString(), role: 'user', content, ts: new Date().toISOString() }
    setMsgs(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const history = msgs.slice(-6).map(m => ({ role: m.role, content: m.content }))
      const { data } = await api.post('/chat', { message: content, history })
      const reply = data.data?.reply || 'Sorry, I couldn\'t process that. Please try again.'
      const botMsg: Msg = { id: (Date.now()+1).toString(), role:'assistant', content: reply, ts: new Date().toISOString() }
      setMsgs(prev => [...prev, botMsg])
      if (!open) setUnread(prev => prev + 1)
    } catch {
      setMsgs(prev => [...prev, { id:(Date.now()+1).toString(), role:'assistant', content:'⚠️ I\'m having trouble connecting to the server. Please try again.', ts:new Date().toISOString() }])
    } finally {
      setLoading(false)
    }
  }

  const startVoice = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any
    const SR = w.webkitSpeechRecognition || w.SpeechRecognition
    if (!SR) { alert('Voice not supported in this browser'); return }
    const rec = new SR(); rec.lang = 'en-US'; rec.continuous = false
    rec.onstart = () => setListening(true)
    rec.onend   = () => setListening(false)
    rec.onresult = (e: { results: { 0: { transcript: string } }[] }) => {
      const t = e.results[0][0].transcript
      setInput(t); setTimeout(() => send(t), 200)
    }
    rec.start()
  }

  const clearChat = () => setMsgs(prev => [prev[0]])

  return (
    <>
      {/* ── FAB Button ─────────────────────────────────────────────────── */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary-600 to-secondary-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200"
          aria-label="Open AI Chat"
        >
          <FiMessageCircle size={24} />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs font-bold flex items-center justify-center animate-pulse">
              {unread}
            </span>
          )}
        </button>
      )}

      {/* ── Chat Window ──────────────────────────────────────────────────── */}
      {open && (
        <div className={`fixed right-4 z-50 flex flex-col rounded-2xl shadow-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-surface overflow-hidden transition-all duration-300 ${minimized ? 'bottom-4 w-80 h-14' : 'bottom-4 w-80 sm:w-96 h-[560px]'}`}
          style={{ maxHeight: 'calc(100vh - 32px)' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                <FiBookOpen size={16} />
              </div>
              <div>
                <p className="font-bold text-sm leading-none">LibraAI Assistant</p>
                <p className="text-[10px] text-primary-100 mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                  Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setMinimized(m => !m)} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors" aria-label="Minimize">
                {minimized ? <FiMaximize2 size={14} /> : <FiMinimize2 size={14} />}
              </button>
              <button onClick={() => setOpen(false)} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors" aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-dark-bg">
                {msgs.map(msg => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5 mr-2">
                        <FiBookOpen size={13} />
                      </div>
                    )}
                    <div className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-primary-600 to-secondary-600 text-white rounded-tr-none'
                        : 'bg-white dark:bg-dark-card text-gray-800 dark:text-gray-200 rounded-tl-none shadow-sm border border-gray-100 dark:border-dark-border'
                    }`}>
                      {msg.role === 'assistant'
                        ? <div className="prose prose-sm max-w-none dark:prose-invert prose-p:my-0.5 prose-ul:my-1 prose-li:my-0">
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          </div>
                        : msg.content
                      }
                      <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-primary-100' : 'text-gray-400'}`}>
                        {new Date(msg.ts).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white flex-shrink-0 mt-0.5 mr-2">
                      <FiBookOpen size={13} />
                    </div>
                    <div className="bg-white dark:bg-dark-card rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-gray-100 dark:border-dark-border">
                      <div className="flex gap-1 items-center h-4">
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay:'0ms' }} />
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay:'150ms' }} />
                        <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay:'300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Quick prompts */}
              {msgs.length <= 1 && (
                <div className="px-4 py-2 flex gap-2 overflow-x-auto bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-dark-border flex-shrink-0 scrollbar-hide">
                  {QUICK_PROMPTS.map(p => (
                    <button key={p} onClick={() => send(p)} className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800 hover:bg-primary-100 transition-colors whitespace-nowrap">
                      {p}
                    </button>
                  ))}
                </div>
              )}

              {/* Clear button */}
              {msgs.length > 2 && (
                <div className="px-4 py-1 bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-dark-border flex-shrink-0">
                  <button onClick={clearChat} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                    Clear conversation
                  </button>
                </div>
              )}

              {/* Input */}
              <div className="px-3 py-3 bg-white dark:bg-dark-surface border-t border-gray-100 dark:border-dark-border flex-shrink-0">
                <div className="flex items-center gap-2 bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-dark-border rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-primary-400 focus-within:border-transparent transition-all">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
                    placeholder="Ask about books…"
                    className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none"
                    disabled={loading}
                  />
                  <button
                    onClick={startVoice}
                    className={`p-1 rounded-lg transition-colors ${listening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-primary-600'}`}
                    aria-label="Voice input"
                  >
                    {listening ? <FiMicOff size={15} /> : <FiMic size={15} />}
                  </button>
                  <button
                    onClick={() => send()}
                    disabled={!input.trim() || loading}
                    className="w-7 h-7 bg-gradient-to-br from-primary-600 to-secondary-600 text-white rounded-lg flex items-center justify-center disabled:opacity-40 hover:scale-110 active:scale-95 transition-transform"
                    aria-label="Send"
                  >
                    {loading ? <FiLoader size={13} className="animate-spin" /> : <FiSend size={13} />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
