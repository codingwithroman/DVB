import React from 'react';
import './Verhuizingen.css';
import useAuth from './useAuth';
import { useEffect } from 'react';
import axios from 'axios';
import Header from './Header';


function Verhuizingen() {
    useAuth();

    useEffect(() => {
        const token = localStorage.getItem('token');
        console.log('Token being sent:', token); // Log the token
        axios
            .get('http://localhost:5000/verhuizingen', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            .then((response) => {
                console.log(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    return (
        <div>
            <Header />
            <div className="verhuizingen-wrapper">
                <h2>Verhuizingen</h2>
            </div>
        </div>
    );
}

export default Verhuizingen