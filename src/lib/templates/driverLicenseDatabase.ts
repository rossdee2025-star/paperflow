export interface DriverLicenseTemplate {
  id: string
  country: string
  countryCode: string
  name: string
  nameLocal: string
  language: string
  regions?: string[] // For countries with state/province variations
  
  // Visual characteristics
  format: {
    size: 'standard' | 'compact' | 'large'
    orientation: 'landscape' | 'portrait'
    cardType: 'plastic' | 'paper' | 'digital'
    color: string
    hasPhoto: boolean
    hasHologram: boolean
    hasChip: boolean
  }

  // Field mapping for translation
  fields: {
    [key: string]: {
      label: string
      labelLocal: string
      required: boolean
      type: 'text' | 'date' | 'code' | 'number'
      position?: { x: number, y: number } // For layout
    }
  }

  // Keywords for detection
  keywords: string[]
  
  // License classes/categories
  licenseClasses: {
    [key: string]: {
      local: string
      international: string
      description: string
    }
  }

  // Validation patterns
  validation: {
    licenseNumber?: RegExp
    dateFormat?: string
    requiredFields: string[]
  }

  // Sample data for demo
  sampleData: {
    [key: string]: string | undefined
  }
}

export const driverLicenseDatabase: DriverLicenseTemplate[] = [
  {
    id: 'china_mainland',
    country: 'China (Mainland)',
    countryCode: 'CN',
    name: 'Chinese Driver License',
    nameLocal: '中华人民共和国机动车驾驶证',
    language: 'zh-CN',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'pink',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      name: {
        label: 'Name',
        labelLocal: '姓名',
        required: true,
        type: 'text'
      },
      gender: {
        label: 'Gender',
        labelLocal: '性别',
        required: true,
        type: 'text'
      },
      nationality: {
        label: 'Nationality',
        labelLocal: '国籍',
        required: true,
        type: 'text'
      },
      address: {
        label: 'Address',
        labelLocal: '住址',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: '出生日期',
        required: true,
        type: 'date'
      },
      issueDate: {
        label: 'Date of First Issue',
        labelLocal: '初次领证日期',
        required: true,
        type: 'date'
      },
      licenseClass: {
        label: 'License Class',
        labelLocal: '准驾车型',
        required: true,
        type: 'code'
      },
      validUntil: {
        label: 'Valid Until',
        labelLocal: '有效期限',
        required: true,
        type: 'date'
      },
      licenseNumber: {
        label: 'License Number',
        labelLocal: '证号',
        required: true,
        type: 'number'
      },
      issueAuthority: {
        label: 'Issuing Authority',
        labelLocal: '签发机关',
        required: false,
        type: 'text'
      }
    },
    keywords: ['机动车驾驶证', '驾驶证', '准驾车型', '有效期限', '中华人民共和国'],
    licenseClasses: {
      'A1': { local: 'A1', international: 'A1', description: 'Large bus' },
      'A2': { local: 'A2', international: 'A2', description: 'Heavy truck' },
      'A3': { local: 'A3', international: 'A3', description: 'City bus' },
      'B1': { local: 'B1', international: 'B1', description: 'Medium bus' },
      'B2': { local: 'B2', international: 'B2', description: 'Large truck' },
      'C1': { local: 'C1', international: 'C1', description: 'Small car' },
      'C2': { local: 'C2', international: 'C2', description: 'Small automatic car' },
      'C3': { local: 'C3', international: 'C3', description: 'Low-speed truck' },
      'C4': { local: 'C4', international: 'C4', description: 'Three-wheeled car' },
      'C5': { local: 'C5', international: 'C5', description: 'Disabled-specific car' },
      'D': { local: 'D', international: 'D', description: 'Ordinary three-wheeled motorcycle' },
      'E': { local: 'E', international: 'E', description: 'Ordinary two-wheeled motorcycle' },
      'F': { local: 'F', international: 'F', description: 'Moped' },
      'M': { local: 'M', international: 'M', description: 'Wheeled self-propelled mechanical vehicle' },
      'N': { local: 'N', international: 'N', description: 'Trolleybus' },
      'P': { local: 'P', international: 'P', description: 'Tram' }
    },
    validation: {
      dateFormat: 'YYYY年MM月DD日',
      requiredFields: ['name', 'birthDate', 'licenseClass', 'licenseNumber']
    },
    sampleData: {
      name: '张三',
      gender: '男',
      nationality: '中国',
      address: '北京市朝阳区某某街道123号',
      birthDate: '1990年01月01日',
      issueDate: '2015年03月15日',
      licenseClass: 'C1',
      validUntil: '2025年03月15日',
      licenseNumber: '110101199001011234',
      issueAuthority: '北京市公安局交通管理局',
      sampleImageUrl: undefined,
      sampleImageDescription: 'Standard Chinese driver\'s license format - PRC C1D license issued 2019'
    }
  },
  {
    id: 'usa_standard',
    country: 'United States',
    countryCode: 'US',
    name: 'US Driver License',
    nameLocal: 'Driver License',
    language: 'en-US',
    regions: ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'],
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'varies',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      licenseNumber: {
        label: 'License Number',
        labelLocal: 'DL',
        required: true,
        type: 'text'
      },
      name: {
        label: 'Full Name',
        labelLocal: 'Name',
        required: true,
        type: 'text'
      },
      address: {
        label: 'Address',
        labelLocal: 'Address',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: 'DOB',
        required: true,
        type: 'date'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: 'ISS',
        required: true,
        type: 'date'
      },
      expirationDate: {
        label: 'Expiration Date',
        labelLocal: 'EXP',
        required: true,
        type: 'date'
      },
      licenseClass: {
        label: 'License Class',
        labelLocal: 'Class',
        required: true,
        type: 'code'
      },
      restrictions: {
        label: 'Restrictions',
        labelLocal: 'REST',
        required: false,
        type: 'text'
      },
      endorsements: {
        label: 'Endorsements',
        labelLocal: 'END',
        required: false,
        type: 'text'
      }
    },
    keywords: ['DRIVER LICENSE', 'DL', 'Class', 'DOB', 'EXP', 'ISS'],
    licenseClasses: {
      'A': { local: 'A', international: 'A', description: 'Commercial - Combination vehicles' },
      'B': { local: 'B', international: 'B', description: 'Commercial - Large trucks' },
      'C': { local: 'C', international: 'C', description: 'Regular/Standard license' },
      'D': { local: 'D', international: 'D', description: 'Chauffeur/Commercial' },
      'M': { local: 'M', international: 'A1', description: 'Motorcycle' }
    },
    validation: {
      dateFormat: 'MM/DD/YYYY',
      requiredFields: ['licenseNumber', 'name', 'birthDate', 'licenseClass']
    },
    sampleData: {
      licenseNumber: 'D123456789',
      name: 'JOHN SMITH',
      address: '123 MAIN ST, ANYTOWN, NY 12345',
      birthDate: '01/15/1985',
      issueDate: '03/20/2020',
      expirationDate: '01/15/2025',
      licenseClass: 'C',
      restrictions: 'NONE',
      endorsements: 'NONE',
      sampleImageUrl: undefined,
      sampleImageDescription: 'Florida driver license sample showing standard US format'
    }
  },
  {
    id: 'uk_standard',
    country: 'United Kingdom',
    countryCode: 'UK',
    name: 'UK Driving Licence',
    nameLocal: 'Driving Licence',
    language: 'en-GB',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'pink',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      licenceNumber: {
        label: 'Licence Number',
        labelLocal: '5',
        required: true,
        type: 'text'
      },
      surname: {
        label: 'Surname',
        labelLocal: '1',
        required: true,
        type: 'text'
      },
      givenNames: {
        label: 'Given Names',
        labelLocal: '2',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: '3',
        required: true,
        type: 'date'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: '4a',
        required: true,
        type: 'date'
      },
      expiryDate: {
        label: 'Expiry Date',
        labelLocal: '4b',
        required: true,
        type: 'date'
      },
      issuingAuthority: {
        label: 'Issuing Authority',
        labelLocal: '4c',
        required: true,
        type: 'text'
      },
      placeOfBirth: {
        label: 'Place of Birth',
        labelLocal: '7',
        required: false,
        type: 'text'
      },
      address: {
        label: 'Address',
        labelLocal: '8',
        required: true,
        type: 'text'
      },
      categories: {
        label: 'Categories',
        labelLocal: '9',
        required: true,
        type: 'text'
      }
    },
    keywords: ['DRIVING LICENCE', 'DVLA', 'Valid to', 'Categories'],
    licenseClasses: {
      'A': { local: 'A', international: 'A', description: 'Motorcycles' },
      'A1': { local: 'A1', international: 'A1', description: 'Light motorcycles' },
      'A2': { local: 'A2', international: 'A2', description: 'Medium motorcycles' },
      'B': { local: 'B', international: 'B', description: 'Cars' },
      'B1': { local: 'B1', international: 'B1', description: 'Light vehicles' },
      'BE': { local: 'BE', international: 'BE', description: 'Car with trailer' },
      'C': { local: 'C', international: 'C', description: 'Medium lorries' },
      'C1': { local: 'C1', international: 'C1', description: 'Small lorries' },
      'CE': { local: 'CE', international: 'CE', description: 'Large lorries with trailer' },
      'D': { local: 'D', international: 'D', description: 'Buses' },
      'D1': { local: 'D1', international: 'D1', description: 'Small buses' }
    },
    validation: {
      licenseNumber: /^[A-Z]{1,5}[0-9]{6}[A-Z]{2}[0-9]{3}$/,
      dateFormat: 'DD.MM.YY',
      requiredFields: ['licenceNumber', 'surname', 'givenNames', 'birthDate']
    },
    sampleData: {
      licenceNumber: 'SMITH751020AB9XY',
      surname: 'SMITH',
      givenNames: 'JOHN WILLIAM',
      birthDate: '20.10.75',
      issueDate: '15.03.20',
      expiryDate: '20.10.25',
      issuingAuthority: 'DVLA',
      placeOfBirth: 'LONDON',
      address: '123 HIGH STREET, LONDON SW1A 1AA',
      categories: 'A, B',
      sampleImageUrl: undefined,
      sampleImageDescription: 'UK driving licence issued after December 2021 showing standard format'
    }
  },
  {
    id: 'japan_standard',
    country: 'Japan',
    countryCode: 'JP',
    name: 'Japanese Driver License',
    nameLocal: '運転免許証',
    language: 'ja-JP',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'green',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true
    },
    fields: {
      licenseNumber: {
        label: 'License Number',
        labelLocal: '免許証の番号',
        required: true,
        type: 'number'
      },
      name: {
        label: 'Name',
        labelLocal: '氏名',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: '生年月日',
        required: true,
        type: 'date'
      },
      address: {
        label: 'Address',
        labelLocal: '住所',
        required: true,
        type: 'text'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: '交付年月日',
        required: true,
        type: 'date'
      },
      expiryDate: {
        label: 'Expiry Date',
        labelLocal: '有効期限',
        required: true,
        type: 'date'
      },
      licenseClass: {
        label: 'License Class',
        labelLocal: '種類',
        required: true,
        type: 'text'
      },
      conditions: {
        label: 'Conditions',
        labelLocal: '条件等',
        required: false,
        type: 'text'
      },
      issuingAuthority: {
        label: 'Issuing Authority',
        labelLocal: '公安委員会',
        required: true,
        type: 'text'
      }
    },
    keywords: ['運転免許証', '公安委員会', '有効期限', '種類', '条件等'],
    licenseClasses: {
      '大型': { local: '大型', international: 'Large', description: 'Large vehicle' },
      '中型': { local: '中型', international: 'Medium', description: 'Medium vehicle' },
      '準中型': { local: '準中型', international: 'Semi-medium', description: 'Semi-medium vehicle' },
      '普通': { local: '普通', international: 'Regular', description: 'Regular vehicle' },
      '大型特殊': { local: '大型特殊', international: 'Large special', description: 'Large special vehicle' },
      '大型自動二輪': { local: '大型自動二輪', international: 'Large motorcycle', description: 'Large motorcycle' },
      '普通自動二輪': { local: '普通自動二輪', international: 'Regular motorcycle', description: 'Regular motorcycle' },
      '小型特殊': { local: '小型特殊', international: 'Small special', description: 'Small special vehicle' },
      '原付': { local: '原付', international: 'Moped', description: 'Moped' }
    },
    validation: {
      dateFormat: '平成NN年MM月DD日',
      requiredFields: ['licenseNumber', 'name', 'birthDate', 'licenseClass']
    },
    sampleData: {
      licenseNumber: '第123456789号',
      name: '山田太郎',
      birthDate: '平成2年4月15日',
      address: '東京都渋谷区神宮前1-2-3',
      issueDate: '平成27年3月20日',
      expiryDate: '令和7年4月15日',
      licenseClass: '普通',
      conditions: 'なし',
      issuingAuthority: '東京都公安委員会',
      sampleImageUrl: undefined,
      sampleImageDescription: 'Japanese driver license front side showing standard format and layout'
    }
  },
  {
    id: 'germany_standard',
    country: 'Germany',
    countryCode: 'DE',
    name: 'German Driving License',
    nameLocal: 'Führerschein',
    language: 'de-DE',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'pink',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      surname: {
        label: 'Surname',
        labelLocal: '1. Name',
        required: true,
        type: 'text'
      },
      givenNames: {
        label: 'Given Names',
        labelLocal: '2. Vorname(n)',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: '3. Geburtsdatum',
        required: true,
        type: 'date'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: '4a. Ausstellungsdatum',
        required: true,
        type: 'date'
      },
      expiryDate: {
        label: 'Expiry Date',
        labelLocal: '4b. Ablaufdatum',
        required: true,
        type: 'date'
      },
      licenseNumber: {
        label: 'License Number',
        labelLocal: '5. Führerscheinnummer',
        required: true,
        type: 'text'
      },
      issuingAuthority: {
        label: 'Issuing Authority',
        labelLocal: '4c. Ausstellende Behörde',
        required: true,
        type: 'text'
      },
      placeOfBirth: {
        label: 'Place of Birth',
        labelLocal: '7. Geburtsort',
        required: false,
        type: 'text'
      },
      address: {
        label: 'Address',
        labelLocal: '8. Wohnsitz',
        required: false,
        type: 'text'
      },
      categories: {
        label: 'Categories',
        labelLocal: '9. Klassen',
        required: true,
        type: 'text'
      }
    },
    keywords: ['Führerschein', 'Klassen', 'Ausstellungsdatum', 'Ablaufdatum', 'Bundesrepublik Deutschland'],
    licenseClasses: {
      'A': { local: 'A', international: 'A', description: 'Motorcycles' },
      'A1': { local: 'A1', international: 'A1', description: 'Light motorcycles' },
      'A2': { local: 'A2', international: 'A2', description: 'Medium motorcycles' },
      'B': { local: 'B', international: 'B', description: 'Cars' },
      'BE': { local: 'BE', international: 'BE', description: 'Car with trailer' },
      'C': { local: 'C', international: 'C', description: 'Trucks' },
      'C1': { local: 'C1', international: 'C1', description: 'Small trucks' },
      'CE': { local: 'CE', international: 'CE', description: 'Large trucks with trailer' },
      'D': { local: 'D', international: 'D', description: 'Buses' },
      'D1': { local: 'D1', international: 'D1', description: 'Small buses' }
    },
    validation: {
      dateFormat: 'DD.MM.YYYY',
      requiredFields: ['surname', 'givenNames', 'birthDate', 'licenseNumber']
    },
    sampleData: {
      surname: 'MÜLLER',
      givenNames: 'HANS WERNER',
      birthDate: '15.04.1985',
      issueDate: '20.03.2020',
      expiryDate: '15.04.2035',
      licenseNumber: 'D123456789',
      issuingAuthority: 'Stadt München',
      placeOfBirth: 'München',
      address: 'Musterstraße 123, 80331 München',
      categories: 'B, BE',
      sampleImageUrl: undefined,
      sampleImageDescription: 'German driving licence 2013 format showing EU standard layout'
    }
  },
  {
    id: 'indonesia_standard',
    country: 'Indonesia',
    countryCode: 'ID',
    name: 'Indonesian Driving License',
    nameLocal: 'Surat Izin Mengemudi (SIM)',
    language: 'id-ID',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'blue',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      licenseNumber: {
        label: 'License Number',
        labelLocal: 'No. SIM',
        required: true,
        type: 'text'
      },
      name: {
        label: 'Name',
        labelLocal: 'Nama',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: 'Tanggal Lahir',
        required: true,
        type: 'date'
      },
      address: {
        label: 'Address',
        labelLocal: 'Alamat',
        required: true,
        type: 'text'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: 'Tanggal Terbit',
        required: true,
        type: 'date'
      },
      expiryDate: {
        label: 'Expiry Date',
        labelLocal: 'Berlaku Sampai',
        required: true,
        type: 'date'
      },
      licenseClass: {
        label: 'License Class',
        labelLocal: 'Golongan',
        required: true,
        type: 'text'
      }
    },
    keywords: ['SIM', 'Surat Izin Mengemudi', 'Golongan', 'Berlaku Sampai'],
    licenseClasses: {
      'A': { local: 'A', international: 'A', description: 'Motorcycle above 250cc' },
      'B I': { local: 'B I', international: 'B1', description: 'Car up to 3500kg' },
      'B II': { local: 'B II', international: 'B2', description: 'Car with trailer' },
      'C': { local: 'C', international: 'C', description: 'Truck' }
    },
    validation: {
      dateFormat: 'DD-MM-YYYY',
      requiredFields: ['licenseNumber', 'name', 'birthDate', 'licenseClass']
    },
    sampleData: {
      licenseNumber: '1234567890123456',
      name: 'BUDI SANTOSO',
      birthDate: '01-01-1985',
      address: 'JL. MERDEKA NO. 123, JAKARTA',
      issueDate: '15-03-2020',
      expiryDate: '01-01-2025',
      licenseClass: 'B I',
      sampleImageUrl: undefined,
      sampleImageDescription: 'Indonesian SIM (Surat Izin Mengemudi) showing standard format'
    }
  },
  {
    id: 'norway_standard',
    country: 'Norway',
    countryCode: 'NO',
    name: 'Norwegian Driving License',
    nameLocal: 'Førerkort',
    language: 'no-NO',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      color: 'pink',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false
    },
    fields: {
      licenseNumber: {
        label: 'License Number',
        labelLocal: '5. Førerkort nr.',
        required: true,
        type: 'text'
      },
      surname: {
        label: 'Surname',
        labelLocal: '1. Etternavn',
        required: true,
        type: 'text'
      },
      givenNames: {
        label: 'Given Names',
        labelLocal: '2. Fornavn',
        required: true,
        type: 'text'
      },
      birthDate: {
        label: 'Date of Birth',
        labelLocal: '3. Fødselsdato',
        required: true,
        type: 'date'
      },
      issueDate: {
        label: 'Issue Date',
        labelLocal: '4a. Utstedt',
        required: true,
        type: 'date'
      },
      expiryDate: {
        label: 'Expiry Date',
        labelLocal: '4b. Gyldig til',
        required: true,
        type: 'date'
      },
      categories: {
        label: 'Categories',
        labelLocal: '9. Kategorier',
        required: true,
        type: 'text'
      }
    },
    keywords: ['Førerkort', 'Kategorier', 'Gyldig til', 'Norge'],
    licenseClasses: {
      'A': { local: 'A', international: 'A', description: 'Motorcycles' },
      'A1': { local: 'A1', international: 'A1', description: 'Light motorcycles' },
      'A2': { local: 'A2', international: 'A2', description: 'Medium motorcycles' },
      'B': { local: 'B', international: 'B', description: 'Cars' },
      'BE': { local: 'BE', international: 'BE', description: 'Car with trailer' },
      'C': { local: 'C', international: 'C', description: 'Trucks' },
      'D': { local: 'D', international: 'D', description: 'Buses' }
    },
    validation: {
      dateFormat: 'DD.MM.YYYY',
      requiredFields: ['licenseNumber', 'surname', 'givenNames', 'birthDate']
    },
    sampleData: {
      licenseNumber: 'NO12345678',
      surname: 'HANSEN',
      givenNames: 'OLE KRISTIAN',
      birthDate: '15.04.1985',
      issueDate: '20.03.2020',
      expiryDate: '15.04.2035',
      categories: 'B, BE',
      sampleImageUrl: undefined,
      sampleImageDescription: 'Norwegian førerkort (driving license) front side showing standard EU format'
    }
  }
]

// Helper function to detect license by keywords and format
export function detectDriverLicense(text: string, fileName?: string): DriverLicenseTemplate | null {
  const normalizedText = text.toLowerCase()
  let bestMatch: DriverLicenseTemplate | null = null
  let highestScore = 0

  for (const license of driverLicenseDatabase) {
    let score = 0

    // Check keywords
    for (const keyword of license.keywords) {
      if (normalizedText.includes(keyword.toLowerCase())) {
        score += 2
      }
    }

    // Check filename hints
    if (fileName) {
      const normalizedFileName = fileName.toLowerCase()
      if (normalizedFileName.includes(license.countryCode.toLowerCase()) ||
          normalizedFileName.includes(license.country.toLowerCase().split(' ')[0])) {
        score += 1
      }
    }

    // Check field labels
    let fieldMatches = 0
    for (const field of Object.values(license.fields)) {
      if (normalizedText.includes(field.labelLocal.toLowerCase())) {
        fieldMatches++
      }
    }
    score += fieldMatches * 0.5

    if (score > highestScore && score > 2) { // Minimum threshold
      highestScore = score
      bestMatch = license
    }
  }

  return bestMatch
}

// Extract fields from license text
export function extractLicenseFields(text: string, template: DriverLicenseTemplate): Record<string, string> {
  const extractedFields: Record<string, string> = {}
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0)

  for (const [fieldKey, fieldDef] of Object.entries(template.fields)) {
    for (const line of lines) {
      // Try to find field by local label
      if (line.includes(fieldDef.labelLocal)) {
        const parts = line.split(fieldDef.labelLocal)
        if (parts.length > 1) {
          let value = parts[1].replace(/[：:]/g, '').trim()
          // Clean up common separators
          value = value.replace(/^\s*[:\-\s]+/, '').trim()
          if (value && value.length > 0) {
            extractedFields[fieldKey] = value
          }
        }
      }

      // Try alternative patterns for common fields
      if (fieldKey === 'name' && !extractedFields[fieldKey]) {
        const namePatterns = [/姓名[：:]?\s*(.+)/, /Name[：:]?\s*(.+)/, /氏名[：:]?\s*(.+)/]
        for (const pattern of namePatterns) {
          const match = line.match(pattern)
          if (match && match[1]) {
            extractedFields[fieldKey] = match[1].trim()
            break
          }
        }
      }
    }
  }

  return extractedFields
}