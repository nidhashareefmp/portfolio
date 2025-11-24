import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Carousel from './components/Carousel'
import Stats from './components/Stats'
import Footer from './components/Footer'
import WhyHireMe from './components/Whyhireme'
import Contact from './components/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/> 
     <Hero/>
     <WhyHireMe/>
     <Stats/>
     <Carousel/>
     <Contact/>
     <Footer/>
    
    </>
  )
}

export default App
