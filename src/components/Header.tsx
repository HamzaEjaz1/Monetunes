import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Partners', href: '#partners' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Blog', href: '#faq' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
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

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-canvas/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-4 sm:px-6 md:gap-6">
        <a href="#find" className="flex shrink-0 items-center">
          <img
            src="/monetunes-logo.png"
            alt="Monetunes"
            width={150}
            height={28}
            decoding="async"
            className="h-7 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-1 whitespace-nowrap xl:flex">
          {navLinks.slice(0, 3).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-fg-2 transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
          <span className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-fg-2">
            Use Cases
            <ChevronDown className="size-3.5" />
          </span>
          <a
            href="#faq"
            className="px-3 py-2 text-sm font-medium text-fg-2 transition-colors hover:text-paper"
          >
            Blog
          </a>
          <a
            href="#pricing"
            className="ml-1 rounded-sm border border-mt-red/20 bg-mt-red/10 px-2.5 py-1 text-sm font-semibold whitespace-nowrap text-mt-red"
          >
            Free Royalty Calculator
          </a>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-3 xl:flex">
            <a
              href="#pricing"
              className="inline-flex h-9 items-center rounded-sm bg-mt-red px-3.5 text-[13px] font-semibold text-white hover:bg-mt-red-hover"
            >
              Book a demo
            </a>
            <div className="flex items-center border-l border-white/15 pl-2.5">
              <a
                href="#find"
                className="inline-flex h-9 items-center rounded-sm px-3.5 text-[13px] font-normal text-fg-muted hover:bg-white/5 hover:text-fg-2"
              >
                Sign in
              </a>
              <a
                href="#find"
                className="inline-flex h-9 items-center rounded-sm px-3.5 text-[13px] font-normal text-fg-muted hover:bg-white/5 hover:text-fg-2"
              >
                Sign up
              </a>
            </div>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Toggle menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-sm border border-white/15 text-paper xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-canvas xl:hidden"
          >
            <div className="flex flex-col px-4 py-4 sm:px-6">
              {[
                ...navLinks,
                { label: 'Use Cases', href: '#how-it-works' },
                { label: 'Free Royalty Calculator', href: '#pricing' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-2 py-3 text-base text-paper"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href="#find"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-white/15 text-sm"
                >
                  Sign in
                </a>
                <a
                  href="#find"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-white/15 text-sm"
                >
                  Sign up
                </a>
              </div>
              <a
                href="#pricing"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex h-11 items-center justify-center rounded-sm bg-mt-red text-sm font-semibold"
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
