'use client'

import DriverLicenseSamples from '@/components/DriverLicenseSamples'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { getPriceText } from '@/lib/pricing/currency'

export default function SamplesPage() {
  const { t, language } = useLanguage()

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('samples.title')}</h1>
        <p className="text-muted-foreground">
          {t('samples.subtitle')}
        </p>
      </div>

      <DriverLicenseSamples />

      {/* Back to Translation */}
      <div className="text-center mt-8">
        <div className="mb-4">
          <div className="text-lg font-bold text-green-600 mb-2">
            {getPriceText(language)}
          </div>
          <p className="text-muted-foreground">
            {t('samples.onlyPrice')}
          </p>
        </div>
        <a 
          href="/translate" 
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          🚀 {t('samples.startTranslation')}
        </a>
      </div>
    </div>
  )
}