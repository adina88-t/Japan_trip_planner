import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTravel } from '../context/TravelContext'
import { 
  MapPin, Clock, DollarSign, Utensils, Train, Camera, ShoppingBag,
  ChevronDown, ChevronUp, Download, Share2, Heart 
} from 'lucide-react'

const Itinerary: React.FC = () => {
  const { itinerary, preferences } = useTravel()
  const [expandedDays, setExpandedDays] = useState<number[]>([1])
  const [saved, setSaved] = useState(false)

  if (!itinerary) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-zen-800 mb-4">No itinerary found</h2>
        <p className="text-zen-600">Please complete the questionnaire first.</p>
      </div>
    )
  }

  const toggleDay = (day: number) => {
    setExpandedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    )
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDownload = () => {
    // In a real app, this would generate a PDF
    alert('PDF download feature coming soon!')
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'food': return Utensils
      case 'transport': return Train
      case 'shopping': return ShoppingBag
      case 'sightseeing': return Camera
      default: return MapPin
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'food': return 'bg-orange-100 text-orange-600'
      case 'transport': return 'bg-blue-100 text-blue-600'
      case 'shopping': return 'bg-pink-100 text-pink-600'
      case 'sightseeing': return 'bg-green-100 text-green-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h1 className="text-3xl font-display font-bold text-zen-800 mb-4">
            {itinerary.overview.title}
          </h1>
          <p className="text-zen-600 text-lg mb-6">
            {itinerary.overview.description}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-sakura-500">{itinerary.overview.totalDays}</div>
              <div className="text-sm text-zen-600">Days</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sakura-500">{itinerary.overview.cities.length}</div>
              <div className="text-sm text-zen-600">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sakura-500">
                ¥{itinerary.overview.totalEstimatedBudget.toLocaleString()}
              </div>
              <div className="text-sm text-zen-600">Est. Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sakura-500">
                ¥{Math.round(itinerary.overview.totalEstimatedBudget / itinerary.overview.totalDays).toLocaleString()}
              </div>
              <div className="text-sm text-zen-600">Per Day</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleSave}
              className={`btn-secondary flex items-center space-x-2 ${saved ? 'bg-green-100 text-green-700' : ''}`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved!' : 'Save Itinerary'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="w-5 h-5" />
              <span>Download PDF</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Daily Itinerary */}
      <div className="space-y-6">
        {itinerary.dailyItinerary.map((day, index) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div
              className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleDay(day.day)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sakura-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {day.day}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zen-800">{day.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-zen-600 mt-1">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {day.location}
                      </span>
                      <span className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        ¥{day.dailyBudget.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-zen-600">
                    {day.activities.length} activities
                  </span>
                  {expandedDays.includes(day.day) ? (
                    <ChevronUp className="w-5 h-5 text-zen-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-zen-600" />
                  )}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {expandedDays.includes(day.day) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-gray-100"
                >
                  <div className="p-6 space-y-6">
                    {/* Activities */}
                    <div>
                      <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-sakura-500" />
                        Daily Activities
                      </h4>
                      <div className="space-y-4">
                        {day.activities.map((activity, actIndex) => {
                          const ActivityIcon = getActivityIcon(activity.type)
                          const activityColor = getActivityColor(activity.type)
                          
                          return (
                            <motion.div
                              key={actIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: actIndex * 0.1 }}
                              className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                            >
                              <div className={`w-10 h-10 rounded-full ${activityColor} flex items-center justify-center flex-shrink-0`}>
                                <ActivityIcon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h5 className="font-semibold text-zen-800">{activity.name}</h5>
                                  <span className="text-sm text-zen-600">{activity.time}</span>
                                </div>
                                <p className="text-zen-600 text-sm mb-2">{activity.description}</p>
                                <div className="flex items-center space-x-4 text-xs text-zen-500">
                                  <span>Duration: {activity.duration}</span>
                                  {activity.price && <span>Cost: {activity.price}</span>}
                                </div>
                              </div>
                            </motion.div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Meals */}
                    {(day.meals.breakfast || day.meals.lunch || day.meals.dinner) && (
                      <div>
                        <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
                          <Utensils className="w-5 h-5 mr-2 text-sakura-500" />
                          Recommended Meals
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {day.meals.breakfast && (
                            <div className="p-4 bg-orange-50 rounded-lg">
                              <h5 className="font-medium text-zen-800 mb-2">Breakfast</h5>
                              <p className="text-sm text-zen-600">{day.meals.breakfast}</p>
                            </div>
                          )}
                          {day.meals.lunch && (
                            <div className="p-4 bg-orange-50 rounded-lg">
                              <h5 className="font-medium text-zen-800 mb-2">Lunch</h5>
                              <p className="text-sm text-zen-600">{day.meals.lunch}</p>
                            </div>
                          )}
                          {day.meals.dinner && (
                            <div className="p-4 bg-orange-50 rounded-lg">
                              <h5 className="font-medium text-zen-800 mb-2">Dinner</h5>
                              <p className="text-sm text-zen-600">{day.meals.dinner}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Transport */}
                    {day.transport.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-zen-800 mb-4 flex items-center">
                          <Train className="w-5 h-5 mr-2 text-sakura-500" />
                          Transportation
                        </h4>
                        <div className="space-y-2">
                          {day.transport.map((transport, transIndex) => (
                            <div key={transIndex} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                              <div>
                                <span className="font-medium text-zen-800">{transport.type}</span>
                                <span className="text-zen-600 ml-2">- {transport.route}</span>
                              </div>
                              <div className="text-sm text-zen-600">
                                {transport.duration}
                                {transport.cost && ` • ${transport.cost}`}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12"
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-zen-800 mb-6">Essential Japan Travel Tips</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(itinerary.tips).map(([category, tips]) => (
              <div key={category}>
                <h3 className="font-semibold text-zen-800 mb-4 capitalize">
                  {category === 'transportation' ? '🚄 Transportation' :
                   category === 'dining' ? '🍜 Dining' :
                   category === 'cultural' ? '🏯 Cultural' :
                   category === 'shopping' ? '🛍️ Shopping' :
                   category === 'seasonal' ? '🌸 Seasonal' : category}
                </h3>
                <ul className="space-y-2">
                  {tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start space-x-2">
                      <span className="text-sakura-500 mt-1">•</span>
                      <span className="text-zen-600 text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Emergency Information */}
          <div className="mt-8 p-6 bg-red-50 rounded-lg">
            <h3 className="font-semibold text-red-800 mb-4">🚨 Emergency Information</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="font-medium text-red-700">Police</div>
                <div className="text-red-600">{itinerary.emergencyInfo.police}</div>
              </div>
              <div>
                <div className="font-medium text-red-700">Fire</div>
                <div className="text-red-600">{itinerary.emergencyInfo.fire}</div>
              </div>
              <div>
                <div className="font-medium text-red-700">Ambulance</div>
                <div className="text-red-600">{itinerary.emergencyInfo.ambulance}</div>
              </div>
              <div>
                <div className="font-medium text-red-700">Tourist Hotline</div>
                <div className="text-red-600">{itinerary.emergencyInfo.touristHotline}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Itinerary