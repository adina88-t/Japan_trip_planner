import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface TravelPreferences {
  duration: number
  budget: string
  travelers: number
  interests: string[]
  accommodation: string
  pace: string
  dietary: string[]
  mobility: string
  season: string
  specialRequests: string
}

interface TravelContextType {
  preferences: TravelPreferences
  setPreferences: React.Dispatch<React.SetStateAction<TravelPreferences>>
  itinerary: any
  setItinerary: React.Dispatch<React.SetStateAction<any>>
  currentStep: number
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>
}

const TravelContext = createContext<TravelContextType | undefined>(undefined)

export const useTravel = () => {
  const context = useContext(TravelContext)
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider')
  }
  return context
}

interface TravelProviderProps {
  children: ReactNode
}

export const TravelProvider: React.FC<TravelProviderProps> = ({ children }) => {
  const [preferences, setPreferences] = useState<TravelPreferences>({
    duration: 8,
    budget: 'medium',
    travelers: 2,
    interests: [],
    accommodation: 'hotel',
    pace: 'moderate',
    dietary: [],
    mobility: 'no-limits',
    season: 'spring',
    specialRequests: ''
  })

  const [itinerary, setItinerary] = useState<any>(null)
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <TravelContext.Provider value={{
      preferences,
      setPreferences,
      itinerary,
      setItinerary,
      currentStep,
      setCurrentStep
    }}>
      {children}
    </TravelContext.Provider>
  )
}