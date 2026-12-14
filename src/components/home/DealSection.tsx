const stats = [
  {
    lead: '€0',
    label: 'upfront',
    body: 'No subscription and no setup fee. Signing up is free.',
  },
  {
    lead: '15%',
    label: 'of what we collect',
    body: 'Only on royalties we collect for you. 25% on sync placements.',
  },
  {
    lead: '100%',
    label: 'yours',
    body: 'You keep full ownership and control of your songs.',
  },
  {
    lead: 'Untouched',
    label: 'your existing income',
    body: 'We never touch the income you already receive. Your distributor keeps paying you as usual.',
  },
  {
    lead: 'Monthly',
    label: 'payouts',
    body: 'Paid once your balance reaches €50, in the currency you choose.',
  },
  {
    lead: '1 year',
    label: 'minimum term',
    body: 'Then cancel anytime, with full data portability.',
  },
]

export function DealSection() {
  return (
    <section id="pricing" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:pt-2">
          <p className="text-[11px] font-medium tracking-[0.2em] text-fg-muted uppercase">
            The deal
          </p>
          <h2 className="mt-4 max-w-[16ch] text-3xl leading-[1.05] font-bold tracking-tight sm:text-4xl md:text-5xl">
            Nothing upfront. We earn when you get <span className="text-mt-red">paid</span>.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-fg-2">
            If we don&apos;t collect anything for you, you pay nothing. That&apos;s the whole
            model.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#find"
              className="inline-flex h-11 items-center rounded-sm bg-mt-red px-5 text-sm font-semibold hover:bg-mt-red-hover"
            >
              Find my royalties
            </a>
            <a
              href="#pricing"
              className="text-sm font-semibold underline underline-offset-4 hover:text-mt-red"
            >
              See full pricing
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2">
          {stats.map((item) => (
            <article key={item.lead} className="bg-canvas p-6 md:p-7">
              <p className="text-3xl font-bold tracking-[-0.03em] tabular-nums md:text-4xl">
                {item.lead}
              </p>
              <p className="mt-1 text-sm font-semibold">{item.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-2">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
