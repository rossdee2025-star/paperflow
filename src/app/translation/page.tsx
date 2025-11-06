import DriverLicenseTranslator from '@/components/DriverLicenseTranslator'

export default function TranslationPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <DriverLicenseTranslator />
    </main>
  )
}

export const metadata = {
  title: '驾照翻译系统 - PaperFlow',
  description: '将您的驾照翻译为标准格式，支持多种国家模板',
}