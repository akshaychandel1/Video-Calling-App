import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Pages/Home/HomePage'
import RoomPage from './Pages/Room/RoomPage'


function App() {


  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/room/:roomId' element={<RoomPage />} />
    </Routes>
  )
}

export default App
