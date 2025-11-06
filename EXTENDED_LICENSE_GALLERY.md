# Extended International Driver License Template Gallery

## 概述

基于 [roposh.com](https://roposh.com/product-category/drivers-license-template/) 的商业驾照模板，我们创建了一个全面的国际驾照模板库。这个系统使用纯CSS重现了来自世界各地的真实驾照设计，包括正面和背面视图。

## 功能特性

### 🌍 国际覆盖
- **12+ 个国家和地区**：塞尔维亚、澳大利亚北领地、美国西弗吉尼亚州、卢森堡、以色列、突尼斯、佛得角、乌拉圭、墨西哥、秘鲁、伊拉克、莱索托等
- **多语言支持**：包括阿拉伯文、希伯来文、西班牙文、法文、葡萄牙文、英文等
- **RTL（从右到左）布局**：支持阿拉伯文和希伯来文的正确排版

### 🎨 真实的视觉设计
- **国家特色配色**：每个国家都有独特的颜色方案和渐变
- **安全功能**：全息图、芯片、磁条、条形码等安全元素
- **正确的照片比例**：标准3:4证件照比例
- **响应式设计**：在不同设备上完美显示

### 🔧 技术特性
- **纯CSS实现**：无需外部图片依赖
- **TypeScript类型安全**：完整的类型定义和接口
- **模块化组件**：可重用的组件架构
- **智能头像生成**：基于姓名的智能颜色生成

## 数据库结构

### ExtendedDriverLicenseTemplate 接口

```typescript
interface ExtendedDriverLicenseTemplate {
  id: string
  country: string
  countryCode: string
  region?: string
  name: string
  nameLocal: string
  language: string
  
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

  fields: {
    [key: string]: {
      label: string
      labelLocal: string
      required: boolean
      type: 'text' | 'date' | 'code' | 'number' | 'address'
    }
  }

  sampleData: {
    [key: string]: string | undefined
  }

  securityFeatures: {
    watermark?: string
    microtext?: string
    uvInk?: boolean
    hologram?: string
    rfidChip?: boolean
  }
}
```

## 已实现的驾照模板

### 欧洲
1. **塞尔维亚** (`serbia`) - 淡紫色设计，西里尔文字
2. **卢森堡** (`luxembourg`) - 粉色设计，法文

### 北美洲
3. **美国西弗吉尼亚州** (`usa_west_virginia`) - 海军蓝设计
4. **墨西哥** (`mexico`) - 绿色设计，西班牙文

### 南美洲
5. **乌拉圭** (`uruguay`) - 蓝色设计，西班牙文
6. **秘鲁** (`peru`) - 红色设计，西班牙文

### 非洲
7. **突尼斯** (`tunisia`) - 红色设计，阿拉伯文，RTL布局
8. **佛得角** (`cabo_verde`) - 蓝色设计，葡萄牙文
9. **莱索托** (`lesotho`) - 蓝绿色设计，英文

### 中东
10. **以色列** (`israel`) - 蓝色设计，希伯来文，RTL布局
11. **伊拉克** (`iraq`) - 红黑色设计，阿拉伯文，RTL布局

### 大洋洲
12. **澳大利亚北领地** (`australia_nt`) - 橙色设计，英文

## 组件架构

### 主要组件

1. **ExtendedDriverLicenseSamples** - 详细视图组件
   - 完整的驾照信息展示
   - 正面和背面视图
   - 技术规格展示
   - 搜索和过滤功能

2. **LicenseGallery** - 快速浏览组件
   - 缩放的驾照卡片
   - 网格布局
   - 悬停效果

3. **Avatar** - 智能头像组件
   - 基于姓名的颜色生成
   - 3:4证件照比例
   - 多语言姓名支持

### CSS模块

**ExtendedLicenseCard.module.css** 包含：
- 基础驾照卡片样式
- 国家特定的配色方案
- 安全功能样式（全息图、芯片、磁条等）
- RTL语言支持
- 响应式布局
- 动画效果

## 使用方法

### 基本使用

```tsx
import { ExtendedDriverLicenseSamples } from '@/components/ExtendedDriverLicenseSamples'

function MyPage() {
  return (
    <div>
      <ExtendedDriverLicenseSamples searchQuery="" />
    </div>
  )
}
```

### 快速浏览模式

```tsx
import { LicenseGallery } from '@/components/LicenseGallery'

function MyPage() {
  return (
    <div>
      <LicenseGallery />
    </div>
  )
}
```

## 访问地址

- **扩展样本页面**: `http://localhost:3003/extended-samples`
- **详细视图**: 切换到"Detailed"模式
- **快速浏览**: 默认"Gallery"模式

## 样式特性

### 国家特定的配色方案

每个国家都有独特的视觉标识：

- **塞尔维亚**: 紫色渐变 (`#E6E6FA` → `#DDA0DD`)
- **澳大利亚NT**: 橙色渐变 (`#FF6B35` → `#FFA07A`)
- **美国西弗吉尼亚**: 深蓝渐变 (`#003366` → `#87CEEB`)
- **卢森堡**: 粉色渐变 (`#FF6B9D` → `#FFB6C1`)
- **以色列**: 蓝色渐变，RTL布局
- **突尼斯**: 红色渐变，阿拉伯文，RTL布局

### 安全功能

- **全息图**: 彩虹色圆形效果
- **芯片**: 金色矩形
- **磁条**: 黑色条纹
- **条形码**: 黑白条纹图案

### 响应式设计

- 桌面: 完整尺寸显示
- 平板: 适中缩放
- 手机: 紧凑布局

## 扩展功能

### 添加新的驾照模板

1. 在 `extendedDriverLicenseDatabase.ts` 中添加新模板
2. 在 `ExtendedLicenseCard.module.css` 中添加样式
3. 配置字段映射和样本数据

### 自定义样式

每个驾照模板都可以通过CSS类名进行完全自定义：

```css
.yourCountryId {
  background: linear-gradient(135deg, #yourColor1, #yourColor2);
  color: #yourTextColor;
  border: 2px solid #yourBorderColor;
}
```

## 技术亮点

1. **零图片依赖**: 完全使用CSS生成视觉效果
2. **国际化支持**: 支持多种语言和文字方向
3. **类型安全**: 完整的TypeScript类型定义
4. **性能优化**: 纯CSS实现，无网络请求
5. **可扩展性**: 模块化设计，易于添加新模板

## 数据来源

所有驾照设计都基于 [roposh.com](https://roposh.com/product-category/drivers-license-template/) 的商业模板进行CSS重现，确保视觉效果的真实性和专业性。

## 未来计划

- [ ] 添加更多欧洲国家模板
- [ ] 实现美国各州驾照模板
- [ ] 添加亚洲国家模板
- [ ] 支持驾照验证功能
- [ ] 实现PDF导出功能
- [ ] 添加交互式编辑功能