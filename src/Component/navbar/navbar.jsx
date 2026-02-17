import React, { useContext, useState } from 'react'
import './navbar.css'
import { assets } from '../../assets/assets'
import {Link, Links } from 'react-router-dom'
import { StoreContext } from '../../context/storeContext';
function Navbar({ setLogstate }) {

  const [menu, setMenu] = useState("home");
  const {cartItems} =useContext(StoreContext);

  return (
    <div className='navbar'>
      <Link to='/' ><img src={assets.logo} alt="" className='logo' /></Link>

      <div className="navbar-menu">
        <ul>
          <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ''}>Home</Link>
          <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ''}>Menu</a>
          <a href='#app-downlaod' onClick={() => setMenu("mobile")} className={menu === "mobile" ? "active" : ''}>Mobile App</a>
          <a href='#contact' onClick={() => setMenu("contact")} className={menu === "contact" ? "active" : ''}>Contact us</ a>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />

        <div className="navbar-search-icon">
          <Link to="/cart"><img src={assets.basket_icon} alt="" /></Link> 
          {Object.values(cartItems).some(qty => qty > 0) && <div className="dot"></div>}
        </div>

        {/* 🔥 This opens popup */}
        <button 
          className='navbar-button'
          onClick={() => setLogstate(true)}
        >
          Sign in
        </button>

      </div>
    </div>
  )
}

export default Navbar
