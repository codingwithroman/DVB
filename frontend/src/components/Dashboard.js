import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import './Dashboard.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import useAuth from './useAuth';
// import MovesByMonthChart from './barChart';
import TestChart from './barChart';

import { Chart as ChartJS } from "chart.js/auto";
import { Bar } from "react-chartjs-2";


const Dashboard = () => {
    const [message, setMessage] = useState('');
    const [firstName, setFirstName] = useState('');
    const navigate = useNavigate();
    const [moves, setMoves] = useState([]);
    const [relations, setRelations] = useState([]);

    useAuth();

    const fetchRelations = async () => {
        const response = await axios.get('http://localhost:5000/klanten', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });

        const sortedRelations = response.data.sort((a, b) => new Date(b.AddDatum) - new Date(a.AddDatum));

        setRelations(sortedRelations);
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-'; // Handle cases where moveDate is missing
    
        const date = new Date(dateString);
    
        const formatter = new Intl.DateTimeFormat('nl-NL', {
            weekday: 'long', // Full day name (e.g., "woensdag")
            day: 'numeric',  // Numeric day (e.g., "1")
            month: 'long',   // Full month name (e.g., "januari")
        });
    
        return formatter.format(date);
    };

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

        const fetchMoves = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/verhuizingen', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                console.log('Fetched moves from API:', response.data);
                
                const sortedMoves = response.data.sort((a, b) => new Date(a.planningDetails.moveDate) - new Date(b.planningDetails.moveDate));
                console.log('Sorted Moves:', sortedMoves);

                setMoves(sortedMoves);

            } catch (error) {
                console.error('Error fetching moves:', error);
            }
        };

        fetchMoves();
        fetchRelations();
    }, [navigate]);


    const moveCountsByMonth = new Array(12).fill(0); // Initialize with zeros
    moves.forEach((move) => {
        const moveDate = move.planningDetails.moveDate;
        if (moveDate) {
            const monthIndex = new Date(moveDate).getMonth(); // Get month as 0-11
            moveCountsByMonth[monthIndex]++;
        }
    });




    return (
    <div>
        <Header />
        <div className='dashboard-wrapper'>
            <div class="dashboard-content">
                {firstName ? <h2 className='welcome'>Hey daar, {firstName}!</h2> : <h2>Hey daar!</h2> }
                <div className='moves-upcoming dashboard-cards'>
                    <div class="dashboard-cards-header">
                        <h3 className='dashboard-cards-titles'>Aankomende Verhuizingen</h3>
                    </div>
                    <table className='dashboard-table'>
                        {moves.slice(0, 4).map((move) => (
                            <tr key={move._id}>
                                <td>{move.relationName}</td>
                                <td>{move.cubicMeters} m³</td>
                                <td>{formatDate(move.planningDetails.moveDate)}</td>
                            </tr>
                        ))}
                    </table>
                </div>
                <div className='relations-recent dashboard-cards'>
                    <div class="dashboard-cards-header">
                        <h3 className='dashboard-cards-titles'>Laatst Toegevoegde Relaties</h3>
                    </div>
                    <table className='dashboard-table'>
                        {relations.slice(0, 4).map((relation) => (
                            <tr>
                                <td>{relation.Bedrijf}</td>
                                <td>{relation.Adres}</td>
                                <td>{relation.Plaats}</td>
                            </tr>
                        ))}
                    </table>
                </div>
                <div className='moves-bar dashboard-cards'>
                    {/* <TestChart /> */}
                    <Bar
                        data={{
                            labels: [
                                'January', 'February', 'March', 'April', 'May', 'June', 
                                'July', 'August', 'September', 'October', 'November', 'December'
                            ],
                            datasets: [
                                {
                                    label: "Totaal Aantal Verhuizingen",
                                    data: moveCountsByMonth,
                                    borderWidth: 2,
                                    backgroundColor: '#8a4bff7c',
                                    borderColor: '#8a4bff',
                                    hoverBackgroundColor: '#8a4bff',
                                },
                            ],
                        }}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: {
                                    display: true,
                                    position: 'top',
                                    labels: {
                                        color: '#ffffff', // Light text for dark theme
                                        font: {
                                            family: 'Inter, Arial, sans-serif',
                                            size: 12,
                                        },
                                    },
                                },
                            },
                            scales: {
                                x: {
                                    grid: {
                                        color: 'rgba(255, 255, 255, 0.1)', // Subtle gridlines
                                    },
                                    ticks: {
                                        color: '#ffffff',
                                        font: {
                                            family: 'Inter, Arial, sans-serif',
                                            size: 12,
                                        },
                                    },
                                },
                                y: {
                                    grid: {
                                        color: 'rgba(255, 255, 255, 0.1)', // Subtle gridlines
                                    },
                                    ticks: {
                                        color: '#ffffff',
                                        stepSize: 1,
                                        font: {
                                            family: 'Inter, Arial, sans-serif',
                                            size: 12,
                                        },
                                    },
                                },
                            },
                            layout: {
                                padding: 20,
                            },
                            elements: {
                                bar: {
                                    borderRadius: 4, // Rounded bar edges for a modern look
                                },
                            },
                        }}
                    />
                </div>
            </div>
        </div>
    </div>
    );
};

export default Dashboard;
