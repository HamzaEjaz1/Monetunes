import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronLeft, ChevronRight, MessageCircle, Search, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const articles = [
  'Having trouble verifying your identity?',
  'How long until I receive my first royalties?',
  "What's included in my royalty statement?",
]

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'home' | 'thread'>('home')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const listRef = useRef<HTMLDivElement>(null)

  const shown = articles.filter((article) =>
    article.toLowerCase().includes(query.trim().toLowerCase()),
  )

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open, pending, view])

  async function ask(text: string) {
    const question = text.trim()
    if (!question || pending) return
    const next = [...messages, { role: 'user' as const, content: question }]
    setMessages(next)
    setDraft('')
    setView('thread')
    setPending(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = (await response.json()) as { reply?: string; error?: string }
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content:
            data.reply ||
            data.error ||
            'I am sorry, I could not answer that just now. Please try again.',
        },
      ])
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: 'I am sorry, I could not reach the chat just now. Please try again in a moment.',
        },
      ])
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-x-3 bottom-[max(5.25rem,calc(env(safe-area-inset-bottom)+4.5rem))] z-50 flex h-[min(704px,calc(100dvh-7.5rem))] flex-col overflow-hidden rounded-2xl bg-black text-white shadow-[0_5px_40px_rgba(0,0,0,0.45)] sm:inset-x-auto sm:right-5 sm:w-[min(400px,calc(100vw-2.5rem))]"
            aria-label="Monetunes chat"
          >
            {view === 'home' ? (
              <div className="flex h-full flex-col overflow-y-auto px-5 pt-5 pb-5">
                <div className="flex items-start justify-between">
                  <img src="/monetunes-icon.png" alt="" className="size-8" />
                  <button
                    type="button"
                    aria-label="Close chat"
                    onClick={() => setOpen(false)}
                    className="flex size-8 items-center justify-center text-white/80 hover:text-white"
                  >
                    <X className="size-5" />
                  </button>
                </div>

                <h2 className="mt-8 text-[32px] leading-[1.15] font-semibold tracking-[-0.03em]">
                  Hi there <span aria-hidden>👋</span>
                  <br />
                  How can we help?
                </h2>

                <form
                  className="mt-6"
                  onSubmit={(event) => {
                    event.preventDefault()
                    void ask(draft)
                  }}
                >
                  <label className="flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-[#1a1a1a] pr-2 pl-4">
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder="Ask a question"
                      aria-label="Ask a question"
                      className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8b909a]"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      disabled={pending || !draft.trim()}
                      className="flex size-8 items-center justify-center text-white disabled:opacity-40"
                    >
                      <Send className="size-4" />
                    </button>
                  </label>
                </form>

                <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
                  <label className="flex h-12 items-center gap-2 border-b border-white/10 px-4">
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search for help"
                      aria-label="Search for help"
                      className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8b909a]"
                    />
                    <Search className="size-4 shrink-0 text-[#8b909a]" />
                  </label>
                  {shown.length === 0 ? (
                    <p className="px-4 py-3.5 text-sm text-[#8b909a]">
                      No articles match that. Please ask a question above.
                    </p>
                  ) : (
                    shown.map((article) => (
                      <button
                        key={article}
                        type="button"
                        onClick={() => void ask(article)}
                        className="flex w-full items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 text-left text-[15px] leading-snug text-white/90 last:border-b-0 hover:bg-white/5"
                      >
                        <span>{article}</span>
                        <ChevronRight className="size-4 shrink-0 text-[#8b909a]" />
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <>
                <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/10 px-3">
                  <button
                    type="button"
                    aria-label="Back"
                    onClick={() => setView('home')}
                    className="flex size-8 items-center justify-center text-white/80 hover:text-white"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <img src="/monetunes-icon.png" alt="" className="size-7" />
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold">Monetunes</p>
                  <button
                    type="button"
                    aria-label="Close chat"
                    onClick={() => setOpen(false)}
                    className="flex size-8 items-center justify-center text-white/80 hover:text-white"
                  >
                    <X className="size-5" />
                  </button>
                </header>
                <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {messages.map((message, index) => (
                    <p
                      key={`${message.role}-${index}`}
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        message.role === 'user'
                          ? 'ml-auto bg-[#2a2a2a] text-white'
                          : 'bg-[#161616] text-white/90'
                      }`}
                    >
                      {message.content}
                    </p>
                  ))}
                  {pending ? <p className="text-xs text-[#8b909a]">One moment, please.</p> : null}
                </div>
                <form
                  className="shrink-0 border-t border-white/10 p-3"
                  onSubmit={(event) => {
                    event.preventDefault()
                    void ask(draft)
                  }}
                >
                  <label className="flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-[#1a1a1a] pr-2 pl-4">
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder="Ask a question"
                      aria-label="Ask a question"
                      className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-[#8b909a]"
                    />
                    <button
                      type="submit"
                      aria-label="Send message"
                      disabled={pending || !draft.trim()}
                      className="flex size-8 items-center justify-center text-white disabled:opacity-40"
                    >
                      <Send className="size-4" />
                    </button>
                  </label>
                </form>
              </>
            )}
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex size-12 items-center justify-center rounded-full bg-[#d81a37] text-white shadow-[0_1px_6px_rgba(9,14,21,0.54),0_2px_32px_rgba(9,14,21,0.9)] sm:right-5 sm:bottom-5"
      >
        {open ? <ChevronDown className="size-6" /> : <MessageCircle className="size-6" strokeWidth={1.75} />}
      </button>
    </>
  )
}
