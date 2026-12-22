'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useContent } from '@/components/content/ContentProvider'
import { Container } from '@/components/ui/Container'
import { IconArrow } from '@/components/ui/Icons'
import type { CmsPromotion } from '@/lib/cmsTypes'
import { daysLeft, maxPercent, promotionTerm } from '@/lib/promotions'
import { plural } from '@/lib/utils'

/** Срочная акция крупно: ближайшая по дате окончания, иначе первая. */
function pickFeatured(list: CmsPromotion[]): CmsPromotion {
  const dated = list.filter((p) => p.endsOn).sort((a, b) => a.endsOn!.localeCompare(b.endsOn!))
  return dated[0] ?? list[0]
}

function Term({ promotion }: { promotion: CmsPromotion }) {
  const left = daysLeft(promotion)
  const urgent = left !== null && left <= 14
  return (
    <span
      suppressHydrationWarning
      className={`rounded-full px-3 py-1.5 text-[0.75rem] font-semibold ${urgent ? 'bg-teal text-white' : 'bg-white/92 text-navy'}`}
    >
      {urgent
        ? left === 0
          ? 'Последний день'
          : `Осталось ${left} ${plural(left, ['день', 'дня', 'дней'])}`
        : promotionTerm(promotion)}
    </span>
  )
}

function Tile({ promotion, featured = false }: { promotion: CmsPromotion; featured?: boolean }) {
  return (
    <Link
      href={`/akcii#${promotion.key}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy-2 p-5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal sm:p-6"
    >
      <Image
        src={promotion.photo}
        alt=""
        fill
        sizes={featured ? '(min-width: 1024px) 50vw, 85vw' : '(min-width: 1024px) 25vw, 85vw'}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        style={{ objectPosition: promotion.focus }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,53,0)_35%,rgba(14,26,53,0.88)_100%)]"
      />

      <span className="relative self-start">
        <Term promotion={promotion} />
      </span>

      <span className="relative block">
        <span
          className={`block font-display leading-[0.9] font-bold tracking-[-0.04em] tabular-nums ${featured ? 'text-[clamp(4rem,8vw,7rem)]' : 'text-[3.25rem]'}`}
        >
          {promotion.percent}%
        </span>
        <span className={`mt-3 block font-display leading-tight font-bold ${featured ? 'text-[1.5rem]' : 'text-[1.0625rem]'}`}>
          {promotion.title}
        </span>
        <span className="mt-1 block text-[0.8125rem] text-white/75">{promotion.appliesTo}</span>
      </span>
    </Link>
  )
}

/** Акции на главной мозаикой: срочная крупно, остальные плитками вокруг. */
export function Promotions() {
  const { promotions } = useContent()
  if (promotions.length === 0) return null

  const featured = pickFeatured(promotions)
  const rest = promotions.filter((p) => p !== featured)
  const columns = 2 + Math.ceil(rest.length / 2)

  return (
    <section id="akcii" aria-labelledby="akcii-title" className="scroll-mt-20 overflow-hidden bg-navy">
      <Container className="py-16 lg:py-20">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="label text-teal">Акции «Блеска»</p>
            <h2 id="akcii-title" className="h2 mt-5 max-w-[16ch] text-[clamp(1.5rem,2.6vw,2.125rem)] text-white">
              Скидки до {maxPercent(promotions)}% на чистку вещей
            </h2>
          </div>
          <div className="mt-5 lg:mt-0 lg:max-w-[44ch]">
            <p className="text-[0.9375rem] leading-relaxed text-white/70">
              Скидку оформит приёмщик, когда вы сдаёте вещи. В личном кабинете видно, какая скидка
              применилась к каждой вещи в заказе.
            </p>
            <Link
              href="/akcii"
              className="mt-5 inline-flex items-center gap-2 font-display text-[0.9375rem] font-bold text-teal transition-colors hover:text-teal-hi"
            >
              Все акции и условия
              <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Телефон: лента с прокруткой. Десктоп: мозаика, крупная плитка на два ряда. */}
        <ul
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:auto-rows-[17rem] lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))] lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
          style={{ '--cols': columns } as React.CSSProperties}
        >
          <li className="aspect-[4/5] w-[82vw] max-w-[22rem] shrink-0 snap-start lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:w-auto lg:max-w-none">
            <Tile promotion={featured} featured />
          </li>
          {rest.map((p) => (
            <li key={p.key} className="aspect-[4/5] w-[82vw] max-w-[22rem] shrink-0 snap-start lg:aspect-auto lg:w-auto lg:max-w-none">
              <Tile promotion={p} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
