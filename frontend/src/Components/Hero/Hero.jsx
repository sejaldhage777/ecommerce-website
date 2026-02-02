
import React from 'react'
import './Hero.css'
import hand_icon from '../../Assets/hand_icon.png'
import arrow_icon from '../../Assets/arrow.png'
import hero_image from '../../Assets/hero_image.png'

const Hero = () => {
  return (
    <div className="hero">
      
      {/* Left Section */}
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>

        <div className="hand-icon">
          <p>new</p>
          <img src={hand_icon} alt="hand icon" />
        </div>

        <p className="hero-text">Collection</p>
        <p className="hero-text">for everyone</p>

        <div className="hero-latest-btn">
          <span>Latest Collection</span>
          <img src={arrow_icon} alt="arrow icon" />
        </div>
      </div>

      {/* Right Section */}
      <div className="hero-right">
        <img src={hero_image} alt="" />
      </div>

    </div>
  )
}

export default Hero
