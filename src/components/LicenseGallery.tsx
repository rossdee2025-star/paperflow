'use client'

import React, { useState } from 'react'
import Avatar from './Avatar'
import { extendedDriverLicenseDatabase, ExtendedDriverLicenseTemplate } from '../lib/templates/extendedDriverLicenseDatabase'
import styles from './ExtendedLicenseCard.module.css'

export function LicenseGallery() {
  const [hoveredLicense, setHoveredLicense] = useState<string | null>(null)

  const renderMiniCard = (license: ExtendedDriverLicenseTemplate) => {
    const cardClassName = `${styles.licenseCard} ${styles[license.id]}`
    const photoPosition = license.layout.frontSide.photoPosition
    const isRightAligned = photoPosition === 'right'
    const isRTL = license.language === 'ar' || license.language === 'he'
    
    return (
      <div 
        className={cardClassName} 
        style={{ 
          direction: isRTL ? 'rtl' : 'ltr',
          transform: 'scale(0.75)',
          transformOrigin: 'center',
          margin: '0 auto'
        }}
        onMouseEnter={() => setHoveredLicense(license.id)}
        onMouseLeave={() => setHoveredLicense(null)}
      >
        {/* Photo */}
        <div className={isRightAligned ? styles.photoAreaRight : styles.photoArea}>
          <Avatar 
            name={`${license.sampleData.firstName || license.sampleData.nombres || license.sampleData.givenNames || 'John'} ${license.sampleData.lastName || license.sampleData.apellidos || license.sampleData.surname || 'Doe'}`}
            size={48}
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

        {/* Hover overlay */}
        {hoveredLicense === license.id && (
          <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center rounded-lg">
            <div className="bg-white bg-opacity-90 px-3 py-2 rounded text-xs font-medium">
              {license.country} {license.region && `- ${license.region}`}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Quick Gallery View
        </h2>
        <p className="text-gray-600 mb-6">
          {extendedDriverLicenseDatabase.length} international driver license templates
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {extendedDriverLicenseDatabase.map((license) => (
          <div key={license.id} className="flex flex-col items-center">
            <div className="mb-3 text-center">
              <h3 className="text-sm font-medium text-gray-800 truncate max-w-full">
                {license.country}
              </h3>
              {license.region && (
                <p className="text-xs text-gray-600 truncate max-w-full">{license.region}</p>
              )}
            </div>
            
            <div className="relative rounded-lg shadow-lg bg-white p-2" style={{ width: '280px', height: '180px' }}>
              <div className="w-full h-full flex items-center justify-center overflow-hidden">
                {renderMiniCard(license)}
              </div>
            </div>
            
            <div className="mt-3 flex justify-center space-x-1">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {license.countryCode}
              </span>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                {license.language.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}