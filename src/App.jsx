import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/home/Home'
import About from './pages/about/About'
import Footer from './components/Footer/Footer'

const App = () => {
  let obj = {
    name: "osim"
  }
  return (
    <div>
      <Navbar malumot={obj}/>
      <Home />
      <About />
      <Footer />
    </div>
  )
}

export default App
