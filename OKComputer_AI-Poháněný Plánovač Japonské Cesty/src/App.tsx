import { Routes, Route } from 'react-router-dom'
import Questionnaire from './components/Questionnaire'
import Itinerary from './components/Itinerary'
import Header from './components/Header'
import { TravelProvider } from './context/TravelContext'

function App() {
  return (
    <TravelProvider>
      <div className="min-h-screen bg-gradient-to-br from-sakura-50 to-zen-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Questionnaire />} />
            <Route path="/itinerary" element={<Itinerary />} />
          </Routes>
        </main>
      </div>
    </TravelProvider>
  )
}

export default App