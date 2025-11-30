import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTravel } from '../context/TravelContext'
import BasicInfoStep from './steps/BasicInfoStep'
import InterestsStep from './steps/InterestsStep'
import PreferencesStep from './steps/PreferencesStep'
import ReviewStep from './steps/ReviewStep'
import { ChevronLeft, ChevronRight, Loader } from 'lucide-react'
import { generateItinerary } from '../services/itineraryService'
import { useNavigate } from 'react-router-dom'

const Questionnaire: React.FC = () => {
  const { currentStep, setCurrentStep, preferences, setItinerary } = useTravel()
  const [isGenerating, setIsGenerating] = useState(false)
  const navigate = useNavigate()

  const steps = [
    { id: 'basic', title: 'Basic Information', component: BasicInfoStep },
    { id: 'interests', title: 'Your Interests', component: InterestsStep },
    { id: 'preferences', title: 'Travel Preferences', component: PreferencesStep },
    { id: 'review', title: 'Review & Generate', component: ReviewStep }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleGenerateItinerary()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleGenerateItinerary = async () => {
    setIsGenerating(true)
    try {
      const generatedItinerary = await generateItinerary(preferences)
      setItinerary(generatedItinerary)
      navigate('/itinerary')
    } catch (error) {
      console.error('Error generating itinerary:', error)
      alert('Failed to generate itinerary. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const CurrentStepComponent = steps[currentStep].component

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                  index <= currentStep
                    ? 'bg-sakura-500 text-white'
                    : 'bg-zen-200 text-zen-500'
                }`}
              >
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-24 h-1 mx-4 transition-all duration-300 ${
                    index < currentStep ? 'bg-sakura-500' : 'bg-zen-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-display font-semibold text-zen-800 mb-2">
            {steps[currentStep].title}
          </h2>
          <p className="text-zen-600">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <CurrentStepComponent />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 0 || isGenerating}
          className={`btn-secondary flex items-center space-x-2 ${
            currentStep === 0 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          disabled={isGenerating}
          className="btn-primary flex items-center space-x-2"
        >
          {isGenerating ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <span>{currentStep === steps.length - 1 ? 'Generate Itinerary' : 'Next'}</span>
              {currentStep < steps.length - 1 && <ChevronRight className="w-5 h-5" />}
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default Questionnaire