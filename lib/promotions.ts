import type { CmsPromotion } from '@/lib/cmsTypes'

/** Акции из листовки «Блеск-промо» от 21.12.2026 — запасной контент, те же, что заводит сеялка панели. */
export const promotions: CmsPromotion[] = [
  {
    key: 'uchastnikam-svo',
    label: 'Постоянное предложение',
    title: 'Участникам СВО',
    percent: 30,
    appliesTo: 'на услуги химчистки',
    condition: 'Постоянная скидка для участников специальной военной операции.',
    endsOn: null,
    photo: '/photo/promo-uchastnikam-svo.jpg',
    focus: 'center 45%',
  },
  {
    key: 'socialnaya-skidka',
    label: 'Постоянное предложение',
    title: 'Социальная скидка',
    percent: 10,
    appliesTo: 'на услуги химчистки',
    condition: 'Кому положена скидка, подскажут на приёмке.',
    endsOn: null,
    photo: '/photo/promo-socialnaya-skidka.jpg',
    focus: 'center 45%',
  },
  {
    key: 'den-rozhdeniya',
    label: 'Праздничное предложение',
    title: 'С днём рождения',
    percent: 20,
    appliesTo: 'на услуги химчистки',
    condition: 'Действует три дня до и три дня после дня рождения.',
    endsOn: null,
    photo: '/photo/promo-den-rozhdeniya.jpg',
    focus: 'center 50%',
  },
  {
    key: 'vse-uslugi',
    label: 'Специальное предложение',
    title: 'Скидка на все услуги',
    percent: 15,
    appliesTo: 'на все услуги',
    condition: 'На любые услуги химчистки до конца года.',
    endsOn: '2026-12-31',
    photo: '/photo/promo-vse-uslugi.jpg',
    focus: 'center 45%',
  },
  {
    key: 'kurtki',
    label: 'Выгодно вместе',
    title: 'Больше курток — больше выгоды',
    percent: 20,
    appliesTo: 'на чистку курток',
    condition: 'При сдаче от трёх курток.',
    endsOn: '2026-12-31',
    photo: '/photo/promo-kurtki.jpg',
    focus: 'center 45%',
  },
]

const TIMEZONE = 'Europe/Moscow'

/** Сегодня по Москве в виде 2026-12-31: так же, как дату хранит панель. */
function today(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE }).format(new Date())
}

/** Последний день акции включительно. Панель уже фильтрует, но кэш страницы может пережить полночь. */
export function currentPromotions(list: CmsPromotion[]): CmsPromotion[] {
  const now = today()
  return list.filter((p) => p.endsOn === null || p.endsOn >= now)
}

/** «Постоянная» или «До 31 декабря»; год — только если он не текущий. */
export function promotionTerm(p: Pick<CmsPromotion, 'endsOn'>): string {
  if (!p.endsOn) return 'Постоянная'
  const [year, month, day] = p.endsOn.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day, 12))
  const sameYear = today().slice(0, 4) === String(year)
  return `До ${date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    ...(sameYear ? {} : { year: 'numeric' }),
    timeZone: 'UTC',
  }).replace(' г.', '')}`
}

/** Сколько дней осталось после сегодняшнего; 0 — сегодня последний. null — постоянная. */
export function daysLeft(p: Pick<CmsPromotion, 'endsOn'>): number | null {
  if (!p.endsOn) return null
  const day = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10))
  return Math.max(0, Math.round((day(p.endsOn) - day(today())) / 86_400_000))
}

export function maxPercent(list: CmsPromotion[]): number {
  return list.reduce((max, p) => Math.max(max, p.percent), 0)
}
