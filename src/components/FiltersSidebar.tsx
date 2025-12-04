'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { X } from 'lucide-react'

export default function FiltersSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    state: searchParams.get('state') || '',
    type: searchParams.get('type') || '',
  })

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v)
    })
    
    router.push(`/colleges?${params.toString()}`)
  }

  const clearFilters = () => {
    setFilters({ city: '', state: '', type: '' })
    router.push('/colleges')
  }

  return (
    <div className="card sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">City</label>
          <input
            type="text"
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            placeholder="Enter city"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">State</label>
          <input
            type="text"
            value={filters.state}
            onChange={(e) => handleFilterChange('state', e.target.value)}
            placeholder="Enter state"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Type</label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="input-field"
          >
            <option value="">All Types</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
            <option value="Deemed">Deemed</option>
          </select>
        </div>
      </div>
    </div>
  )
}

