import React from 'react';
import './Klanten.css'
import useAuth from './useAuth';   

function Klanten() {
    useAuth();
    
    return (
        <div className="klanten-wrapper">
            <h2>Klanten</h2>
        </div>
    );
}

export default Klanten