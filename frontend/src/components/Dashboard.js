import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import './Dashboard.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
    const token = localStorage.getItem('token'); // Check if the user has a token in localStorage
    if (!token) {
      navigate('/'); // If no token, redirect to login page
    } else {
        axios
            .get('http://localhost:5000/dashboard', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            .then((response) => {
                setMessage(response.data); // Use backend response
            })
            .catch((error) => {
                console.error(error);
                navigate('/'); // Redirect on failure
            });
    }
    }, [navigate]);

    return (
    <div className='dashboard-wrapper'>
        <h2>{message}</h2>
        <nav>
            <ul>
                <li><Link to ='/verhuizingen'>Verhuizingen</Link></li>
                <li><Link to ='/klanten'>Klanten</Link></li>
            </ul>
        </nav>
    </div>
    );
};

export default Dashboard;
