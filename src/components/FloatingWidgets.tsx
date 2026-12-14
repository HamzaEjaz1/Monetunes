import { Accessibility } from 'lucide-react'
import { ChatWidget } from './ChatWidget'

export function FloatingWidgets() {
  return (
    <>
      <button
        type="button"
        aria-label="Accessibility"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 flex size-12 items-center justify-center rounded-full bg-white text-mt-red shadow-[0_1px_6px_rgba(9,14,21,0.16),0_2px_24px_rgba(9,14,21,0.24)] sm:bottom-5 sm:left-5"
      >
        <Accessibility className="size-5" />
      </button>
      <ChatWidget />
    </>
  )
}
