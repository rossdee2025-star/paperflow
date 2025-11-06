'use client'

import React from 'react'
import Avatar from '../../components/Avatar'
import { extendedDriverLicenseDatabase } from '../../lib/templates/extendedDriverLicenseDatabase'
import styles from '../../components/ExtendedLicenseCard.module.css'

export default function DemoPage() {
  // 选择几个最具代表性的驾照模板进行展示
  const featuredLicenses = [
    'serbia',
    'israel', 
    'usa_west_virginia',
    'tunisia',
    'luxembourg',
    'australia_nt'
  ]

  const renderDemoCard = (licenseId: string) => {
    const license = extendedDriverLicenseDatabase.find(l => l.id === licenseId)
    if (!license) return null

    const cardClassName = `${styles.licenseCard} ${styles[license.id]}`
    const photoPosition = license.layout.frontSide.photoPosition
    const isRightAligned = photoPosition === 'right'
    const isRTL = license.language === 'ar' || license.language === 'he'
    
    return (
      <div className="flex flex-col items-center space-y-4">
        <div className={cardClassName} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
          {/* Photo */}
          <div className={isRightAligned ? styles.photoAreaRight : styles.photoArea}>
            <Avatar 
              name={`${license.sampleData.firstName || license.sampleData.nombres || license.sampleData.givenNames || 'John'} ${license.sampleData.lastName || license.sampleData.apellidos || license.sampleData.surname || 'Doe'}`}
              size={64}
            />
          </div>

          {/* Content */}
          <div className={styles.contentArea}>
            <div className={styles.header}>
              {license.nameLocal}
            </div>

            <div className={styles.fields}>
              {Object.entries(license.fields).slice(0, 6).map(([fieldKey, field]) => {
                const value = license.sampleData[fieldKey]
                if (!value) return null
                
                return (
                  <div key={fieldKey} className={styles.field}>
                    <div className={styles.fieldLabel}>{field.labelLocal}</div>
                    <div className={styles.fieldValue}>{value}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Security Features */}
          {license.format.hasHologram && <div className={styles.hologram}></div>}
          {license.format.hasChip && <div className={styles.chip}></div>}
          {license.format.hasMagneticStripe && <div className={styles.magneticStripe}></div>}
          {license.format.hasBarcode && <div className={styles.barcode}></div>}
        </div>

        {/* Info */}
        <div className="text-center">
          <h3 className="font-semibold text-gray-800">
            {license.country} {license.region && `- ${license.region}`}
          </h3>
          <div className="flex justify-center space-x-2 mt-2">
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {license.countryCode}
            </span>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
              {license.language.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              International Driver License Gallery
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Professional CSS recreations of authentic driver licenses from around the world
            </p>
            <div className="flex justify-center space-x-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{extendedDriverLicenseDatabase.length}</div>
                <div className="text-sm text-gray-600">Templates</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">12+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">6</div>
                <div className="text-sm text-gray-600">Languages</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Templates */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Templates
          </h2>
          <p className="text-gray-600">
            Showcasing the diversity and authenticity of our driver license collection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {featuredLicenses.map((licenseId) => (
            <div key={licenseId}>
              {renderDemoCard(licenseId)}
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pure CSS Design</h3>
              <p className="text-gray-600">
                No external images required. All designs are created using pure CSS for maximum performance.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">International Support</h3>
              <p className="text-gray-600">
                Supports multiple languages including Arabic, Hebrew, and various European languages.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Authentic Security Features</h3>
              <p className="text-gray-600">
                Includes realistic security elements like holograms, chips, and barcodes for maximum authenticity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Explore the Full Collection
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Discover all {extendedDriverLicenseDatabase.length} driver license templates from around the world
            </p>
            <div className="space-x-4">
              <a
                href="/extended-samples"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 transition-colors"
              >
                View Gallery
              </a>
              <a
                href="/samples"
                className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-blue-600 transition-colors"
              >
                Original Samples
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}