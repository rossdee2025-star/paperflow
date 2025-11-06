'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { driverLicenseTranslationService, TranslationRequest } from '@/lib/services/driverLicenseTranslationService'
import { driverLicenseTranslationDatabase } from '@/lib/templates/driverLicenseTranslationDatabase'
import { universalDriverLicenseTemplates } from '@/lib/templates/universalDriverLicenseTemplate'

interface DriverLicenseTranslatorProps {}

export default function DriverLicenseTranslator({}: DriverLicenseTranslatorProps) {
  const [sourceTemplate, setSourceTemplate] = useState('')
  const [targetTemplate, setTargetTemplate] = useState('')
  const [sourceLanguage, setSourceLanguage] = useState('')
  const [targetLanguage, setTargetLanguage] = useState('')
  const [sourceData, setSourceData] = useState<Record<string, string>>({})
  const [translationResult, setTranslationResult] = useState<any>(null)
  const [isTranslating, setIsTranslating] = useState(false)

  // 示例数据
  const sampleData: Record<string, Record<string, string>> = {
    china: {
      name: '张三',
      licenseNumber: '320000198001011234',
      dateOfBirth: '1980年01月01日',
      nationality: '中国',
      address: '江苏省南京市建邺区南湖路360号',
      class: 'C1',
      issueDate: '2007年04月18日',
      validPeriod: '2007年04月18日至2023年04月18日',
      authority: '江苏省成都市公安局交通警察支队车辆管理所',
      fileNumber: '51012345678',
      cumulativeDeduction: '6'
    },
    usa_general: {
      name: 'JOHN SMITH',
      licenseNumber: 'D123456789',
      dateOfBirth: '01/01/1980',
      address: '123 Main Street, New York, NY 10001',
      class: 'D',
      issueDate: '04/18/2022',
      expiryDate: '01/01/2028',
      restrictions: 'B - Corrective Lenses',
      endorsements: 'None',
      height: '6\'-01"',
      weight: '180 lbs',
      eyes: 'Brown',
      sex: 'M'
    }
  }

  const handleLoadSampleData = () => {
    if (sourceTemplate && sampleData[sourceTemplate]) {
      setSourceData(sampleData[sourceTemplate])
    }
  }

  const handleTranslate = async () => {
    if (!sourceTemplate || !targetTemplate || !sourceLanguage || !targetLanguage) {
      alert('请填写完整的翻译配置')
      return
    }

    setIsTranslating(true)
    try {
      const request: TranslationRequest = {
        sourceTemplateId: sourceTemplate,
        targetTemplateId: targetTemplate,
        sourceLanguage,
        targetLanguage,
        sourceData
      }

      const result = await driverLicenseTranslationService.translateDriverLicense(request)
      setTranslationResult(result)
    } catch (error) {
      console.error('翻译失败:', error)
      alert('翻译失败，请检查配置')
    } finally {
      setIsTranslating(false)
    }
  }

  const handleDownloadPDF = async () => {
    if (!translationResult) return

    try {
      const response = await fetch('/api/generate-translation-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          htmlContent: translationResult.htmlStructure,
          cssStyles: translationResult.cssStyles,
          metadata: translationResult.metadata,
          translatedData: translationResult.translatedData
        }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `driver_license_translation_${Date.now()}.pdf`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        const errorText = await response.text()
        console.error('PDF生成失败:', errorText)
        alert('PDF生成失败: ' + errorText)
      }
    } catch (error) {
      console.error('PDF下载失败:', error)
      alert('PDF下载失败: ' + (error instanceof Error ? error.message : '未知错误'))
    }
  }

  const getTemplateFields = (templateId: string) => {
    const template = driverLicenseTranslationDatabase.find(t => t.templateId === templateId)
    return template ? Object.keys(template.fieldMapping) : []
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          驾照翻译系统
        </h1>
        <p className="text-gray-600">
          将您的驾照翻译为标准格式，支持多种国家模板
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 配置区域 */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">翻译配置</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">源驾照模板</label>
              <select
                value={sourceTemplate}
                onChange={(e) => setSourceTemplate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">选择源模板</option>
                {driverLicenseTranslationDatabase.map(template => (
                  <option key={template.templateId} value={template.templateId}>
                    {template.name} ({template.country})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">目标翻译模板</label>
              <select
                value={targetTemplate}
                onChange={(e) => setTargetTemplate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">选择目标模板</option>
                {universalDriverLicenseTemplates.map(template => (
                  <option key={template.templateId} value={template.templateId}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">源语言</label>
                <select
                  value={sourceLanguage}
                  onChange={(e) => setSourceLanguage(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">选择语言</option>
                  <option value="zh">中文</option>
                  <option value="en">英文</option>
                  <option value="de">德文</option>
                  <option value="ja">日文</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">目标语言</label>
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="">选择语言</option>
                  <option value="zh">中文</option>
                  <option value="en">英文</option>
                  <option value="de">德文</option>
                  <option value="ja">日文</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleLoadSampleData} variant="outline" className="flex-1">
                加载示例数据
              </Button>
              <Button 
                onClick={handleTranslate} 
                disabled={isTranslating}
                className="flex-1"
              >
                {isTranslating ? '翻译中...' : '开始翻译'}
              </Button>
            </div>
          </div>
        </Card>

        {/* 数据输入区域 */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">驾照数据</h2>
          
          {sourceTemplate ? (
            <div className="space-y-3">
              {getTemplateFields(sourceTemplate).map(fieldKey => {
                const template = driverLicenseTranslationDatabase.find(t => t.templateId === sourceTemplate)
                const fieldConfig = template?.fieldMapping[fieldKey as keyof typeof template.fieldMapping]
                
                return (
                  <div key={fieldKey}>
                    <label className="block text-sm font-medium mb-1">
                      {fieldConfig?.label || fieldKey}
                    </label>
                    <input
                      type="text"
                      value={sourceData[fieldConfig?.fieldKey || fieldKey] || ''}
                      onChange={(e) => setSourceData(prev => ({
                        ...prev,
                        [fieldConfig?.fieldKey || fieldKey]: e.target.value
                      }))}
                      className="w-full p-2 border border-gray-300 rounded-md text-sm"
                      placeholder={`输入${fieldConfig?.label || fieldKey}`}
                    />
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              请先选择源驾照模板
            </p>
          )}
        </Card>
      </div>

      {/* 翻译结果 */}
      {translationResult && (
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">翻译结果</h2>
            <Button onClick={handleDownloadPDF} variant="outline">
              下载PDF
            </Button>
          </div>

          {/* 预览区域 */}
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <div className="bg-gray-100 p-3 border-b">
              <h3 className="font-medium">预览</h3>
            </div>
            <div 
              className="p-4 bg-white"
              dangerouslySetInnerHTML={{ 
                __html: `<style>${translationResult.cssStyles}</style>${translationResult.htmlStructure}` 
              }}
            />
          </div>

          {/* 翻译数据 */}
          <div className="mt-6">
            <h3 className="font-medium mb-3">翻译数据</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto">
                {JSON.stringify(translationResult.translatedData, null, 2)}
              </pre>
            </div>
          </div>

          {/* CSS代码 */}
          <div className="mt-6">
            <h3 className="font-medium mb-3">CSS样式</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <pre className="text-sm overflow-x-auto max-h-60">
                <code>{translationResult.cssStyles}</code>
              </pre>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}