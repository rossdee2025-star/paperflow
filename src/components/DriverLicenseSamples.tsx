'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { driverLicenseDatabase, type DriverLicenseTemplate } from '@/lib/templates/driverLicenseDatabase'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import Avatar from './Avatar'
import styles from './LicenseCard.module.css'

interface DriverLicenseSamplesProps {
  onSelectTemplate?: (template: DriverLicenseTemplate) => void
}

export default function DriverLicenseSamples({ onSelectTemplate }: DriverLicenseSamplesProps) {
  const { t } = useLanguage()
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  const handleTemplateSelect = (template: DriverLicenseTemplate) => {
    setSelectedTemplate(template.id)
    onSelectTemplate?.(template)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">{t('samples.supportedTypes')}</h2>
        <p className="text-muted-foreground">
          {t('samples.supportedTypesDesc')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {driverLicenseDatabase.map((template) => (
          <Card 
            key={template.id}
            className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate === template.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            }`}
            onClick={() => handleTemplateSelect(template)}
          >
            {/* 1:1 Realistic License Card with Avatar */}
            <div className={`w-full aspect-[1.6/1] rounded-lg border overflow-hidden relative mb-4 ${styles.licenseCard} ${
              template.countryCode === 'CN' ? styles.chinaLicense :
              template.countryCode === 'US' ? styles.usaLicense :
              template.countryCode === 'UK' ? styles.ukLicense :
              template.countryCode === 'JP' ? styles.japanLicense :
              template.countryCode === 'DE' ? styles.germanyLicense : ''
            }`}>
              {/* China License */}
              {template.countryCode === 'CN' && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ background: 'linear-gradient(145deg, #f8d7da 0%, #f1c2c2 100%)', color: '#000' }}
                >
                  <div className="flex h-full">
                    {/* Left side: Photo and basic info */}
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar 
                          name={template.sampleData.name || '张三'} 
                          gender={template.sampleData.gender || '男'} 
                          size={48}
                        />
                      </div>
                      <div className="text-xs space-y-1">
                        <div><strong>姓名:</strong> {template.sampleData.name || '张三'}</div>
                        <div><strong>性别:</strong> {template.sampleData.gender || '男'}</div>
                        <div><strong>出生:</strong> {template.sampleData.birthDate || '1990年01月01日'}</div>
                      </div>
                    </div>
                    {/* Right side: License details */}
                    <div className="flex-1 text-xs space-y-1">
                      <div className="text-center font-bold text-sm text-red-700 mb-2">中华人民共和国机动车驾驶证</div>
                      <div className="text-xs space-y-1">
                        <div><strong>证号:</strong> {template.sampleData.licenseNumber || '110101199001010001'}</div>
                        <div><strong>准驾车型:</strong> {template.sampleData.licenseClass || 'C1'}</div>
                        <div><strong>初次领证:</strong> {template.sampleData.issueDate || '2015年03月15日'}</div>
                        <div><strong>有效期限:</strong> {template.sampleData.validUntil || '2025年03月15日'}</div>
                        <div><strong>住址:</strong> {template.sampleData.address || '北京市朝阳区某某街道123号'}</div>
                        <div><strong>签发机关:</strong> {template.sampleData.issueAuthority || '北京市公安局交通管理局'}</div>
                      </div>
                      <div className="absolute bottom-2 right-2 text-lg">🇨🇳</div>
                    </div>
                  </div>
                </div>
              )}

              {/* US License */}
              {template.countryCode === 'US' && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ background: 'linear-gradient(145deg, #1e40af 0%, #3b82f6 100%)', color: 'white' }}
                >
                  <div className="flex h-full">
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar name="JOHN DOE" gender="male" size={48} />
                      </div>
                      <div className="text-xs space-y-1">
                        <div><strong>DOB:</strong> 01/01/1990</div>
                        <div><strong>SEX:</strong> M</div>
                        <div><strong>HGT:</strong> 5-10</div>
                        <div><strong>WGT:</strong> 180</div>
                      </div>
                    </div>
                    <div className="flex-1 text-xs space-y-1">
                      <div className="text-center font-bold text-sm mb-2">CALIFORNIA DRIVER LICENSE</div>
                      <div className="space-y-1">
                        <div><strong>LIC #:</strong> D1234567</div>
                        <div><strong>CLASS:</strong> C</div>
                        <div><strong>NAME:</strong> JOHN DOE</div>
                        <div><strong>ADDRESS:</strong> 123 MAIN STREET</div>
                        <div><strong>CITY:</strong> LOS ANGELES CA 90210</div>
                        <div><strong>ISS:</strong> 03/15/2015</div>
                        <div><strong>EXP:</strong> 03/15/2025</div>
                      </div>
                      <div className="absolute bottom-2 right-2 text-lg">🇺🇸</div>
                    </div>
                  </div>
                </div>
              )}

              {/* UK License */}
              {template.countryCode === 'UK' && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ background: 'linear-gradient(145deg, #059669 0%, #10b981 100%)', color: 'white' }}
                >
                  <div className="flex h-full">
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar name="JOHN DOE" gender="male" size={48} />
                      </div>
                      <div className="text-xs space-y-1">
                        <div><strong>3.</strong> 01.01.1990</div>
                        <div><strong>4a.</strong> 15.03.2015</div>
                        <div><strong>4b.</strong> 15.03.2025</div>
                        <div><strong>4c.</strong> DVLA</div>
                      </div>
                    </div>
                    <div className="flex-1 text-xs space-y-1">
                      <div className="text-center font-bold text-sm mb-2">UNITED KINGDOM DRIVING LICENCE</div>
                      <div className="space-y-1">
                        <div><strong>1.</strong> DOE</div>
                        <div><strong>2.</strong> JOHN DAVID</div>
                        <div><strong>5.</strong> JONES1234AB9TJ</div>
                        <div><strong>8.</strong> 123 HIGH STREET</div>
                        <div><strong></strong> LONDON SW1A 1AA</div>
                        <div><strong>9.</strong> B</div>
                        <div><strong>12.</strong> 01.01.1990</div>
                      </div>
                      <div className="absolute bottom-2 right-2 text-lg">🇬🇧</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Japan License */}
              {template.countryCode === 'JP' && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ background: 'linear-gradient(145deg, #f3f4f6 0%, #e5e7eb 100%)', color: '#000' }}
                >
                  <div className="flex h-full">
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar name="田中太郎" gender="male" size={48} />
                      </div>
                      <div className="text-xs space-y-1">
                        <div><strong>生年月日:</strong> 平成2.1.1</div>
                        <div><strong>性別:</strong> 男</div>
                        <div><strong>種別:</strong> 普通</div>
                      </div>
                    </div>
                    <div className="flex-1 text-xs space-y-1">
                      <div className="text-center font-bold text-sm mb-2">運転免許証</div>
                      <div className="space-y-1">
                        <div><strong>氏名:</strong> 田中太郎</div>
                        <div><strong>本籍:</strong> 東京都</div>
                        <div><strong>住所:</strong> 東京都新宿区1-1-1</div>
                        <div><strong>交付:</strong> 平成27.3.15</div>
                        <div><strong>有効期限:</strong> 令和7.3.15</div>
                        <div><strong>免許証番号:</strong> 第123456789号</div>
                        <div><strong>公安委員会:</strong> 東京都公安委員会</div>
                      </div>
                      <div className="absolute bottom-2 right-2 text-lg">🇯🇵</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Germany License */}
              {template.countryCode === 'DE' && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ background: 'linear-gradient(145deg, #fbbf24 0%, #f59e0b 100%)', color: '#000' }}
                >
                  <div className="flex h-full">
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar name="MAX MUSTERMANN" gender="male" size={48} />
                      </div>
                      <div className="text-xs space-y-1">
                        <div><strong>3.</strong> 01.01.1990</div>
                        <div><strong>4a.</strong> 15.03.2015</div>
                        <div><strong>4b.</strong> 15.03.2025</div>
                        <div><strong>4c.</strong> Deutschland</div>
                      </div>
                    </div>
                    <div className="flex-1 text-xs space-y-1">
                      <div className="text-center font-bold text-sm mb-2">FÜHRERSCHEIN</div>
                      <div className="space-y-1">
                        <div><strong>1.</strong> MUSTERMANN</div>
                        <div><strong>2.</strong> MAX</div>
                        <div><strong>5.</strong> 123456789</div>
                        <div><strong>8.</strong> MUSTERSTRASSE 1</div>
                        <div><strong></strong> 12345 BERLIN</div>
                        <div><strong>9.</strong> B</div>
                        <div><strong>12.</strong> 01.01.1990</div>
                      </div>
                      <div className="absolute bottom-2 right-2 text-lg">🇩🇪</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Other countries - simplified design */}
              {!['CN', 'US', 'UK', 'JP', 'DE'].includes(template.countryCode) && (
                <div 
                  className="w-full h-full p-3 text-xs"
                  style={{ 
                    background: template.format.color === 'varies' ? 'linear-gradient(145deg, #6b7280 0%, #9ca3af 100%)' : 
                               template.format.color === 'pink' ? 'linear-gradient(145deg, #ec4899 0%, #f472b6 100%)' :
                               template.format.color === 'green' ? 'linear-gradient(145deg, #059669 0%, #10b981 100%)' :
                               template.format.color === 'blue' ? 'linear-gradient(145deg, #1e40af 0%, #3b82f6 100%)' : 
                               'linear-gradient(145deg, #6b7280 0%, #9ca3af 100%)',
                    color: 'white'
                  }}
                >
                  <div className="flex h-full">
                    <div className="w-1/3 pr-3">
                      <div className={`w-12 h-16 mb-2 ${styles.avatarContainer}`}>
                        <Avatar name="SAMPLE USER" gender="male" size={48} />
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center items-center text-center">
                      <div className="text-lg mb-2">
                        {template.countryCode === 'ID' && '🇮🇩'}
                        {template.countryCode === 'NO' && '🇳🇴'}
                        {!['ID', 'NO'].includes(template.countryCode) && '📄'}
                      </div>
                      <div className="font-bold text-sm mb-1">DRIVER LICENSE</div>
                      <div className="text-xs">{template.nameLocal}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Security features overlay */}
              {template.format.hasHologram && (
                <div className={`absolute top-1 right-1 text-xs opacity-40 bg-white bg-opacity-20 rounded px-1 ${styles.hologram}`}>✨</div>
              )}
              {template.format.hasChip && (
                <div className={`absolute bottom-1 right-1 text-xs opacity-40 bg-white bg-opacity-20 rounded px-1 ${styles.chip}`}>🔒</div>
              )}
            </div>

            {/* License Information */}
            <div className="space-y-2">
              <div>
                <h3 className="font-semibold text-lg">{template.name}</h3>
                <p className="text-sm text-muted-foreground">{template.country}</p>
              </div>

              {/* Key Features */}
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span>{t('samples.format')}:</span>
                  <span className="font-medium">{template.format.size} - {template.format.orientation}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('samples.material')}:</span>
                  <span className="font-medium">{template.format.cardType}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('samples.language')}:</span>
                  <span className="font-medium">{template.language}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('samples.categories')}:</span>
                  <span className="font-medium">{Object.keys(template.licenseClasses).length}</span>
                </div>
              </div>

              {/* Sample Fields Preview */}
              <div className="bg-gray-50 p-2 rounded text-xs">
                <div className="font-medium mb-1">{t('samples.sampleFields')}:</div>
                {Object.entries(template.sampleData)
                  .filter(([key]) => !key.includes('sampleImage')) // Filter out image URLs
                  .slice(0, 3)
                  .map(([key, value]) => (
                  <div key={key} className="flex justify-between text-xs">
                    <span className="text-gray-600">{template.fields[key]?.labelLocal || key}:</span>
                    <span className="font-medium truncate ml-2">{value}</span>
                  </div>
                ))}
                {Object.keys(template.sampleData).filter(key => !key.includes('sampleImage')).length > 3 && (
                  <div className="text-gray-500 text-center mt-1">
                    +{Object.keys(template.sampleData).filter(key => !key.includes('sampleImage')).length - 3} {t('samples.moreFields')}
                  </div>
                )}
              </div>

              {/* License Classes Preview */}
              <div className="bg-blue-50 p-2 rounded text-xs">
                <div className="font-medium mb-1">{t('samples.licenseClasses')}:</div>
                <div className="flex flex-wrap gap-1">
                  {Object.keys(template.licenseClasses).slice(0, 6).map((classKey) => (
                    <span key={classKey} className="bg-blue-200 px-1 py-0.5 rounded text-xs">
                      {classKey}
                    </span>
                  ))}
                  {Object.keys(template.licenseClasses).length > 6 && (
                    <span className="text-blue-600">+{Object.keys(template.licenseClasses).length - 6}</span>
                  )}
                </div>
              </div>
            </div>

            {onSelectTemplate && (
              <Button 
                variant={selectedTemplate === template.id ? "default" : "outline"}
                size="sm" 
                className="w-full mt-3"
              >
                {selectedTemplate === template.id ? t('samples.selected') : t('samples.selectTemplate')}
              </Button>
            )}
          </Card>
        ))}
      </div>

      {/* Photo Requirements and Tips */}
      <Card className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <h3 className="text-lg font-semibold mb-3 text-amber-800">
          📸 {t('samples.photoTips')}
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2 text-amber-700">{t('samples.optimalConditions')}:</h4>
            <ul className="space-y-1 text-amber-600">
              <li>• {t('samples.goodLight')}</li>
              <li>• {t('samples.darkBackground')}</li>
              <li>• {t('samples.levelCamera')}</li>
              <li>• {t('samples.fillFrame')}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2 text-amber-700">{t('samples.avoidIssues')}:</h4>
            <ul className="space-y-1 text-amber-600">
              <li>• {t('samples.glareAndShadows')}</li>
              <li>• {t('samples.blurAndShake')}</li>
              <li>• {t('samples.tiltAndDistortion')}</li>
              <li>• {t('samples.obstructionAndStains')}</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 p-3 bg-white rounded border-l-4 border-amber-400">
          <p className="text-sm text-amber-700">
            <strong>{t('samples.tip')}:</strong> {t('samples.tipDesc')}
          </p>
        </div>
      </Card>
    </div>
  )
}