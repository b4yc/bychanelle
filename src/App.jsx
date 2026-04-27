import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import DiagramPage from './diagram/DiagramPage.jsx'
import DevPage from './deprecated/DevPage.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<DiagramPage />} />
      <Route path="/dev" element={<DevPage />} />
    </Routes>
  )
}

export default App
