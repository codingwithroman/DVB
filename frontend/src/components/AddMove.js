import React, { useState } from 'react';
import './AddMove.css';
import AddRelation from './AddRelation';

const AddMove = ({ relationData, onClose, handleInputChange, handleAddMove, fetchRelations, newMove, isEditing }) => {
    const [showAddRelation, setShowAddRelation] = useState(false);
    console.log("Is Editing Mode: ", isEditing);

    const handleRelationModalClose = (newRelation) => {
        if (newRelation) {
            // Update the dropdown with the newly added relation() => setShowAddRelation(false)
            console.log('Newly added relation:', newRelation);
            handleInputChange({ target: { name: 'relationName', value: newRelation.Bedrijf } });
            // handleInputChange({ target: { name: 'destinationAddress.address', value: newRelation.Adres } });
            // handleInputChange({ target: { name: 'destinationAddress.postcode', value: newRelation.Postcode } });
            // handleInputChange({ target: { name: 'destinationAddress.city', value: newRelation.Plaats } });
        }
        fetchRelations(); // Refresh the dropdown list
        setShowAddRelation(false); // Close the modal
    };
    
    const handleRelationChange = (e) => {
        const selectedRelationId = e.target.value; // Get the selected relation's ID
        
        console.log('Selected Relation ID:', selectedRelationId);
        console.log('Available Relations:', relationData);
        
        const selectedRelation = relationData.find(rel => rel.ID.toString() === selectedRelationId); // Find the relation in the data needs a string instead of integer which was default
        console.log('Selected Relation:', selectedRelation);

        if (selectedRelation) {
            // Populate the mutual info using the selected relation
            console.log('Selected Relation:', selectedRelation);
            handleInputChange({ target: { name: 'relationName', value: selectedRelation.Bedrijf } });
            handleInputChange({ target: { name: 'destinationAddress.address', value: selectedRelation.Adres } });
            handleInputChange({ target: { name: 'destinationAddress.postcode', value: selectedRelation.Postcode } });
            handleInputChange({ target: { name: 'destinationAddress.city', value: selectedRelation.Plaats } });
            console.log('Selected Relation:', selectedRelation);
        }
    };
    
    return (
        <div className="add-move-modal">
            <div className="modal-content">
                <div class="add-move-header">
                    <h3>{isEditing ? "Verhuizing Aanpassen" : "Verhuizing Toevoegen"}</h3>
                    <button className="close-button" onClick={onClose}></button>
                </div>

                <div class="relation-field">
                        <select onChange={handleRelationChange}
                            value={relationData.find((rel) => rel.Bedrijf === newMove.relationName)?.ID || 'invalid'}
                            required
                        >
                            <option value="invalid" disabled>Select Relation</option>
                            {relationData.map(rel => (
                                <option key={rel.ID} value={rel.ID}>
                                    {rel.Bedrijf}
                                </option>
                            ))}
                        </select>
                        <button className='add-relation-move-modal' onClick={() => setShowAddRelation(true)}>Add Relation</button>
                </div>

                {showAddRelation && (
                    <AddRelation
                        onClose={handleRelationModalClose}
                        fetchRelations={fetchRelations}
                    />
                )}

                <div class="date-field">
                    <input
                            type="date"
                            name="planningDetails.moveDate"
                            value={newMove.planningDetails?.moveDate ? newMove.planningDetails?.moveDate.split('T')[0] : ''}
                            onChange={handleInputChange}
                        />
                    <select id="time-dropdown" name="planningDetails.moveTime" value={newMove.planningDetails?.moveTime || ''} onChange={handleInputChange}>
                        <option value="" selected>Start Tijd</option>
                        <option value="06:00">06:00</option>
                        <option value="06:15">06:15</option>
                        <option value="06:30">06:30</option>
                        <option value="06:45">06:45</option>
                        <option value="07:00">07:00</option>
                        <option value="07:15">07:15</option>
                        <option value="07:30">07:30</option>
                        <option value="07:45">07:45</option>
                        <option value="08:00">08:00</option>
                        <option value="08:15">08:15</option>
                        <option value="08:30">08:30</option>
                        <option value="08:45">08:45</option>
                        <option value="09:00">09:00</option>
                        <option value="09:15">09:15</option>
                        <option value="09:30">09:30</option>
                        <option value="09:45">09:45</option>
                        <option value="10:00">10:00</option>
                        <option value="10:15">10:15</option>
                        <option value="10:30">10:30</option>
                        <option value="10:45">10:45</option>
                        <option value="11:00">11:00</option>
                        <option value="11:15">11:15</option>
                        <option value="11:30">11:30</option>
                        <option value="11:45">11:45</option>
                        <option value="12:00">12:00</option>
                        <option value="12:15">12:15</option>
                        <option value="12:30">12:30</option>
                        <option value="12:45">12:45</option>
                        <option value="13:00">13:00</option>
                        <option value="13:15">13:15</option>
                        <option value="13:30">13:30</option>
                        <option value="13:45">13:45</option>
                        <option value="14:00">14:00</option>
                        <option value="14:15">14:15</option>
                        <option value="14:30">14:30</option>
                        <option value="14:45">14:45</option>
                        <option value="15:00">15:00</option>
                        <option value="15:15">15:15</option>
                        <option value="15:30">15:30</option>
                        <option value="15:45">15:45</option>
                        <option value="16:00">16:00</option>
                        <option value="16:15">16:15</option>
                        <option value="16:30">16:30</option>
                        <option value="16:45">16:45</option>
                        <option value="17:00">17:00</option>
                        <option value="17:15">17:15</option>
                        <option value="17:30">17:30</option>
                        <option value="17:45">17:45</option>
                        <option value="18:00">18:00</option>
                        <option value="18:15">18:15</option>
                        <option value="18:30">18:30</option>
                        <option value="18:45">18:45</option>
                        <option value="19:00">19:00</option>
                        <option value="19:15">19:15</option>
                        <option value="19:30">19:30</option>
                        <option value="19:45">19:45</option>
                        <option value="20:00">20:00</option>
                    </select>
                    <select id="duration-dropdown" name="planningDetails.moveDuration" value={newMove.planningDetails?.moveDuration || ''} onChange={handleInputChange}>
                        <option value="" selected>Duratie</option>
                        <option value="2">2 uur</option>
                        <option value="2.5">2.5 uur</option>
                        <option value="3">3 uur</option>
                        <option value="3.5">3.5 uur</option>
                        <option value="4">4 uur</option>
                        <option value="4.5">4.5 uur</option>
                        <option value="5">5 uur</option>
                        <option value="5.5">5.5 uur</option>
                        <option value="6">6 uur</option>
                        <option value="6.5">6.5 uur</option>
                        <option value="7">7 uur</option>
                        <option value="7.5">7.5 uur</option>
                        <option value="8">8 uur</option>
                        <option value="8.5">8.5 uur</option>
                        <option value="9">9 uur</option>
                        <option value="9.5">9.5 uur</option>
                        <option value="10">10 uur</option>
                        <option value="10.5">10.5 uur</option>
                        <option value="11">11 uur</option>
                        <option value="11.5">11.5 uur</option>
                        <option value="12">12 uur</option>
                        <option value="12.5">12.5 uur</option>
                        <option value="13">13 uur</option>
                        <option value="13.5">13.5 uur</option>
                        <option value="14">14 uur</option>
                        <option value="14.5">14.5 uur</option>
                        <option value="15">15 uur</option>
                        <option value="15.5">15.5 uur</option>
                        <option value="16">16 uur</option>
                    </select>
                </div>

                <fieldset className="address-label starting-address">
                    <legend> Start Adres </legend>
                    <input
                        type="text"
                        name="startingAddress.address"
                        placeholder="Straat + Huisnummer"
                        value={newMove.startingAddress?.address || ''}
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="startingAddress.postcode"
                        placeholder="Postcode"
                        value={newMove.startingAddress?.postcode || ''}
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="startingAddress.city"
                        placeholder="Plaats"
                        value={newMove.startingAddress?.city || ''}
                        onChange={handleInputChange}
                    />
                    <select
                        name="startingAddress.floor"
                        value={newMove.startingAddress?.floor || ''}
                        onChange={handleInputChange}
                    >
                        <option value="" disabled>Verdieping</option>
                        <option value="BG">BG</option>
                        <option value="1 hoog">1 hoog</option>
                        <option value="2 hoog">2 hoog</option>
                        <option value="3 hoog">3 hoog</option>
                        <option value="4 hoog">4 hoog</option>
                        <option value="5 hoog">5 hoog</option>
                        <option value="6 hoog">6 hoog</option>
                        <option value="7 hoog">7 hoog</option>
                        <option value="8 hoog">8 hoog</option>
                        <option value="9 hoog">9 hoog</option>
                        <option value="10 of hoger">10 of hoger</option>
                    </select>

                    <select
                        name="startingAddress.stairsOrElevator"
                        value={newMove.startingAddress?.stairsOrElevator || ''}
                        onChange={handleInputChange}
                    >
                        <option value="" disabled selected>Trap/Lift?</option>
                        <option value="Trap">Trap</option>
                        <option value="Lift">Lift</option>
                        <option value="N.v.t.">N.v.t.</option>
                    </select>
                </fieldset>

                <fieldset className="address-label destination-address">
                    <legend> Bestemming Adres </legend>
                    <input
                        type="text"
                        name="destinationAddress.address"
                        placeholder="Straat + Huisnummer"
                        value={newMove.destinationAddress?.address || ''}
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="destinationAddress.postcode"
                        placeholder="Postcode"
                        value={newMove.destinationAddress?.postcode || ''}
                        onChange={handleInputChange}
                    />
                    <input
                        type="text"
                        name="destinationAddress.city"
                        placeholder="Plaats"
                        value={newMove.destinationAddress?.city || ''}
                        onChange={handleInputChange}
                    />
                    <select
                        name="destinationAddress.floor"
                        value={newMove.destinationAddress?.floor || ''}
                        onChange={handleInputChange}
                    >
                        <option value="" disabled>Verdieping</option>
                        <option value="BG">BG</option>
                        <option value="1 hoog">1 hoog</option>
                        <option value="2 hoog">2 hoog</option>
                        <option value="3 hoog">3 hoog</option>
                        <option value="4 hoog">4 hoog</option>
                        <option value="5 hoog">5 hoog</option>
                        <option value="6 hoog">6 hoog</option>
                        <option value="7 hoog">7 hoog</option>
                        <option value="8 hoog">8 hoog</option>
                        <option value="9 hoog">9 hoog</option>
                        <option value="10 of hoger">10 of hoger</option>
                    </select>
                    <select
                        name="destinationAddress.stairsOrElevator"
                        value={newMove.destinationAddress?.stairsOrElevator || ''}
                        onChange={handleInputChange}
                    >
                        <option value="" disabled selected>Trap/Lift?</option>
                        <option value="Trap">Trap</option>
                        <option value="Lift">Lift</option>
                        <option value="N.v.t.">N.v.t.</option>
                    </select>
                </fieldset>


                <div class="cubic-meters">
                    <div class="input-container">
                        <input 
                            type="number" 
                            name="cubicMeters" 
                            placeholder="Volume Objecten" 
                            value={newMove.cubicMeters || ''} 
                            onChange={handleInputChange} 
                        />
                        <span class="unit">m³</span>
                    </div>
                </div>

                <div class="extra-services">
                        <input type="text" name="extraServices" placeholder="Extra Services" value={newMove.extraServices || ''} onChange={handleInputChange} />
                </div>

                <div className="visit">
                    <label className="field-name">Huis Bezichtiging?</label>
                    <div className="toggle-switch">
                        <input
                        type="checkbox"
                        id="houseVisitToggle"
                        name="houseVisit"
                        checked={newMove.planningDetails?.houseVisit === 'Ja'}
                        onChange={(e) => {
                            try {    
                                handleInputChange({
                                    target: {
                                        name: 'planningDetails.houseVisit', // Path to the nested field
                                        value: e.target.checked ? 'Ja' : 'Nee', // Set value to 'Ja' or 'Nee'
                                    },
                                })
                            } catch (error) {
                                console.error('Error in onChange:', error);
                            }
                        }}
                        />

                        <label htmlFor="houseVisitToggle" className="toggle-slider"></label>
                    </div>
                    {newMove.planningDetails?.houseVisit === 'Ja' && (
                        <div className="visit-details">
                            <input
                                type="date"
                                name="planningDetails.visitDate"
                                value={newMove.planningDetails?.visitDate ? newMove.planningDetails?.visitDate.split('T')[0] : ''}
                                onChange={handleInputChange}
                            />
                            <select
                                id="time-dropdown"
                                name="planningDetails.visitTime"
                                value={newMove.planningDetails?.visitTime || ''}
                                onChange={handleInputChange}
                            >
                                <option value="" selected>Select Time</option>
                                <option value="06:00">6:00</option>
                                <option value="06:15">6:15</option>
                                <option value="06:30">6:30</option>
                                <option value="06:45">6:45</option>
                                <option value="07:00">7:00</option>
                                <option value="07:15">7:15</option>
                                <option value="07:30">7:30</option>
                                <option value="07:45">7:45</option>
                                <option value="08:00">8:00</option>
                                <option value="08:15">8:15</option>
                                <option value="08:30">8:30</option>
                                <option value="08:45">8:45</option>
                                <option value="09:00">9:00</option>
                                <option value="09:15">9:15</option>
                                <option value="09:30">9:30</option>
                                <option value="09:45">9:45</option>
                                <option value="10:00">10:00</option>
                                <option value="10:15">10:15</option>
                                <option value="10:30">10:30</option>
                                <option value="10:45">10:45</option>
                                <option value="11:00">11:00</option>
                                <option value="11:15">11:15</option>
                                <option value="11:30">11:30</option>
                                <option value="11:45">11:45</option>
                                <option value="12:00">12:00</option>
                                <option value="12:15">12:15</option>
                                <option value="12:30">12:30</option>
                                <option value="12:45">12:45</option>
                                <option value="13:00">13:00</option>
                                <option value="13:15">13:15</option>
                                <option value="13:30">13:30</option>
                                <option value="13:45">13:45</option>
                                <option value="14:00">14:00</option>
                                <option value="14:15">14:15</option>
                                <option value="14:30">14:30</option>
                                <option value="14:45">14:45</option>
                                <option value="15:00">15:00</option>
                                <option value="15:15">15:15</option>
                                <option value="15:30">15:30</option>
                                <option value="15:45">15:45</option>
                                <option value="16:00">16:00</option>
                                <option value="16:15">16:15</option>
                                <option value="16:30">16:30</option>
                                <option value="16:45">16:45</option>
                                <option value="17:00">17:00</option>
                                <option value="17:15">17:15</option>
                                <option value="17:30">17:30</option>
                                <option value="17:45">17:45</option>
                                <option value="18:00">18:00</option>
                                <option value="18:15">18:15</option>
                                <option value="18:30">18:30</option>
                                <option value="18:45">18:45</option>
                                <option value="19:00">19:00</option>
                                <option value="19:15">19:15</option>
                                <option value="19:30">19:30</option>
                                <option value="19:45">19:45</option>
                                <option value="20:00">20:00</option>
                            </select>
                        </div>
                    )}
                </div>


                <div class="notes">
                        <textarea type="text" name="notes" placeholder='Notities: ...' value={newMove.notes || ''} onChange={handleInputChange}>
                            
                        </textarea>
                </div>

                <div id="submit-move">
                    <button onClick={handleAddMove}>Submit</button>
                </div>
            </div>
        </div>
    );
};

export default AddMove;
