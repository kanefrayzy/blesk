import type { Metadata } from 'next'
import { CabinetDashboard } from '@/components/cabinet/CabinetDashboard'
import { getContent } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Личный кабинет',
  description: 'Заказы, статусы и фотографии изделий в химчистке «Блеск».',
  robots: { index: false, follow: false },
}

export default async function CabinetPage() {
  const { promotions } = await getContent()
  return <CabinetDashboard promotions={promotions} />
}
