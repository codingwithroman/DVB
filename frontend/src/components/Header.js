import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruckMoving, faUsers } from '@fortawesome/free-solid-svg-icons';


const Header = () => {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/"); // Redirect to the login page
    };

    return (
        <header className="header">
        <div className="header-container">
            <div className="logo">
                <Link to="/dashboard">
                    <img src="/NaamSolidWitFatOutline.png" alt="De Vervoerboer Logo" className="logo-image" />
                </Link>
            </div>
            
            
            {/* Desktop Navigation */}
            <nav className="nav-links">
            <ul>
                <li>
                <Link to="/verhuizingen">
                <span class="fa-truck">
                    <FontAwesomeIcon icon={faTruckMoving} />
                </span>
                Verhuizingen
                </Link>
                </li>
                <li>
                <Link to="/klanten">
                <span class="fa-users">
                    <FontAwesomeIcon icon={faUsers} />
                </span>  
                Klanten
                </Link>
                </li>
                {/* <li>
                <Link to="/dashboard">Dashboard</Link>
                </li> */}
                <li>
                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
                </li>
                    
            </ul>
            </nav>

            {/* Mobile Menu Icon */}
            <div
            className="mobile-menu-icon"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
            ☰
            </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
            <nav className="mobile-nav">
            <ul>
                <li>
                <Link to="/verhuizingen" onClick={() => setMobileMenuOpen(false)}>
                <span class="fa-truck">
                    <FontAwesomeIcon icon={faTruckMoving} />
                </span> Verhuizingen
                </Link>
                </li>
                <li>
                <Link to="/klanten" onClick={() => setMobileMenuOpen(false)}>
                <span class="fa-users">
                    <FontAwesomeIcon icon={faUsers} />
                </span>  
                    Klanten
                </Link>
                </li>
                {/* <li>
                <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    Dashboard
                </Link>
                </li> */}
                <li>
                <button
                    className="logout-button"
                    onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                    }}
                >
                    Logout
                </button>
                </li>
                
            </ul>
            </nav>
        )}
        </header>
    );
};

export default Header;
