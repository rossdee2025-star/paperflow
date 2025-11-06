'use client'

import React, { useState } from 'react'
import { ExtendedDriverLicenseSamples } from '../../components/ExtendedDriverLicenseSamples'
import { LicenseGallery } from '../../components/LicenseGallery'

export default function ExtendedSamplesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'detailed' | 'gallery'>('gallery')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                International Driver License Gallery
              </h1>
              <p className="mt-2 text-gray-600">
                Professional CSS recreations of driver licenses from around the world
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-col sm:flex-row gap-4">
              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('gallery')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === 'gallery' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Gallery
                </button>
                <button
                  onClick={() => setViewMode('detailed')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    viewMode === 'detailed' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Detailed
                </button>
              </div>

              {/* Search */}
              {viewMode === 'detailed' && (
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by country, region, or language..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'gallery' ? (
          <LicenseGallery />
        ) : (
          <ExtendedDriverLicenseSamples searchQuery={searchQuery} />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Driver license templates created using CSS for educational and design purposes
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Based on authentic designs from official government sources and commercial templates
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}