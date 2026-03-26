import { useState } from 'react'
import Hero from './components/Hero'
import BestSelling from './components/BestSelling'
import OurProducts from './components/OurProducts'
import ExclusiveOffer from './components/ExclusiveOffer'
import DesignerClothes from './components/DesignerClothes'
import Footer from './components/Footer'
import FeedbackCorner from './components/FeedbackCorner'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
      <BestSelling />
      <OurProducts />
      <ExclusiveOffer />
      <DesignerClothes />
      <FeedbackCorner />
      <Footer />
    </>
  )
}

export default App
