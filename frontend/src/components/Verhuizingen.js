import React, { useState, useEffect } from 'react';
import './Verhuizingen.css';
import useAuth from './useAuth';
import axios from 'axios';
import Header from './Header';
import AddRelation from './AddRelation';
import AddMove from './AddMove';


const Verhuizingen = () => {
    const [moves, setMoves] = useState([]);
    const [relationData, setRelationData] = useState([]);
    const [showAddRelation, setShowAddRelation] = useState(false);
    const [newMove, setNewMove] = useState({
        relationName: '',
        startingAddress: '',
        destinationAddress: '',
        cubicMeters: 0,
        extraServices: '',
    });

    // Fetch moves and relations
    useEffect(() => {
        const fetchMoves = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get('http://localhost:5000/api/verhuizingen', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                console.log('Fetched moves from API:', response.data);
                setMoves(response.data);
            } catch (error) {
                console.error('Error fetching moves:', error);
            }
        };

        const fetchRelations = async () => {
            const response = await axios.get('http://localhost:5000/klanten', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            setRelationData(response.data);
        };

        fetchMoves();
        fetchRelations();
    }, []);

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewMove((prevState) => ({
            ...prevState,
            [name]: value, // Dynamically update the field
        }));
    };

    // Add a new move
    const handleAddMove = async () => {
        const token = localStorage.getItem('token');
        try {
            await axios.post('http://localhost:5000/api/verhuizingen', newMove, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setShowAddRelation(false);
            setNewMove({
                relationName: '',
                startingAddress: '',
                destinationAddress: '',
                cubicMeters: 0,
                extraServices: '',
            });
            // Refetch moves
            const response = await axios.get('http://localhost:5000/api/verhuizingen', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setMoves(response.data);
        } catch (error) {
            console.error('Error adding move:', error);
        }
    };

    // Edit a move
    const handleEditMove = (move) => {
        setNewMove(move); // Pre-fill the form with the selected move's data
        setShowAddRelation(true); // Open the AddRelation modal
    };

    // Delete a move
    const handleDeleteMove = async (id) => {
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`http://localhost:5000/api/verhuizingen/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setMoves(moves.filter((move) => move._id !== id));
        } catch (error) {
            console.error('Error deleting move:', error);
        }
    };

    return (
        <div>
            <Header />
            <div className="verhuizingen-wrapper">
                <div class="verhuizingen-wrapper-header">
                    <h2>Verhuizingen</h2>
                    <button className="add-move-button" onClick={() => setShowAddRelation(true)}>Add Move</button>
                    
                    {/* Log the relationData being passed to AddMove */}
                    {console.log('Relation Data Passed to AddMove:', relationData)}
                    
                    {showAddRelation && (
                        <AddMove
                            relationData={relationData}
                            onClose={() => setShowAddRelation(false)}
                            handleInputChange={handleInputChange}
                            handleAddMove={handleAddMove}
                            newMove={newMove}
                        />
                    )}
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Relation</th>
                            <th>Starting Address</th>
                            <th>Destination Address</th>
                            <th>Cubic Meters</th>
                            <th>Extra Services</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.isArray(moves) && moves.length > 0 ? (
                            moves.map((move) => (
                                <tr key={move._id}>
                                    <td>{move.relationName}</td>
                                    <td>{move.startingAddress}</td>
                                    <td>{move.destinationAddress}</td>
                                    <td>{move.cubicMeters}</td>
                                    <td>{move.extraServices}</td>
                                    <td>
                                        <div class="edit-delete-wrapper">
                                            <button onClick={() => handleEditMove(move)}>Edit</button>
                                            <button onClick={() => handleDeleteMove(move._id)}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6">No moves found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Verhuizingen;
