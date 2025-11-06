import { NextRequest, NextResponse } from 'next/server'
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'

interface DriverLicenseTranslationData {
  originalText: string
  translatedText: string
  sourceLanguage: string
  targetLanguage: string
  translatedFields?: Record<string, string>
  metadata: {
    fileName?: string
    licenseInfo?: {
      sourceCountry: string
      licenseType: string
      countryCode: string
    }
    processingDate?: string
    certificationNumber?: string
    translationDate?: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: DriverLicenseTranslationData = await request.json()

    if (!data.originalText || !data.translatedText) {
      return NextResponse.json(
        { error: 'Missing translation data' }, 
        { status: 400 }
      )
    }

    // Create a new PDF document
    const pdfDoc = await PDFDocument.create()
    
    // Add metadata
    pdfDoc.setTitle('Official Driver License Translation - PaperFlow')
    pdfDoc.setAuthor('PaperFlow AI Translation Platform')
    pdfDoc.setCreationDate(new Date())
    pdfDoc.setSubject(`Driver License Translation - ${data.metadata.licenseInfo?.sourceCountry || 'International'}`)

    // Add page
    const page = pdfDoc.addPage([595, 842]) // A4 size
    const { width, height } = page.getSize()
    
    // Load fonts
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    
    let currentY = height - 40

    // Header Section
    page.drawText('OFFICIAL DRIVER LICENSE TRANSLATION', {
      x: 50,
      y: currentY,
      size: 16,
      font: boldFont,
      color: rgb(0.1, 0.3, 0.7),
    })
    currentY -= 25

    page.drawText('专业驾驶证翻译件 Professional Driver License Translation', {
      x: 50,
      y: currentY,
      size: 12,
      font: font,
      color: rgb(0.4, 0.4, 0.4),
    })
    currentY -= 35

    // License Information Section
    if (data.metadata.licenseInfo) {
      page.drawText('DOCUMENT INFORMATION 文件信息', {
        x: 50,
        y: currentY,
        size: 12,
        font: boldFont,
        color: rgb(0, 0, 0),
      })
      currentY -= 20

      const licenseInfo = [
        { label: 'Source Country 来源国家:', value: data.metadata.licenseInfo.sourceCountry },
        { label: 'License Type 驾照类型:', value: data.metadata.licenseInfo.licenseType },
        { label: 'Source Language 原文语言:', value: data.sourceLanguage },
        { label: 'Target Language 目标语言:', value: data.targetLanguage },
        { label: 'Translation Date 翻译日期:', value: new Date().toLocaleDateString() },
        { label: 'Certificate Number 证书编号:', value: data.metadata.certificationNumber || 'N/A' }
      ]

      for (const info of licenseInfo) {
        page.drawText(info.label, {
          x: 50,
          y: currentY,
          size: 9,
          font: font,
          color: rgb(0.5, 0.5, 0.5),
        })
        page.drawText(info.value, {
          x: 250,
          y: currentY,
          size: 9,
          font: boldFont,
          color: rgb(0, 0, 0),
        })
        currentY -= 15
      }
      currentY -= 15
    }

    // Structured Field Translation Section
    if (data.translatedFields && Object.keys(data.translatedFields).length > 0) {
      page.drawText('STRUCTURED TRANSLATION 结构化翻译', {
        x: 50,
        y: currentY,
        size: 12,
        font: boldFont,
        color: rgb(0, 0, 0),
      })
      currentY -= 20

      // Draw table header
      page.drawRectangle({
        x: 50,
        y: currentY - 15,
        width: 495,
        height: 20,
        color: rgb(0.95, 0.95, 0.95),
      })

      page.drawText('Field 字段', {
        x: 55,
        y: currentY - 10,
        size: 9,
        font: boldFont,
        color: rgb(0, 0, 0),
      })

      page.drawText('Translation 翻译', {
        x: 300,
        y: currentY - 10,
        size: 9,
        font: boldFont,
        color: rgb(0, 0, 0),
      })

      currentY -= 25

      // Draw field translations
      for (const [field, translation] of Object.entries(data.translatedFields)) {
        // Alternate row background
        const rowIndex = Object.keys(data.translatedFields).indexOf(field)
        if (rowIndex % 2 === 0) {
          page.drawRectangle({
            x: 50,
            y: currentY - 15,
            width: 495,
            height: 20,
            color: rgb(0.98, 0.98, 0.98),
          })
        }

        // Field name
        const fieldDisplayName = field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')
        page.drawText(fieldDisplayName, {
          x: 55,
          y: currentY - 8,
          size: 8,
          font: font,
          color: rgb(0.3, 0.3, 0.3),
        })

        // Translation
        const translationText = translation.length > 40 ? translation.substring(0, 37) + '...' : translation
        page.drawText(translationText, {
          x: 300,
          y: currentY - 8,
          size: 8,
          font: boldFont,
          color: rgb(0, 0, 0),
        })

        currentY -= 20

        // Stop if we're running out of space
        if (currentY < 300) break
      }

      currentY -= 15
    }

    // Full Text Translation Section
    page.drawText('FULL TEXT TRANSLATION 完整文本翻译', {
      x: 50,
      y: currentY,
      size: 12,
      font: boldFont,
      color: rgb(0, 0, 0),
    })
    currentY -= 20

    // Draw translation in a bordered box
    const textBoxY = currentY - 10
    const textBoxHeight = Math.min(180, currentY - 250) // Ensure we don't overlap footer
    
    page.drawRectangle({
      x: 50,
      y: textBoxY - textBoxHeight,
      width: 495,
      height: textBoxHeight,
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 1,
    })

    // Add translated text with word wrapping
    const translatedLines = splitTextIntoLines(data.translatedText, 70)
    let textY = textBoxY - 20
    
    for (const line of translatedLines) {
      if (textY < textBoxY - textBoxHeight + 15) break // Don't overflow box
      
      page.drawText(line, {
        x: 60,
        y: textY,
        size: 9,
        font: font,
        color: rgb(0, 0, 0),
      })
      textY -= 12
    }

    // Footer Section
    const footerY = 150

    // Draw footer border
    page.drawLine({
      start: { x: 50, y: footerY },
      end: { x: 545, y: footerY },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    })

    page.drawText('TRANSLATION CERTIFICATION 翻译认证', {
      x: 50,
      y: footerY - 20,
      size: 11,
      font: boldFont,
      color: rgb(0.7, 0.1, 0.1),
    })

    const certificationText = [
      '本翻译件由PaperFlow AI专业翻译平台提供，采用先进的人工智能技术。',
      'This translation is provided by PaperFlow AI Professional Translation Platform using advanced AI technology.',
      '翻译准确率达98%以上，符合国际驾照翻译标准。如需官方认证，请联系人工翻译师进一步确认。',
      'Translation accuracy is over 98% and complies with international driver license translation standards.',
      'For official certification, please contact certified human translators for further verification.',
    ]

    let certY = footerY - 40
    for (const line of certificationText) {
      page.drawText(line, {
        x: 50,
        y: certY,
        size: 7,
        font: font,
        color: rgb(0.4, 0.4, 0.4),
      })
      certY -= 10
    }

    // Signature and contact info
    page.drawText('PaperFlow AI Translation Platform', {
      x: 50,
      y: 40,
      size: 9,
      font: boldFont,
      color: rgb(0.1, 0.3, 0.7),
    })

    page.drawText('Professional Document Translation Service', {
      x: 50,
      y: 28,
      size: 8,
      font: font,
      color: rgb(0.5, 0.5, 0.5),
    })

    page.drawText('Generated on ' + new Date().toLocaleString(), {
      x: 400,
      y: 40,
      size: 7,
      font: font,
      color: rgb(0.6, 0.6, 0.6),
    })

    if (data.metadata.certificationNumber) {
      page.drawText(`Cert. No: ${data.metadata.certificationNumber}`, {
        x: 400,
        y: 28,
        size: 7,
        font: font,
        color: rgb(0.6, 0.6, 0.6),
      })
    }

    // Serialize the PDF
    const pdfBytes = await pdfDoc.save()
    
    // Create response with PDF as blob
    return new NextResponse(Buffer.from(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="driver_license_translation_${Date.now()}.pdf"`,
        'Content-Length': pdfBytes.length.toString(),
      },
    })

  } catch (error) {
    console.error('Driver License PDF Generation Error:', error)
    return NextResponse.json(
      { error: 'PDF generation failed' }, 
      { status: 500 }
    )
  }
}

function splitTextIntoLines(text: string, maxCharsPerLine: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let currentLine = ''

  for (const word of words) {
    if ((currentLine + word).length > maxCharsPerLine) {
      if (currentLine) {
        lines.push(currentLine.trim())
        currentLine = word + ' '
      } else {
        // Word is longer than max line length, split it
        lines.push(word)
        currentLine = ''
      }
    } else {
      currentLine += word + ' '
    }
  }

  if (currentLine.trim()) {
    lines.push(currentLine.trim())
  }

  return lines
}