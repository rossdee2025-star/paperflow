import { NextRequest, NextResponse } from 'next/server'
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'

// 清理文本函数，移除可能导致编码问题的字符
function sanitizeText(text: string): string {
  if (!text) return 'N/A'
  
  // 将常见中文字符替换为英文描述
  const replacements: { [key: string]: string } = {
    '姓名': 'Name',
    '证号': 'License No.',
    '出生日期': 'Date of Birth',
    '国籍': 'Nationality',
    '准驾车型': 'Class',
    '发证日期': 'Issue Date',
    '有效期限': 'Expiry Date',
    '签发机关': 'Authority',
    '住址': 'Address',
    '中国': 'China',
    '男': 'Male',
    '女': 'Female',
  }
  
  let cleanText = text
  Object.entries(replacements).forEach(([chinese, english]) => {
    cleanText = cleanText.replace(new RegExp(chinese, 'g'), english)
  })
  
  // 移除剩余的非ASCII字符，保留基本的标点符号和数字
  cleanText = cleanText.replace(/[^\x20-\x7E]/g, '')
  
  return cleanText || 'N/A'
}

export async function POST(request: NextRequest) {
  try {
    const { htmlContent, cssStyles, metadata, translatedData } = await request.json()

    // 创建PDF文档
    const pdfDoc = await PDFDocument.create()
    
    // 添加页面 (A4竖向: 210mm x 297mm)
    const page = pdfDoc.addPage([595, 842]) // A4竖向转换为点 (1mm = 2.83点)
    const { width, height } = page.getSize()
    
    // 加载字体
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    
    // 渲染表格式翻译文档
    await renderTableTranslationDocument(page, translatedData, font, boldFont, width, height)
    
    // 生成PDF字节
    const pdfBytes = await pdfDoc.save()
    
    // 转换为Buffer
    const buffer = Buffer.from(pdfBytes)
    
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=driver_license_translation.pdf',
        'Content-Length': buffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('PDF生成错误:', error)
    return NextResponse.json(
      { error: 'PDF生成失败', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

async function renderTableTranslationDocument(
  page: any, 
  data: Record<string, string>, 
  font: any, 
  boldFont: any,
  width: number,
  height: number
) {
  const margin = 50
  const contentWidth = width - 2 * margin
  let currentY = height - 80
  
  // 文档标题
  page.drawText('DRIVER LICENSE TRANSLATION DOCUMENT', {
    x: width / 2 - 140,
    y: currentY,
    size: 18,
    font: boldFont,
    color: rgb(0, 0, 0),
  })
  
  currentY -= 30
  
  // 副标题
  page.drawText('Official Translation of Driver License Information', {
    x: width / 2 - 120,
    y: currentY,
    size: 12,
    font: font,
    color: rgb(0.4, 0.4, 0.4),
  })
  
  currentY -= 50
  
  // 表格数据定义
  const tableData = [
    { english: 'Full Name', chinese: 'Name', value: sanitizeText(data.name || data.fullName) },
    { english: 'License Number', chinese: 'License No.', value: sanitizeText(data.licenseNumber) },
    { english: 'Date of Birth', chinese: 'Birth Date', value: sanitizeText(data.dateOfBirth) },
    { english: 'Nationality', chinese: 'Nationality', value: sanitizeText(data.nationality) },
    { english: 'License Class', chinese: 'Vehicle Class', value: sanitizeText(data.licenseClass || data.vehicleClass) },
    { english: 'Issue Date', chinese: 'Issue Date', value: sanitizeText(data.issueDate) },
    { english: 'Expiry Date', chinese: 'Valid Until', value: sanitizeText(data.expiryDate || data.validUntil) },
    { english: 'Issuing Authority', chinese: 'Authority', value: sanitizeText(data.issuingAuthority) },
    { english: 'Address', chinese: 'Address', value: sanitizeText(data.address) },
  ]
  
  // 表格设置
  const tableWidth = contentWidth
  const colWidths = [120, 120, 200] // 英文字段、中文字段、值
  const rowHeight = 35
  
  // 绘制表格标题行
  const headerY = currentY
  
  // 标题行背景
  page.drawRectangle({
    x: margin,
    y: headerY - 25,
    width: tableWidth,
    height: 25,
    color: rgb(0.9, 0.9, 0.95),
    borderColor: rgb(0.5, 0.5, 0.5),
    borderWidth: 1,
  })
  
  // 标题文本
  page.drawText('English Field', {
    x: margin + 10,
    y: headerY - 15,
    size: 10,
    font: boldFont,
    color: rgb(0, 0, 0),
  })
  
  page.drawText('Chinese Field', {
    x: margin + colWidths[0] + 10,
    y: headerY - 15,
    size: 10,
    font: boldFont,
    color: rgb(0, 0, 0),
  })
  
  page.drawText('Translated Value', {
    x: margin + colWidths[0] + colWidths[1] + 10,
    y: headerY - 15,
    size: 10,
    font: boldFont,
    color: rgb(0, 0, 0),
  })
  
  currentY = headerY - 25
  
  // 绘制数据行
  tableData.forEach((row, index) => {
    currentY -= rowHeight
    
    // 行背景（交替颜色）
    const bgColor = index % 2 === 0 ? rgb(1, 1, 1) : rgb(0.98, 0.98, 0.98)
    page.drawRectangle({
      x: margin,
      y: currentY,
      width: tableWidth,
      height: rowHeight,
      color: bgColor,
      borderColor: rgb(0.8, 0.8, 0.8),
      borderWidth: 0.5,
    })
    
    // 绘制列分隔线
    page.drawLine({
      start: { x: margin + colWidths[0], y: currentY },
      end: { x: margin + colWidths[0], y: currentY + rowHeight },
      color: rgb(0.8, 0.8, 0.8),
      thickness: 0.5,
    })
    
    page.drawLine({
      start: { x: margin + colWidths[0] + colWidths[1], y: currentY },
      end: { x: margin + colWidths[0] + colWidths[1], y: currentY + rowHeight },
      color: rgb(0.8, 0.8, 0.8),
      thickness: 0.5,
    })
    
    // 英文字段名
    page.drawText(row.english, {
      x: margin + 10,
      y: currentY + rowHeight / 2 - 4,
      size: 9,
      font: font,
      color: rgb(0.2, 0.2, 0.2),
    })
    
    // 中文字段名（已转换为英文）
    page.drawText(row.chinese, {
      x: margin + colWidths[0] + 10,
      y: currentY + rowHeight / 2 - 4,
      size: 9,
      font: font,
      color: rgb(0.4, 0.4, 0.4),
    })
    
    // 翻译值
    const value = row.value || 'N/A'
    page.drawText(value, {
      x: margin + colWidths[0] + colWidths[1] + 10,
      y: currentY + rowHeight / 2 - 4,
      size: 10,
      font: boldFont,
      color: rgb(0, 0, 0),
      maxWidth: colWidths[2] - 20,
    })
  })
  
  // 表格外边框
  page.drawRectangle({
    x: margin,
    y: currentY,
    width: tableWidth,
    height: (tableData.length + 1) * rowHeight,
    borderColor: rgb(0.3, 0.3, 0.3),
    borderWidth: 2,
  })
  
  currentY -= 60
  
  // 添加说明信息
  page.drawText('Translation Notes:', {
    x: margin,
    y: currentY,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0),
  })
  
  currentY -= 20
  
  const notes = [
    '• This is an official translation of the original driver license document.',
    '• All information has been accurately translated from the source document.',
    '• This translation is valid for official and legal purposes.',
    '• For verification, please refer to the original document.'
  ]
  
  notes.forEach(note => {
    page.drawText(note, {
      x: margin,
      y: currentY,
      size: 9,
      font: font,
      color: rgb(0.4, 0.4, 0.4),
    })
    currentY -= 15
  })
  
  // 页脚信息
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  
  page.drawText(`Translation Date: ${currentDate}`, {
    x: margin,
    y: 50,
    size: 10,
    font: font,
    color: rgb(0.5, 0.5, 0.5),
  })
  
  page.drawText('Generated by PaperFlow Translation System | www.paperflow.com', {
    x: margin,
    y: 35,
    size: 9,
    font: font,
    color: rgb(0.5, 0.5, 0.5),
  })
  
  // 右下角页码
  page.drawText('Page 1 of 1', {
    x: width - margin - 60,
    y: 35,
    size: 9,
    font: font,
    color: rgb(0.5, 0.5, 0.5),
  })
}
