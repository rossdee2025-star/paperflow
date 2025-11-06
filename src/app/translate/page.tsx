'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { driverLicenseDatabase, type DriverLicenseTemplate } from '@/lib/templates/driverLicenseDatabase'
import { useLanguage } from '@/lib/i18n/LanguageContext'

interface OCRResult {
  success: boolean
  text: string
  confidence: number
  detectedCountry: string
  detectedTemplate: {
    id: string
    country: string
    countryCode: string
    name: string
    nameLocal: string
    language: string
  } | null
  extractedFields: Record<string, string>
  metadata: {
    isDriverLicense: boolean
    languageDetected: string
    fileName: string
    mimeType: string
  }
}

interface TranslationResult {
  translatedText: string
  sourceLanguage: string
  targetLanguage: string
  confidence: number
  licenseInfo: {
    sourceCountry: string
    licenseType: string
    countryCode: string
  }
  translatedFields: Record<string, string>  // Add structured field translations
  metadata: {
    model: string
    translationType: string
    certificationNumber?: string
  }
}

export default function TranslatePage() {
  const { t } = useLanguage()
  const [file, setFile] = useState<File | null>(null)
  const [sourceCountry, setSourceCountry] = useState<string>('')
  const [targetLanguage, setTargetLanguage] = useState<string>('zh')
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null)
  const [translationResult, setTranslationResult] = useState<TranslationResult | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState<'upload' | 'ocr' | 'translate' | 'complete'>('upload')
  const [error, setError] = useState<string | null>(null)

  // Available countries for source selection
  const availableCountries = driverLicenseDatabase.map(template => ({
    id: template.id,
    name: template.name,
    nameLocal: template.nameLocal,
    country: template.country,
    countryCode: template.countryCode,
    language: template.language
  }))

  // Target language options
  const targetLanguageOptions = [
    { value: 'zh', label: t('translate.chinese'), flag: '🇨🇳' },
    { value: 'en', label: t('translate.english'), flag: '🇺🇸' },
    { value: 'ja', label: t('translate.japanese'), flag: '🇯🇵' },
    { value: 'de', label: t('translate.german'), flag: '🇩🇪' },
    { value: 'ko', label: t('translate.korean'), flag: '🇰🇷' },
    { value: 'fr', label: t('translate.french'), flag: '🇫🇷' },
    { value: 'es', label: t('translate.spanish'), flag: '🇪🇸' }
  ]

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const uploadedFile = acceptedFiles[0]
    if (uploadedFile) {
      // Validate driver license file types
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
      if (!allowedTypes.includes(uploadedFile.type)) {
        setError(t('translate.fileTypeError'))
        return
      }
      
      setFile(uploadedFile)
      setError(null)
      setOcrResult(null)
      setTranslationResult(null)
      setCurrentStep('upload')
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'application/pdf': ['.pdf']
    },
    multiple: false
  })

  const processDriverLicense = async () => {
    if (!file) return

    setIsProcessing(true)
    setError(null)
    setCurrentStep('ocr')

    try {
      // Step 1: OCR Processing
      const formData = new FormData()
      formData.append('file', file)

      const ocrResponse = await fetch('/api/ocr', {
        method: 'POST',
        body: formData
      })

      if (!ocrResponse.ok) {
        throw new Error('OCR processing failed')
      }

      const ocrData: OCRResult = await ocrResponse.json()
      
      if (!ocrData.success || !ocrData.detectedTemplate) {
        throw new Error(t('translate.invalidLicense'))
      }

      setOcrResult(ocrData)
      setCurrentStep('translate')

      // Step 2: Translation
      const targetLanguage = ocrData.detectedTemplate.language.includes('zh') ? 'en' : 'zh'
      
      const translationResponse = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: ocrData.text,
          sourceLanguage: sourceCountry ? availableCountries.find(c => c.id === sourceCountry)?.language || ocrData.detectedTemplate.language : ocrData.detectedTemplate.language,
          targetLanguage,
          detectedTemplate: ocrData.detectedTemplate,
          extractedFields: ocrData.extractedFields,
          preferredSourceCountry: sourceCountry // User preference for source country
        })
      })

      if (!translationResponse.ok) {
        throw new Error('Translation failed')
      }

      const translationData: TranslationResult = await translationResponse.json()
      setTranslationResult(translationData)
      setCurrentStep('complete')

    } catch (err) {
      console.error('Processing error:', err)
      setError(err instanceof Error ? err.message : t('translate.processingError'))
      setCurrentStep('upload')
    } finally {
      setIsProcessing(false)
    }
  }

  const generatePDF = async () => {
    if (!translationResult || !ocrResult) return

    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          originalText: ocrResult.text,
          translatedText: translationResult.translatedText,
          sourceLanguage: translationResult.sourceLanguage,
          targetLanguage: translationResult.targetLanguage,
          metadata: {
            ...translationResult.metadata,
            fileName: file?.name,
            licenseInfo: translationResult.licenseInfo,
            processingDate: new Date().toISOString()
          }
        })
      })

      if (!response.ok) {
        throw new Error('PDF generation failed')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `驾照翻译件-${translationResult.licenseInfo.countryCode}-${Date.now()}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error('PDF generation error:', err)
      setError(t('translate.pdfError'))
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">{t('translate.title')}</h1>
        <p className="text-muted-foreground">{t('translate.subtitle')}</p>
        <p className="text-sm text-muted-foreground mt-2">
          {t('translate.supportedCountries')}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 ${currentStep === 'upload' ? 'text-blue-600' : 'text-green-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${currentStep === 'upload' ? 'bg-blue-600' : 'bg-green-600'}`}>1</div>
            <span>{t('translate.uploadStep')}</span>
          </div>
          <div className={`w-12 h-0.5 ${currentStep !== 'upload' ? 'bg-green-600' : 'bg-gray-300'}`}></div>
          <div className={`flex items-center space-x-2 ${currentStep === 'ocr' ? 'text-blue-600' : ['translate', 'complete'].includes(currentStep) ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${currentStep === 'ocr' ? 'bg-blue-600' : ['translate', 'complete'].includes(currentStep) ? 'bg-green-600' : 'bg-gray-400'}`}>2</div>
            <span>{t('translate.ocrStep')}</span>
          </div>
          <div className={`w-12 h-0.5 ${['translate', 'complete'].includes(currentStep) ? 'bg-green-600' : 'bg-gray-300'}`}></div>
          <div className={`flex items-center space-x-2 ${currentStep === 'translate' ? 'text-blue-600' : currentStep === 'complete' ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${currentStep === 'translate' ? 'bg-blue-600' : currentStep === 'complete' ? 'bg-green-600' : 'bg-gray-400'}`}>3</div>
            <span>{t('translate.translateStep')}</span>
          </div>
          <div className={`w-12 h-0.5 ${currentStep === 'complete' ? 'bg-green-600' : 'bg-gray-300'}`}></div>
          <div className={`flex items-center space-x-2 ${currentStep === 'complete' ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${currentStep === 'complete' ? 'bg-green-600' : 'bg-gray-400'}`}>4</div>
            <span>{t('translate.downloadStep')}</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Language Selection and File Upload */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">{t('translate.uploadLicense')}</h2>
          
          {/* Source Country Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              {t('translate.sourceCountry')}
            </label>
            <select 
              value={sourceCountry} 
              onChange={(e) => setSourceCountry(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{t('translate.autoDetect')}</option>
              {availableCountries.map(country => (
                <option key={country.id} value={country.id}>
                  {country.country} - {country.nameLocal}
                </option>
              ))}
            </select>
          </div>

          {/* Target Language Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              {t('translate.targetLanguage')} *
            </label>
            <select 
              value={targetLanguage} 
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {targetLanguageOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.flag} {option.label}
                </option>
              ))}
            </select>
          </div>
          
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <div className="space-y-2">
              <div className="text-4xl">🪪</div>
              {isDragActive ? (
                <p>{t('translate.dropFiles')}</p>
              ) : (
                <div>
                  <p className="font-medium">{t('translate.dragDropFiles')}</p>
                  <p className="text-xs text-muted-foreground mt-2">{t('translate.supportedFormats')}</p>
                </div>
              )}
            </div>
          </div>

          {/* Photo Requirements */}
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="text-sm font-semibold text-amber-800 mb-2">📸 {t('translate.photoRequirements')}</h3>
            <ul className="text-xs text-amber-700 space-y-1">
              <li>• {t('translate.clearImage')}</li>
              <li>• {t('translate.completeFront')}</li>
              <li>• {t('translate.goodLighting')}</li>
              <li>• {t('translate.fileSizeLimit')}</li>
              <li>• {t('translate.supportedLicenses')}</li>
            </ul>
          </div>

          {file && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium">{t('translate.selectedFile')}:</p>
              <p className="text-sm text-muted-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button 
            onClick={processDriverLicense}
            disabled={!file || isProcessing}
            className="w-full mt-4"
          >
            {isProcessing ? t('translate.processing') : t('translate.startTranslation')}
          </Button>
        </Card>

        {/* Results */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">{t('translate.translationResult')}</h2>
          
          {isProcessing && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-sm">
                  {currentStep === 'ocr' && t('translate.recognizing')}
                  {currentStep === 'translate' && t('translate.translating')}
                </span>
              </div>
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          )}

          {ocrResult && ocrResult.detectedTemplate && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-800">{t('translate.detectedType')}:</p>
              <p className="text-sm text-blue-600">
                {ocrResult.detectedTemplate.name} ({ocrResult.detectedTemplate.country})
              </p>
              <p className="text-xs text-blue-500">
                {t('translate.confidence')}: {(ocrResult.confidence * 100).toFixed(1)}%
              </p>
            </div>
          )}

          {translationResult && (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-medium text-green-800 mb-2">
                  {t('translate.translationComplete')} ✓
                </p>
                <div className="text-xs text-green-600 space-y-1">
                  <p>{t('translate.source')}: {translationResult.licenseInfo.sourceCountry}</p>
                  <p>{t('translate.target')}: {targetLanguageOptions.find(opt => opt.value === targetLanguage)?.label}</p>
                  <p>{t('translate.confidence')}: {(translationResult.confidence * 100).toFixed(1)}%</p>
                  {translationResult.metadata.certificationNumber && (
                    <p>{t('translate.certificateNumber')}: {translationResult.metadata.certificationNumber}</p>
                  )}
                </div>
              </div>

              {/* Structured Field Translation Table */}
              {translationResult.translatedFields && Object.keys(translationResult.translatedFields).length > 0 && (
                <div className="border rounded-lg overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2 border-b">
                    <h3 className="text-sm font-semibold">{t('translate.structuredTranslation')}</h3>
                  </div>
                  <div className="divide-y">
                    {Object.entries(translationResult.translatedFields).map(([field, value]) => {
                      const template = ocrResult?.detectedTemplate as any
                      const fieldDef = template?.fields?.[field]
                      
                      return (
                        <div key={field} className="px-4 py-3 flex">
                          <div className="w-1/3 text-sm font-medium text-gray-600">
                            {fieldDef?.label || field}
                            <div className="text-xs text-gray-400">{fieldDef?.labelLocal}</div>
                          </div>
                          <div className="w-2/3 text-sm">
                            {ocrResult?.extractedFields[field] && (
                              <div className="text-gray-500 text-xs mb-1">
                                {t('translate.original')}: {ocrResult.extractedFields[field]}
                              </div>
                            )}
                            <div className="font-medium">{value}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
              
              {/* Full Translation Text */}
              <div className="bg-gray-50 p-4 rounded-lg max-h-60 overflow-y-auto">
                <h3 className="text-sm font-semibold mb-2">{t('translate.fullTranslationText')}</h3>
                <pre className="text-sm whitespace-pre-wrap font-mono">
                  {translationResult.translatedText}
                </pre>
              </div>

              <div className="flex space-x-2">
                <Button onClick={generatePDF} className="flex-1">
                  📄 {t('translate.downloadPDF')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    navigator.clipboard.writeText(translationResult.translatedText)
                    alert(t('translate.copiedToClipboard'))
                  }}
                >
                  📋 {t('translate.copyText')}
                </Button>
              </div>
            </div>
          )}

          {!isProcessing && !ocrResult && (
            <div className="text-center py-8 text-muted-foreground">
              <div className="text-4xl mb-2">📄</div>
              <p>{t('translate.uploadToStart')}</p>
              
              {/* Sample License Previews */}
              <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-gray-50 rounded border">
                  <div className="text-lg mb-1">🇨🇳</div>
                  <div className="font-medium">{t('translate.chineseLicense')}</div>
                  <div className="text-gray-500">机动车驾驶证</div>
                </div>
                <div className="p-2 bg-gray-50 rounded border">
                  <div className="text-lg mb-1">🇺🇸</div>
                  <div className="font-medium">{t('translate.usLicense')}</div>
                  <div className="text-gray-500">Driver License</div>
                </div>
                <div className="p-2 bg-gray-50 rounded border">
                  <div className="text-lg mb-1">🇬🇧</div>
                  <div className="font-medium">{t('translate.ukLicense')}</div>
                  <div className="text-gray-500">Driving Licence</div>
                </div>
                <div className="p-2 bg-gray-50 rounded border">
                  <div className="text-lg mb-1">🇯🇵</div>
                  <div className="font-medium">{t('translate.japanLicense')}</div>
                  <div className="text-gray-500">運転免許証</div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}