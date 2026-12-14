import { useEffect, useRef } from 'react'
import { runStory } from './storyEngine.js'

export function StorySection() {
  const story = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const hub = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLDivElement>(null)
  const amount = useRef<HTMLSpanElement>(null)
  const copyP = useRef<HTMLDivElement>(null)
  const copyS = useRef<HTMLDivElement>(null)
  const subP = useRef<HTMLParagraphElement>(null)
  const subS = useRef<HTMLParagraphElement>(null)
  const cta = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (
      !story.current ||
      !stage.current ||
      !canvas.current ||
      !hub.current ||
      !pill.current ||
      !amount.current ||
      !copyP.current ||
      !copyS.current ||
      !subP.current ||
      !subS.current ||
      !cta.current
    ) {
      return
    }

    return runStory({
      story: story.current,
      stage: stage.current,
      canvas: canvas.current,
      hub: hub.current,
      pill: pill.current,
      amountEl: amount.current,
      copyP: copyP.current,
      copyS: copyS.current,
      subP: subP.current,
      subS: subS.current,
      cta: cta.current,
    })
  }, [])

  return (
    <section ref={story} className="mt-story" aria-label="Royalties are scattered across 200+ societies.">
      <div ref={stage} className="mt-story-stage">
        <canvas ref={canvas} className="mt-story-viz" aria-hidden />
        <div ref={hub} className="mt-story-hub" aria-hidden>
          <img src="/monetunes-icon.png" alt="" width={48} height={45} decoding="async" />
        </div>
        <div ref={pill} className="mt-story-balance" aria-hidden>
          <span className="mt-story-balance-label">Your balance</span>
          <span ref={amount} className="mt-story-balance-amount">
            €0.00
          </span>
        </div>

        <div ref={copyP} className="mt-story-copy mt-story-copy--problem">
          <h2 className="mt-story-headline">
            <span className="w">Royalties</span> <span className="w">are</span>{' '}
            <span className="w mt-story-hl">scattered</span> <span className="w">across</span>{' '}
            <span className="w">200+</span> <span className="w">societies.</span>
          </h2>
          <p ref={subP} className="mt-story-sub">
            Each one pays in its own currency, on its own schedule. Anything it can&apos;t
            match to you is left on the table.
          </p>
        </div>

        <div ref={copyS} className="mt-story-copy mt-story-copy--solution">
          <h2 className="mt-story-headline">
            <span className="w">Every</span> <span className="w">royalty,</span>{' '}
            <span className="w">finally</span>{' '}
            <span className="w">
              <span className="mt-story-hl">home</span>.
            </span>
          </h2>
          <p ref={subS} className="mt-story-sub">
            We register your songs with societies worldwide, match every payment to the
            right song, and pay it out in one monthly statement.
          </p>
          <a ref={cta} href="#pricing" className="mt-story-cta inline-flex min-h-11 items-center justify-center">
            Find my royalties
          </a>
        </div>
      </div>
    </section>
  )
}
