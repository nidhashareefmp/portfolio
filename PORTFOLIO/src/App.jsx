import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Carousel from './components/Carousel'
import Stats from './components/Stats'
import Footer from './components/Footer'
import WhyHireMe from './components/WhyHireMe'
import Contact from './components/Contact'

function App() {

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
