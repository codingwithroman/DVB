import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection

const Dashboard = () => {
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
    const token = localStorage.getItem('token'); // Check if the user has a token in localStorage
    if (!token) {
      navigate('/'); // If no token, redirect to login page
    } else {
      // You can also make a request to your backend to verify the token and get data
        setMessage('Welcome to your dashboard!');
    }
    }, [navigate]);

    return (
    <div>
        <h2>{message}</h2>
    </div>
    );
};

export default Dashboard;
