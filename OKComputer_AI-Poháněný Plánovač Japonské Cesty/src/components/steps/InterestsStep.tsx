import React from 'react'
import { motion } from 'framer-motion'
import { useTravel } from '../../context/TravelContext'
import { 
  Castle, ShoppingBag, Utensils, Mountain, Camera, Gamepad2, 
  Music, Palette, TreePine, Building, Ship, Sparkles 
} from 'lucide-react'

const InterestsStep: React.FC = () => {
  const { preferences, setPreferences } = useTravel()

  const interestCategories = [
    {
      id: 'theme-parks',
      title: 'Theme Parks & Entertainment',
      icon: Gamepad2,
      description: 'Universal Studios, DisneySea, anime attractions',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 'shopping',
      title: 'Shopping & Fashion',
      icon: ShoppingBag,
      description: 'Harajuku, Shibuya, Ginza, electronics',
      color: 'bg-pink-100 text-pink-600'
    },
    {
      id: 'temples',
      title: 'Temples & Shrines',
      icon: Castle,
      description: 'Historic temples, traditional architecture',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      id: 'food',
      title: 'Culinary Experiences',
      icon: Utensils,
      description: 'Sushi, ramen, street food, tea ceremony',
      color: 'bg-red-100 text-red-600'
    },
    {
      id: 'nature',
      title: 'Nature & Outdoors',
      icon: TreePine,
      description: 'Mount Fuji, gardens, hiking trails',
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 'mountains',
      title: 'Mountains & Hiking',
      icon: Mountain,
      description: 'Alpine routes, hot springs, scenic views',
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      id: 'photography',
      title: 'Photography & Instagram',
      icon: Camera,
      description: 'Scenic spots, cherry blossoms, urban views',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'anime',
      title: 'Anime & Pop Culture',
      icon: Sparkles,
      description: 'Akihabara, Ghibli Museum, manga cafes',
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      id: 'museums',
      title: 'Museums & Art',
      icon: Palette,
      description: 'Traditional and contemporary art galleries',
      color: 'bg-violet-100 text-violet-600'
    },
    {
      id: 'architecture',
      title: 'Modern Architecture',
      icon: Building,
      description: 'Skyscrapers, unique buildings, city design',
      color: 'bg-gray-100 text-gray-600'
    },
    {
      id: 'cruises',
      title: 'Cruises & Water Activities',
      icon: Ship,
      description: 'River cruises, aquariums, coastal areas',
      color: 'bg-cyan-100 text-cyan-600'
    },
    {
      id: 'nightlife',
      title: 'Nightlife & Entertainment',
      icon: Music,
      description: 'Bars, clubs, live music, karaoke',
      color: 'bg-amber-100 text-amber-600'
    }
  ]

  const toggleInterest = (interestId: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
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
          What interests you most about Japan?
        </h3>
        <p className="text-zen-600">
          Select all that apply - we'll customize your itinerary based on your preferences
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {interestCategories.map((category) => {
          const IconComponent = category.icon
          const isSelected = preferences.interests.includes(category.id)
          
          return (
            <motion.div
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`interest-card ${isSelected ? 'selected' : ''}`}
              onClick={() => toggleInterest(category.id)}
            >
              <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mb-4`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h4 className="font-semibold text-zen-800 mb-2">{category.title}</h4>
              <p className="text-sm text-zen-600">{category.description}</p>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 bg-sakura-500 rounded-full flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="text-center mt-8">
        <p className="text-zen-600">
          Selected interests: {preferences.interests.length}
        </p>
      </div>
    </motion.div>
  )
}

export default InterestsStep