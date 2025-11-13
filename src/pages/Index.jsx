import React from 'react'
import Hero from '../components/App/Hero'
import { Routes, Route } from "react-router-dom"  // ✅ Correct import
import NotFound from './NotFound'
import Home from '../components/App/Home'
import ContactSection from '../components/App/ContactUs'
import About from '../components/App/About'
import Services from '../components/App/Services'

export default function Index() {
  return (
      <>
          <section id="Home">
              <Home />
          </section>
          
          
          <section id="Services">
              <Services></Services>
          </section>
          <section id="About">
              <About></About>
          </section>
          <section id="ContactSection">
              <ContactSection></ContactSection>
          </section>
      
    </>
  )
}
