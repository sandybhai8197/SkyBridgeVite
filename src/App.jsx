import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import Footer from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Header1 } from './components/Header/Header1'
import Hero from './components/App/Hero'

function App() {

  return (
    <>
      <Header></Header>
      <Index></Index>
      <Footer></Footer>
    </>
  )
}

export default App
