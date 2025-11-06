// 驾照翻译数据库 - 用于字段映射和翻译
export interface DriverLicenseField {
  fieldKey: string
  label: string
  type: 'text' | 'date' | 'number' | 'address' | 'code' | 'class'
  required: boolean
  maxLength?: number
  format?: string // 例如: 'YYYY-MM-DD', 'DD/MM/YYYY'
  validation?: RegExp
}

export interface DriverLicenseTranslationTemplate {
  templateId: string
  country: string
  countryCode: string
  name: string
  language: string
  
  // 标准化字段映射 - 将各国不同的字段映射到标准字段
  fieldMapping: {
    // 个人信息
    fullName?: DriverLicenseField
    surname?: DriverLicenseField
    givenNames?: DriverLicenseField
    dateOfBirth?: DriverLicenseField
    placeOfBirth?: DriverLicenseField
    nationality?: DriverLicenseField
    gender?: DriverLicenseField
    address?: DriverLicenseField
    
    // 驾照信息
    licenseNumber?: DriverLicenseField
    licenseClass?: DriverLicenseField
    categories?: DriverLicenseField
    issueDate?: DriverLicenseField
    expiryDate?: DriverLicenseField
    issuingAuthority?: DriverLicenseField
    
    // 限制条件
    restrictions?: DriverLicenseField
    endorsements?: DriverLicenseField
    conditions?: DriverLicenseField
    
    // 物理特征
    height?: DriverLicenseField
    weight?: DriverLicenseField
    eyeColor?: DriverLicenseField
    bloodType?: DriverLicenseField
    
    // 其他信息
    organDonor?: DriverLicenseField
    veteran?: DriverLicenseField
    fileNumber?: DriverLicenseField
    cumulativePoints?: DriverLicenseField
  }
  
  // 类别代码映射
  classMapping: {
    [localClass: string]: {
      standardClass: string
      description: string
      descriptionLocal: string
    }
  }
  
  // 限制代码映射
  restrictionMapping: {
    [localCode: string]: {
      standardCode: string
      description: string
      descriptionLocal: string
    }
  }
}

// 驾照翻译数据库
export const driverLicenseTranslationDatabase: DriverLicenseTranslationTemplate[] = [
  // 中国
  {
    templateId: 'china',
    country: 'China',
    countryCode: 'CN',
    name: 'Chinese Driver License',
    language: 'zh',
    fieldMapping: {
      fullName: {
        fieldKey: 'name',
        label: '姓名',
        type: 'text',
        required: true,
        maxLength: 50
      },
      dateOfBirth: {
        fieldKey: 'dateOfBirth',
        label: '出生日期',
        type: 'date',
        required: true,
        format: 'YYYY年MM月DD日'
      },
      nationality: {
        fieldKey: 'nationality',
        label: '国籍',
        type: 'text',
        required: true
      },
      address: {
        fieldKey: 'address',
        label: '住址',
        type: 'address',
        required: true,
        maxLength: 200
      },
      licenseNumber: {
        fieldKey: 'licenseNumber',
        label: '证号',
        type: 'number',
        required: true,
        validation: /^\d{18}$/
      },
      licenseClass: {
        fieldKey: 'class',
        label: '准驾车型',
        type: 'code',
        required: true
      },
      issueDate: {
        fieldKey: 'issueDate',
        label: '初次领证日期',
        type: 'date',
        required: true,
        format: 'YYYY年MM月DD日'
      },
      expiryDate: {
        fieldKey: 'validPeriod',
        label: '有效期限',
        type: 'date',
        required: true,
        format: 'YYYY年MM月DD日'
      },
      issuingAuthority: {
        fieldKey: 'authority',
        label: '签发机关',
        type: 'text',
        required: true
      },
      fileNumber: {
        fieldKey: 'fileNumber',
        label: '档案编号',
        type: 'number',
        required: false
      },
      cumulativePoints: {
        fieldKey: 'cumulativeDeduction',
        label: '累积记分',
        type: 'number',
        required: false
      }
    },
    classMapping: {
      'A1': { standardClass: 'A1', description: 'Large bus', descriptionLocal: '大型客车' },
      'A2': { standardClass: 'A2', description: 'Tractor-trailer', descriptionLocal: '牵引车' },
      'A3': { standardClass: 'A3', description: 'City bus', descriptionLocal: '城市公交车' },
      'B1': { standardClass: 'B1', description: 'Medium bus', descriptionLocal: '中型客车' },
      'B2': { standardClass: 'B2', description: 'Large truck', descriptionLocal: '大型货车' },
      'C1': { standardClass: 'C1', description: 'Small car', descriptionLocal: '小型汽车' },
      'C2': { standardClass: 'C2', description: 'Small automatic car', descriptionLocal: '小型自动挡汽车' },
      'C3': { standardClass: 'C3', description: 'Low-speed truck', descriptionLocal: '低速载货汽车' },
      'C4': { standardClass: 'C4', description: 'Three-wheeler', descriptionLocal: '三轮汽车' },
      'D': { standardClass: 'D', description: 'Ordinary three-wheeler motorcycle', descriptionLocal: '普通三轮摩托车' },
      'E': { standardClass: 'E', description: 'Ordinary two-wheeler motorcycle', descriptionLocal: '普通二轮摩托车' },
      'F': { standardClass: 'F', description: 'Moped', descriptionLocal: '轻便摩托车' },
      'M': { standardClass: 'M', description: 'Wheeled self-propelled machinery', descriptionLocal: '轮式自行机械车' },
      'N': { standardClass: 'N', description: 'Trolleybus', descriptionLocal: '无轨电车' },
      'P': { standardClass: 'P', description: 'Tram', descriptionLocal: '有轨电车' }
    },
    restrictionMapping: {
      '1': { standardCode: 'VISION', description: 'Must wear corrective lenses', descriptionLocal: '需戴眼镜或隐形眼镜' },
      '2': { standardCode: 'HEARING', description: 'Must wear hearing aid', descriptionLocal: '需佩戴助听设备' },
      '3': { standardCode: 'LIMB', description: 'Physical restriction', descriptionLocal: '肢体限制' }
    }
  },

  // 美国（通用）
  {
    templateId: 'usa_general',
    country: 'United States',
    countryCode: 'US',
    name: 'US Driver License (General)',
    language: 'en',
    fieldMapping: {
      fullName: {
        fieldKey: 'name',
        label: 'Name',
        type: 'text',
        required: true,
        maxLength: 50
      },
      dateOfBirth: {
        fieldKey: 'dateOfBirth',
        label: 'Date of Birth',
        type: 'date',
        required: true,
        format: 'MM/DD/YYYY'
      },
      address: {
        fieldKey: 'address',
        label: 'Address',
        type: 'address',
        required: true,
        maxLength: 200
      },
      licenseNumber: {
        fieldKey: 'licenseNumber',
        label: 'License Number',
        type: 'text',
        required: true
      },
      licenseClass: {
        fieldKey: 'class',
        label: 'Class',
        type: 'code',
        required: true
      },
      issueDate: {
        fieldKey: 'issueDate',
        label: 'Issue Date',
        type: 'date',
        required: true,
        format: 'MM/DD/YYYY'
      },
      expiryDate: {
        fieldKey: 'expiryDate',
        label: 'Expiry Date',
        type: 'date',
        required: true,
        format: 'MM/DD/YYYY'
      },
      restrictions: {
        fieldKey: 'restrictions',
        label: 'Restrictions',
        type: 'text',
        required: false
      },
      endorsements: {
        fieldKey: 'endorsements',
        label: 'Endorsements',
        type: 'text',
        required: false
      },
      height: {
        fieldKey: 'height',
        label: 'Height',
        type: 'text',
        required: true,
        format: "5'-11\""
      },
      weight: {
        fieldKey: 'weight',
        label: 'Weight',
        type: 'text',
        required: true,
        format: '185 lbs'
      },
      eyeColor: {
        fieldKey: 'eyes',
        label: 'Eyes',
        type: 'text',
        required: true
      },
      gender: {
        fieldKey: 'sex',
        label: 'Sex',
        type: 'code',
        required: true
      }
    },
    classMapping: {
      'A': { standardClass: 'A', description: 'Commercial truck with trailer', descriptionLocal: 'Commercial truck with trailer' },
      'B': { standardClass: 'B', description: 'Large truck or bus', descriptionLocal: 'Large truck or bus' },
      'C': { standardClass: 'C', description: 'Regular vehicle', descriptionLocal: 'Regular vehicle' },
      'D': { standardClass: 'D', description: 'Operator license', descriptionLocal: 'Operator license' },
      'M': { standardClass: 'M', description: 'Motorcycle', descriptionLocal: 'Motorcycle' }
    },
    restrictionMapping: {
      'A': { standardCode: 'VISION', description: 'With corrective lenses', descriptionLocal: 'With corrective lenses' },
      'B': { standardCode: 'VISION', description: 'Outside mirror or hearing aid', descriptionLocal: 'Outside mirror or hearing aid' },
      'C': { standardCode: 'MEDICAL', description: 'Mechanical aid', descriptionLocal: 'Mechanical aid' }
    }
  },

  // 德国
  {
    templateId: 'germany',
    country: 'Germany',
    countryCode: 'DE',
    name: 'German Driver License',
    language: 'de',
    fieldMapping: {
      surname: {
        fieldKey: 'surname',
        label: 'Name',
        type: 'text',
        required: true
      },
      givenNames: {
        fieldKey: 'givenNames',
        label: 'Vorname(n)',
        type: 'text',
        required: true
      },
      dateOfBirth: {
        fieldKey: 'dateOfBirth',
        label: 'Geburtsdatum',
        type: 'date',
        required: true,
        format: 'DD.MM.YYYY'
      },
      placeOfBirth: {
        fieldKey: 'placeOfBirth',
        label: 'Geburtsort',
        type: 'text',
        required: true
      },
      licenseNumber: {
        fieldKey: 'licenseNumber',
        label: 'Führerscheinnummer',
        type: 'text',
        required: true
      },
      issueDate: {
        fieldKey: 'issueDate',
        label: 'Ausstellungsdatum',
        type: 'date',
        required: true,
        format: 'DD.MM.YYYY'
      },
      expiryDate: {
        fieldKey: 'expiryDate',
        label: 'Gültig bis',
        type: 'date',
        required: true,
        format: 'DD.MM.YYYY'
      },
      issuingAuthority: {
        fieldKey: 'issuingAuthority',
        label: 'Ausstellende Behörde',
        type: 'text',
        required: true
      },
      categories: {
        fieldKey: 'categories',
        label: 'Klassen',
        type: 'code',
        required: true
      }
    },
    classMapping: {
      'AM': { standardClass: 'AM', description: 'Moped', descriptionLocal: 'Kleinkraftrad' },
      'A1': { standardClass: 'A1', description: 'Light motorcycle', descriptionLocal: 'Leichtkraftrad' },
      'A2': { standardClass: 'A2', description: 'Medium motorcycle', descriptionLocal: 'Mittleres Kraftrad' },
      'A': { standardClass: 'A', description: 'Heavy motorcycle', descriptionLocal: 'Schweres Kraftrad' },
      'B': { standardClass: 'B', description: 'Car', descriptionLocal: 'Kraftwagen' },
      'C1': { standardClass: 'C1', description: 'Medium truck', descriptionLocal: 'Mittlerer LKW' },
      'C': { standardClass: 'C', description: 'Heavy truck', descriptionLocal: 'Schwerer LKW' },
      'D1': { standardClass: 'D1', description: 'Minibus', descriptionLocal: 'Kleinbus' },
      'D': { standardClass: 'D', description: 'Bus', descriptionLocal: 'Omnibus' }
    },
    restrictionMapping: {
      '01': { standardCode: 'VISION', description: 'Sight correction', descriptionLocal: 'Sehhilfe' },
      '02': { standardCode: 'HEARING', description: 'Hearing aid', descriptionLocal: 'Hörhilfe' },
      '03': { standardCode: 'PROSTHESIS', description: 'Prosthesis/orthosis', descriptionLocal: 'Prothese/Orthese' }
    }
  },

  // 日本
  {
    templateId: 'japan',
    country: 'Japan',
    countryCode: 'JP',
    name: 'Japanese Driver License',
    language: 'ja',
    fieldMapping: {
      fullName: {
        fieldKey: 'name',
        label: '氏名',
        type: 'text',
        required: true
      },
      dateOfBirth: {
        fieldKey: 'dateOfBirth',
        label: '生年月日',
        type: 'date',
        required: true,
        format: '平成XX年XX月XX日'
      },
      address: {
        fieldKey: 'address',
        label: '住所',
        type: 'address',
        required: true
      },
      licenseNumber: {
        fieldKey: 'licenseNumber',
        label: '免許証番号',
        type: 'number',
        required: true
      },
      licenseClass: {
        fieldKey: 'class',
        label: '種類',
        type: 'code',
        required: true
      },
      issueDate: {
        fieldKey: 'issueDate',
        label: '交付',
        type: 'date',
        required: true,
        format: '平成XX年XX月XX日'
      },
      expiryDate: {
        fieldKey: 'expiryDate',
        label: '有効期限',
        type: 'date',
        required: true,
        format: '平成XX年XX月XX日'
      },
      conditions: {
        fieldKey: 'conditions',
        label: '条件等',
        type: 'text',
        required: false
      }
    },
    classMapping: {
      '大型': { standardClass: 'A', description: 'Large vehicle', descriptionLocal: '大型自動車' },
      '中型': { standardClass: 'B', description: 'Medium vehicle', descriptionLocal: '中型自動車' },
      '普通': { standardClass: 'C', description: 'Ordinary vehicle', descriptionLocal: '普通自動車' },
      '大特': { standardClass: 'D', description: 'Large special vehicle', descriptionLocal: '大型特殊自動車' },
      '大自二': { standardClass: 'M1', description: 'Large motorcycle', descriptionLocal: '大型自動二輪車' },
      '普自二': { standardClass: 'M2', description: 'Ordinary motorcycle', descriptionLocal: '普通自動二輪車' },
      '小特': { standardClass: 'S', description: 'Small special vehicle', descriptionLocal: '小型特殊自動車' },
      '原付': { standardClass: 'M', description: 'Moped', descriptionLocal: '原動機付自転車' }
    },
    restrictionMapping: {
      '眼鏡等': { standardCode: 'VISION', description: 'Glasses required', descriptionLocal: 'めがね等' },
      '補聴器': { standardCode: 'HEARING', description: 'Hearing aid required', descriptionLocal: '補聴器' },
      '義手': { standardCode: 'PROSTHESIS', description: 'Prosthetic hand', descriptionLocal: '義手' }
    }
  }
]

export default driverLicenseTranslationDatabase