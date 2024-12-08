import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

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
                <Link to="/verhuizingen">Verhuizingen</Link>
                </li>
                <li>
                <Link to="/klanten">Klanten</Link>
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
                    Verhuizingen
                </Link>
                </li>
                <li>
                <Link to="/klanten" onClick={() => setMobileMenuOpen(false)}>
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
