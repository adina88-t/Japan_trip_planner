import React from 'react'
import { motion } from 'framer-motion'
import { useTravel } from '../../context/TravelContext'
import { Check, MapPin, Calendar, Users, DollarSign, Heart, Coffee } from 'lucide-react'

const ReviewStep: React.FC = () => {
  const { preferences } = useTravel()

  const interestLabels: { [key: string]: string } = {
    'theme-parks': 'Theme Parks & Entertainment',
    'shopping': 'Shopping & Fashion',
    'temples': 'Temples & Shrines',
    'food': 'Culinary Experiences',
    'nature': 'Nature & Outdoors',
    'mountains': 'Mountains & Hiking',
    'photography': 'Photography & Instagram',
    'anime': 'Anime & Pop Culture',
    'museums': 'Museums & Art',
    'architecture': 'Modern Architecture',
    'cruises': 'Cruises & Water Activities',
    'nightlife': 'Nightlife & Entertainment'
  }

  const budgetLabels: { [key: string]: string } = {
    'budget': 'Budget (¥8,000-12,000/day)',
    'medium': 'Mid-range (¥15,000-25,000/day)',
    'luxury': 'Luxury (¥30,000+/day)'
  }

  const seasonLabels: { [key: string]: string } = {
    'spring': 'Spring (Mar-May) 🌸',
    'summer': 'Summer (Jun-Aug) 🏮',
    'autumn': 'Autumn (Sep-Nov) 🍁',
    'winter': 'Winter (Dec-Feb) ❄️'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-zen-800 mb-2">
          Review Your Preferences
        </h3>
        <p className="text-zen-600">
          Here's what you've told us about your dream Japan trip
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="card">
          <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-sakura-500" />
            Trip Overview
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zen-600">Duration:</span>
              <span className="font-medium">{preferences.duration} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zen-600">Travelers:</span>
              <span className="font-medium">{preferences.travelers} people</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zen-600">Season:</span>
              <span className="font-medium">{seasonLabels[preferences.season]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zen-600">Budget:</span>
              <span className="font-medium">{budgetLabels[preferences.budget]}</span>
            </div>
          </div>
        </div>

        {/* Accommodation & Pace */}
        <div className="card">
          <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
            <Coffee className="w-5 h-5 mr-2 text-sakura-500" />
            Travel Style
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zen-600">Accommodation:</span>
              <span className="font-medium capitalize">{preferences.accommodation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zen-600">Travel Pace:</span>
              <span className="font-medium capitalize">{preferences.pace}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zen-600">Mobility:</span>
              <span className="font-medium">
                {preferences.mobility === 'no-limits' ? 'No Limitations' : 
                 preferences.mobility === 'moderate' ? 'Moderate' : 'Limited'}
              </span>
            </div>
            {preferences.dietary.length > 0 && (
              <div>
                <span className="text-zen-600">Dietary:</span>
                <div className="mt-1">
                  {preferences.dietary.map(diet => (
                    <span key={diet} className="inline-block bg-sakura-100 text-sakura-700 px-2 py-1 rounded text-sm mr-2 mb-1">
                      {diet}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Interests */}
        <div className="card md:col-span-2">
          <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-sakura-500" />
            Your Interests ({preferences.interests.length} selected)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {preferences.interests.map(interest => (
              <motion.div
                key={interest}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center p-3 bg-sakura-50 rounded-lg"
              >
                <Check className="w-4 h-4 text-sakura-500 mr-2" />
                <span className="text-sm font-medium text-zen-800">
                  {interestLabels[interest]}
                </span>
              </motion.div>
            ))}
          </div>
          {preferences.interests.length === 0 && (
            <p className="text-zen-600 text-center py-4">No interests selected</p>
          )}
        </div>

        {/* Special Requests */}
        {preferences.specialRequests && (
          <div className="card md:col-span-2">
            <h4 className="font-semibold text-zen-800 mb-4">Special Requests</h4>
            <p className="text-zen-600 bg-zen-50 p-4 rounded-lg">
              {preferences.specialRequests}
            </p>
          </div>
        )}
      </div>

      <div className="text-center mt-8 p-6 bg-gradient-to-r from-sakura-50 to-zen-50 rounded-xl">
        <h4 className="font-semibold text-zen-800 mb-2">Ready to generate your personalized itinerary!</h4>
        <p className="text-zen-600">
          Our AI will create a detailed day-by-day plan based on your preferences
        </p>
      </div>
    </motion.div>
  )
}

export default ReviewStep