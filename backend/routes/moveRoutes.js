const express = require('express');
const auth = require('../middlewares/auth');
const Move = require('../models/Move');

const router = express.Router();

// Add a move
router.post('/verhuizingen', auth, async (req, res) => {
    console.log("Received data:", req.body);
    try {
        const move = new Move(req.body);
        await move.save();
        res.status(201).json({ message: "Move added successfully", move });
    } catch (err) {
        console.error("Error adding move:", err);
        res.status(400).json({ error: "Error adding move", details: err });
    }
});

// Fetch all moves
router.get('/verhuizingen', auth, async (req, res) => {
    try {
        const moves = await Move.find();
        console.log('Fetched moves:', moves);
        res.json(moves);
    } catch (err) {
        res.status(400).send({ error: 'Error fetching moves', details: err });
    }
});

// Update a move
router.put('/verhuizingen/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        const { relationName, planningDetails, startingAddress, destinationAddress, cubicMeters, extraServices, notes } = req.body;

        const updatedMove = await Move.findByIdAndUpdate(
            id,
            { 
                $set: {
                    relationName, 
                    planningDetails,
                    startingAddress, 
                    destinationAddress, 
                    cubicMeters, 
                    extraServices,
                    notes,
                }
            },
            { new: true, runValidators: true } // Return the updated document
        );

        res.json(updatedMove);
    } catch (err) {
        res.status(400).send({ error: 'Error updating move', details: err });
    }
});

// Delete a move
router.delete('/verhuizingen/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        await Move.findByIdAndDelete(id);
        res.json({ message: 'Move deleted successfully' });
    } catch (err) {
        res.status(400).send({ error: 'Error deleting move', details: err });
    }
});

module.exports = router;
