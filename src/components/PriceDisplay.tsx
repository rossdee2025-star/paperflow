'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'
import { getPriceText, getLocalizedPrice } from '@/lib/pricing/currency'

interface PriceDisplayProps {
  className?: string
  showOnlyText?: boolean
}

export default function PriceDisplay({ className = '', showOnlyText = false }: PriceDisplayProps) {
  const { language } = useLanguage()

  if (showOnlyText) {
    return (
      <span className={className}>
        {getPriceText(language)}
      </span>
    )
  }

  return (
    <div className={className}>
      <span className="text-2xl font-bold text-green-600">
        {getPriceText(language)}
      </span>
    </div>
  )
}

// 单独的价格组件，只显示货币金额
export function PriceAmount({ className = '' }: { className?: string }) {
  const { language } = useLanguage()
  
  return (
    <span className={className}>
      {getLocalizedPrice(language)}
    </span>
  )
}