import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Commitments from './components/Commitments'
import Comparison from './components/Comparison'
import BudgetBreakdown from './components/BudgetBreakdown'
import HeartMessage from './components/HeartMessage'
import DonateQR from './components/DonateQR'
import DonorsWall from './components/DonorsWall'
import Disclaimer from './components/Disclaimer'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <Header />
      <Hero />
      <Benefits />
      <Commitments />
      <Comparison />
      <BudgetBreakdown />
      <HeartMessage />
      <DonateQR />
      <DonorsWall />
      <Disclaimer />
      <Footer />
    </div>
  )
}

export default App
