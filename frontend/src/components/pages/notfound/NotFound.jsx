import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../navbar/Navbar';
import Footer from '../footer/Footer';
import './NotFound.css';

const NotFound = () => {
  return (
    <>
      <Navbar />
      <div id="notfound-container">
        <h1>404</h1>
        <p>This page does not exist.</p>
        <Link to="/" className="notfound-home">Go to Home</Link>
      </div>
      <Footer />
    </>
  )
}

export default NotFound;
