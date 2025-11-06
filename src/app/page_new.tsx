import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            PaperFlow 专业驾照翻译
          </h1>
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            Professional International Driver License Translation
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            基于AI智能识别的专业驾照翻译平台，支持全球各国驾驶证翻译，符合国际标准，快速准确
          </p>
          <p className="text-lg text-gray-500 mb-8">
            AI-powered professional driver license translation platform supporting worldwide licenses with international standards
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/translate">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-3">
                开始翻译 Start Translation
              </Button>
            </Link>
            <div className="flex items-center space-x-2 text-2xl font-bold text-green-600">
              <span>仅需 ¥0.99</span>
              <span className="text-gray-400">|</span>
              <span>Only ¥0.99</span>
            </div>
          </div>

          {/* Supported Countries */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-3xl mx-auto">
            {[
              { flag: '🇨🇳', name: '中国', nameEn: 'China' },
              { flag: '🇺🇸', name: '美国', nameEn: 'USA' },
              { flag: '🇬🇧', name: '英国', nameEn: 'UK' },
              { flag: '🇯🇵', name: '日本', nameEn: 'Japan' },
              { flag: '🇩🇪', name: '德国', nameEn: 'Germany' }
            ].map((country, index) => (
              <div key={index} className="text-center p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                <div className="text-3xl mb-1">{country.flag}</div>
                <div className="text-sm font-medium text-gray-700">{country.name}</div>
                <div className="text-xs text-gray-500">{country.nameEn}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            为什么选择PaperFlow Why Choose PaperFlow
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center bg-white/80 backdrop-blur-sm">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2">AI智能识别</h3>
              <h4 className="text-lg font-medium text-gray-600 mb-3">AI Recognition</h4>
              <p className="text-gray-600">
                采用先进OCR技术，准确识别各国驾照格式，自动提取关键信息，识别率高达96%+
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Advanced OCR technology with 96%+ accuracy for worldwide driver license formats
              </p>
            </Card>

            <Card className="p-6 text-center bg-white/80 backdrop-blur-sm">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-2">国际标准翻译</h3>
              <h4 className="text-lg font-medium text-gray-600 mb-3">International Standards</h4>
              <p className="text-gray-600">
                符合国际驾照翻译标准，专业术语准确翻译，车型分类国际对照，官方认可
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Compliant with international standards, professional terminology, officially recognized
              </p>
            </Card>

            <Card className="p-6 text-center bg-white/80 backdrop-blur-sm">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">快速便捷</h3>
              <h4 className="text-lg font-medium text-gray-600 mb-3">Fast & Convenient</h4>
              <p className="text-gray-600">
                3分钟完成翻译，即时生成PDF证书，支持移动端上传，随时随地使用
              </p>
              <p className="text-sm text-gray-500 mt-2">
                3-minute translation, instant PDF generation, mobile-friendly anytime anywhere
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16 bg-white/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            使用流程 How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                icon: '🪪',
                title: '上传驾照',
                titleEn: 'Upload License',
                desc: '拖拽或选择驾照照片/PDF文件',
                descEn: 'Drag or select license photo/PDF'
              },
              {
                step: '2',
                icon: '🔍',
                title: '智能识别',
                titleEn: 'AI Recognition',
                desc: 'AI自动识别驾照类型和内容',
                descEn: 'AI automatically detects license type'
              },
              {
                step: '3',
                icon: '🌐',
                title: '专业翻译',
                titleEn: 'Professional Translation',
                desc: '按国际标准精准翻译',
                descEn: 'Accurate translation by international standards'
              },
              {
                step: '4',
                icon: '📄',
                title: '下载PDF',
                titleEn: 'Download PDF',
                desc: '生成带证书编号的正式翻译件',
                descEn: 'Generate official translation with certificate'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 mx-auto">
                  {item.step}
                </div>
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                <h4 className="text-md font-medium text-gray-600 mb-2">{item.titleEn}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
                <p className="text-gray-500 text-xs mt-1">{item.descEn}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported License Types */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            支持的驾照类型 Supported License Types
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                country: '中国大陆',
                countryEn: 'China Mainland',
                flag: '🇨🇳',
                officialName: '中华人民共和国机动车驾驶证',
                classes: ['C1', 'C2', 'B1', 'B2', 'A1', 'A2', 'A3'],
                color: 'pink'
              },
              {
                country: '美国',
                countryEn: 'United States',
                flag: '🇺🇸',
                officialName: 'US Driver License',
                classes: ['Class A', 'Class B', 'Class C', 'Class M'],
                color: 'varies'
              },
              {
                country: '英国',
                countryEn: 'United Kingdom',
                flag: '🇬🇧',
                officialName: 'UK Driving Licence',
                classes: ['A', 'B', 'C', 'D', 'BE', 'CE'],
                color: 'pink'
              },
              {
                country: '日本',
                countryEn: 'Japan',
                flag: '🇯🇵',
                officialName: '運転免許証',
                classes: ['普通', '大型', '中型', '準中型', '大型特殊'],
                color: 'green'
              },
              {
                country: '德国',
                countryEn: 'Germany',
                flag: '🇩🇪',
                officialName: 'Führerschein',
                classes: ['A', 'B', 'C', 'D', 'BE', 'CE'],
                color: 'pink'
              },
              {
                country: '更多国家',
                countryEn: 'More Countries',
                flag: '🌍',
                officialName: 'International Licenses',
                classes: ['持续更新中...', 'Continuously updating...'],
                color: 'multi'
              }
            ].map((license, index) => (
              <Card key={index} className="p-4 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-3">{license.flag}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{license.country}</h3>
                    <p className="text-sm text-gray-600">{license.countryEn}</p>
                  </div>
                </div>
                <p className="text-sm font-medium text-gray-700 mb-2">{license.officialName}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {license.classes.slice(0, 4).map((cls, i) => (
                    <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                      {cls}
                    </span>
                  ))}
                  {license.classes.length > 4 && (
                    <span className="text-xs text-gray-500">+{license.classes.length - 4} more</span>
                  )}
                </div>
                <p className="text-xs text-gray-500">License Color: {license.color}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            立即开始专业驾照翻译
          </h2>
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Start Professional Driver License Translation Now
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            上传您的驾驶证，3分钟获得符合国际标准的专业翻译件
          </p>
          <p className="text-md text-gray-500 mb-8">
            Upload your driver license and get professional translation in 3 minutes
          </p>
          
          <Link href="/translate">
            <Button size="lg" className="text-xl px-12 py-4">
              开始翻译 - 仅需¥0.99 Start Translation - Only ¥0.99
            </Button>
          </Link>
          
          <div className="mt-8 text-sm text-gray-500">
            <p>✓ 支持JPG、PNG、PDF格式 Support JPG, PNG, PDF formats</p>
            <p>✓ 国际标准翻译 International standard translation</p>
            <p>✓ 即时生成PDF证书 Instant PDF certificate generation</p>
          </div>
        </div>
      </section>
    </div>
  )
}