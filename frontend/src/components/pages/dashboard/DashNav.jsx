import React from 'react'
import '../navbar/Navbar.css';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DashNav = () => {
  const navigate = useNavigate();

  // tell the backend, then leave the dashboard (the old version was only a link to "/")
  const handleLogout = async () => {
    try {
      await axios.post("/logout");
    } catch (err) {
      console.log("logout failed:", err.message);   // leave the dashboard anyway
    }
    navigate("/");
  };

  return (
    <header id="header-container">
      <h2><Link to="/dashboard" className="logo">Harvest Tech</Link></h2>

      <nav className="header-navbar">
        <ul>
          <li><NavLink to='/dashboard' end>Dashboard</NavLink></li>
          <li><NavLink to='/about'>About</NavLink></li>
          <li><NavLink to='/service'>Our Service</NavLink></li>
          <li><NavLink to='/contact'>Contact Us</NavLink></li>
        </ul>
      </nav>
      <div className="account">
        <button type="button" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  )
}

export default DashNav
