import React from 'react';
import './Hero.css';
import Navbar from '../navbar/Navbar';
import Footer from '../footer/Footer';
import Questions from '../accordian/Questions';
import vid from '../../../assets/video.mp4';

function Hero() {

  return (
   <>
   <Navbar />
  <div id="home-container">
    <div className="content-box">
        <h1>Welcome To Harvest Tech</h1>
        <p>Growing Smarter, Harvesting Better.</p>
       </div>
       <div className="image-box-">
     <video autoPlay loop muted
     src={vid}/>
       </div>
    </div>

    <Questions />
    <Footer />
   </>
  )
}

export default Hero;
