import React, { useState, useEffect } from 'react';
import './Klanten.css'
import axios from 'axios';
import useAuth from './useAuth';
import Header from './Header';
import AddRelation from './AddRelation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';


function Klanten() {
    useAuth(); // Ensure user is authenticated

    const [relations, setRelations] = useState([]);
    const [editingRelation, setEditingRelation] = useState(null);
    const [editedValues, setEditedValues] = useState({});
    const [showAddRelation, setShowAddRelation] = useState(false);

    const toggleAddRelation = () => setShowAddRelation(!showAddRelation);

    // Define fetchRelations globally within the component
    const fetchRelations = async () => {
        try {
            const token = localStorage.getItem('token');
            console.log('Fetching relations with token:', token);

            if (!token) {
                console.error('No token found');
                return; // Early return if no token is found
            }

            const response = await axios.get('http://localhost:5000/klanten', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log('Fetched relations:', response.data);

            const sortedRelations = response.data.sort((a, b) =>
                a.Bedrijf.localeCompare(b.Bedrijf)
            );

            setRelations(sortedRelations); // Update state with sorted relations
        } catch (error) {
            console.error('Error fetching relations:', error);
        }
    };

    // Fetch relations when the component mounts
    useEffect(() => {
        fetchRelations();
    }, []);

    // Handle editing a relation
    const handleEdit = (relation) => {
        setEditingRelation(relation.ID);
        setEditedValues(relation);
    };

    // Save the edited relation
    const saveEdit = async (id) => {
        try {
            const token = localStorage.getItem("token");

            console.log("Attempting to send update request"); // Debugging log
            console.log("Request URL: http://localhost:5000/klanten/update");
            console.log("Edited values being sent:", editedValues); // Debugging log

            const response = await axios.put(
                "http://localhost:5000/klanten/update",
                {
                    ID: editedValues.ID,
                    Code: editedValues.Code,
                    Bedrijf: editedValues.Bedrijf,
                    Postcode: editedValues.Postcode,
                    Adres: editedValues.Adres,
                    Plaats: editedValues.Plaats,
                    Telefoon: editedValues.Telefoon,
                    Email: editedValues.Email,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);
            setEditingRelation(null);
            fetchRelations(); // Fetch updated relations
        } catch (error) {
            console.error("Error updating relation:", error);
        }
    };

    // Cancel the edit
    const cancelEdit = () => {
        setEditingRelation(null);
        setEditedValues({});
    };

    
    return (
        <div>
            <Header />
            <div className="klanten-wrapper">
                <div class="klanten-wrapper-header">
                    <h2>Klanten</h2>
                    <button className='add-relation-button' onClick={toggleAddRelation}>Klant Toevoegen</button>
                    {showAddRelation && (
                        <>
                            {/* Dark semi-transparent overlay */}
                            <div className="overlay" onClick={toggleAddRelation}></div>

                            {/* AddRelation component */}
                            <AddRelation onClose={toggleAddRelation} fetchRelations={fetchRelations} />
                        </>
                    )}
                </div>
                <table className='klanten-tabel'>
                    <thead>
                        <tr>
                            <th>Naam</th>
                            <th>Adres</th>
                            <th>Postcode</th>
                            <th>Stad</th>
                            <th>Telefoon</th>
                            <th>E-mail</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {relations.length > 0 ? (
                            relations.map((relation) => (
                                <tr key={relation.ID}>
                                    {editingRelation === relation.ID ? (
                                        <>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editedValues.Bedrijf}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Bedrijf: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editedValues.Adres}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Adres: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editedValues.Postcode}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Postcode: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editedValues.Plaats}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Plaats: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    value={editedValues.Telefoon}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Telefoon: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="email"
                                                    value={editedValues.Email}
                                                    onChange={(e) =>
                                                        setEditedValues({ ...editedValues, Email: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <div class="save-cancel-wrapper">
                                                    <button className='save-button' onClick={() => saveEdit(relation.ID)}>Save</button>
                                                    <button className='cancel-button' onClick={() => cancelEdit()}>Cancel</button>
                                                </div>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td data-label="Name">{relation.Bedrijf}</td>
                                            <td data-label="Address">{relation.Adres}</td>
                                            <td data-label="Postcode">{relation.Postcode}</td>
                                            <td data-label="City">{relation.Plaats}</td>
                                            <td data-label="Phone">{relation.Telefoon}</td>
                                            <td data-label="Email">{relation.Email}</td>
                                            <td data-label="Action">
                                                <button className='edit-button' onClick={() => handleEdit(relation)}>
                                                    <FontAwesomeIcon icon={faPenToSquare} />
                                                </button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7">No relations found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Klanten;
