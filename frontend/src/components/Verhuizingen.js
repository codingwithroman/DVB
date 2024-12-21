import React, { useState, useEffect } from 'react';
import './Verhuizingen.css';
import useAuth from './useAuth';
import axios from 'axios';
import Header from './Header';
import AddRelation from './AddRelation';
import AddMove from './AddMove';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faPenToSquare } from '@fortawesome/free-solid-svg-icons';


const Verhuizingen = () => {
    useAuth();

    const [moves, setMoves] = useState([]);
    const [relationData, setRelationData] = useState([]);
    const [showAddRelation, setShowAddRelation] = useState(false);
    const [expandedCards, setExpandedCards] = useState({});
    const [newMove, setNewMove] = useState({
        relationName: '',
        planningDetails: { moveDate: null, moveTime: '', moveDuration: '', houseVisit: '', visitDate: null, visitTime: '' },
        startingAddress: { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
        destinationAddress: { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
        cubicMeters: '',
        extraServices: '',
        notes: '',
    });
    const [isEditing, setIsEditing] = useState(false);

    const fetchRelations = async () => {
        const response = await axios.get('http://localhost:5000/klanten', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        });

        // console.log('Raw relation data from API:', response.data);

        const sortedRelations = response.data.sort((a, b) => new Date(b.AddDatum) - new Date(a.AddDatum));

        // console.log('Sorted relation data:', sortedRelations);

        setRelationData(sortedRelations);
    };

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

        fetchMoves();
        fetchRelations();
    }, []);

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
    
        const [field, subfield] = name.split('.'); // Handle nested fields (like startingAddress.address)

        setNewMove((prevState) => ({
            ...prevState,
            [field]: subfield
                ? { ...prevState[field], [subfield]: value } // Update the nested field
                : value, // Update the direct field
        }));
    };

    // Add a new move
    const handleAddMove = async (e) => {
        e.preventDefault();
        if (!newMove.relationName) {
            alert("Please select a valid relation.")
            return;
        }
        const { moveDate, moveTime, moveDuration } = newMove.planningDetails;
        if ((moveDate || moveTime || moveDuration) && !(moveDate && moveTime && moveDuration)) {
            alert("If one of moveDate, moveTime, or moveDuration is entered, all must be entered.");
            return;
        }
        if (newMove.planningDetails.houseVisit === 'Ja' && (!newMove.planningDetails.visitDate || !newMove.planningDetails.visitTime)) {
            alert("Please select a valid visit date and time.")
            return;
        }

        const token = localStorage.getItem('token');
        try {
            // Ensure startingAddress and destinationAddress are valid objects
            if (isEditing) {
                await axios.put(`http://localhost:5000/api/verhuizingen/${newMove._id}`, newMove, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            } else {
                const sanitizedMove = {
                    ...newMove,
                    planningDetails: newMove.planningDetails || { moveDate: '', moveTime: '', moveDuration: '', houseVisit: '', visitDate: '', visitTime: '' },
                    startingAddress: newMove.startingAddress || { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
                    destinationAddress: newMove.destinationAddress || { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
                };
        
                await axios.post('http://localhost:5000/api/verhuizingen', sanitizedMove, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            }
            
    
            // Reset modal state
            setShowAddRelation(false);
    
            // Reset newMove to default
            setNewMove({
                relationName: '',
                planningDetails: { moveDate: null, moveTime: '', moveDuration: '', houseVisit: '', visitDate: null, visitTime: '' },
                startingAddress: { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
                destinationAddress: { address: '', postcode: '', city: '', floor: '', stairsOrElevator: '' },
                cubicMeters: '',
                extraServices: '',
                notes: '',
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
        setIsEditing(true); // Set edit mode
        setShowAddRelation(true); // Open the AddRelation modal
        console.log("Edit Move triggered: ", move); // Debugging log
        console.log("Editing state: ", isEditing);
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

    const toggleCard = (id) => {
        setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
    }



    return (
        <div>
            <Header />
            <div className="verhuizingen-wrapper">
                <div class="verhuizingen-wrapper-header">
                    <h2>Verhuizingen</h2>
                    <button className="add-move-button" onClick={() => setShowAddRelation(true)}>Verhuizing Toevoegen</button>
                    
                    {/* Log the relationData being passed to AddMove */}
                    {console.log('Relation Data Passed to AddMove:', relationData)}
                    
                    {showAddRelation && (
                        <AddMove
                            relationData={relationData}
                            onClose={() => {
                                setShowAddRelation(false);
                                setIsEditing(false);
                        }}
                            handleInputChange={handleInputChange}
                            handleAddMove={handleAddMove}
                            newMove={newMove}
                            fetchRelations={fetchRelations}
                            isEditing={isEditing}
                        />
                    )}
                </div>
                <div className="card-grid">
                    {moves.map((move) => (
                        <div
                            key={move._id}
                            className={`card ${expandedCards[move._id] ? 'expanded' : 'collapsed'}`}
                            onClick={() => toggleCard(move._id)}
                        >
                            <div className="card-header">
                                <span class="card-first-row">
                                    <h3>{move.relationName}</h3>
                                    <h3>{move.cubicMeters ? (move.cubicMeters + 'm³') : ('')}</h3>
                                </span>
                                <span class="card-second-row">
                                <p>
                                    {move.planningDetails?.moveDate && move.planningDetails?.moveTime
                                        ? move.planningDetails.moveDate.split('T')[0] + ' om ' + move.planningDetails.moveTime
                                        : ''}
                                </p>
                                </span>
                            </div>
                            {expandedCards[move._id] && (
                                <div className="card-body">
                                    <div class="move-info">
                                        <p>
                                            <span className="field-name">Start:</span>{' '}
                                            {move.startingAddress?.address && move.startingAddress?.city ? (
                                                <a
                                                    href={`https://www.google.nl/maps/place/${encodeURIComponent(
                                                        move.startingAddress.address
                                                    )}+${encodeURIComponent(move.startingAddress.city)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {move.startingAddress.address}, {move.startingAddress.city}
                                                </a>
                                            ) : (
                                                ''
                                            )}
                                        </p>
                                        <p>
                                            <span className="field-name">Verdieping:</span> 
                                            {move.startingAddress?.floor ? move.startingAddress.floor : ''}
                                            {(move.startingAddress?.stairsOrElevator === 'Trap' || move.startingAddress?.stairsOrElevator === 'Lift') ? 
                                                (', ' + move.startingAddress.stairsOrElevator) : 
                                                ''}
                                        </p>
                                        <p>
                                            <span className="field-name">Bestemming:</span>{' '}
                                            {move.destinationAddress?.address && move.destinationAddress?.city ? (
                                                <a
                                                href={`https://www.google.nl/maps/place/${encodeURIComponent(
                                                    move.destinationAddress.address
                                                )}+${encodeURIComponent(move.destinationAddress.city)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                >
                                                    {move.destinationAddress.address}, {move.destinationAddress.city}
                                                </a>
                                            ) : (
                                                ''
                                            )}
                                        </p>
                                        <p className='last-address-field'>
                                            <span className="field-name">Verdieping:</span> 
                                            {move.destinationAddress?.floor ? move.destinationAddress.floor : ''}
                                            {(move.destinationAddress?.stairsOrElevator === 'Trap' || move.destinationAddress?.stairsOrElevator === 'Lift') ? 
                                                (', ' + move.destinationAddress.stairsOrElevator) : 
                                                ''}
                                        </p>
                                        <p><span class="field-name">Geschatte Duratie:</span> {move.planningDetails?.moveDuration ? (move.planningDetails?.moveDuration + ' uur') : ('')}</p>
                                        <p><span class="field-name">Volume Objecten:</span> {move.cubicMeters ? (move.cubicMeters + ' m³') : ('')} </p>
                                        <p><span class="field-name">Extra Services:</span> {move.extraServices ? (move.extraServices) : ('')}</p>
                                        <p><span class="field-name">Notities:</span> {move.notes || ''}</p>
                                        <p><span class="field-name">Bezichtiging:</span> {move.planningDetails?.visitDate && move.planningDetails?.visitTime ? (move.planningDetails?.visitDate.split('T')[0] + ' om ' + move.planningDetails?.visitTime) : ('')}</p>
                                    </div>
                                    <div class="edit-delete-wrapper">
                                        <div class="edit-wrapper">
                                            <button className='edit-button' onClick={() => handleEditMove(move)}>
                                                <FontAwesomeIcon icon={faPenToSquare} />
                                            </button>
                                        </div>
                                        <div class="delete-wrapper">
                                            <button className='delete-button' onClick={() => handleDeleteMove(move._id)}>
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Verhuizingen;
