import React from 'react'
import { motion } from 'framer-motion'
import { useTravel } from '../../context/TravelContext'
import { Calendar, Users, DollarSign, MapPin } from 'lucide-react'

const BasicInfoStep: React.FC = () => {
  const { preferences, setPreferences } = useTravel()

  const handleInputChange = (field: string, value: any) => {
    setPreferences(prev => ({ ...prev, [field]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-zen-800 mb-2">
          Let's start with the basics
        </h3>
        <p className="text-zen-600">
          Tell us about your travel plans to create the perfect Japan experience
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Trip Duration */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-3">
            <Calendar className="w-5 h-5 inline mr-2 text-sakura-500" />
            How many days will you spend in Japan?
          </label>
          <div className="flex items-center space-x-4">
            <input
              type="range"
              min="3"
              max="21"
              value={preferences.duration}
              onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
              className="flex-1 h-2 bg-zen-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-2xl font-bold text-sakura-500 min-w-[3rem]">
              {preferences.duration} days
            </span>
          </div>
        </div>

        {/* Number of Travelers */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-3">
            <Users className="w-5 h-5 inline mr-2 text-sakura-500" />
            How many travelers?
          </label>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleInputChange('travelers', Math.max(1, preferences.travelers - 1))}
              className="w-10 h-10 rounded-full bg-zen-100 hover:bg-zen-200 flex items-center justify-center transition-colors"
            >
              -
            </button>
            <span className="text-2xl font-bold text-sakura-500 min-w-[3rem] text-center">
              {preferences.travelers}
            </span>
            <button
              onClick={() => handleInputChange('travelers', Math.min(10, preferences.travelers + 1))}
              className="w-10 h-10 rounded-full bg-zen-100 hover:bg-zen-200 flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* Budget Range */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <DollarSign className="w-5 h-5 inline mr-2 text-sakura-500" />
            What's your budget range?
          </label>
          <div className="space-y-3">
            {[
              { value: 'budget', label: 'Budget (¥8,000-12,000/day)', description: 'Hostels, convenience store meals, public transport' },
              { value: 'medium', label: 'Mid-range (¥15,000-25,000/day)', description: 'Business hotels, local restaurants, JR Pass' },
              { value: 'luxury', label: 'Luxury (¥30,000+/day)', description: 'Premium hotels, fine dining, private tours' }
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                  preferences.budget === option.value
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300'
                }`}
              >
                <input
                  type="radio"
                  name="budget"
                  value={option.value}
                  checked={preferences.budget === option.value}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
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

        {/* Travel Season */}
        <div className="card">
          <label className="block text-sm font-medium text-zen-700 mb-4">
            <MapPin className="w-5 h-5 inline mr-2 text-sakura-500" />
            When are you planning to visit?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'spring', label: 'Spring', description: 'Mar-May', icon: '🌸' },
              { value: 'summer', label: 'Summer', description: 'Jun-Aug', icon: '🏮' },
              { value: 'autumn', label: 'Autumn', description: 'Sep-Nov', icon: '🍁' },
              { value: 'winter', label: 'Winter', description: 'Dec-Feb', icon: '❄️' }
            ].map((season) => (
              <button
                key={season.value}
                onClick={() => handleInputChange('season', season.value)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  preferences.season === season.value
                    ? 'border-sakura-500 bg-sakura-50'
                    : 'border-zen-200 hover:border-zen-300 hover:bg-zen-50'
                }`}
              >
                <div className="text-2xl mb-1">{season.icon}</div>
                <div className="font-medium text-zen-800">{season.label}</div>
                <div className="text-sm text-zen-600">{season.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default BasicInfoStep