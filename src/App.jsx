import { useState } from 'react'
import './App.css'
import CanvasSketch from './components/CanvasSketch'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="App">
        <Navbar />
        <CanvasSketch />
        <Footer />
      </div>
    </>
  )
}

export default App

