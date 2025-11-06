// 驾照翻译映射系统
import { driverLicenseTranslationDatabase, DriverLicenseTranslationTemplate } from '../templates/driverLicenseTranslationDatabase'
import { universalDriverLicenseTemplates, UniversalDriverLicenseTemplate } from '../templates/universalDriverLicenseTemplate'

export interface TranslationRequest {
  sourceTemplateId: string // 源驾照模板ID
  targetTemplateId: string // 目标翻译模板ID
  sourceLanguage: string
  targetLanguage: string
  sourceData: Record<string, string> // 源驾照数据
}

export interface TranslatedDriverLicense {
  translatedData: Record<string, string>
  cssStyles: string
  htmlStructure: string
  metadata: {
    sourceTemplate: string
    targetTemplate: string
    translationDate: string
    isOfficialTranslation: boolean
  }
}

export class DriverLicenseTranslationService {
  
  /**
   * 翻译驾照数据
   */
  async translateDriverLicense(request: TranslationRequest): Promise<TranslatedDriverLicense> {
    const sourceTemplate = this.getSourceTemplate(request.sourceTemplateId)
    const targetTemplate = this.getTargetTemplate(request.targetTemplateId)
    
    if (!sourceTemplate || !targetTemplate) {
      throw new Error('Invalid template ID')
    }
    
    // 1. 映射字段
    const mappedData = this.mapFields(request.sourceData, sourceTemplate, targetTemplate)
    
    // 2. 翻译内容
    const translatedData = await this.translateContent(mappedData, request.sourceLanguage, request.targetLanguage)
    
    // 3. 生成CSS样式
    const cssStyles = this.generateCSS(targetTemplate, translatedData)
    
    // 4. 生成HTML结构
    const htmlStructure = this.generateHTML(targetTemplate, translatedData)
    
    return {
      translatedData,
      cssStyles,
      htmlStructure,
      metadata: {
        sourceTemplate: request.sourceTemplateId,
        targetTemplate: request.targetTemplateId,
        translationDate: new Date().toISOString(),
        isOfficialTranslation: true
      }
    }
  }
  
  /**
   * 获取源模板
   */
  private getSourceTemplate(templateId: string): DriverLicenseTranslationTemplate | null {
    return driverLicenseTranslationDatabase.find(t => t.templateId === templateId) || null
  }
  
  /**
   * 获取目标模板
   */
  private getTargetTemplate(templateId: string): UniversalDriverLicenseTemplate | null {
    return universalDriverLicenseTemplates.find(t => t.templateId === templateId) || null
  }
  
  /**
   * 字段映射
   */
  private mapFields(
    sourceData: Record<string, string>,
    sourceTemplate: DriverLicenseTranslationTemplate,
    targetTemplate: UniversalDriverLicenseTemplate
  ): Record<string, string> {
    const mappedData: Record<string, string> = {}
    
    // 遍历目标模板的字段
    Object.keys(targetTemplate.frontLayout.fields).forEach(targetField => {
      // 查找源模板中对应的字段
      const sourceField = Object.entries(sourceTemplate.fieldMapping).find(
        ([standardField, _]) => standardField === targetField
      )
      
      if (sourceField) {
        const [_, fieldConfig] = sourceField
        const sourceValue = sourceData[fieldConfig.fieldKey]
        if (sourceValue) {
          mappedData[targetField] = sourceValue
        }
      }
    })
    
    return mappedData
  }
  
  /**
   * 翻译内容 (这里简化为直接返回，实际可以调用翻译API)
   */
  private async translateContent(
    data: Record<string, string>,
    sourceLanguage: string,
    targetLanguage: string
  ): Promise<Record<string, string>> {
    // 这里可以集成真实的翻译服务
    // 目前返回原数据，实际应用中可以调用 OpenAI, Google Translate 等服务
    
    const translatedData: Record<string, string> = {}
    
    for (const [key, value] of Object.entries(data)) {
      // 如果需要翻译，调用翻译服务
      if (sourceLanguage !== targetLanguage) {
        translatedData[key] = await this.callTranslationAPI(value, sourceLanguage, targetLanguage)
      } else {
        translatedData[key] = value
      }
    }
    
    return translatedData
  }
  
  /**
   * 调用翻译API (示例)
   */
  private async callTranslationAPI(text: string, sourceLang: string, targetLang: string): Promise<string> {
    // 这里应该调用实际的翻译API
    // 例如: OpenAI GPT-4, Google Translate, Azure Translator 等
    
    // 简化的翻译逻辑 - 实际应用中需要真实的API调用
    const translations: Record<string, Record<string, Record<string, string>>> = {
      'zh': {
        'en': {
          '姓名': 'Name',
          '证号': 'License Number',
          '出生日期': 'Date of Birth',
          '住址': 'Address',
          '准驾车型': 'License Class',
          '初次领证日期': 'Issue Date',
          '有效期限': 'Valid Until',
          '签发机关': 'Issuing Authority',
          '国籍': 'Nationality',
          '中国': 'China',
          '小型汽车': 'Small Vehicle',
          'C1': 'C1'
        }
      }
    }
    
    if (translations[sourceLang]?.[targetLang]?.[text]) {
      return translations[sourceLang][targetLang][text]
    }
    
    return text
  }
  
  /**
   * 生成CSS样式
   */
  private generateCSS(template: UniversalDriverLicenseTemplate, data: Record<string, string>): string {
    const { size, styles } = template
    
    return `
/* 驾照翻译模板 CSS - ${template.name} */
.driver-license-translation {
  width: ${size.width}mm;
  height: ${size.height}mm;
  background-color: ${styles.backgroundColor};
  border: ${styles.borderWidth || 1}px solid ${styles.borderColor || '#000'};
  font-family: ${styles.fontFamily};
  position: relative;
  page-break-inside: avoid;
  margin: 10mm;
  box-sizing: border-box;
}

/* 水印 */
.driver-license-translation::before {
  content: "${styles.watermark?.text || ''}";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(${styles.watermark?.rotation || 0}deg);
  font-size: ${styles.watermark?.fontSize || 24}px;
  opacity: ${styles.watermark?.opacity || 0.1};
  color: ${styles.secondaryColor};
  font-weight: bold;
  z-index: 1;
  pointer-events: none;
}

/* 正面 */
.front-side {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 2;
}

/* 标题 */
.title {
  position: absolute;
  left: ${template.frontLayout.title.position.x}mm;
  top: ${template.frontLayout.title.position.y}mm;
  font-size: ${template.frontLayout.title.fontSize}px;
  font-weight: ${template.frontLayout.title.fontWeight};
  color: ${styles.primaryColor};
  text-align: ${template.frontLayout.title.align};
  width: calc(100% - ${template.frontLayout.title.position.x * 2}mm);
}

/* 副标题 */
.subtitle {
  position: absolute;
  left: ${template.frontLayout.subtitle?.position.x || 0}mm;
  top: ${template.frontLayout.subtitle?.position.y || 0}mm;
  font-size: ${template.frontLayout.subtitle?.fontSize || 10}px;
  color: ${styles.secondaryColor};
  text-align: ${template.frontLayout.subtitle?.align || 'center'};
  width: calc(100% - ${(template.frontLayout.subtitle?.position.x || 0) * 2}mm);
}

/* 照片区域 */
.photo-area {
  position: absolute;
  left: ${template.frontLayout.photoArea.position.x}mm;
  top: ${template.frontLayout.photoArea.position.y}mm;
  width: ${template.frontLayout.photoArea.size.width}mm;
  height: ${template.frontLayout.photoArea.size.height}mm;
  border: 1px solid ${styles.secondaryColor};
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
  font-size: 8px;
  color: ${styles.secondaryColor};
}

/* 字段样式 */
${Object.entries(template.frontLayout.fields).map(([fieldKey, field]) => `
.field-${fieldKey} {
  position: absolute;
}

.field-${fieldKey} .label {
  position: absolute;
  left: ${field.label.x}mm;
  top: ${field.label.y}mm;
  font-size: ${field.label.fontSize}px;
  color: ${styles.secondaryColor};
  font-weight: bold;
}

.field-${fieldKey} .value {
  position: absolute;
  left: ${field.value.x}mm;
  top: ${field.value.y}mm;
  font-size: ${field.value.fontSize}px;
  color: ${styles.primaryColor};
  ${field.value.maxWidth ? `max-width: ${field.value.maxWidth}mm;` : ''}
  word-wrap: break-word;
}
`).join('')}

/* 二维码区域 */
.barcode-area {
  position: absolute;
  left: ${template.frontLayout.barcodeArea?.position.x || 0}mm;
  top: ${template.frontLayout.barcodeArea?.position.y || 0}mm;
  width: ${template.frontLayout.barcodeArea?.size.width || 0}mm;
  height: ${template.frontLayout.barcodeArea?.size.height || 0}mm;
  border: 1px solid ${styles.secondaryColor};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 6px;
  color: ${styles.secondaryColor};
}

/* 页脚 */
.footer {
  position: absolute;
  left: ${template.frontLayout.footer?.position.x || 0}mm;
  top: ${template.frontLayout.footer?.position.y || 0}mm;
  font-size: ${template.frontLayout.footer?.fontSize || 6}px;
  color: ${styles.secondaryColor};
  text-align: center;
  width: calc(100% - ${(template.frontLayout.footer?.position.x || 0) * 2}mm);
}

/* 背面 */
.back-side {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 2;
  page-break-before: always;
}

.back-title {
  position: absolute;
  left: ${template.backLayout.title.position.x}mm;
  top: ${template.backLayout.title.position.y}mm;
  font-size: ${template.backLayout.title.fontSize}px;
  font-weight: bold;
  color: ${styles.primaryColor};
  text-align: ${template.backLayout.title.align};
  width: calc(100% - ${template.backLayout.title.position.x * 2}mm);
}

.categories-area {
  position: absolute;
  left: ${template.backLayout.categoriesArea.position.x}mm;
  top: ${template.backLayout.categoriesArea.position.y}mm;
  width: ${template.backLayout.categoriesArea.size.width}mm;
  height: ${template.backLayout.categoriesArea.size.height}mm;
  font-size: ${template.backLayout.categoriesArea.fontSize}px;
  line-height: ${template.backLayout.categoriesArea.lineHeight}mm;
  color: ${styles.primaryColor};
  overflow: hidden;
}

/* 打印样式 */
@media print {
  .driver-license-translation {
    margin: 0;
    box-shadow: none;
  }
  
  .front-side, .back-side {
    page-break-inside: avoid;
  }
}

/* 响应式设计 */
@media screen and (max-width: 768px) {
  .driver-license-translation {
    transform: scale(0.8);
    transform-origin: top left;
  }
}
`
  }
  
  /**
   * 生成HTML结构
   */
  private generateHTML(template: UniversalDriverLicenseTemplate, data: Record<string, string>): string {
    const fieldLabels = this.getFieldLabels(template.templateId)
    
    return `
<div class="driver-license-translation">
  <!-- 正面 -->
  <div class="front-side">
    <div class="title">${template.frontLayout.title.text}</div>
    ${template.frontLayout.subtitle ? `<div class="subtitle">${template.frontLayout.subtitle.text}</div>` : ''}
    
    <div class="photo-area">${template.frontLayout.photoArea.placeholder}</div>
    
    ${Object.entries(template.frontLayout.fields).map(([fieldKey, field]) => `
    <div class="field-${fieldKey}">
      <div class="label">${fieldLabels[fieldKey] || fieldKey}${field.separator || ''}</div>
      <div class="value">${data[fieldKey] || ''}</div>
    </div>
    `).join('')}
    
    ${template.frontLayout.barcodeArea ? `
    <div class="barcode-area">[${template.frontLayout.barcodeArea.type.toUpperCase()}]</div>
    ` : ''}
    
    ${template.frontLayout.footer ? `
    <div class="footer">${template.frontLayout.footer.text}</div>
    ` : ''}
  </div>
  
  <!-- 背面 -->
  <div class="back-side">
    <div class="back-title">${template.backLayout.title.text}</div>
    
    <div class="categories-area">
      ${this.generateCategoryDescriptions(template.templateId)}
    </div>
    
    ${template.backLayout.barcodeArea ? `
    <div class="back-barcode-area">[BARCODE]</div>
    ` : ''}
  </div>
</div>
`
  }
  
  /**
   * 获取字段标签
   */
  private getFieldLabels(templateId: string): Record<string, string> {
    const labels: Record<string, Record<string, string>> = {
      'international_standard': {
        'name': 'Name',
        'licenseNumber': 'License No.',
        'dateOfBirth': 'Date of Birth',
        'address': 'Address',
        'licenseClass': 'Class',
        'issueDate': 'Issue Date',
        'expiryDate': 'Expiry Date',
        'issuingAuthority': 'Authority'
      },
      'chinese_standard': {
        'name': '姓名',
        'licenseNumber': '证号',
        'dateOfBirth': '出生日期',
        'nationality': '国籍',
        'address': '住址',
        'licenseClass': '准驾车型',
        'issueDate': '初次领证日期',
        'expiryDate': '有效期限',
        'issuingAuthority': '签发机关'
      },
      'eu_standard': {
        'surname': 'Surname',
        'givenNames': 'Given Names',
        'dateOfBirth': 'Date of Birth',
        'placeOfBirth': 'Place of Birth',
        'issueDate': 'Issue Date',
        'expiryDate': 'Expiry Date',
        'licenseNumber': 'License No.',
        'issuingAuthority': 'Authority'
      }
    }
    
    return labels[templateId] || {}
  }
  
  /**
   * 生成类别说明
   */
  private generateCategoryDescriptions(templateId: string): string {
    const descriptions: Record<string, string> = {
      'international_standard': `
        A: Commercial truck with trailer<br>
        B: Large truck or bus<br>
        C: Regular vehicle<br>
        D: Operator license<br>
        M: Motorcycle
      `,
      'chinese_standard': `
        A1: 大型客车 - Large Passenger Vehicle<br>
        A2: 牵引车 - Tractor<br>
        A3: 城市公交车 - City Bus<br>
        B1: 中型客车 - Medium Passenger Vehicle<br>
        B2: 大型货车 - Large Truck<br>
        C1: 小型汽车 - Small Car<br>
        C2: 小型自动挡汽车 - Small Automatic Car<br>
        D: 普通三轮摩托车 - Three-wheel Motorcycle<br>
        E: 普通二轮摩托车 - Two-wheel Motorcycle<br>
        F: 轻便摩托车 - Light Motorcycle
      `,
      'eu_standard': `
        AM: Moped<br>
        A1: Light motorcycle (up to 125cc)<br>
        A2: Medium motorcycle (up to 35kW)<br>
        A: Heavy motorcycle<br>
        B: Car<br>
        C1: Medium truck (3.5-7.5t)<br>
        C: Heavy truck (over 7.5t)<br>
        D1: Minibus (9-16 seats)<br>
        D: Bus (over 16 seats)
      `
    }
    
    return descriptions[templateId] || ''
  }
}

export const driverLicenseTranslationService = new DriverLicenseTranslationService()