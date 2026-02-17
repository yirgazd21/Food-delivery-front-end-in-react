import React, { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import HomePage from './pages/Home/HomePage'
import LogSign from './Component/logSign/LogSign'
import Navbar from './Component/navbar/navbar'
import Footer from './pages/footer/Footer'

function App() {
  const [logstate, setLogstate] = useState(false);

  return (
    <>
      {/* Login Popup */}
      {logstate && <LogSign setLogstate={setLogstate} />}

      <div className='app'>
        <Navbar setLogstate={setLogstate} />

        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/Cart' element={<Cart />} />
          <Route path='/PlaceOrder' element={<PlaceOrder />} />
        </Routes>
        <Footer />
      </div>
    </>
  )
}

export default App
