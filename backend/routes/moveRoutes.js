const express = require('express');
const auth = require('../middlewares/auth');
const Move = require('../models/Move');
const fs = require('fs');
const { google } = require('googleapis');
const { oAuth2Client } = require('./googleRoutes');

const router = express.Router();

function combineDateAndTime(dateString, timeString) {
    // Parse the date part
    const date = new Date(dateString); // This is already in ISO 8601
    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date: ${dateString}`);
    }

    // Extract hours and minutes from the time string
    const [hours, minutes] = timeString.split(':').map(Number);
    if (isNaN(hours) || isNaN(minutes)) {
        throw new Error(`Invalid time: ${timeString}`);
    }

    // Combine the date with the time
    date.setHours(hours, minutes, 0, 0); // Set hours and minutes in UTC
    return date;
}


// Add a move
router.post('/verhuizingen', auth, async (req, res) => {
    console.log("Received data:", req.body);
    try {
        console.log('Incoming move data:', req.body);

        const move = new Move(req.body);
        await move.save();
        console.log('Move saved to database:', move);
        
        const tokens = JSON.parse(fs.readFileSync('token.json'));
        console.log('Loaded Google API tokens:', tokens);

        oAuth2Client.setCredentials(tokens);

        const calendar = google.calendar({ version: 'v3', auth: oAuth2Client });
        
        const startDateTime = combineDateAndTime(move.planningDetails.moveDate, move.planningDetails.moveTime);
        const endDateTime = combineDateAndTime(
            move.planningDetails.moveDate,
            calculateEndTime(move.planningDetails.moveTime, move.planningDetails.moveDuration)
        );

        const event = {
            summary: `Move for ${move.relationName}`,
            description: move.notes || 'No additional notes.',
            start: {
                dateTime: startDateTime.toISOString(),
                timeZone: 'Europe/Amsterdam',
            },
            end: {
                dateTime: endDateTime.toISOString(),
                timeZone: 'Europe/Amsterdam',
            },
        };

        console.log('Google Calendar Event data:', event);

        const calendarEvent = await calendar.events.insert({
            calendarId: 'primary',
            resource: event,
        });
        console.log('Google Calendar Event created:', calendarEvent.data); 

        move.planningDetails.moveEventId = calendarEvent.data.id;
        await move.save();
        
        res.status(201).json({ message: "Move added successfully", move });
    } catch (err) {
        console.error("Error adding move:", err);
        res.status(400).json({ error: "Error adding move", details: err });
    }
});

function calculateEndTime(startTime, duration) {
    const numericDuration = parseFloat(duration.split(' ')[0]);
    if (isNaN(numericDuration)) {
        throw new Error(`Invalid duration format: ${duration}`);
    }

    const [hours, minutes] = startTime.split(':').map(Number);
    if (isNaN(hours) || isNaN(minutes)) {
        throw new Error(`Invalid startTime format: ${startTime}`);
    }

    const totalMinutes = hours * 60 + minutes + numericDuration * 60;

    const endHours = Math.floor(totalMinutes / 60) % 24;
    const endMinutes = totalMinutes % 60;

    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
}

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
