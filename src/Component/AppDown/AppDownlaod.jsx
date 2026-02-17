import React from 'react'
import { assets } from '../../assets/assets'
import './appdownload.css'

function AppDownload() {
  return (
    <div className='app-download' id='app-downlaod'>
        <h2>
          Get Our App & Enjoy Fast, Fresh Food Delivery Anytime!
        </h2>

        <p>
          Download our mobile app for a seamless ordering experience, 
          exclusive offers, and lightning-fast delivery.
        </p>

        <div className="apps">
            <img src={assets.play_store} alt="Google Play" />
            <img src={assets.app_store} alt="App Store" />
        </div>
    </div>
  )
}

export default AppDownload
