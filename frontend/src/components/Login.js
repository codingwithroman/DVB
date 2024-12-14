import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css'

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/login', {username, password});
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('firstName', response.data.firstName);

            // alert('Login succesful!');
            navigate('/dashboard');
        } catch (err) {
            alert('Login failed');
        }
    };

    return (
        <div className='login-wrapper'>
            <form onSubmit={handleSubmit} className='login-form'>
                <input autoFocus type='text' placeholder='Username' onChange={(e) => setUsername(e.target.value)} />
                <input type='password' placeholder='Password' onChange={(e) => setPassword(e.target.value)} />
                <button type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Login;