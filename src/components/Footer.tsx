import { Container } from './Container'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Team', href: '#community' },
      { label: 'Catalog', href: '#partners' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Partners', href: '#partners' },
      { label: 'Partner with us', href: '#find' },
      { label: 'Blog', href: '#faq' },
      { label: 'Case Studies', href: '#community' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'vs Songtrust', href: '#pricing' },
      { label: 'vs Sentric', href: '#pricing' },
      { label: 'vs CD Baby (CDB Boost)', href: '#pricing' },
      { label: 'vs Kobalt', href: '#pricing' },
      { label: 'See all comparisons', href: '#pricing' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'support@monetunes.com', href: 'mailto:support@monetunes.com' },
      { label: 'Join on Discord', href: '#community' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-mt-line bg-ink pb-10 pt-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(4,1fr)] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/monetunes-logo.png"
              alt="Monetunes"
              width={171}
              height={32}
              loading="lazy"
              decoding="async"
              className="mb-6 h-8 w-auto"
            />
            <p className="max-w-xs text-sm leading-relaxed text-mt-muted-3">
              The modern alternative to publishing deals.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold text-paper">
                {col.title}
              </h4>
              <ul className="space-y-3 text-sm text-mt-muted-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hover:text-paper">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-mt-line pt-8 text-sm text-mt-muted-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Monetunes. All rights reserved</p>
          <ul className="flex flex-wrap gap-4">
            {[
              ['Cookies Policy', '#faq'],
              ['Privacy Policy', '#faq'],
              ['Terms of use', '#faq'],
              ['Cookie settings', '#faq'],
            ].map(([item, href]) => (
              <li key={item}>
                <a href={href} className="hover:text-paper">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}