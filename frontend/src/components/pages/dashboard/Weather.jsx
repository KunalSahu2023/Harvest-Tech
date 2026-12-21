import React from 'react'
import './Weather.css';
import './Dashboard.css';
import { WiDust, WiHumidity, WiSunrise, WiSunset } from 'weather-icons-react';
import { FaAirFreshener, FaCloudSunRain, FaSun, FaWind } from 'react-icons/fa';
const Weather = () => {
  return (
    <>
<div id="weather">
<div id="weather-container">
   <div className="container-1">
       <FaSun className='fa'/><span>25°C</span>
       <span>Sunny</span>
       <hr />
       <FaCloudSunRain /><span>Jhansi</span>
       
   </div>
   <div className="container-2">
       <div className="box-1">
           <div className="box-01">
              <FaWind className='fa' /><span>Wind Speed</span>
               <span>18km/hr</span>
           </div>
           <div className="box-01">
               <FaAirFreshener className='fa' /><span>Pressure</span>
               <span>1006 hPa</span>
           </div>
           <div className="box-01">
            <WiSunrise className='fa' /><span>Sunrise</span>
           <span>5:37 AM</span>
                   </div>
           </div>
           <div className="box-1">
               <div className="box-01">
                   <WiHumidity className='fa' /><span>Humidity</span>
                   <span>29%</span>
               </div>
               <div className="box-01">
                   <WiDust  className='fa'/><span>Visibility</span>
                   <span>16Km</span>
               </div>
               <div className="box-01">
                   <WiSunset  className='fa'/><span>Sunset</span>
                   <span>6:46 PM</span>
               </div>
                   </div>
       </div>
       <div className="container-3">
           <div className="box">
               <div className="boxx">
                   <span>Today</span><span>8:00 AM</span>
               </div>
               <div className="boxx">
                   <span>21°C</span>
               </div>
           </div>
           <div className="box">
               <div className="boxx">
                   <span>Tomorrow</span><span>8:00 AM</span>
               </div>
               <div className="boxx">
                   <span>23°C</span>
               </div>
           </div>
           <div className="box">
               <div className="boxx">
                   <span>Saturday</span><span>8:00 AM</span>
               </div>
               <div className="boxx">
                   <span>26°C</span>
               </div>
           </div>
           <div className="box">
               <div className="boxx">
                   <span>Sunday</span><span>8:00 AM</span>
               </div>
               <div className="boxx">
                   <span>26°C</span>
               </div>
           </div>
           <div className="box">
               <div className="boxx">
                   <span>Monday</span><span>8:00 AM</span>
               </div>
               <div className="boxx">
                   <span>26°C</span>
               </div>
           </div>
       </div>
   </div>
   <div id="weather-container-bottom">
       <h2>Next 7 days</h2>
       <div className="date-box">
           <div className="date-box-1">
               <h4>All Days</h4>
           </div>
           <div className="date-box-1">
               <h4>2 May Thur</h4>
           </div>
           <div className="date-box-1">
               <h4>3 May fri</h4>
           </div>
           <div className="date-box-1">
               <h4>4 May Sat</h4>
           </div>
           <div className="date-box-1">
               <h4>5 May Sat</h4>
           </div>
           <div className="date-box-1">
               <h4>6 May Sun</h4>
           </div>
           <div className="date-box-1">
               <h4>7 May Mon</h4>
           </div>
           <div className="date-box-1">
               <h4>8 May Tue</h4>
           </div>
       </div>
       
           <div id="container-bottom">
               <div className="date-boxx">
                   <div className="boxs">
                       <div className="boxx">
                           <span>2 May Fri</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>25°C</span>
                           <span>Sunny</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>3 May Sat</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>21°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>4 May sun</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>23°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>5 May Mon</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>26°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
               </div>
               <div className="date-boxx">
                   <div className="boxs">
                       <div className="boxx">
                           <span>6 May Tue</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>26°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>7 May Wed</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>26°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>8 May Thu</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>26°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
                   <div className="boxs">
                       <div className="boxx">
                           <span>9 May Fri</span>
                           <span>8:00</span>
                       </div>
                       <div className="boxx">
                           <FaSun className='fa' />
                           <span>26°C</span>
                           <span>Clear</span>
                       </div>
                   </div>
               </div>
           </div>
  
   </div>
</div>
</>
  )
}

export default Weather
