import React, { useState } from 'react';
import './Dashboard.css';
import './DashboardBlog.css'
import './Weather.css'
import Footer from '../footer/Footer';
import DashboardBlog from './DashboardBlog';
import Weather from './Weather';
import { FaClipboardCheck, FaBell, FaCalendar, FaUser, FaCloud, FaCog } from 'react-icons/fa';
import DashNav from './DashNav';

// One state value decides what the right side shows. Before, Weather was always rendered
// AND could be toggled on, so it appeared twice.
const MENU = [
    { id: 'blog', label: 'Dashboard', icon: FaClipboardCheck },
    { id: 'weather', label: 'Weather', icon: FaCloud },
    { id: 'profile', label: 'Profile', icon: FaUser, soon: true },
    { id: 'event', label: 'Event', icon: FaCalendar, soon: true },
    { id: 'notification', label: 'Notification', icon: FaBell, soon: true },
    { id: 'setting', label: 'Setting', icon: FaCog, soon: true },
];

const Dashboard = () => {
    const [view, setView] = useState('weather');

    return (
        <>
            <DashNav />
            <div id="dashboard-container">
                <nav className="dashboard-sidebar" aria-label="Dashboard menu">
                    {MENU.map(({ id, label, icon: Icon, soon }) => (
                        // real buttons: a <div onClick> can't be reached with the keyboard (M51)
                        <button
                            key={id}
                            type="button"
                            className={`dash-menu ${view === id ? 'dash-menu-active' : ''}`}
                            onClick={() => setView(id)}
                            disabled={soon}
                            title={soon ? 'Coming soon' : undefined}>
                            <Icon className='fa' />
                            <span>{label}</span>
                        </button>
                    ))}
                </nav>
                <div className="dashboard-flex">
                    {view === 'blog' && <DashboardBlog />}
                    {view === 'weather' && <Weather />}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Dashboard;
