import React, { useState } from 'react'
import Avatar from './Avatar'
import { extendedDriverLicenseDatabase, ExtendedDriverLicenseTemplate } from '../lib/templates/extendedDriverLicenseDatabase'
import styles from './ExtendedLicenseCard.module.css'

interface ExtendedDriverLicenseSamplesProps {
  searchQuery?: string
}

export function ExtendedDriverLicenseSamples({ searchQuery = '' }: ExtendedDriverLicenseSamplesProps) {
  const [selectedLicense, setSelectedLicense] = useState<string | null>(null)
  const [showBackSide, setShowBackSide] = useState<{[key: string]: boolean}>({})

  // Filter licenses based on search query
  const filteredLicenses = extendedDriverLicenseDatabase.filter(license =>
    license.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    license.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    license.nameLocal.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (license.region && license.region.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const toggleSide = (licenseId: string) => {
    setShowBackSide(prev => ({
      ...prev,
      [licenseId]: !prev[licenseId]
    }))
  }

  const renderLicenseCard = (license: ExtendedDriverLicenseTemplate, isBack: boolean = false) => {
    const cardClassName = `${styles.licenseCard} ${styles[license.id]}`
    
    if (isBack && license.layout.backSide) {
      return (
        <div className={`${cardClassName} ${styles.backSide}`}>
          <div className={styles.header}>
            {license.nameLocal} - Back Side
          </div>
          
          {license.layout.backSide.hasEndorsements && (
            <div className={styles.endorsements}>
              <h4>Endorsements / Kategorije / Categorías</h4>
              <p>None / Nema / Ninguna</p>
            </div>
          )}
          
          {license.layout.backSide.hasRestrictions && (
            <div className={styles.restrictions}>
              <h4>Restrictions / Ograničenja / Restricciones</h4>
              <p>Must wear corrective lenses / Mora nositi naočare / Debe usar lentes correctivos</p>
            </div>
          )}
          
          {license.layout.backSide.hasSignature && (
            <div className={styles.signature}>
              Signature / Potpis / Firma: ___________________
            </div>
          )}
          
          {license.layout.backSide.hasBarcode && (
            <div className={styles.barcode}></div>
          )}
          
          {license.format.hasHologram && <div className={styles.hologram}></div>}
        </div>
      )
    }

    // Front side
    const photoPosition = license.layout.frontSide.photoPosition
    const isRightAligned = photoPosition === 'right'
    const isRTL = license.language === 'ar' || license.language === 'he'
    
    return (
      <div className={cardClassName} style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
        {/* Photo */}
        <div className={isRightAligned ? styles.photoAreaRight : styles.photoArea}>
          <Avatar 
            name={`${license.sampleData.firstName || license.sampleData.nombres || license.sampleData.givenNames || 'John'} ${license.sampleData.lastName || license.sampleData.apellidos || license.sampleData.surname || 'Doe'}`}
            size={64}
            className="license-photo"
          />
        </div>

        {/* Content */}
        <div className={styles.contentArea}>
          {/* Header */}
          <div className={styles.header}>
            {license.nameLocal}
          </div>

          {/* Fields */}
          <div className={styles.fields}>
            {Object.entries(license.fields).slice(0, 8).map(([fieldKey, field]) => {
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
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Extended International Driver License Templates
        </h2>
        <p className="text-gray-600 mb-6">
          Comprehensive collection of driver license designs from around the world with front and back views
        </p>
        <div className="text-sm text-gray-500 mb-8">
          Found {filteredLicenses.length} license templates
        </div>
      </div>

      <div className="grid gap-8 md:gap-12">
        {filteredLicenses.map((license) => (
          <div key={license.id} className="bg-white p-6 rounded-lg shadow-lg">
            {/* License Info Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-800">
                  {license.country} {license.region && `- ${license.region}`}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {license.countryCode}
                  </span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {license.language.toUpperCase()}
                  </span>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                    {license.format.cardType}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-2">
                <span className="font-medium">Local Name:</span> {license.nameLocal}
              </p>
              
              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {license.format.hasPhoto && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">📷 Photo</span>
                )}
                {license.format.hasHologram && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">✨ Hologram</span>
                )}
                {license.format.hasChip && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">💳 Chip</span>
                )}
                {license.format.hasMagneticStripe && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">🔲 Magnetic</span>
                )}
                {license.format.hasBarcode && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">📊 Barcode</span>
                )}
                {license.format.hasQrCode && (
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">📱 QR Code</span>
                )}
              </div>
            </div>

            {/* License Cards */}
            <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
              {/* Front Side */}
              <div className="flex flex-col items-center">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Front Side</h4>
                {renderLicenseCard(license, false)}
              </div>

              {/* Back Side (if available) */}
              {license.layout.backSide && (
                <div className="flex flex-col items-center">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Back Side</h4>
                  {renderLicenseCard(license, true)}
                </div>
              )}
            </div>

            {/* Interactive Toggle for Mobile */}
            {license.layout.backSide && (
              <div className="mt-4 text-center lg:hidden">
                <button
                  onClick={() => toggleSide(license.id)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                >
                  {showBackSide[license.id] ? 'Show Front' : 'Show Back'}
                </button>
              </div>
            )}

            {/* Technical Details */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <details className="group">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                  Technical Specifications
                </summary>
                <div className="mt-3 text-xs text-gray-600 space-y-2">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <strong>Size:</strong> {license.format.size}
                    </div>
                    <div>
                      <strong>Orientation:</strong> {license.format.orientation}
                    </div>
                    <div>
                      <strong>Photo Position:</strong> {license.layout.frontSide.photoPosition}
                    </div>
                    <div>
                      <strong>Text Layout:</strong> {license.layout.frontSide.textLayout}
                    </div>
                  </div>
                  
                  {license.securityFeatures && (
                    <div className="mt-3">
                      <strong>Security Features:</strong>
                      <ul className="list-disc list-inside ml-2 mt-1">
                        {license.securityFeatures.watermark && (
                          <li>Watermark: {license.securityFeatures.watermark}</li>
                        )}
                        {license.securityFeatures.hologram && (
                          <li>Hologram: {license.securityFeatures.hologram}</li>
                        )}
                        {license.securityFeatures.microtext && (
                          <li>Microtext: {license.securityFeatures.microtext}</li>
                        )}
                        {license.securityFeatures.uvInk && (
                          <li>UV Ink: Yes</li>
                        )}
                        {license.securityFeatures.rfidChip && (
                          <li>RFID Chip: Yes</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            </div>
          </div>
        ))}
      </div>

      {filteredLicenses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No license templates found matching your search.</p>
        </div>
      )}
    </div>
  )
}