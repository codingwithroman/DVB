import React, { useState, useEffect } from 'react';
import './Klanten.css'
import axios from 'axios';
import useAuth from './useAuth';

function Klanten() {
    useAuth(); // Ensure user is authenticated

    const [relations, setRelations] = useState([]);
    const [editingRelation, setEditingRelation] = useState(null);
    const [editedValues, setEditedValues] = useState({});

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
        <div className="klanten-wrapper">
            <h2>Klanten</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>Phone</th>
                        <th>Email</th>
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
                                            <button onClick={() => saveEdit(relation.ID)}>Save</button>
                                            <button onClick={() => cancelEdit()}>Cancel</button>
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td data-label="Name">{relation.Bedrijf}</td>
                                        <td data-label="Address">{relation.Adres}</td>
                                        <td data-label="City">{relation.Plaats}</td>
                                        <td data-label="Phone">{relation.Telefoon}</td>
                                        <td data-label="Email">{relation.Email}</td>
                                        <td data-label="Action">
                                            <button onClick={() => handleEdit(relation)}>Edit</button>
                                        </td>
                                    </>
                                )}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No relations found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Klanten;
