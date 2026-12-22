'use client'

import Link from 'next/link'
import { useContent } from '@/components/content/ContentProvider'
import { Container } from '@/components/ui/Container'
import { IconArrow } from '@/components/ui/Icons'
import { maxPercent, promotionTerm } from '@/lib/promotions'

/** Акции на главной — как сводный лист листовки: плашка на акцию, справа процент. */
export function Promotions() {
  const { promotions } = useContent()
  if (promotions.length === 0) return null

  return (
    <section id="akcii" aria-labelledby="akcii-title" className="scroll-mt-20 bg-navy">
      <Container className="grid items-center gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div>
          <p className="label text-teal">Акции «Блеска»</p>
          <h2 id="akcii-title" className="h2 mt-5 max-w-[14ch] text-[clamp(1.5rem,2.6vw,2.125rem)] text-white">
            Скидки до {maxPercent(promotions)}% на чистку вещей
          </h2>
          <p className="mt-6 max-w-[42ch] text-[0.9375rem] leading-relaxed text-white/70">
            Скидку оформит приёмщик, когда вы сдаёте вещи. В личном кабинете видно, какая скидка
            применилась к каждой вещи в заказе.
          </p>

          <Link
            href="/akcii"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-teal px-6 font-display text-[0.875rem] font-bold text-white shadow-[0_10px_28px_rgba(17,184,194,0.24)] transition-[background-color,transform,box-shadow] duration-200 hover:bg-teal-hi hover:shadow-[0_12px_34px_rgba(17,184,194,0.34)] active:scale-[0.97]"
          >
            Все акции и условия
            <IconArrow className="h-4 w-4" />
          </Link>
        </div>

        <ul className="grid gap-3">
          {promotions.map((p) => (
            <li key={p.key}>
              <Link
                href={`/akcii#${p.key}`}
                className="group flex items-center justify-between gap-5 rounded-2xl bg-white px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal sm:px-7 sm:py-5"
              >
                <span className="min-w-0">
                  <span className="block font-display text-[1rem] leading-snug font-bold text-navy transition-colors group-hover:text-teal sm:text-[1.0625rem]">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[0.75rem] leading-snug text-slate-soft">
                    {promotionTerm(p)} · {p.appliesTo}
                  </span>
                </span>
                <span className="shrink-0 font-display text-[2rem] leading-none font-bold tracking-[-0.02em] text-teal tabular-nums sm:text-[2.5rem]">
                  {p.percent}%
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
