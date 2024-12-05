import React from 'react';
import './Verhuizingen.css';
import useAuth from './useAuth';

function Verhuizingen() {
    useAuth();

    return (
        <div className="verhuizingen-wrapper">
            <h2>Verhuizingen</h2>
        </div>
    );
}

export default Verhuizingen