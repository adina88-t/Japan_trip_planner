import React from 'react'
import { motion } from 'framer-motion'
import { Cherry, MapPin, Plane } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <motion.header 
      className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Cherry className="w-8 h-8 text-sakura-500" />
            </motion.div>
            <h1 className="text-2xl font-display font-bold text-zen-800">
              Japan Travel Planner
            </h1>
          </div>
          
          <div className="flex items-center space-x-6 text-zen-600">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span className="hidden sm:block">Discover Japan</span>
            </div>
            <div className="flex items-center space-x-2">
              <Plane className="w-5 h-5" />
              <span className="hidden sm:block">AI-Powered</span>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header