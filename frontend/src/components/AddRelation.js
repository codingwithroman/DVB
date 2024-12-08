import React, { useState } from 'react';
import axios from 'axios';
import './AddRelation.css';

const AddRelation = ({ onClose, fetchRelations }) => {
    const [relation, setRelation] = useState({
        Code: '',
        Bedrijf: '',
        Adres: '',
        Postcode: '',
        Plaats: '',
        Telefoon: '',
        Email: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRelation({ ...relation, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/klanten/add', relation, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            alert('Relation added successfully!');
            onClose();
            fetchRelations(); // Refresh relations list
        } catch (error) {
            console.error('Error adding relation:', error);
            alert('Failed to add relation.');
        }
    };

    return (
        <div className="add-relation-modal">
            <form className="add-relation-form" onSubmit={handleSubmit}>
                <h2>Add New Relation</h2>
                <input name="Code" placeholder="Code" onChange={handleChange} required />
                <input name="Bedrijf" placeholder="Name" onChange={handleChange} required />
                <input name="Adres" placeholder="Address" onChange={handleChange} />
                <input name="Postcode" placeholder="Postcode" onChange={handleChange} />
                <input name="Plaats" placeholder="City" onChange={handleChange} />
                <input name="Telefoon" placeholder="Phone" onChange={handleChange} />
                <input name="Email" placeholder="Email" type="email" onChange={handleChange} />
                <div className="buttons">
                    <button type="submit">Save</button>
                    <button type="button" onClick={onClose}>Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default AddRelation;
