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
      <Routes>
        {/* Add your real routes here */}
        <Route path="/" element={<Home />} />  {/* ✅ example */}
        <Route path="/ContactUs" element={<ContactSection></ContactSection>} />
        <Route path="/About" element={<About></About>} />
        <Route path="/Services" element={<Services></Services>} />
        <Route path="*" element={<NotFound />} />  {/* ✅ NotFound page */}
      </Routes>
    </>
  )
}
