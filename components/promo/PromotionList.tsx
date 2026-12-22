import Image from 'next/image'
import Link from 'next/link'
import { TrackedPhoneLink } from '@/components/metrics/TrackedPhoneLink'
import { Container } from '@/components/ui/Container'
import { IconArrow } from '@/components/ui/Icons'
import { org } from '@/lib/content'
import type { CmsPromotion } from '@/lib/cmsTypes'
import { promotionTerm } from '@/lib/promotions'

/** Акции карточками с фото; последняя ячейка — как получить скидку. */
export function PromotionList({ promotions }: { promotions: CmsPromotion[] }) {
  return (
    <section id="spisok" className="scroll-mt-20 bg-cream">
      <Container className="py-14 lg:py-24">
        <h2 className="h2 text-[clamp(1.75rem,3.2vw,2.75rem)] text-navy">Действующие акции</h2>

        {promotions.length === 0 && (
          <p className="mt-6 max-w-[52ch] text-[1.0625rem] leading-relaxed text-slate">
            Сейчас акций нет. Новые предложения появятся здесь — загляните позже.
          </p>
        )}

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {promotions.map((p) => (
            <li key={p.key} id={p.key} className="scroll-mt-24">
              <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={p.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                    style={{ objectPosition: p.focus }}
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[0.75rem] font-semibold text-navy shadow-[0_6px_18px_rgba(14,26,53,0.14)]">
                    {promotionTerm(p)}
                  </span>
                </div>

                <div className="flex grow flex-col p-6 lg:p-7">
                  <p className="label text-teal">{p.label}</p>
                  <h3 className="mt-3 font-display text-[1.375rem] leading-tight font-bold text-navy">{p.title}</h3>

                  <p className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-[3rem] leading-none font-bold tracking-[-0.03em] text-teal tabular-nums">
                      {p.percent}%
                    </span>
                    <span className="text-[1rem] leading-snug text-navy">{p.appliesTo}</span>
                  </p>

                  {p.condition && (
                    <p className="mt-5 border-t border-line pt-5 text-[1rem] leading-relaxed text-slate">{p.condition}</p>
                  )}
                </div>
              </article>
            </li>
          ))}

          <li>
            <div className="flex h-full flex-col rounded-3xl bg-navy p-7 text-white lg:p-9">
              <h3 className="font-display text-[1.375rem] leading-tight font-bold">Как получить скидку</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-white/72">
                Скажите о ней приёмщику, когда сдаёте вещи, — он оформит скидку в заказе. Подробные
                условия уточняйте на приёмке или по телефону.
              </p>
              <p className="mt-4 text-[1rem] leading-relaxed text-white/72">
                Если вы уже наш клиент, в личном кабинете видно, какая скидка применилась к каждой вещи.
              </p>

              <Link
                href="/vhod"
                className="mt-6 inline-flex items-center gap-2 self-start font-display text-[0.9375rem] font-bold text-teal transition-colors hover:text-teal-hi"
              >
                Войти в кабинет
                <IconArrow className="h-4 w-4" />
              </Link>

              <div className="mt-auto pt-10">
                <p className="text-[0.875rem] text-white/60">Позвонить</p>
                <TrackedPhoneLink
                  href={org.phones[0].href}
                  className="mt-1 inline-block font-display text-[1.5rem] font-bold tabular-nums transition-colors hover:text-teal"
                >
                  {org.phones[0].display}
                </TrackedPhoneLink>
              </div>
            </div>
          </li>
        </ul>
      </Container>
    </section>
  )
}
