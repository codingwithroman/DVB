import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import './Dashboard.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';

const Dashboard = () => {
    const [message, setMessage] = useState('');
    const [firstName, setFirstName] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const storedFirstName = localStorage.getItem('firstName');
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }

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
    <div>
        <Header />
        <div className='dashboard-wrapper'>
            <div class="dashboard-content">{firstName ? <h2 className='welcome'>Hey daar, {firstName}!</h2> : <h2>Hey daar!</h2> }</div>
        </div>
    </div>
    );
};

export default Dashboard;
