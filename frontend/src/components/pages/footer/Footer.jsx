import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
import { FaGithub, FaInstagram } from 'react-icons/fa';
const Footer = () => {
    return (
        <>
            <div id="footer-container">
                <div className="footer-navbar">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/service">Our Services</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>
                <div className="footer-social-link">
                    <a href="https://www.instagram.com/harvesttech_24/" target="_blank" rel="noreferrer"><FaInstagram className='insta' /></a>
                    <a href="https://github.com/KunalSahu2023/Harvest-Tech" target="_blank" rel="noreferrer"><FaGithub className='github' /></a>
                </div>
                <div className="copyright">
                    <p> © 2024 Harvest Tech </p>
                </div>
                <p className="name">Designed & implemented by Kunal Sahu & Naman Jha .</p>
            </div>
        </>
    )
}

export default Footer
