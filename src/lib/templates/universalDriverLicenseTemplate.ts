// 通用驾照翻译模板 - 基于正式格式设计
export interface UniversalDriverLicenseTemplate {
  templateId: string
  name: string
  description: string
  layout: 'horizontal' | 'vertical'
  size: {
    width: number // mm
    height: number // mm
  }
  
  // 正面布局
  frontLayout: {
    title: {
      text: string
      fontSize: number
      fontWeight: 'normal' | 'bold'
      position: { x: number, y: number }
      align: 'left' | 'center' | 'right'
    }
    subtitle?: {
      text: string
      fontSize: number
      position: { x: number, y: number }
      align: 'left' | 'center' | 'right'
    }
    
    // 照片区域 (虽然不包含个人照片，但保留位置)
    photoArea: {
      position: { x: number, y: number }
      size: { width: number, height: number }
      placeholder: string
    }
    
    // 字段区域
    fields: {
      [fieldKey: string]: {
        label: { x: number, y: number, fontSize: number }
        value: { x: number, y: number, fontSize: number, maxWidth?: number }
        separator?: string // 冒号、空格等
      }
    }
    
    // 二维码/条形码区域
    barcodeArea?: {
      position: { x: number, y: number }
      size: { width: number, height: number }
      type: 'qr' | 'barcode'
    }
    
    // 底部信息
    footer?: {
      position: { x: number, y: number }
      fontSize: number
      text: string
    }
  }
  
  // 背面布局
  backLayout: {
    title: {
      text: string
      fontSize: number
      position: { x: number, y: number }
      align: 'left' | 'center' | 'right'
    }
    
    // 类别说明区域
    categoriesArea: {
      position: { x: number, y: number }
      size: { width: number, height: number }
      fontSize: number
      lineHeight: number
    }
    
    // 其他信息
    additionalInfo?: {
      position: { x: number, y: number }
      fontSize: number
    }
    
    // 底部条形码
    barcodeArea?: {
      position: { x: number, y: number }
      size: { width: number, height: number }
      type: 'barcode'
    }
  }
  
  // 样式配置
  styles: {
    backgroundColor: string
    borderColor?: string
    borderWidth?: number
    fontFamily: string
    primaryColor: string
    secondaryColor: string
    accentColor?: string
    watermark?: {
      text: string
      opacity: number
      fontSize: number
      rotation: number
    }
  }
}

// 通用驾照翻译模板库
export const universalDriverLicenseTemplates: UniversalDriverLicenseTemplate[] = [
  // 正式国际标准模板
  {
    templateId: 'international_standard',
    name: 'International Standard Driver License',
    description: '基于国际标准的正式驾照翻译模板，适用于大部分国家',
    layout: 'horizontal',
    size: {
      width: 85.6, // ISO/IEC 7810 ID-1 标准
      height: 53.98
    },
    
    frontLayout: {
      title: {
        text: 'DRIVING LICENSE',
        fontSize: 14,
        fontWeight: 'bold',
        position: { x: 42.8, y: 8 },
        align: 'center'
      },
      subtitle: {
        text: 'Electronic Version',
        fontSize: 10,
        position: { x: 42.8, y: 15 },
        align: 'center'
      },
      
      photoArea: {
        position: { x: 5, y: 20 },
        size: { width: 20, height: 25 },
        placeholder: '[PHOTO]'
      },
      
      fields: {
        name: {
          label: { x: 30, y: 22, fontSize: 8 },
          value: { x: 30, y: 26, fontSize: 10, maxWidth: 50 }
        },
        licenseNumber: {
          label: { x: 30, y: 30, fontSize: 8 },
          value: { x: 30, y: 34, fontSize: 10 }
        },
        dateOfBirth: {
          label: { x: 30, y: 38, fontSize: 8 },
          value: { x: 30, y: 42, fontSize: 10 }
        },
        address: {
          label: { x: 5, y: 48, fontSize: 8 },
          value: { x: 5, y: 52, fontSize: 8, maxWidth: 45 }
        },
        licenseClass: {
          label: { x: 55, y: 22, fontSize: 8 },
          value: { x: 55, y: 26, fontSize: 10 }
        },
        issueDate: {
          label: { x: 55, y: 30, fontSize: 8 },
          value: { x: 55, y: 34, fontSize: 10 }
        },
        expiryDate: {
          label: { x: 55, y: 38, fontSize: 8 },
          value: { x: 55, y: 42, fontSize: 10 }
        },
        issuingAuthority: {
          label: { x: 55, y: 46, fontSize: 8 },
          value: { x: 55, y: 50, fontSize: 8, maxWidth: 25 }
        }
      },
      
      barcodeArea: {
        position: { x: 60, y: 5 },
        size: { width: 20, height: 15 },
        type: 'qr'
      },
      
      footer: {
        position: { x: 42.8, y: 58 },
        fontSize: 6,
        text: 'Official Translation Document'
      }
    },
    
    backLayout: {
      title: {
        text: 'VEHICLE CATEGORIES',
        fontSize: 12,
        position: { x: 42.8, y: 8 },
        align: 'center'
      },
      
      categoriesArea: {
        position: { x: 5, y: 15 },
        size: { width: 75, height: 35 },
        fontSize: 8,
        lineHeight: 3
      },
      
      additionalInfo: {
        position: { x: 5, y: 52 },
        fontSize: 7
      },
      
      barcodeArea: {
        position: { x: 5, y: 58 },
        size: { width: 75, height: 8 },
        type: 'barcode'
      }
    },
    
    styles: {
      backgroundColor: '#FFFFFF',
      borderColor: '#000000',
      borderWidth: 1,
      fontFamily: 'Arial, sans-serif',
      primaryColor: '#000000',
      secondaryColor: '#666666',
      accentColor: '#0066CC',
      watermark: {
        text: 'TRANSLATION',
        opacity: 0.1,
        fontSize: 24,
        rotation: -45
      }
    }
  },
  
  // 中文版本模板
  {
    templateId: 'chinese_standard',
    name: 'Chinese Standard Driver License Translation',
    description: '中文驾照翻译标准模板',
    layout: 'horizontal',
    size: {
      width: 85.6,
      height: 53.98
    },
    
    frontLayout: {
      title: {
        text: '中华人民共和国机动车驾驶证',
        fontSize: 12,
        fontWeight: 'bold',
        position: { x: 42.8, y: 6 },
        align: 'center'
      },
      subtitle: {
        text: '(翻译版本)',
        fontSize: 10,
        position: { x: 42.8, y: 13 },
        align: 'center'
      },
      
      photoArea: {
        position: { x: 5, y: 18 },
        size: { width: 20, height: 25 },
        placeholder: '[照片]'
      },
      
      fields: {
        name: {
          label: { x: 30, y: 20, fontSize: 8 },
          value: { x: 30, y: 24, fontSize: 10, maxWidth: 50 },
          separator: ':'
        },
        licenseNumber: {
          label: { x: 30, y: 28, fontSize: 8 },
          value: { x: 30, y: 32, fontSize: 10 },
          separator: ':'
        },
        nationality: {
          label: { x: 30, y: 36, fontSize: 8 },
          value: { x: 30, y: 40, fontSize: 10 },
          separator: ':'
        },
        address: {
          label: { x: 5, y: 46, fontSize: 8 },
          value: { x: 5, y: 50, fontSize: 8, maxWidth: 45 },
          separator: ':'
        },
        licenseClass: {
          label: { x: 55, y: 20, fontSize: 8 },
          value: { x: 55, y: 24, fontSize: 10 },
          separator: ':'
        },
        issueDate: {
          label: { x: 55, y: 28, fontSize: 8 },
          value: { x: 55, y: 32, fontSize: 10 },
          separator: ':'
        },
        expiryDate: {
          label: { x: 55, y: 36, fontSize: 8 },
          value: { x: 55, y: 40, fontSize: 10 },
          separator: ':'
        },
        issuingAuthority: {
          label: { x: 55, y: 44, fontSize: 8 },
          value: { x: 55, y: 48, fontSize: 8, maxWidth: 25 },
          separator: ':'
        }
      },
      
      barcodeArea: {
        position: { x: 60, y: 2 },
        size: { width: 20, height: 15 },
        type: 'qr'
      }
    },
    
    backLayout: {
      title: {
        text: '准驾车型代号规定',
        fontSize: 12,
        position: { x: 42.8, y: 6 },
        align: 'center'
      },
      
      categoriesArea: {
        position: { x: 5, y: 12 },
        size: { width: 75, height: 40 },
        fontSize: 8,
        lineHeight: 3
      },
      
      barcodeArea: {
        position: { x: 5, y: 55 },
        size: { width: 75, height: 6 },
        type: 'barcode'
      }
    },
    
    styles: {
      backgroundColor: '#FFFFFF',
      borderColor: '#000000',
      borderWidth: 1,
      fontFamily: 'SimSun, serif',
      primaryColor: '#000000',
      secondaryColor: '#666666',
      accentColor: '#CC0000',
      watermark: {
        text: '翻译件',
        opacity: 0.1,
        fontSize: 20,
        rotation: -45
      }
    }
  },
  
  // 欧盟标准模板
  {
    templateId: 'eu_standard',
    name: 'European Union Standard Driver License',
    description: '欧盟标准驾照翻译模板',
    layout: 'horizontal',
    size: {
      width: 85.6,
      height: 53.98
    },
    
    frontLayout: {
      title: {
        text: 'DRIVING LICENCE',
        fontSize: 14,
        fontWeight: 'bold',
        position: { x: 42.8, y: 8 },
        align: 'center'
      },
      subtitle: {
        text: 'EUROPEAN UNION',
        fontSize: 10,
        position: { x: 42.8, y: 15 },
        align: 'center'
      },
      
      photoArea: {
        position: { x: 5, y: 20 },
        size: { width: 20, height: 25 },
        placeholder: '[PHOTO]'
      },
      
      fields: {
        surname: {
          label: { x: 30, y: 22, fontSize: 8 },
          value: { x: 30, y: 26, fontSize: 10, maxWidth: 50 }
        },
        givenNames: {
          label: { x: 30, y: 30, fontSize: 8 },
          value: { x: 30, y: 34, fontSize: 10, maxWidth: 50 }
        },
        dateOfBirth: {
          label: { x: 30, y: 38, fontSize: 8 },
          value: { x: 30, y: 42, fontSize: 10 }
        },
        placeOfBirth: {
          label: { x: 55, y: 22, fontSize: 8 },
          value: { x: 55, y: 26, fontSize: 10, maxWidth: 25 }
        },
        issueDate: {
          label: { x: 55, y: 30, fontSize: 8 },
          value: { x: 55, y: 34, fontSize: 10 }
        },
        expiryDate: {
          label: { x: 55, y: 38, fontSize: 8 },
          value: { x: 55, y: 42, fontSize: 10 }
        },
        licenseNumber: {
          label: { x: 55, y: 46, fontSize: 8 },
          value: { x: 55, y: 50, fontSize: 10 }
        },
        issuingAuthority: {
          label: { x: 5, y: 48, fontSize: 8 },
          value: { x: 5, y: 52, fontSize: 8, maxWidth: 40 }
        }
      }
    },
    
    backLayout: {
      title: {
        text: 'CATEGORIES OF VEHICLES',
        fontSize: 12,
        position: { x: 42.8, y: 8 },
        align: 'center'
      },
      
      categoriesArea: {
        position: { x: 5, y: 15 },
        size: { width: 75, height: 35 },
        fontSize: 8,
        lineHeight: 3
      }
    },
    
    styles: {
      backgroundColor: '#FFE4E1',
      borderColor: '#0066CC',
      borderWidth: 2,
      fontFamily: 'Arial, sans-serif',
      primaryColor: '#000000',
      secondaryColor: '#0066CC',
      accentColor: '#FFD700',
      watermark: {
        text: 'EU',
        opacity: 0.1,
        fontSize: 30,
        rotation: 0
      }
    }
  }
]

export default universalDriverLicenseTemplates