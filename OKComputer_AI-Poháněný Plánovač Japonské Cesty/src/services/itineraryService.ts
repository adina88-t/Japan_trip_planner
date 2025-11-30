import { TravelPreferences } from '../context/TravelContext'

interface ItineraryDay {
  day: number
  location: string
  title: string
  activities: Array<{
    time: string
    name: string
    description: string
    duration: string
    type: 'sightseeing' | 'food' | 'shopping' | 'transport' | 'accommodation'
    coordinates?: [number, number]
    price?: string
    tips?: string[]
  }>
  meals: {
    breakfast?: string
    lunch?: string
    dinner?: string
  }
  accommodation?: string
  transport: Array<{
    type: string
    route: string
    duration: string
    cost?: string
  }>
  dailyBudget: {
    food: number
    transport: number
    activities: number
    total: number
  }
}

interface GeneratedItinerary {
  overview: {
    title: string
    description: string
    totalDays: number
    cities: string[]
    totalEstimatedBudget: number
    currency: string
    bestTimeToVisit: string[]
  }
  dailyItinerary: ItineraryDay[]
  tips: {
    transportation: string[]
    dining: string[]
    cultural: string[]
    shopping: string[]
    seasonal: string[]
  }
  emergencyInfo: {
    police: string
    fire: string
    ambulance: string
    touristHotline: string
  }
}

// Mock data for demonstration - in production, this would call an AI API
const mockItineraryData: { [key: string]: any } = {
  'theme-parks': {
    activities: [
      'Universal Studios Japan - The Wizarding World of Harry Potter',
      'Tokyo DisneySea - Unique nautical-themed park',
      'TeamLab Borderless - Digital art museum',
      'Sanrio Puroland - Hello Kitty theme park'
    ],
    locations: ['Osaka', 'Tokyo']
  },
  'shopping': {
    activities: [
      'Shibuya Crossing - Iconic intersection and shopping',
      'Harajuku Takeshita Street - Youth fashion and culture',
      'Ginza District - Luxury shopping and department stores',
      'Akihabara - Electronics and anime merchandise'
    ],
    locations: ['Tokyo']
  },
  'temples': {
    activities: [
      'Fushimi Inari Shrine - Thousands of red torii gates',
      'Kinkaku-ji Temple - Golden Pavilion in Kyoto',
      'Senso-ji Temple - Tokyo\'s oldest temple',
      'Todai-ji Temple - Great Buddha in Nara'
    ],
    locations: ['Kyoto', 'Tokyo', 'Nara']
  },
  'food': {
    activities: [
      'Tsukiji Outer Market - Fresh sushi and street food',
      'Dotonbori - Osaka\'s street food paradise',
      'Traditional tea ceremony in Kyoto',
      'Ramen shops in Tokyo\'s various districts'
    ],
    locations: ['Tokyo', 'Osaka', 'Kyoto']
  }
}

function generateDayItinerary(
  day: number,
  location: string,
  interests: string[],
  preferences: TravelPreferences
): ItineraryDay {
  const activities: ItineraryDay['activities'] = []
  const selectedActivities: string[] = []
  
  // Select activities based on interests
  interests.forEach(interest => {
    if (mockItineraryData[interest]) {
      selectedActivities.push(...mockItineraryData[interest].activities)
    }
  })

  // Create 3-4 activities per day based on pace
  const activitiesPerDay = preferences.pace === 'relaxed' ? 3 : preferences.pace === 'moderate' ? 4 : 5
  const dailyActivities = selectedActivities.slice(0, activitiesPerDay)

  // Generate time slots
  let currentTime = 9 // Start at 9 AM
  dailyActivities.forEach((activity, index) => {
    activities.push({
      time: `${currentTime}:00`,
      name: activity,
      description: `Experience ${activity.toLowerCase()}`,
      duration: '2-3 hours',
      type: index === 0 ? 'sightseeing' : index === 1 ? 'food' : 'shopping',
      price: '¥500-2000'
    })
    currentTime += 3
  })

  return {
    day,
    location,
    title: `Exploring ${location}`,
    activities,
    meals: {
      breakfast: 'Hotel or local café',
      lunch: 'Local restaurant or street food',
      dinner: 'Traditional or modern dining'
    },
    transport: [
      {
        type: 'Train',
        route: 'JR Line or Subway',
        duration: '30-60 minutes',
        cost: '¥200-500'
      }
    ],
    dailyBudget: {
      food: 3000,
      transport: 800,
      activities: 2000,
      total: 5800
    }
  }
}

export async function generateItinerary(preferences: TravelPreferences): Promise<GeneratedItinerary> {
  // In production, this would make an API call to your AI service
  // For now, we'll generate a mock itinerary based on preferences

  const cities = ['Tokyo', 'Kyoto', 'Osaka']
  const itinerary: GeneratedItinerary = {
    overview: {
      title: `Your Perfect ${preferences.duration}-Day Japan Adventure`,
      description: `A personalized itinerary featuring ${preferences.interests.join(', ')} tailored to your preferences for a ${preferences.pace} pace trip during ${preferences.season}.`,
      totalDays: preferences.duration,
      cities: cities.slice(0, Math.ceil(preferences.duration / 3)),
      totalEstimatedBudget: preferences.duration * 8000,
      currency: 'JPY',
      bestTimeToVisit: [
        'Early morning for popular attractions',
        'Weekdays to avoid crowds',
        'Spring for cherry blossoms',
        'Autumn for fall colors'
      ]
    },
    dailyItinerary: [],
    tips: {
      transportation: [
        'Get a JR Pass for unlimited train travel',
        'IC cards work for subways and buses',
        'Taxis are expensive but convenient',
        'Google Maps works great for navigation'
      ],
      dining: [
        'Try convenience store food - it\'s surprisingly good',
        'Slurping noodles is perfectly acceptable',
        'Say "itadakimasu" before eating',
        'Tipping is not customary in Japan'
      ],
      cultural: [
        'Bow when greeting people',
        'Remove shoes when entering homes',
        'Be quiet on public transportation',
        'Don\'t eat while walking'
      ],
      shopping: [
        'Tax-free shopping available for tourists',
        'Carry cash - many places don\'t accept cards',
        'Department stores have great basement food floors',
        '100 yen shops are perfect for souvenirs'
      ],
      seasonal: [
        'Cherry blossom season is late March to early April',
        'Golden Week (late April/early May) is very crowded',
        'Summer can be hot and humid',
        'Winter is mild but can be snowy in some areas'
      ]
    },
    emergencyInfo: {
      police: '110',
      fire: '119',
      ambulance: '119',
      touristHotline: '050-3816-2787'
    }
  }

  // Generate daily itinerary
  const daysPerCity = Math.ceil(preferences.duration / cities.length)
  let currentDay = 1
  
  cities.forEach((city, cityIndex) => {
    const daysInCity = Math.min(daysPerCity, preferences.duration - currentDay + 1)
    
    for (let dayInCity = 0; dayInCity < daysInCity; dayInCity++) {
      itinerary.dailyItinerary.push(
        generateDayItinerary(currentDay, city, preferences.interests, preferences)
      )
      currentDay++
    }
  })

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  return itinerary
}