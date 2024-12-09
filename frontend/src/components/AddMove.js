import React from 'react';
import './Verhuizingen.css';

const AddMove = ({ relationData, onClose, handleInputChange, handleAddMove, newMove }) => {
    const handleRelationChange = (e) => {
        const selectedRelationId = e.target.value; // Get the selected relation's ID
        
        console.log('Selected Relation ID:', selectedRelationId);
        console.log('Available Relations:', relationData);
        
        const selectedRelation = relationData.find(rel => rel.ID.toString() === selectedRelationId); // Find the relation in the data
        console.log('Selected Relation:', selectedRelation);

        if (selectedRelation) {
            // Populate the mutual info using the selected relation
            console.log('Selected Relation:', selectedRelation);
            handleInputChange({ target: { name: 'relationName', value: selectedRelation.Bedrijf } });
            handleInputChange({ target: { name: 'startingAddress', value: selectedRelation.Adres } });
            // handleInputChange({ target: { name: 'destinationAddress', value: selectedRelation.Adres } }); // Example if destinationAddress starts as same as startingAddress
            console.log('Selected Relation:', selectedRelation);
        }
    };
    

    return (
        <div className="add-move-modal">
            <div className="modal-content">
                <button className="close-button" onClick={onClose}>Close</button>
                <h3>Add New Move</h3>
                <label>
                    Relation:
                    <select onChange={handleRelationChange}>
                        <option value="">Select Relation</option>
                        {relationData.map(rel => (
                            <option key={rel.ID} value={rel.ID}>
                                {rel.Bedrijf}
                            </option>
                        ))}
                    </select>
                </label>
                <label>
                    Starting Address:
                    <input
                        type="text"
                        name="startingAddress"
                        value={newMove.startingAddress}
                        onChange={handleInputChange}
                    />
                </label>
                <label>
                    Destination Address:
                    <input
                        type="text"
                        name="destinationAddress"
                        value={newMove.destinationAddress}
                        onChange={handleInputChange}
                    />
                </label>
                <label>
                    Cubic Meters:
                    <input
                        type="number"
                        name="cubicMeters"
                        value={newMove.cubicMeters}
                        onChange={handleInputChange}
                    />
                </label>
                <label>
                    Extra Services:
                    <input
                        type="text"
                        name="extraServices"
                        value={newMove.extraServices}
                        onChange={handleInputChange}
                    />
                </label>
                <button onClick={handleAddMove}>Submit</button>
            </div>
        </div>
    );
};

export default AddMove;
