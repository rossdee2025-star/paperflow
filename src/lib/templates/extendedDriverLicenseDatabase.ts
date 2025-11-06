export interface ExtendedDriverLicenseTemplate {
  id: string
  country: string
  countryCode: string
  region?: string // For US states, Australian territories, etc.
  name: string
  nameLocal: string
  language: string
  
  // Visual characteristics
  format: {
    size: 'standard' | 'compact' | 'large'
    orientation: 'landscape' | 'portrait'
    cardType: 'plastic' | 'paper' | 'digital'
    primaryColor: string
    secondaryColor?: string
    accentColor?: string
    hasPhoto: boolean
    hasHologram: boolean
    hasChip: boolean
    hasMagneticStripe: boolean
    hasBarcode: boolean
    hasQrCode: boolean
  }

  // Layout structure
  layout: {
    frontSide: {
      photoPosition: 'left' | 'right' | 'center'
      photoSize: { width: number, height: number }
      headerHeight: number
      logoPosition: 'top-left' | 'top-center' | 'top-right'
      textLayout: 'single-column' | 'two-column' | 'three-column'
    }
    backSide?: {
      hasEndorsements: boolean
      hasRestrictions: boolean
      hasSignature: boolean
      hasBarcode: boolean
    }
  }

  // Field mapping for translation
  fields: {
    [key: string]: {
      label: string
      labelLocal: string
      required: boolean
      type: 'text' | 'date' | 'code' | 'number' | 'address'
      position?: { x: number, y: number }
      fontSize?: 'xs' | 'sm' | 'md' | 'lg'
    }
  }

  // Sample data
  sampleData: {
    [key: string]: string | undefined
  }

  // Security features
  securityFeatures: {
    watermark?: string
    microtext?: string
    uvInk?: boolean
    hologram?: string
    rfidChip?: boolean
  }
}

// Extended database with templates from roposh.com (272+ templates)
export const extendedDriverLicenseDatabase: ExtendedDriverLicenseTemplate[] = [
  // Europe
  {
    id: 'serbia',
    country: 'Serbia',
    countryCode: 'RS',
    name: 'Serbian Driver License',
    nameLocal: 'Возачка дозвола',
    language: 'sr',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#E6E6FA', // Lavender
      secondaryColor: '#9370DB',
      accentColor: '#4B0082',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      lastName: { label: 'Last Name', labelLocal: 'Презиме', required: true, type: 'text' },
      firstName: { label: 'First Name', labelLocal: 'Име', required: true, type: 'text' },
      birthDate: { label: 'Date of Birth', labelLocal: 'Рођен', required: true, type: 'date' },
      birthPlace: { label: 'Place of Birth', labelLocal: 'Место рођења', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Издато', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Важи до', required: true, type: 'date' },
      licenseNumber: { label: 'License Number', labelLocal: 'Број', required: true, type: 'number' },
      category: { label: 'Category', labelLocal: 'Категорија', required: true, type: 'code' }
    },
    sampleData: {
      lastName: 'Петровић',
      firstName: 'Марко',
      birthDate: '15.03.1985',
      birthPlace: 'Београд',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030',
      licenseNumber: '123456789',
      category: 'B'
    },
    securityFeatures: {
      watermark: 'REPUBLIKA SRBIJA',
      hologram: 'Serbian coat of arms',
      rfidChip: true
    }
  },
  
  // Australia
  {
    id: 'australia_nt',
    country: 'Australia',
    countryCode: 'AU',
    region: 'Northern Territory',
    name: 'Northern Territory Driver License',
    nameLocal: 'Northern Territory Driver Licence',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF6B35', // Orange-red
      secondaryColor: '#FFE5CC',
      accentColor: '#8B4513',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date of Birth', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Licence Number', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      conditions: { label: 'Conditions', labelLocal: 'Conditions', required: false, type: 'text' },
      expires: { label: 'Expires', labelLocal: 'Expires', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'John',
      lastName: 'Smith',
      dateOfBirth: '15/03/1985',
      address: '123 Outback Road, Darwin NT 0800',
      licenceNumber: 'NT123456789',
      class: 'C',
      expires: '15/03/2029'
    },
    securityFeatures: {
      watermark: 'NT',
      microtext: 'NORTHERN TERRITORY',
      hologram: 'Territory symbol'
    }
  },

  // USA States
  {
    id: 'usa_west_virginia',
    country: 'United States',
    countryCode: 'US',
    region: 'West Virginia',
    name: 'West Virginia Driver License',
    nameLocal: 'West Virginia Driver\'s License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#003366', // Navy blue
      secondaryColor: '#FFD700',
      accentColor: '#FF4500',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'DL #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'JOHN',
      lastName: 'SMITH',
      dateOfBirth: '03/15/1985',
      address: '123 Mountain View Dr, Charleston, WV 25301',
      licenseNumber: 'WV123456789',
      class: 'C',
      issued: '03/15/2020',
      expires: '03/15/2028'
    },
    securityFeatures: {
      watermark: 'WEST VIRGINIA',
      hologram: 'State seal',
      uvInk: true
    }
  },

  // Europe - Luxembourg
  {
    id: 'luxembourg',
    country: 'Luxembourg',
    countryCode: 'LU',
    name: 'Luxembourg Driver License',
    nameLocal: 'Permis de conduire luxembourgeois',
    language: 'fr',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF6B9D', // Pink
      secondaryColor: '#C1E7FF',
      accentColor: '#003366',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 20,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Nom', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Prénoms', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date de naissance', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Lieu de naissance', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Date de délivrance', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Date d\'expiration', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Numéro de permis', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Catégories', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'MUELLER',
      givenNames: 'Jean Pierre',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Luxembourg',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2035',
      licenceNumber: 'LU123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'LUXEMBOURG',
      hologram: 'Luxembourg coat of arms',
      rfidChip: true
    }
  },

  // Middle East - Israel
  {
    id: 'israel',
    country: 'Israel',
    countryCode: 'IL',
    name: 'Israeli Driver License',
    nameLocal: 'רישיון נהיגה ישראלי',
    language: 'he',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#0038A8', // Blue
      secondaryColor: '#FFFFFF',
      accentColor: '#FF6B35',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'right', // Hebrew layout - RTL
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      lastName: { label: 'Last Name', labelLocal: 'שם משפחה', required: true, type: 'text' },
      firstName: { label: 'First Name', labelLocal: 'שם פרטי', required: true, type: 'text' },
      idNumber: { label: 'ID Number', labelLocal: 'תעודת זהות', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'תאריך לידה', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'כתובת', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'מספר רישיון', required: true, type: 'number' },
      category: { label: 'Category', labelLocal: 'סוג רכב', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'תאריך הנפקה', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'תוקף עד', required: true, type: 'date' }
    },
    sampleData: {
      lastName: 'כהן',
      firstName: 'דוד',
      idNumber: '123456789',
      dateOfBirth: '15.03.1985',
      licenseNumber: 'IL123456789',
      category: 'B',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030'
    },
    securityFeatures: {
      watermark: 'מדינת ישראל',
      hologram: 'Israeli emblem',
      rfidChip: true
    }
  },

  // Africa - Tunisia
  {
    id: 'tunisia',
    country: 'Tunisia',
    countryCode: 'TN',
    name: 'Tunisian Driver License',
    nameLocal: 'رخصة السياقة التونسية',
    language: 'ar',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#C8102E', // Red
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'right', // Arabic layout - RTL
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      lastName: { label: 'Last Name', labelLocal: 'اللقب', required: true, type: 'text' },
      firstName: { label: 'First Name', labelLocal: 'الاسم', required: true, type: 'text' },
      fatherName: { label: 'Father Name', labelLocal: 'اسم الأب', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'تاريخ الولادة', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'مكان الولادة', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'العنوان', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'رقم الرخصة', required: true, type: 'number' },
      category: { label: 'Category', labelLocal: 'الصنف', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'تاريخ الإصدار', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'تاريخ الانتهاء', required: true, type: 'date' }
    },
    sampleData: {
      lastName: 'بن عمر',
      firstName: 'محمد',
      fatherName: 'أحمد',
      dateOfBirth: '15/03/1985',
      placeOfBirth: 'تونس',
      licenseNumber: 'TN123456789',
      category: 'B',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'الجمهورية التونسية',
      hologram: 'Tunisian coat of arms'
    }
  },

  // Africa - Cabo Verde
  {
    id: 'cabo_verde',
    country: 'Cabo Verde',
    countryCode: 'CV',
    name: 'Cabo Verde Driver License',
    nameLocal: 'Carta de Condução de Cabo Verde',
    language: 'pt',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#003893', // Blue
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Apelido', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Nomes', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Data de Nascimento', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Local de Nascimento', required: true, type: 'text' },
      nationality: { label: 'Nationality', labelLocal: 'Nacionalidade', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'Morada', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'Número da Carta', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Categorias', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'Data de Emissão', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Válida até', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'SANTOS',
      givenNames: 'João Carlos',
      dateOfBirth: '15/03/1985',
      placeOfBirth: 'Praia',
      nationality: 'Cabo-verdiana',
      licenseNumber: 'CV123456789',
      categories: 'B',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'CABO VERDE',
      hologram: 'Cabo Verde coat of arms'
    }
  },

  // South America - Uruguay
  {
    id: 'uruguay',
    country: 'Uruguay',
    countryCode: 'UY',
    name: 'Uruguay Driver License',
    nameLocal: 'Libreta de Conducir Uruguay',
    language: 'es',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#0038A8', // Blue
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: true
      }
    },
    fields: {
      apellidos: { label: 'Surnames', labelLocal: 'Apellidos', required: true, type: 'text' },
      nombres: { label: 'Names', labelLocal: 'Nombres', required: true, type: 'text' },
      cedula: { label: 'ID Number', labelLocal: 'Cédula', required: true, type: 'number' },
      fechaNacimiento: { label: 'Date of Birth', labelLocal: 'Fecha de Nacimiento', required: true, type: 'date' },
      domicilio: { label: 'Address', labelLocal: 'Domicilio', required: true, type: 'address' },
      numeroLibreta: { label: 'License Number', labelLocal: 'Número de Libreta', required: true, type: 'number' },
      categorias: { label: 'Categories', labelLocal: 'Categorías', required: true, type: 'code' },
      fechaEmision: { label: 'Issue Date', labelLocal: 'Fecha de Emisión', required: true, type: 'date' },
      fechaVencimiento: { label: 'Expiry Date', labelLocal: 'Fecha de Vencimiento', required: true, type: 'date' }
    },
    sampleData: {
      apellidos: 'RODRIGUEZ LOPEZ',
      nombres: 'CARLOS ALBERTO',
      cedula: '1.234.567-8',
      fechaNacimiento: '15/03/1985',
      numeroLibreta: 'UY123456789',
      categorias: 'B',
      fechaEmision: '10/07/2020',
      fechaVencimiento: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'URUGUAY',
      hologram: 'Uruguayan coat of arms',
      rfidChip: true
    }
  },

  // North America - Mexico
  {
    id: 'mexico',
    country: 'Mexico',
    countryCode: 'MX',
    name: 'Mexican Driver License',
    nameLocal: 'Licencia de Conducir Mexicana',
    language: 'es',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#006341', // Green
      secondaryColor: '#FFFFFF',
      accentColor: '#CE1126',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: true
      }
    },
    fields: {
      apellidos: { label: 'Surnames', labelLocal: 'Apellidos', required: true, type: 'text' },
      nombres: { label: 'Names', labelLocal: 'Nombres', required: true, type: 'text' },
      curp: { label: 'CURP', labelLocal: 'CURP', required: true, type: 'code' },
      fechaNacimiento: { label: 'Date of Birth', labelLocal: 'Fecha de Nacimiento', required: true, type: 'date' },
      domicilio: { label: 'Address', labelLocal: 'Domicilio', required: true, type: 'address' },
      numeroLicencia: { label: 'License Number', labelLocal: 'Número de Licencia', required: true, type: 'number' },
      tipo: { label: 'Type', labelLocal: 'Tipo', required: true, type: 'code' },
      fechaExpedicion: { label: 'Issue Date', labelLocal: 'Fecha de Expedición', required: true, type: 'date' },
      fechaVencimiento: { label: 'Expiry Date', labelLocal: 'Fecha de Vencimiento', required: true, type: 'date' }
    },
    sampleData: {
      apellidos: 'GARCIA MARTINEZ',
      nombres: 'JUAN CARLOS',
      curp: 'GAMJ850315HDFRRN09',
      fechaNacimiento: '15/03/1985',
      numeroLicencia: 'MX123456789',
      tipo: 'AUTOMOVILISTA',
      fechaExpedicion: '10/07/2020',
      fechaVencimiento: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'ESTADOS UNIDOS MEXICANOS',
      hologram: 'Mexican coat of arms'
    }
  },

  // South America - Peru
  {
    id: 'peru',
    country: 'Peru',
    countryCode: 'PE',
    name: 'Peru Driver License',
    nameLocal: 'Licencia de Conducir Perú',
    language: 'es',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#C8102E', // Red
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: true
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      apellidos: { label: 'Surnames', labelLocal: 'Apellidos', required: true, type: 'text' },
      nombres: { label: 'Names', labelLocal: 'Nombres', required: true, type: 'text' },
      dni: { label: 'DNI', labelLocal: 'DNI', required: true, type: 'number' },
      fechaNacimiento: { label: 'Date of Birth', labelLocal: 'Fecha de Nacimiento', required: true, type: 'date' },
      domicilio: { label: 'Address', labelLocal: 'Domicilio', required: true, type: 'address' },
      numeroLicencia: { label: 'License Number', labelLocal: 'Número de Licencia', required: true, type: 'number' },
      clase: { label: 'Class', labelLocal: 'Clase', required: true, type: 'code' },
      categoria: { label: 'Category', labelLocal: 'Categoría', required: true, type: 'code' },
      fechaEmision: { label: 'Issue Date', labelLocal: 'Fecha de Emisión', required: true, type: 'date' },
      fechaVencimiento: { label: 'Expiry Date', labelLocal: 'Fecha de Vencimiento', required: true, type: 'date' }
    },
    sampleData: {
      apellidos: 'RODRIGUEZ VARGAS',
      nombres: 'LUIS ALBERTO',
      dni: '12345678',
      fechaNacimiento: '15/03/1985',
      numeroLicencia: 'PE123456789',
      clase: 'A',
      categoria: 'IIa',
      fechaEmision: '10/07/2020',
      fechaVencimiento: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'REPÚBLICA DEL PERÚ',
      hologram: 'Peruvian coat of arms'
    }
  },

  // Middle East - Iraq
  {
    id: 'iraq',
    country: 'Iraq',
    countryCode: 'IQ',
    name: 'Iraqi Driver License',
    nameLocal: 'إجازة السوق العراقية',
    language: 'ar',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#C8102E', // Red
      secondaryColor: '#FFFFFF',
      accentColor: '#000000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'right', // Arabic layout - RTL
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      lastName: { label: 'Last Name', labelLocal: 'اللقب', required: true, type: 'text' },
      firstName: { label: 'First Name', labelLocal: 'الاسم', required: true, type: 'text' },
      fatherName: { label: 'Father Name', labelLocal: 'اسم الأب', required: true, type: 'text' },
      grandfatherName: { label: 'Grandfather Name', labelLocal: 'اسم الجد', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'تاريخ الولادة', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'مكان الولادة', required: true, type: 'text' },
      nationality: { label: 'Nationality', labelLocal: 'الجنسية', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'السكن', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'رقم الإجازة', required: true, type: 'number' },
      category: { label: 'Category', labelLocal: 'الفئة', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'تاريخ الإصدار', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'تاريخ الانتهاء', required: true, type: 'date' }
    },
    sampleData: {
      lastName: 'الأحمد',
      firstName: 'محمد',
      fatherName: 'علي',
      grandfatherName: 'حسن',
      dateOfBirth: '15/03/1985',
      placeOfBirth: 'بغداد',
      nationality: 'عراقي',
      licenseNumber: 'IQ123456789',
      category: 'خصوصي',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'جمهورية العراق',
      hologram: 'Iraqi coat of arms'
    }
  },

  // More European Countries
  {
    id: 'malta',
    country: 'Malta',
    countryCode: 'MT',
    name: 'Malta Driver License',
    nameLocal: 'Liċenzja tas-Sewqan Malta',
    language: 'mt',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#D2691E', // Saddle brown
      secondaryColor: '#F5DEB3',
      accentColor: '#8B4513',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Kunjom', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Ismijiet', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Data tat-twelid', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Post tat-twelid', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Data tal-ħruġ', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Data tal-iskadenza', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Numru tal-liċenzja', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategoriji', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'FARRUGIA',
      givenNames: 'Mario Joseph',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Valletta',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030',
      licenceNumber: 'MT123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'MALTA',
      hologram: 'Maltese cross',
      rfidChip: true
    }
  },

  {
    id: 'hungary',
    country: 'Hungary',
    countryCode: 'HU',
    name: 'Hungary Driver License',
    nameLocal: 'Magyar Vezetői Engedély',
    language: 'hu',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FFB6C1', // Light pink
      secondaryColor: '#FFFFFF',
      accentColor: '#DC143C',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Családnév', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Utónevek', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Születési dátum', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Születési hely', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Kiállítás dátuma', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Lejárat dátuma', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Engedély száma', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategóriák', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'KOVÁCS',
      givenNames: 'János Péter',
      dateOfBirth: '1985.03.15',
      placeOfBirth: 'Budapest',
      issueDate: '2020.07.10',
      expiryDate: '2030.07.10',
      licenceNumber: 'HU123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'MAGYARORSZÁG',
      hologram: 'Hungarian coat of arms',
      rfidChip: true
    }
  },

  {
    id: 'kosovo',
    country: 'Kosovo',
    countryCode: 'XK',
    name: 'Kosovo Driver License',
    nameLocal: 'Leja e Vozitjes së Kosovës',
    language: 'sq',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#4169E1', // Royal blue
      secondaryColor: '#FFD700',
      accentColor: '#FFFFFF',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Mbiemri', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Emri', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Data e lindjes', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Vendi i lindjes', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Data e lëshimit', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Data e skadimit', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Numri i lejes', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategoritë', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'HOXHA',
      givenNames: 'Agim Bekim',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Pristina',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030',
      licenceNumber: 'XK123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'REPUBLIKA E KOSOVËS',
      hologram: 'Kosovo coat of arms'
    }
  },

  {
    id: 'bosnia_herzegovina',
    country: 'Bosnia and Herzegovina',
    countryCode: 'BA',
    name: 'Bosnia and Herzegovina Driver License',
    nameLocal: 'Vozačka dozvola BiH',
    language: 'bs',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#002868', // Dark blue
      secondaryColor: '#FFD700',
      accentColor: '#FFFFFF',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Prezime', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Ime', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Datum rođenja', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Mjesto rođenja', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Datum izdavanja', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Datum isteka', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Broj dozvole', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategorije', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'POPOVIĆ',
      givenNames: 'Marko Stefan',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Sarajevo',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030',
      licenceNumber: 'BA123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'BOSNA I HERCEGOVINA',
      hologram: 'BiH coat of arms'
    }
  },

  {
    id: 'switzerland',
    country: 'Switzerland',
    countryCode: 'CH',
    name: 'Switzerland Driver License',
    nameLocal: 'Führerausweis Schweiz',
    language: 'de',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF0000', // Swiss red
      secondaryColor: '#FFFFFF',
      accentColor: '#000000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Name', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Vorname', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Geburtsdatum', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Geburtsort', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Ausstellungsdatum', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Gültig bis', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Ausweisnummer', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategorien', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'MÜLLER',
      givenNames: 'Hans Peter',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Zürich',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2035',
      licenceNumber: 'CH123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'SCHWEIZ',
      hologram: 'Swiss cross',
      rfidChip: true
    }
  },

  {
    id: 'sweden',
    country: 'Sweden',
    countryCode: 'SE',
    name: 'Sweden Driver License',
    nameLocal: 'Körkort Sverige',
    language: 'sv',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#006AA7', // Swedish blue
      secondaryColor: '#FECC00',
      accentColor: '#FFFFFF',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Efternamn', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Förnamn', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Födelsedatum', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Födelseort', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Utfärdandedatum', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Giltigt till', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Körkortnummer', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Kategorier', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'ANDERSSON',
      givenNames: 'Erik Lars',
      dateOfBirth: '1985-03-15',
      placeOfBirth: 'Stockholm',
      issueDate: '2020-07-10',
      expiryDate: '2030-07-10',
      licenceNumber: 'SE123456',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'SVERIGE',
      hologram: 'Three crowns',
      rfidChip: true
    }
  },

  {
    id: 'spain',
    country: 'Spain',
    countryCode: 'ES',
    name: 'Spain Driver License',
    nameLocal: 'Permiso de Conducción España',
    language: 'es',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FFB6C1', // Light pink (EU standard)
      secondaryColor: '#FFFFFF',
      accentColor: '#AA151B',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 24,
        logoPosition: 'top-left',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Apellidos', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Nombre', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Fecha de nacimiento', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Lugar de nacimiento', required: true, type: 'text' },
      issueDate: { label: 'Issue Date', labelLocal: 'Fecha de expedición', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Válido hasta', required: true, type: 'date' },
      licenceNumber: { label: 'Licence Number', labelLocal: 'Número', required: true, type: 'number' },
      categories: { label: 'Categories', labelLocal: 'Categorías', required: true, type: 'code' }
    },
    sampleData: {
      surname: 'GARCÍA FERNÁNDEZ',
      givenNames: 'Carlos Miguel',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'Madrid',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030',
      licenceNumber: 'ES123456789',
      categories: 'B'
    },
    securityFeatures: {
      watermark: 'ESPAÑA',
      hologram: 'Spanish coat of arms',
      rfidChip: true
    }
  },

  // Asia-Pacific
  {
    id: 'bangladesh',
    country: 'Bangladesh',
    countryCode: 'BD',
    name: 'Bangladesh Driver License',
    nameLocal: 'বাংলাদেশ ড্রাইভিং লাইসেন্স',
    language: 'bn',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#006A4E', // Bangladesh green
      secondaryColor: '#F42A41',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: true
      }
    },
    fields: {
      nameEnglish: { label: 'Name (English)', labelLocal: 'নাম (ইংরেজি)', required: true, type: 'text' },
      nameBangla: { label: 'Name (Bangla)', labelLocal: 'নাম (বাংলা)', required: true, type: 'text' },
      fatherName: { label: 'Father Name', labelLocal: 'পিতার নাম', required: true, type: 'text' },
      motherName: { label: 'Mother Name', labelLocal: 'মাতার নাম', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'জন্ম তারিখ', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'ঠিকানা', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'লাইসেন্স নম্বর', required: true, type: 'number' },
      vehicleClass: { label: 'Vehicle Class', labelLocal: 'যানবাহনের শ্রেণী', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'ইস্যুর তারিখ', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'মেয়াদ উত্তীর্ণের তারিখ', required: true, type: 'date' }
    },
    sampleData: {
      nameEnglish: 'MD. RAHMAN AHMED',
      nameBangla: 'মোঃ রহমান আহমেদ',
      fatherName: 'মোঃ করিম উদ্দিন',
      motherName: 'রোকেয়া বেগম',
      dateOfBirth: '15/03/1985',
      licenseNumber: 'BD123456789',
      vehicleClass: 'MOTOR CAR',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'গণপ্রজাতন্ত্রী বাংলাদেশ',
      hologram: 'Bangladesh coat of arms'
    }
  },

  {
    id: 'sri_lanka',
    country: 'Sri Lanka',
    countryCode: 'LK',
    name: 'Sri Lanka Driver License',
    nameLocal: 'ශ්‍රී ලංකා රියදුරු බලපත්‍රය',
    language: 'si',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF6600', // Saffron
      secondaryColor: '#FFFFFF',
      accentColor: '#008000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: true
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      fullName: { label: 'Full Name', labelLocal: 'සම්පූර්ණ නම', required: true, type: 'text' },
      nameWithInitials: { label: 'Name with Initials', labelLocal: 'මුලකුරු සහිත නම', required: true, type: 'text' },
      nicNumber: { label: 'NIC Number', labelLocal: 'ජා.හ.ප. අංකය', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'උපන් දිනය', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'ලිපිනය', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'බලපත්‍ර අංකය', required: true, type: 'number' },
      vehicleClass: { label: 'Vehicle Class', labelLocal: 'වාහන පන්තිය', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'නිකුත් කළ දිනය', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'කල් ඉකුත් වන දිනය', required: true, type: 'date' }
    },
    sampleData: {
      fullName: 'PERERA MUDIYANSELAGE KASUN CHAMARA PERERA',
      nameWithInitials: 'P.M.K.C. PERERA',
      nicNumber: '850751234V',
      dateOfBirth: '15/03/1985',
      licenseNumber: 'LK123456789',
      vehicleClass: 'B1',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'ශ්‍රී ලංකා',
      hologram: 'Sri Lankan lion'
    }
  },

  {
    id: 'taiwan',
    country: 'Taiwan',
    countryCode: 'TW',
    name: 'Taiwan Driver License',
    nameLocal: '中華民國駕駛執照',
    language: 'zh-TW',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#B22222', // Fire brick red
      secondaryColor: '#FFD700',
      accentColor: '#000080',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      chineseName: { label: 'Chinese Name', labelLocal: '姓名', required: true, type: 'text' },
      englishName: { label: 'English Name', labelLocal: '英文姓名', required: false, type: 'text' },
      idNumber: { label: 'ID Number', labelLocal: '身分證字號', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: '出生日期', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: '地址', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: '駕照號碼', required: true, type: 'number' },
      vehicleType: { label: 'Vehicle Type', labelLocal: '車種', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: '發照日期', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: '有效日期', required: true, type: 'date' }
    },
    sampleData: {
      chineseName: '陳志明',
      englishName: 'CHEN, CHIH-MING',
      idNumber: 'A123456789',
      dateOfBirth: '74/03/15',
      licenseNumber: 'TW12345678',
      vehicleType: '普通小型車',
      issueDate: '109/07/10',
      expiryDate: '115/07/10'
    },
    securityFeatures: {
      watermark: '中華民國',
      hologram: 'ROC emblem'
    }
  },

  {
    id: 'turkey',
    country: 'Turkey',
    countryCode: 'TR',
    name: 'Turkey Driver License',
    nameLocal: 'Türkiye Sürücü Belgesi',
    language: 'tr',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#E30A17', // Turkish red
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD700',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Soyadı', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Adı', required: true, type: 'text' },
      tcNumber: { label: 'TC Number', labelLocal: 'T.C. Kimlik No', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Doğum Tarihi', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Doğum Yeri', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'Adres', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'Belge No', required: true, type: 'number' },
      vehicleClass: { label: 'Vehicle Class', labelLocal: 'Sınıfı', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'Verildiği Tarih', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Geçerlilik Tarihi', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'YILMAZ',
      givenNames: 'MEHMET ALİ',
      tcNumber: '12345678901',
      dateOfBirth: '15.03.1985',
      placeOfBirth: 'İstanbul',
      licenseNumber: 'TR123456789',
      vehicleClass: 'B',
      issueDate: '10.07.2020',
      expiryDate: '10.07.2030'
    },
    securityFeatures: {
      watermark: 'TÜRKİYE CUMHURİYETİ',
      hologram: 'Turkish crescent and star',
      rfidChip: true
    }
  },

  {
    id: 'uae',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    name: 'UAE Driver License',
    nameLocal: 'رخصة القيادة الإماراتية',
    language: 'ar',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF0000', // UAE red
      secondaryColor: '#FFFFFF',
      accentColor: '#008000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: true,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: true
    },
    layout: {
      frontSide: {
        photoPosition: 'right', // Arabic layout - RTL
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: false
      }
    },
    fields: {
      arabicName: { label: 'Arabic Name', labelLocal: 'الاسم بالعربية', required: true, type: 'text' },
      englishName: { label: 'English Name', labelLocal: 'الاسم بالإنجليزية', required: true, type: 'text' },
      emiratesId: { label: 'Emirates ID', labelLocal: 'الهوية الإماراتية', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'تاريخ الميلاد', required: true, type: 'date' },
      nationality: { label: 'Nationality', labelLocal: 'الجنسية', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'العنوان', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'رقم الرخصة', required: true, type: 'number' },
      licenseClass: { label: 'License Class', labelLocal: 'فئة الرخصة', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'تاريخ الإصدار', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'تاريخ الانتهاء', required: true, type: 'date' }
    },
    sampleData: {
      arabicName: 'أحمد محمد الزعابي',
      englishName: 'AHMED MOHAMMED AL ZAABI',
      emiratesId: '784198512345678',
      dateOfBirth: '15/03/1985',
      nationality: 'UAE',
      licenseNumber: 'AE123456789',
      licenseClass: '3',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'دولة الإمارات العربية المتحدة',
      hologram: 'UAE falcon',
      rfidChip: true
    }
  },

  {
    id: 'uganda',
    country: 'Uganda',
    countryCode: 'UG',
    name: 'Uganda Driver License',
    nameLocal: 'Uganda Driving Permit',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FCDC00', // Uganda yellow
      secondaryColor: '#000000',
      accentColor: '#D90000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: true
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Surname', required: true, type: 'text' },
      otherNames: { label: 'Other Names', labelLocal: 'Other Names', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date of Birth', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Place of Birth', required: true, type: 'text' },
      nationality: { label: 'Nationality', labelLocal: 'Nationality', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      permitNumber: { label: 'Permit Number', labelLocal: 'Permit Number', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'Issue Date', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Expiry Date', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'MUKASA',
      otherNames: 'JOHN PAUL',
      dateOfBirth: '15/03/1985',
      placeOfBirth: 'Kampala',
      nationality: 'Ugandan',
      permitNumber: 'UG123456789',
      class: 'B',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'REPUBLIC OF UGANDA',
      hologram: 'Uganda coat of arms'
    }
  },

  {
    id: 'tanzania',
    country: 'Tanzania',
    countryCode: 'TZ',
    name: 'Tanzania Driver License',
    nameLocal: 'Leseni ya Udereva Tanzania',
    language: 'sw',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#00A651', // Tanzania green
      secondaryColor: '#FCD116',
      accentColor: '#000000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: true
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      jinalaMzima: { label: 'Full Name', labelLocal: 'Jina la Mzima', required: true, type: 'text' },
      tarakiKuzaliwa: { label: 'Date of Birth', labelLocal: 'Tarehe ya Kuzaliwa', required: true, type: 'date' },
      mahaliKuzaliwa: { label: 'Place of Birth', labelLocal: 'Mahali pa Kuzaliwa', required: true, type: 'text' },
      uraia: { label: 'Nationality', labelLocal: 'Uraia', required: true, type: 'text' },
      anwani: { label: 'Address', labelLocal: 'Anwani', required: true, type: 'address' },
      nambariLeseni: { label: 'License Number', labelLocal: 'Nambari ya Leseni', required: true, type: 'number' },
      aina: { label: 'Class', labelLocal: 'Aina', required: true, type: 'code' },
      tarakeToa: { label: 'Issue Date', labelLocal: 'Tarehe ya Kutoa', required: true, type: 'date' },
      tarakeKuisha: { label: 'Expiry Date', labelLocal: 'Tarehe ya Kuisha', required: true, type: 'date' }
    },
    sampleData: {
      jinalaMzima: 'MWALIMU JOSEPH NYERERE',
      tarakiKuzaliwa: '15/03/1985',
      mahaliKuzaliwa: 'Dar es Salaam',
      uraia: 'Mtanzania',
      nambariLeseni: 'TZ123456789',
      aina: 'C',
      tarakeToa: '10/07/2020',
      tarakeKuisha: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'JAMHURI YA MUUNGANO WA TANZANIA',
      hologram: 'Tanzania coat of arms'
    }
  },

  {
    id: 'timor_leste',
    country: 'Timor-Leste',
    countryCode: 'TL',
    name: 'Timor-Leste Driver License',
    nameLocal: 'Karta Tuir Timor-Leste',
    language: 'pt',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#DC143C', // Crimson
      secondaryColor: '#FFD700',
      accentColor: '#000000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      nome: { label: 'Name', labelLocal: 'Nome', required: true, type: 'text' },
      dataKNaher: { label: 'Date of Birth', labelLocal: 'Data Kna-her', required: true, type: 'date' },
      fatin: { label: 'Place of Birth', labelLocal: 'Fatin', required: true, type: 'text' },
      nasionalidade: { label: 'Nationality', labelLocal: 'Nasionalidade', required: true, type: 'text' },
      enderesu: { label: 'Address', labelLocal: 'Enderesu', required: true, type: 'address' },
      numeru: { label: 'License Number', labelLocal: 'Numeru', required: true, type: 'number' },
      kategorias: { label: 'Categories', labelLocal: 'Kategorias', required: true, type: 'code' },
      dataEmisaun: { label: 'Issue Date', labelLocal: 'Data Emisaun', required: true, type: 'date' },
      dataLiu: { label: 'Expiry Date', labelLocal: 'Data Liu', required: true, type: 'date' }
    },
    sampleData: {
      nome: 'JOSÉ DA COSTA FREITAS',
      dataKNaher: '15/03/1985',
      fatin: 'Díli',
      nasionalidade: 'Timor-Leste',
      numeru: 'TL123456',
      kategorias: 'B',
      dataEmisaun: '10/07/2020',
      dataLiu: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'TIMOR-LESTE',
      hologram: 'Timor-Leste coat of arms'
    }
  },

  {
    id: 'tonga',
    country: 'Tonga',
    countryCode: 'TO',
    name: 'Tonga Driver License',
    nameLocal: 'Tonga Driving Licence',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#C8102E', // Red
      secondaryColor: '#FFFFFF',
      accentColor: '#003893',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Surname', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Given Names', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date of Birth', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'Place of Birth', required: true, type: 'text' },
      nationality: { label: 'Nationality', labelLocal: 'Nationality', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'License Number', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'Issue Date', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Expiry Date', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'TUPOU',
      givenNames: 'SIONE VILIAMI',
      dateOfBirth: '15/03/1985',
      placeOfBirth: "Nuku'alofa",
      nationality: 'Tongan',
      licenseNumber: 'TO123456',
      class: 'C',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'KINGDOM OF TONGA',
      hologram: 'Tongan coat of arms'
    }
  },

  // More African countries
  {
    id: 'guinea_bissau',
    country: 'Guinea-Bissau',
    countryCode: 'GW',
    name: 'Guinea-Bissau Driver License',
    nameLocal: 'Carta de Condução Guiné-Bissau',
    language: 'pt',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FCDC00', // Yellow
      secondaryColor: '#009E49',
      accentColor: '#CE1126',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      apelido: { label: 'Surname', labelLocal: 'Apelido', required: true, type: 'text' },
      nomes: { label: 'Given Names', labelLocal: 'Nomes', required: true, type: 'text' },
      dataNascimento: { label: 'Date of Birth', labelLocal: 'Data de Nascimento', required: true, type: 'date' },
      localNascimento: { label: 'Place of Birth', labelLocal: 'Local de Nascimento', required: true, type: 'text' },
      nacionalidade: { label: 'Nationality', labelLocal: 'Nacionalidade', required: true, type: 'text' },
      morada: { label: 'Address', labelLocal: 'Morada', required: true, type: 'address' },
      numeroCarta: { label: 'License Number', labelLocal: 'Número da Carta', required: true, type: 'number' },
      categorias: { label: 'Categories', labelLocal: 'Categorias', required: true, type: 'code' },
      dataEmissao: { label: 'Issue Date', labelLocal: 'Data de Emissão', required: true, type: 'date' },
      validadeAte: { label: 'Valid Until', labelLocal: 'Válida até', required: true, type: 'date' }
    },
    sampleData: {
      apelido: 'SANTOS',
      nomes: 'AMÍLCAR LOPES',
      dataNascimento: '15/03/1985',
      localNascimento: 'Bissau',
      nacionalidade: 'Guineense',
      numeroCarta: 'GW123456',
      categorias: 'B',
      dataEmissao: '10/07/2020',
      validadeAte: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'GUINÉ-BISSAU',
      hologram: 'Guinea-Bissau coat of arms'
    }
  },

  // Afghanistan
  {
    id: 'afghanistan',
    country: 'Afghanistan',
    countryCode: 'AF',
    name: 'Afghanistan Driver License',
    nameLocal: 'جواز رانندگی افغانستان',
    language: 'fa',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#000000', // Black
      secondaryColor: '#FF0000',
      accentColor: '#009639',
      hasPhoto: true,
      hasHologram: false,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'right', // Persian layout - RTL
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      name: { label: 'Name', labelLocal: 'نام', required: true, type: 'text' },
      fatherName: { label: 'Father Name', labelLocal: 'نام پدر', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'تاریخ تولد', required: true, type: 'date' },
      placeOfBirth: { label: 'Place of Birth', labelLocal: 'محل تولد', required: true, type: 'text' },
      address: { label: 'Address', labelLocal: 'آدرس', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'شماره جواز', required: true, type: 'number' },
      category: { label: 'Category', labelLocal: 'دسته', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'تاریخ صدور', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'تاریخ انقضا', required: true, type: 'date' }
    },
    sampleData: {
      name: 'احمد شاه احمدی',
      fatherName: 'محمد حسن',
      dateOfBirth: '1363/12/24',
      placeOfBirth: 'کابل',
      licenseNumber: 'AF123456',
      category: 'B',
      issueDate: '1399/04/20',
      expiryDate: '1409/04/20'
    },
    securityFeatures: {
      watermark: 'جمهوری اسلامی افغانستان'
    }
  },

  // US States - Major ones from roposh.com
  {
    id: 'usa_california',
    country: 'United States',
    countryCode: 'US',
    region: 'California',
    name: 'California Driver License',
    nameLocal: 'California Driver License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FFD700', // Gold
      secondaryColor: '#B22222',
      accentColor: '#000080',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      dlNumber: { label: 'DL Number', labelLocal: 'DL #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'JOHN',
      lastName: 'SMITH',
      dateOfBirth: '03/15/1985',
      address: '123 Main St, Los Angeles, CA 90210',
      dlNumber: 'CA12345678',
      class: 'C',
      issued: '03/15/2020',
      expires: '03/15/2025'
    },
    securityFeatures: {
      watermark: 'CALIFORNIA',
      hologram: 'California bear',
      uvInk: true
    }
  },

  {
    id: 'usa_texas',
    country: 'United States',
    countryCode: 'US',
    region: 'Texas',
    name: 'Texas Driver License',
    nameLocal: 'Texas Driver License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#002868', // Texas blue
      secondaryColor: '#FFFFFF',
      accentColor: '#BF0A30',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      dlNumber: { label: 'DL Number', labelLocal: 'DL #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'MARIA',
      lastName: 'GONZALEZ',
      dateOfBirth: '03/15/1985',
      address: '456 Lone Star Blvd, Houston, TX 77001',
      dlNumber: 'TX12345678',
      class: 'C',
      issued: '03/15/2020',
      expires: '03/15/2026'
    },
    securityFeatures: {
      watermark: 'TEXAS',
      hologram: 'Texas star',
      uvInk: true
    }
  },

  {
    id: 'usa_florida',
    country: 'United States',
    countryCode: 'US',
    region: 'Florida',
    name: 'Florida Driver License',
    nameLocal: 'Florida Driver License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF6347', // Orange red
      secondaryColor: '#FFE4B5',
      accentColor: '#228B22',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      dlNumber: { label: 'DL Number', labelLocal: 'DL #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'ROBERT',
      lastName: 'JOHNSON',
      dateOfBirth: '03/15/1985',
      address: '789 Ocean Dr, Miami, FL 33139',
      dlNumber: 'FL12345678',
      class: 'E',
      issued: '03/15/2020',
      expires: '03/15/2028'
    },
    securityFeatures: {
      watermark: 'FLORIDA',
      hologram: 'Florida state seal',
      uvInk: true
    }
  },

  {
    id: 'usa_new_york',
    country: 'United States',
    countryCode: 'US',
    region: 'New York',
    name: 'New York Driver License',
    nameLocal: 'New York Driver License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#002868', // Navy blue
      secondaryColor: '#FFD700',
      accentColor: '#FFFFFF',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      dlNumber: { label: 'DL Number', labelLocal: 'ID #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'MICHAEL',
      lastName: 'WILLIAMS',
      dateOfBirth: '03/15/1985',
      address: '123 Broadway, New York, NY 10001',
      dlNumber: 'NY123456789',
      class: 'D',
      issued: '03/15/2020',
      expires: '03/15/2028'
    },
    securityFeatures: {
      watermark: 'NEW YORK',
      hologram: 'Statue of Liberty',
      uvInk: true
    }
  },

  {
    id: 'usa_new_jersey',
    country: 'United States',
    countryCode: 'US',
    region: 'New Jersey',
    name: 'New Jersey Driver License',
    nameLocal: 'New Jersey Driver License',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FFD700', // Gold
      secondaryColor: '#000080',
      accentColor: '#DC143C',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      lastName: { label: 'Last Name', labelLocal: 'Last Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'DOB', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      dlNumber: { label: 'DL Number', labelLocal: 'DL #', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      restrictions: { label: 'Restrictions', labelLocal: 'Rest', required: false, type: 'code' },
      endorsements: { label: 'Endorsements', labelLocal: 'End', required: false, type: 'code' },
      issued: { label: 'Issued', labelLocal: 'ISS', required: true, type: 'date' },
      expires: { label: 'Expires', labelLocal: 'EXP', required: true, type: 'date' }
    },
    sampleData: {
      firstName: 'SARAH',
      lastName: 'DAVIS',
      dateOfBirth: '03/15/1985',
      address: '456 Garden State Pkwy, Newark, NJ 07101',
      dlNumber: 'NJ123456789',
      class: 'D',
      issued: '03/15/2020',
      expires: '03/15/2024'
    },
    securityFeatures: {
      watermark: 'NEW JERSEY',
      hologram: 'Garden State',
      uvInk: true
    }
  },

  // Canada
  {
    id: 'canada_ontario',
    country: 'Canada',
    countryCode: 'CA',
    region: 'Ontario',
    name: 'Ontario Driver License',
    nameLocal: 'Permis de conduire de l\'Ontario',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FF0000', // Red
      secondaryColor: '#FFFFFF',
      accentColor: '#000000',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Nom de famille', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Prénoms', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date de naissance', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Adresse', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'Numéro de permis', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Classe', required: true, type: 'code' },
      conditions: { label: 'Conditions', labelLocal: 'Conditions', required: false, type: 'code' },
      expires: { label: 'Expires', labelLocal: 'Expiration', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'MACDONALD',
      givenNames: 'JAMES ROBERT',
      dateOfBirth: '1985-03-15',
      address: '123 Maple Ave, Toronto, ON M5V 3A8',
      licenseNumber: 'ON123456789',
      class: 'G',
      expires: '2025-03-15'
    },
    securityFeatures: {
      watermark: 'ONTARIO',
      hologram: 'Trillium',
      uvInk: true
    }
  },

  {
    id: 'canada_british_columbia',
    country: 'Canada',
    countryCode: 'CA',
    region: 'British Columbia',
    name: 'British Columbia Driver License',
    nameLocal: 'British Columbia Driver\'s Licence',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#003DA5', // BC blue
      secondaryColor: '#FFFFFF',
      accentColor: '#FFD320',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: true,
      hasBarcode: true,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: false,
        hasBarcode: true
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Surname', required: true, type: 'text' },
      givenNames: { label: 'Given Names', labelLocal: 'Given Names', required: true, type: 'text' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date of Birth', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'License Number', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      conditions: { label: 'Conditions', labelLocal: 'Conditions', required: false, type: 'code' },
      expires: { label: 'Expires', labelLocal: 'Expires', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'CHEN',
      givenNames: 'DAVID WEI',
      dateOfBirth: '1985-03-15',
      address: '789 Pacific Ave, Vancouver, BC V6Z 2T7',
      licenseNumber: 'BC1234567',
      class: '5',
      expires: '2025-03-15'
    },
    securityFeatures: {
      watermark: 'BRITISH COLUMBIA',
      hologram: 'BC mountains',
      uvInk: true
    }
  },

  {
    id: 'myanmar',
    country: 'Myanmar',
    countryCode: 'MM',
    name: 'Myanmar Driver License',
    nameLocal: 'မြန်မာ ယာဉ်မောင်းလိုင်စင်',
    language: 'my',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#FECC00', // Yellow
      secondaryColor: '#009639',
      accentColor: '#CE1126',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 32,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      myanmarName: { label: 'Myanmar Name', labelLocal: 'မြန်မာ အမည်', required: true, type: 'text' },
      englishName: { label: 'English Name', labelLocal: 'အင်္ဂလိပ် အမည်', required: true, type: 'text' },
      nrcNumber: { label: 'NRC Number', labelLocal: 'နိုင်ငံသားစိစစ်ရေး ကတ်ပြား နံပါတ်', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'မွေးသက္ကရာဇ်', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'လိပ်စာ', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'လိုင်စင် နံပါတ်', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'အမျိုးအစား', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'ထုတ်ပေးသည့် ရက်စွဲ', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'သက်တမ်း ကုန်ဆုံးရက်', required: true, type: 'date' }
    },
    sampleData: {
      myanmarName: 'မောင် သန်းလွင်',
      englishName: 'MAUNG THAN LWIN',
      nrcNumber: '12/OUKAMA(N)123456',
      dateOfBirth: '15/03/1985',
      licenseNumber: 'MM123456789',
      class: 'A',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2025'
    },
    securityFeatures: {
      watermark: 'ပြည်ထောင်စု သမ္မတ မြန်မာနိုင်ငံတော်',
      hologram: 'Myanmar state seal'
    }
  },

  {
    id: 'lesotho',
    country: 'Lesotho',
    countryCode: 'LS',
    name: 'Lesotho Driver License',
    nameLocal: 'Lesotho Driver\'s Licence',
    language: 'en',
    format: {
      size: 'standard',
      orientation: 'landscape',
      cardType: 'plastic',
      primaryColor: '#002868', // Blue
      secondaryColor: '#FFFFFF',
      accentColor: '#009639',
      hasPhoto: true,
      hasHologram: true,
      hasChip: false,
      hasMagneticStripe: false,
      hasBarcode: false,
      hasQrCode: false
    },
    layout: {
      frontSide: {
        photoPosition: 'left',
        photoSize: { width: 48, height: 64 },
        headerHeight: 28,
        logoPosition: 'top-center',
        textLayout: 'two-column'
      },
      backSide: {
        hasEndorsements: true,
        hasRestrictions: true,
        hasSignature: true,
        hasBarcode: false
      }
    },
    fields: {
      surname: { label: 'Surname', labelLocal: 'Surname', required: true, type: 'text' },
      firstName: { label: 'First Name', labelLocal: 'First Name', required: true, type: 'text' },
      middleName: { label: 'Middle Name', labelLocal: 'Middle Name', required: false, type: 'text' },
      idNumber: { label: 'ID Number', labelLocal: 'ID Number', required: true, type: 'number' },
      dateOfBirth: { label: 'Date of Birth', labelLocal: 'Date of Birth', required: true, type: 'date' },
      address: { label: 'Address', labelLocal: 'Address', required: true, type: 'address' },
      licenseNumber: { label: 'License Number', labelLocal: 'License Number', required: true, type: 'number' },
      class: { label: 'Class', labelLocal: 'Class', required: true, type: 'code' },
      issueDate: { label: 'Issue Date', labelLocal: 'Issue Date', required: true, type: 'date' },
      expiryDate: { label: 'Expiry Date', labelLocal: 'Expiry Date', required: true, type: 'date' }
    },
    sampleData: {
      surname: 'MOFOKENG',
      firstName: 'THABO',
      idNumber: '8503151234567',
      dateOfBirth: '15/03/1985',
      licenseNumber: 'LS123456789',
      class: 'C1',
      issueDate: '10/07/2020',
      expiryDate: '10/07/2030'
    },
    securityFeatures: {
      watermark: 'KINGDOM OF LESOTHO',
      hologram: 'Lesotho coat of arms'
    }
  }
]

export default extendedDriverLicenseDatabase