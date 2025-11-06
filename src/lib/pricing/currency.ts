export interface CurrencyInfo {
  code: string
  symbol: string
  rate: number // 相对于1美元的汇率
  locale: string // 用于格式化数字的区域设置
}

// 基础价格 (美元)
export const BASE_PRICE_USD = 1.0

// 汇率数据 (相对于1美元)
export const currencies: Record<string, CurrencyInfo> = {
  zh: {
    code: 'CNY',
    symbol: '¥',
    rate: 7.25, // 1 USD = 7.25 CNY
    locale: 'zh-CN'
  },
  en: {
    code: 'USD',
    symbol: '$',
    rate: 1.0, // 基础货币
    locale: 'en-US'
  },
  ja: {
    code: 'JPY',
    symbol: '¥',
    rate: 150.0, // 1 USD = 150 JPY
    locale: 'ja-JP'
  },
  ko: {
    code: 'KRW',
    symbol: '₩',
    rate: 1320.0, // 1 USD = 1320 KRW
    locale: 'ko-KR'
  },
  de: {
    code: 'EUR',
    symbol: '€',
    rate: 0.92, // 1 USD = 0.92 EUR
    locale: 'de-DE'
  },
  fr: {
    code: 'EUR',
    symbol: '€',
    rate: 0.92, // 1 USD = 0.92 EUR
    locale: 'fr-FR'
  },
  es: {
    code: 'EUR',
    symbol: '€',
    rate: 0.92, // 1 USD = 0.92 EUR
    locale: 'es-ES'
  }
}

/**
 * 根据语言获取本地化价格
 * @param language 语言代码
 * @param basePrice 基础价格(美元)
 * @returns 格式化的本地价格字符串
 */
export function getLocalizedPrice(language: string, basePrice: number = BASE_PRICE_USD): string {
  const currency = currencies[language] || currencies.en
  const localPrice = basePrice * currency.rate
  
  // 根据货币类型决定小数位数
  const minimumFractionDigits = currency.code === 'JPY' || currency.code === 'KRW' ? 0 : 2
  
  try {
    const formatter = new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      minimumFractionDigits,
      maximumFractionDigits: minimumFractionDigits
    })
    
    return formatter.format(localPrice)
  } catch (error) {
    // 如果格式化失败，使用简单格式
    return `${currency.symbol}${localPrice.toFixed(minimumFractionDigits)}`
  }
}

/**
 * 获取价格显示文本
 * @param language 语言代码
 * @returns 本地化的"仅需 X"文本
 */
export function getPriceText(language: string): string {
  const localizedPrice = getLocalizedPrice(language)
  
  // 根据语言返回相应的文本格式
  const priceTexts: Record<string, string> = {
    zh: `仅需 ${localizedPrice}`,
    en: `Only ${localizedPrice}`,
    ja: `わずか${localizedPrice}`,
    ko: `단 ${localizedPrice}`,
    de: `Nur ${localizedPrice}`,
    fr: `Seulement ${localizedPrice}`,
    es: `Solo ${localizedPrice}`
  }
  
  return priceTexts[language] || priceTexts.en
}

/**
 * 获取货币信息
 * @param language 语言代码
 * @returns 货币信息对象
 */
export function getCurrencyInfo(language: string): CurrencyInfo {
  return currencies[language] || currencies.en
}