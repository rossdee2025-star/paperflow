export interface DocumentTemplate {
  id: string
  name: string
  type: 'driver_license' | 'passport' | 'id_card' | 'certificate' | 'diploma' | 'visa' | 'other'
  language: 'zh' | 'en' | 'auto'
  keywords: string[]
  fields: Record<string, string>
  layout: {
    orientation: 'portrait' | 'landscape'
    size: 'A4' | 'A5' | 'Letter'
  }
  confidence: number
}

export const documentTemplates: DocumentTemplate[] = [
  {
    id: 'cn_driver_license',
    name: '中国驾驶证',
    type: 'driver_license',
    language: 'zh',
    keywords: ['驾驶证', '机动车驾驶证', '准驾车型', '有效期', '姓名', '性别', '国籍', '住址', '出生日期'],
    fields: {
      name: '姓名',
      nationality: '国籍',
      birthDate: '出生日期',
      address: '住址',
      licenseClass: '准驾车型',
      validUntil: '有效期限',
      licenseNumber: '证号',
      issueDate: '初次领证日期'
    },
    layout: {
      orientation: 'landscape',
      size: 'A4'
    },
    confidence: 0
  },
  {
    id: 'cn_passport',
    name: '中国护照',
    type: 'passport',
    language: 'zh',
    keywords: ['护照', 'PASSPORT', '中华人民共和国', '姓名', '性别', '出生日期', '出生地点', '签发日期', '有效期'],
    fields: {
      surname: '姓',
      givenName: '名',
      passportNumber: '护照号码',
      nationality: '国籍',
      birthDate: '出生日期',
      birthPlace: '出生地点',
      issueDate: '签发日期',
      expiryDate: '有效期至',
      issuingAuthority: '签发机关'
    },
    layout: {
      orientation: 'portrait',
      size: 'A4'
    },
    confidence: 0
  },
  {
    id: 'cn_id_card',
    name: '中国身份证',
    type: 'id_card',
    language: 'zh',
    keywords: ['居民身份证', '姓名', '性别', '民族', '出生', '住址', '公民身份号码'],
    fields: {
      name: '姓名',
      gender: '性别',
      ethnicity: '民族',
      birthDate: '出生',
      address: '住址',
      idNumber: '公民身份号码',
      issuingAuthority: '签发机关',
      validPeriod: '有效期限'
    },
    layout: {
      orientation: 'landscape',
      size: 'A4'
    },
    confidence: 0
  },
  {
    id: 'diploma_certificate',
    name: '学历证书',
    type: 'diploma',
    language: 'zh',
    keywords: ['毕业证书', '学位证书', '证书', '学校', '专业', '学历', '学位', '毕业'],
    fields: {
      studentName: '姓名',
      school: '学校',
      major: '专业',
      degree: '学位',
      graduationDate: '毕业时间',
      certificateNumber: '证书编号'
    },
    layout: {
      orientation: 'portrait',
      size: 'A4'
    },
    confidence: 0
  }
]

export function detectDocumentType(text: string): DocumentTemplate {
  let bestMatch: DocumentTemplate = documentTemplates[documentTemplates.length - 1] // default to 'other'
  let highestScore = 0

  for (const template of documentTemplates) {
    let score = 0
    const normalizedText = text.toLowerCase()

    // Count keyword matches
    for (const keyword of template.keywords) {
      if (normalizedText.includes(keyword.toLowerCase())) {
        score += 1
      }
    }

    // Calculate confidence based on keyword matches
    const confidence = Math.min(0.95, score / template.keywords.length)
    
    if (confidence > highestScore && confidence > 0.3) { // Minimum 30% confidence
      highestScore = confidence
      bestMatch = { ...template, confidence }
    }
  }

  return { ...bestMatch, confidence: highestScore }
}

export function extractFieldsFromText(text: string, template: DocumentTemplate): Record<string, string> {
  const extractedFields: Record<string, string> = {}
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0)

  for (const [fieldKey, fieldName] of Object.entries(template.fields)) {
    // Try to find the field in the text
    for (const line of lines) {
      if (line.includes(fieldName)) {
        // Extract the value after the field name
        const parts = line.split(fieldName)
        if (parts.length > 1) {
          const value = parts[1].replace(/[：:]/g, '').trim()
          if (value) {
            extractedFields[fieldKey] = value
          }
        }
      }
    }
  }

  return extractedFields
}