import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { label: 'Pricing', href: '#pricing', id: 'pricing' },
  { label: 'Partners', href: '#partners', id: 'partners' },
  { label: 'How it works', href: '#how-it-works', id: 'how-it-works' },
]

const useCases = [
  { label: 'For Artists', href: '#find' },
  { label: 'For Songwriters', href: '#how-it-works' },
  { label: 'For Producers', href: '#find' },
  { label: 'For Record Labels', href: '#partners' },
  { label: 'For Booking Agencies', href: '#pricing' },
  { label: 'For Management Agencies', href: '#pricing' },
]

const sections = ['find', 'how-it-works', 'partners', 'pricing', 'faq']

function itemClass(active: boolean) {
  return `inline-flex items-center rounded-sm px-2.5 py-2 text-[13px] font-medium transition-colors duration-150 xl:px-3 xl:text-sm ${
    active ? 'text-paper' : 'text-fg-2 hover:bg-white/5 hover:text-paper'
  }`
}

function UseCasesMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={root}
      className="relative"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover)').matches) setOpen(true)
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover)').matches) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={itemClass(open)}
      >
        Use Cases
        <ChevronDown
          className={`ml-1 size-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-0 z-50 mt-2 w-[min(440px,calc(100vw-2rem))] rounded-md border border-white/10 bg-[#141414] p-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
              {useCases.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setOpen(false)
                    onNavigate?.()
                  }}
                  className="rounded-sm p-3 text-sm font-medium text-paper transition-colors duration-150 hover:bg-white/[0.06]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function NavItems({
  active,
  onNavigate,
}: {
  active: string
  onNavigate?: () => void
}) {
  return (
    <>
      {navLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          onClick={onNavigate}
          className={itemClass(active === link.id)}
        >
          {link.label}
        </a>
      ))}
      <UseCasesMenu onNavigate={onNavigate} />
      <a
        href="#faq"
        onClick={onNavigate}
        className={itemClass(active === 'faq')}
      >
        Blog
      </a>
      <a
        href="#pricing"
        onClick={onNavigate}
        className="ml-1 inline-flex items-center rounded-sm border border-mt-red/20 bg-mt-red/10 px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap text-mt-red transition-colors duration-150 hover:bg-mt-red/20 xl:text-sm"
      >
        Free Royalty Calculator
      </a>
    </>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [casesOpen, setCasesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const mark = window.scrollY + 120
      let current = ''
      for (const id of sections) {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= mark) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const close = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  function closeMenu() {
    setOpen(false)
    setCasesOpen(false)
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-white/10 bg-canvas/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center gap-3">
          <a href="#find" className="flex shrink-0 items-center" onClick={closeMenu}>
            <img
              src="/monetunes-logo.png"
              alt="Monetunes"
              width={150}
              height={28}
              decoding="async"
              className="h-6 w-auto transition-opacity duration-150 hover:opacity-80 md:h-7"
            />
          </a>

          <nav className="hidden min-w-0 items-center lg:flex">
            <NavItems active={active} />
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <div className="hidden items-center gap-2 md:flex xl:gap-3">
              <a
                href="#pricing"
                className="inline-flex h-9 items-center rounded-sm bg-mt-red px-3 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-mt-red-hover active:bg-[#9d1226] xl:px-3.5"
              >
                Book a demo
              </a>
              <div className="flex items-center border-l border-white/15 pl-1.5 xl:pl-2.5">
                <a
                  href="#find"
                  className="inline-flex h-9 items-center rounded-sm px-2.5 text-[13px] text-fg-muted transition-colors duration-150 hover:bg-white/5 hover:text-paper xl:px-3.5"
                >
                  Sign in
                </a>
                <a
                  href="#find"
                  className="inline-flex h-9 items-center rounded-sm px-2.5 text-[13px] text-fg-muted transition-colors duration-150 hover:bg-white/5 hover:text-paper xl:px-3.5"
                >
                  Sign up
                </a>
              </div>
            </div>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex size-10 items-center justify-center rounded-sm border border-white/15 text-paper transition-colors duration-150 hover:bg-white/5 md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <nav className="hidden flex-wrap items-center gap-x-1 pb-3 md:flex lg:hidden">
          <NavItems active={active} />
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-canvas md:hidden"
          >
            <div className="flex flex-col px-4 py-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-sm px-2 py-3 text-base transition-colors hover:bg-white/5 ${
                    active === link.id ? 'text-paper' : 'text-fg-2'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                aria-expanded={casesOpen}
                onClick={() => setCasesOpen((value) => !value)}
                className="flex items-center justify-between rounded-sm px-2 py-3 text-left text-base text-fg-2 hover:bg-white/5"
              >
                Use Cases
                <ChevronDown
                  className={`size-4 transition-transform duration-200 ${casesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {casesOpen ? (
                <div className="mb-1 grid grid-cols-1 gap-1 pl-2">
                  {useCases.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMenu}
                      className="rounded-sm px-2 py-2.5 text-sm text-paper hover:bg-white/5"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ) : null}
              <a
                href="#faq"
                onClick={closeMenu}
                className={`rounded-sm px-2 py-3 text-base transition-colors hover:bg-white/5 ${
                  active === 'faq' ? 'text-paper' : 'text-fg-2'
                }`}
              >
                Blog
              </a>
              <a
                href="#pricing"
                onClick={closeMenu}
                className="rounded-sm px-2 py-3 text-base font-semibold text-mt-red hover:bg-mt-red/10"
              >
                Free Royalty Calculator
              </a>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href="#find"
                  onClick={closeMenu}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-white/15 text-sm hover:bg-white/5"
                >
                  Sign in
                </a>
                <a
                  href="#find"
                  onClick={closeMenu}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-white/15 text-sm hover:bg-white/5"
                >
                  Sign up
                </a>
              </div>
              <a
                href="#pricing"
                onClick={closeMenu}
                className="mt-2 inline-flex h-11 items-center justify-center rounded-sm bg-mt-red text-sm font-semibold hover:bg-mt-red-hover"
              >
                Book a demo
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
