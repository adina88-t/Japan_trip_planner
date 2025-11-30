import React from 'react'
import { motion } from 'framer-motion'
import { useTravel } from '../../context/TravelContext'
import { Bed, Coffee, Wheat, Footprints, Clock } from 'lucide-react'

const PreferencesStep: React.FC = () => {
  const { preferences, setPreferences } = useTravel()

  const handleInputChange = (field: string, value: any) => {
    setPreferences(prev => ({ ...prev, [field]: value }))
  }

  const handleDietaryChange = (dietary: string) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(dietary)
        ? prev.dietary.filter(d => d !== dietary)
        : [...prev.dietary, dietary]
    }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-zen-800 mb-2">
          Fine-tune your travel preferences
        </h3>
        <p className="text-zen-600">
          Help us understand your travel style and requirements
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Accommodation Preference */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <Bed className="w-5 h-5 inline mr-2 text-sakura-500" />
            Accommodation Style
          </label>
          <div className="space-y-3">
            {[
              { value: 'hotel', label: 'Modern Hotels', description: 'Western-style amenities and comfort' },
              { value: 'ryokan', label: 'Traditional Ryokan', description: 'Authentic Japanese experience with tatami rooms' },
              { value: 'mixed', label: 'Mixed Experience', description: 'Combination of modern and traditional' }
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  preferences.accommodation === option.value
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300'
                }`}
              >
                <input
                  type="radio"
                  name="accommodation"
                  value={option.value}
                  checked={preferences.accommodation === option.value}
                  onChange={(e) => handleInputChange('accommodation', e.target.value)}
                  className="mt-1 mr-3 text-sakura-500"
                />
                <div>
                  <div className="font-medium text-zen-800">{option.label}</div>
                  <div className="text-sm text-zen-600 mt-1">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Travel Pace */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <Clock className="w-5 h-5 inline mr-2 text-sakura-500" />
            Travel Pace
          </label>
          <div className="space-y-3">
            {[
              { value: 'relaxed', label: 'Relaxed', description: '2-3 activities per day, plenty of downtime' },
              { value: 'moderate', label: 'Moderate', description: '4-5 activities per day, balanced schedule' },
              { value: 'intense', label: 'Intense', description: '6+ activities per day, full exploration' }
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  preferences.pace === option.value
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300'
                }`}
              >
                <input
                  type="radio"
                  name="pace"
                  value={option.value}
                  checked={preferences.pace === option.value}
                  onChange={(e) => handleInputChange('pace', e.target.value)}
                  className="mt-1 mr-3 text-sakura-500"
                />
                <div>
                  <div className="font-medium text-zen-800">{option.label}</div>
                  <div className="text-sm text-zen-600 mt-1">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Dietary Restrictions */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <Wheat className="w-5 h-5 inline mr-2 text-sakura-500" />
            Dietary Preferences
          </label>
          <div className="space-y-3">
            {[
              { value: 'vegetarian', label: 'Vegetarian', description: 'No meat or fish' },
              { value: 'vegan', label: 'Vegan', description: 'No animal products' },
              { value: 'halal', label: 'Halal', description: 'Islamic dietary laws' },
              { value: 'gluten-free', label: 'Gluten-free', description: 'No wheat or gluten' }
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  preferences.dietary.includes(option.value)
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={preferences.dietary.includes(option.value)}
                  onChange={() => handleDietaryChange(option.value)}
                  className="mt-1 mr-3 text-sakura-500"
                />
                <div>
                  <div className="font-medium text-zen-800">{option.label}</div>
                  <div className="text-sm text-zen-600 mt-1">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Mobility Requirements */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <Footprints className="w-5 h-5 inline mr-2 text-sakura-500" />
            Mobility Requirements
          </label>
          <div className="space-y-3">
            {[
              { value: 'no-limits', label: 'No Physical Limitations', description: 'Can handle stairs and long walks' },
              { value: 'moderate', label: 'Moderate Mobility', description: 'Prefers elevators, some walking breaks' },
              { value: 'limited', label: 'Limited Mobility', description: 'Requires wheelchair access, minimal walking' }
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  preferences.mobility === option.value
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300'
                }`}
              >
                <input
                  type="radio"
                  name="mobility"
                  value={option.value}
                  checked={preferences.mobility === option.value}
                  onChange={(e) => handleInputChange('mobility', e.target.value)}
                  className="mt-1 mr-3 text-sakura-500"
                />
                <div>
                  <div className="font-medium text-zen-800">{option.label}</div>
                  <div className="text-sm text-zen-600 mt-1">{option.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Special Requests */}
      <div className="card">
        <label className="block text-sm font-medium text-zen-700 mb-3">
          <Coffee className="w-5 h-5 inline mr-2 text-sakura-500" />
          Special Requests or Additional Information
        </label>
        <textarea
          value={preferences.specialRequests}
          onChange={(e) => handleInputChange('specialRequests', e.target.value)}
          placeholder="Tell us about any special occasions, must-see places, or specific requirements..."
          className="input-field h-24 resize-none"
        />
        <p className="text-sm text-zen-600 mt-2">
          Optional: Any additional details to help us create your perfect itinerary
        </p>
      </div>
    </motion.div>
  )
}

export default PreferencesStep