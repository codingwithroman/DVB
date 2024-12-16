import React, { useState } from 'react';
import axios from 'axios';
import './AddRelation.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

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
            const response = await axios.post('http://localhost:5000/klanten/add', relation, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log('Relation added successfully:', response.data);
            onClose(response.data.relation);
            fetchRelations(); // Refresh relations list
        } catch (error) {
            console.error('Error adding relation:', error);
            alert('Failed to add relation.');
        }
    };

    return (
        <div className="add-relation-modal">
            <form className="add-relation-form" onSubmit={handleSubmit}>
                <div class="add-relation-header">
                    <h3>Nieuwe Klant</h3>
                    <button type="button" onClick={onClose}><FontAwesomeIcon icon={faXmark} /></button>
                </div>
                <div class="add-relation-inputs">
                    <input required name="Code" placeholder="Code*" onChange={handleChange} />
                    <input required name="Bedrijf" placeholder="Naam*" onChange={handleChange} />
                    <input required name="Adres" placeholder="Adres*" onChange={handleChange} />
                    <input required name="Postcode" placeholder="Postcode*" onChange={handleChange} />
                    <input required name="Plaats" placeholder="Plaats*" onChange={handleChange} />
                    <input name="Telefoon" placeholder="Telefoon" onChange={handleChange} />
                    <input name="Email" placeholder="Email" type="email" onChange={handleChange} />
                </div>
                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default AddRelation;
