import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/Home.jsx'
import Browse from './pages/Browse.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Contact from './pages/Contact.jsx'
import PostAdPage from './pages/PostAd.jsx'
import Admin from './pages/Admin.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/browse"      element={<Browse />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact"     element={<Contact />} />
        <Route path="/post-ad"     element={<PostAdPage />} />
        <Route path="/admin"       element={<Admin />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
