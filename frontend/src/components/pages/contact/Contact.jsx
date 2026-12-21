import React from 'react';
import './Contact.css';
import Navbar from '../navbar/Navbar';
import Footer from '../footer/Footer';
import { FaBuilding, FaEnvelopeOpen, FaPhone } from 'react-icons/fa';

const Contact = () => {
  // The old button sat inside a mailto link inside a form, so clicking it reloaded the page and
  // the typed text was lost. Now the form opens the mail app with everything filled in.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const subject = `Harvest Tech enquiry from ${data.get("firstName")} ${data.get("lastName")}`;
    const body = `${data.get("message")}\n\nMobile: ${data.get("mobile")}\nEmail: ${data.get("email")}`;
    window.location.href =
      `mailto:kunalsahu3131@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
  <>
  <Navbar />
  <div id="contact-container">
     <h2>Contact Us </h2>
     <div className="contact-box">
    <div className="address">
           <div className="address-box">
            <h3>Get in touch</h3>
            <p>Contact us For More information
            </p>
            <p><FaBuilding className='building' />Barwasagar - Jhansi (U.P.)</p>
           <p><a href="tel:+918076215837"><FaPhone className='phone'/> 8076215837</a></p>
           <p> <a href="mailto:harvesttech24@gmail.com"><FaEnvelopeOpen className='envelope' /> harvesttech24@gmail.com</a></p>
           </div>
        </div>
        <div className="contact-form">
        <form onSubmit={handleSubmit}>
                <p><label htmlFor="first-name">First Name</label><br />
                <input id="first-name" name="firstName" type="text" required placeholder="Enter First Name" /></p>

                <p><label htmlFor="last-name">Last Name</label><br />
                    <input id="last-name" name="lastName" type="text" placeholder="Enter Last name" /></p>

                <p><label htmlFor="mobile-number">Mobile number</label><br />
                    <input id="mobile-number" name="mobile" type="tel" pattern="[6-9][0-9]{9}"
                      title="10-digit mobile number" placeholder="10-digit mobile number" /></p>

                <p><label htmlFor="email">Email address</label><br />
                    <input id="email" name="email" type="email" required placeholder="Enter Email address" /></p>

                <p><label htmlFor="message">Message</label><br />
                    <textarea id="message" name="message" cols="20" rows="5" required placeholder="Write something ...." /></p>
                    <button type="submit" className="btn">Send message</button>
            </form>
        </div>
        
    </div>

 </div>
 <Footer />
  </>
  )
}

export default Contact
