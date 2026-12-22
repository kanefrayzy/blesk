import type { Metadata } from 'next'
import { CurveHero } from '@/components/layout/CurveHero'
import { PageHeader } from '@/components/layout/PageHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SkipLink } from '@/components/layout/SkipLink'
import { PromotionList } from '@/components/promo/PromotionList'
import { OnlineOrder } from '@/components/sections/OnlineOrder'
import { ghostButton, ServiceButton } from '@/components/service/ServiceButton'
import { getContent } from '@/lib/cms'
import { maxPercent } from '@/lib/promotions'
import { SITE_NAME, SITE_URL } from '@/lib/seo'

const url = `${SITE_URL}/akcii`

const TITLE = 'Акции и скидки химчистки в Жуковском'

export async function generateMetadata(): Promise<Metadata> {
  const { promotions } = await getContent()
  const description = promotions.length
    ? `Скидки химчистки «Блеск» до ${maxPercent(promotions)}%: ${promotions
        .map((p) => `${p.title.toLowerCase()} — ${p.percent}%`)
        .join(', ')}.`
    : 'Акции и скидки химчистки «Блеск» в Жуковском.'

  return {
    title: TITLE,
    description,
    alternates: { canonical: '/akcii' },
    openGraph: { type: 'website', url, title: `${TITLE} — ${SITE_NAME}`, description },
  }
}

export default async function PromotionsPage() {
  const { promotions } = await getContent()
  const top = maxPercent(promotions)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Акции' },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      <SkipLink href="#main" />
      <PageHeader />

      <main id="main">
        <CurveHero
          titleLines={['Акции', 'и скидки']}
          accentLines={top ? [`до ${top}%`] : []}
          lead="Постоянные скидки и сезонные предложения химчистки «Блеск». Скидку оформит приёмщик, когда вы сдаёте вещи."
          photo={{ src: '/photo/prod-upakovka.jpg', alt: 'Вещи после чистки в чехлах на конвейере цеха «Блеска»' }}
        >
          <ServiceButton href="#spisok">Смотреть акции</ServiceButton>
          <a href="#zapis" className={ghostButton}>
            Оставить заявку
          </a>
        </CurveHero>
        <PromotionList promotions={promotions} />
        <OnlineOrder />
      </main>

      <SiteFooter />
    </>
  )
}
