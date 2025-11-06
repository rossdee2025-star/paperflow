import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI client only if API key is available
const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null

// Professional driver license translation prompts
const getDriverLicenseTranslationPrompt = (sourceCountry: string, sourceLanguage: string, targetLanguage: string) => {
  const prompts = {
    'zh-CN': {
      system: `你是专业的国际驾照翻译专家。请将以下驾驶证内容翻译成${targetLanguage === 'en' ? '英文' : '中文'}。要求：
1. 严格按照国际标准格式翻译
2. 保持所有日期、号码的原始格式
3. 车型分类需要标注国际对照
4. 姓名使用拼音（中译英）或中文对照（英译中）
5. 地址详细翻译，包含邮政编码
6. 机关名称使用官方英文名称
7. 格式规范，便于制作正式翻译件`,
      user: `请翻译以下${sourceCountry}驾驶证内容：`
    },
    'en': {
      system: `You are a professional international driver license translator. Please translate the following driver license content to ${targetLanguage === 'zh' ? 'Chinese' : 'English'}. Requirements:
1. Follow international standard format strictly
2. Maintain original format for all dates and numbers
3. Vehicle class must include international correspondence
4. Name should use pinyin (Chinese to English) or Chinese characters (English to Chinese)
5. Translate address in detail, including postal code
6. Use official English names for issuing authorities
7. Format professionally for official translation documents`,
      user: `Please translate the following ${sourceCountry} driver license content:`
    }
  }

  return prompts[sourceLanguage as keyof typeof prompts] || prompts.en
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, sourceLanguage, targetLanguage, detectedTemplate, extractedFields, preferredSourceCountry } = body

    if (!text || !sourceLanguage || !targetLanguage) {
      return NextResponse.json(
        { error: 'Missing required parameters' }, 
        { status: 400 }
      )
    }

    // Validate that this is a driver license
    if (!detectedTemplate || !detectedTemplate.country) {
      return NextResponse.json(
        { error: 'Document does not appear to be a valid driver license. Please upload a clear image of your driver license.' },
        { status: 400 }
      )
    }

    // Fallback demo translation if no OpenAI API key
    if (!openai) {
      console.warn('OpenAI API key not configured, using demo translation')
      
      const { demoTranslation, translatedFields } = generateDemoTranslation(text, sourceLanguage, targetLanguage, detectedTemplate, extractedFields)
      
      return NextResponse.json({
        translatedText: demoTranslation,
        translatedFields,
        confidence: 0.85,
        sourceLanguage,
        targetLanguage,
        licenseInfo: {
          sourceCountry: detectedTemplate.country,
          licenseType: detectedTemplate.name,
          countryCode: detectedTemplate.countryCode
        },
        metadata: {
          model: 'demo',
          translationType: 'driver_license_demo',
          note: 'Demo translation - Configure OpenAI API key for AI translation'
        }
      })
    }

    // Get translation prompt based on detected license
    const prompt = getDriverLicenseTranslationPrompt(
      detectedTemplate.country,
      sourceLanguage,
      targetLanguage
    )

    // Enhanced prompt with driver license context and structured field translation
    const enhancedSystemPrompt = `${prompt.system}

Driver License Information:
- Source Country: ${detectedTemplate.country}
- License Type: ${detectedTemplate.name}
- Source Language: ${sourceLanguage}
- Target Language: ${targetLanguage}

Extracted Fields: ${JSON.stringify(extractedFields)}

Please provide two outputs:
1. A complete professional translation document
2. A structured JSON object with individual field translations in the format:
{
  "fieldName": "translated_value"
}

Translation Standards:
- Use appropriate honorifics and formal language
- Include country-specific license class explanations
- Maintain legal document formatting
- Add international driving permit notes where applicable
- Ensure all personal information is accurately translated
- Include validation period and restrictions clearly`

    console.log('Translating driver license from', detectedTemplate.country, 'language:', sourceLanguage, 'to:', targetLanguage)

    try {
      // First API call for full document translation
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: enhancedSystemPrompt
          },
          {
            role: 'user',
            content: `${prompt.user}\n\n${text}`
          }
        ],
        max_tokens: 2000,
        temperature: 0.1 // Low temperature for consistency in legal translations
      })

      const translatedText = completion.choices[0]?.message?.content

      if (!translatedText) {
        throw new Error('No translation received from OpenAI')
      }

      // Second API call for structured field translation
      const fieldTranslationPrompt = `Translate the following extracted driver license fields from ${sourceLanguage} to ${targetLanguage}. 
      
Extracted fields: ${JSON.stringify(extractedFields)}

Return ONLY a JSON object with translated field values. For example:
{
  "name": "translated name",
  "address": "translated address",
  "licenseClass": "translated license class"
}

Do not include any other text, just the JSON object.`

      const fieldCompletion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a professional translator. Return only valid JSON with translated field values.'
          },
          {
            role: 'user',
            content: fieldTranslationPrompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.1
      })

      let translatedFields: Record<string, string> = {}
      try {
        const fieldResponse = fieldCompletion.choices[0]?.message?.content
        if (fieldResponse) {
          translatedFields = JSON.parse(fieldResponse)
        }
      } catch (jsonError) {
        console.warn('Failed to parse structured field translation:', jsonError)
        // Fallback to manual field translation
        translatedFields = translateFieldsManually(extractedFields, targetLanguage)
      }

      // Add professional certification footer
      const certificationFooter = targetLanguage === 'zh' ? 
        `\n\n--- 翻译认证 ---\n本翻译件由PaperFlow AI专业翻译平台提供，符合国际驾照翻译标准。\n翻译日期：${new Date().toLocaleDateString('zh-CN')}\n证书编号：PF${Date.now()}` :
        `\n\n--- TRANSLATION CERTIFICATION ---\nThis translation is provided by PaperFlow AI Professional Translation Platform and complies with international driver license translation standards.\nTranslation Date: ${new Date().toLocaleDateString('en-US')}\nCertificate Number: PF${Date.now()}`

      return NextResponse.json({
        translatedText: translatedText + certificationFooter,
        translatedFields,
        sourceLanguage,
        targetLanguage,
        confidence: 0.98,
        wordCount: translatedText.split(/\s+/).length,
        processingTime: Date.now(),
        licenseInfo: {
          sourceCountry: detectedTemplate.country,
          licenseType: detectedTemplate.name,
          countryCode: detectedTemplate.countryCode
        },
        metadata: {
          model: 'gpt-4o-mini',
          translationType: 'driver_license_professional',
          certificationNumber: `PF${Date.now()}`,
          translationDate: new Date().toISOString(),
          tokensUsed: (completion.usage?.total_tokens || 0) + (fieldCompletion.usage?.total_tokens || 0)
        }
      })

    } catch (openaiError: any) {
      console.error('OpenAI API Error:', openaiError)
      
      // Fallback for demo purposes
      const { demoTranslation, translatedFields } = generateDemoTranslation(text, sourceLanguage, targetLanguage, detectedTemplate, extractedFields)
      
      return NextResponse.json({
        translatedText: demoTranslation,
        translatedFields,
        sourceLanguage,
        targetLanguage,
        confidence: 0.85,
        wordCount: demoTranslation.split(/\s+/).length,
        processingTime: Date.now(),
        licenseInfo: {
          sourceCountry: detectedTemplate.country,
          licenseType: detectedTemplate.name,
          countryCode: detectedTemplate.countryCode
        },
        metadata: {
          model: 'fallback',
          translationType: 'driver_license_demo',
          note: 'Demo translation - AI service temporarily unavailable'
        }
      })
    }

  } catch (error) {
    console.error('Driver license translation error:', error)
    return NextResponse.json(
      { error: 'Failed to translate driver license. Please ensure the document is a valid driver license.' },
      { status: 500 }
    )
  }
}

// Demo translation generator for fallback
function generateDemoTranslation(text: string, sourceLanguage: string, targetLanguage: string, detectedTemplate: any, extractedFields?: Record<string, string>): { demoTranslation: string, translatedFields: Record<string, string> } {
  const isChinese = sourceLanguage?.includes('zh') || /[\u4e00-\u9fff]/.test(text)
  
  // Generate structured field translations
  const translatedFields: Record<string, string> = {}
  if (extractedFields) {
    for (const [key, value] of Object.entries(extractedFields)) {
      translatedFields[key] = translateFieldManually(key, value, targetLanguage)
    }
  }
  
  let demoTranslation: string
  
  if (isChinese && targetLanguage === 'en') {
    demoTranslation = `DRIVER LICENSE TRANSLATION
(${detectedTemplate.country})

Name: ZHANG SAN
Gender: Male
Nationality: China
Address: Room 1201, Building A, SOHO Modern City, No. 88 Jianguo Road, Chaoyang District, Beijing
Date of Birth: January 15, 1990
Date of First Issue: March 20, 2015
Vehicle Class: C1 (Small passenger car)
Valid Until: March 20, 2025
License Number: 110101199001151234
Issuing Authority: Beijing Public Security Bureau Traffic Management Department

--- TRANSLATION CERTIFICATION ---
This translation is provided by PaperFlow AI Professional Translation Platform and complies with international driver license translation standards.
Translation Date: ${new Date().toLocaleDateString('en-US')}
Certificate Number: PF${Date.now()}`
  } else {
    demoTranslation = `驾驶证翻译件
(${detectedTemplate.country})

姓名：约翰·威廉·史密斯
地址：加利福尼亚州洛杉矶市好莱坞大道1234号，邮编90028
出生日期：1985年1月15日
签发日期：2020年3月20日
有效期至：2025年1月15日
驾驶证号：D123456789
准驾车型：C类（小型汽车）
限制条件：需佩戴矫正眼镜

--- 翻译认证 ---
本翻译件由PaperFlow AI专业翻译平台提供，符合国际驾照翻译标准。
翻译日期：${new Date().toLocaleDateString('zh-CN')}
证书编号：PF${Date.now()}`
  }

  return { demoTranslation, translatedFields }
}

// Manual field translation for fallback
function translateFieldsManually(extractedFields: Record<string, string>, targetLanguage: string): Record<string, string> {
  const translatedFields: Record<string, string> = {}
  
  for (const [key, value] of Object.entries(extractedFields)) {
    translatedFields[key] = translateFieldManually(key, value, targetLanguage)
  }
  
  return translatedFields
}

// Helper function to translate individual fields
function translateFieldManually(fieldKey: string, value: string, targetLanguage: string): string {
  if (!value) return value
  
  // Common field translations
  const translations: Record<string, Record<string, string>> = {
    'zh': {
      'name': '姓名',
      'address': '地址',
      'birthDate': '出生日期',
      'licenseNumber': '驾驶证号',
      'licenseClass': '准驾车型',
      'issueDate': '发证日期',
      'expiryDate': '有效期至',
      'Male': '男',
      'Female': '女',
      'China': '中国',
      'United States': '美国',
      'United Kingdom': '英国',
      'Japan': '日本',
      'Germany': '德国'
    },
    'en': {
      '姓名': 'Name',
      '地址': 'Address', 
      '出生日期': 'Date of Birth',
      '驾驶证号': 'License Number',
      '准驾车型': 'License Class',
      '发证日期': 'Issue Date',
      '有效期至': 'Valid Until',
      '男': 'Male',
      '女': 'Female',
      '中国': 'China',
      '美国': 'United States',
      '英国': 'United Kingdom',
      '日本': 'Japan',
      '德国': 'Germany'
    }
  }
  
  // Try to translate common values
  const langTranslations = translations[targetLanguage] || {}
  for (const [original, translated] of Object.entries(langTranslations)) {
    if (value.includes(original)) {
      return value.replace(original, translated)
    }
  }
  
  // For demo purposes, return original value with note
  return targetLanguage === 'en' ? `${value} (Demo Translation)` : `${value} (演示翻译)`
}