import { NextRequest, NextResponse } from 'next/server'
import { detectDriverLicense, extractLicenseFields } from '@/lib/templates/driverLicenseDatabase'

// Professional Driver License OCR service
// Mock implementation for demo - in production, integrate with cloud OCR services

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type for driver licenses
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload a JPG, PNG, or PDF of your driver license.' },
        { status: 400 }
      )
    }

    // Simulate OCR processing delay
    await new Promise(resolve => setTimeout(resolve, 2500))

    // Enhanced mock OCR with driver license detection
    const fileName = file.name.toLowerCase()
    let mockText = ''
    let detectedCountry = 'unknown'

    if (fileName.includes('china') || fileName.includes('chinese') || fileName.includes('中国') || fileName.includes('驾驶证')) {
      detectedCountry = 'china'
      mockText = `中华人民共和国机动车驾驶证
姓名：张三
性别：男
国籍：中国
住址：北京市朝阳区建国路88号SOHO现代城A座1201室
出生日期：1990年01月15日
初次领证日期：2015年03月20日
准驾车型：C1
有效期限：2025年03月20日
证号：110101199001151234
签发机关：北京市公安局交通管理局`
    } else if (fileName.includes('usa') || fileName.includes('us') || fileName.includes('america') || fileName.includes('california') || fileName.includes('texas') || fileName.includes('florida')) {
      detectedCountry = 'usa'
      mockText = `STATE OF CALIFORNIA
DRIVER LICENSE
DL: D123456789
Name: SMITH, JOHN WILLIAM
Address: 1234 HOLLYWOOD BLVD
         LOS ANGELES, CA 90028
DOB: 01/15/1985
ISS: 03/20/2020
EXP: 01/15/2025
Class: C
REST: CORRECTIVE LENSES
END: NONE
Height: 6-01
Weight: 180
Eyes: BRN
Hair: BRN
Sex: M`
    } else if (fileName.includes('uk') || fileName.includes('britain') || fileName.includes('england') || fileName.includes('scotland') || fileName.includes('wales')) {
      detectedCountry = 'uk'
      mockText = `DRIVING LICENCE
UNITED KINGDOM
1. SMITH
2. JOHN WILLIAM
3. 20.10.85
4a. 15.03.20
4b. 20.10.30
4c. DVLA
5. SMITH851020AB9XY
7. LONDON, ENGLAND
8. 123 BAKER STREET
   LONDON SW1A 1AA
9. A, B, BE
10. 15.03.18
11. 15.03.18`
    } else if (fileName.includes('japan') || fileName.includes('japanese') || fileName.includes('日本') || fileName.includes('免許証')) {
      detectedCountry = 'japan'
      mockText = `運転免許証
公安委員会
免許証の番号：第123456789号
氏名：山田太郎
生年月日：平成2年4月15日
住所：東京都渋谷区神宮前1丁目2番3号
交付年月日：平成27年3月20日
有効期限：令和7年4月15日まで有効
種類：普通
条件等：なし
東京都公安委員会`
    } else if (fileName.includes('germany') || fileName.includes('german') || fileName.includes('deutschland') || fileName.includes('führerschein')) {
      detectedCountry = 'germany'
      mockText = `FÜHRERSCHEIN
BUNDESREPUBLIK DEUTSCHLAND
1. Name: MÜLLER
2. Vorname(n): HANS WERNER
3. Geburtsdatum: 15.04.1985
4a. Ausstellungsdatum: 20.03.2020
4b. Ablaufdatum: 15.04.2035
4c. Ausstellende Behörde: Stadt München
5. Führerscheinnummer: D123456789
7. Geburtsort: München
8. Wohnsitz: Musterstraße 123
             80331 München
9. Klassen: B, BE
10. Beginn der Gültigkeit: 20.03.20
11. Ablauf der Gültigkeit: 15.04.35`
    } else {
      // Generic international driver license
      detectedCountry = 'international'
      mockText = `INTERNATIONAL DRIVER LICENSE
Name: SAMPLE NAME
Date of Birth: 01/01/1990
License Number: INT123456789
License Class: B
Issue Date: 01/01/2020
Expiry Date: 01/01/2025
Address: 123 International Avenue
Issuing Authority: International Motor Authority`
    }

    // Detect license template
    const detectedTemplate = detectDriverLicense(mockText, fileName)
    
    // Extract structured fields
    let extractedFields = {}
    if (detectedTemplate) {
      extractedFields = extractLicenseFields(mockText, detectedTemplate)
    }

    return NextResponse.json({
      success: true,
      text: mockText,
      confidence: 0.96,
      processingTime: 2500,
      detectedCountry,
      detectedTemplate: detectedTemplate ? {
        id: detectedTemplate.id,
        country: detectedTemplate.country,
        countryCode: detectedTemplate.countryCode,
        name: detectedTemplate.name,
        nameLocal: detectedTemplate.nameLocal,
        language: detectedTemplate.language
      } : null,
      extractedFields,
      metadata: {
        fileSize: file.size,
        fileName: file.name,
        mimeType: file.type,
        isDriverLicense: !!detectedTemplate,
        languageDetected: detectedTemplate?.language || 'unknown'
      }
    })

  } catch (error) {
    console.error('Driver license OCR processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process driver license image. Please ensure the image is clear and contains a valid driver license.' },
      { status: 500 }
    )
  }
}