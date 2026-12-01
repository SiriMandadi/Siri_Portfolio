import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'
import Navbar  from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import Education from './Component/Education'
import Skills from './Component/Skills'
import Projects from './Component/Projects'
import Footer from './Component/Footer'


function App() {
  return(

    <>
    <Navbar/>
    <Home/>
    {/* <About/> */}
    <Education/>
    <Skills/>
    <Projects/>
    <Footer/>
    </>
  )
}

export default App
