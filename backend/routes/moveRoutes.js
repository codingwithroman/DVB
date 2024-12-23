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
        
        // Create Move Event
        if (move.planningDetails.moveDate && move.planningDetails.moveTime && move.planningDetails.moveDuration) {
            const startDateTime = combineDateAndTime(move.planningDetails.moveDate, move.planningDetails.moveTime);
            const endDateTime = combineDateAndTime(
            move.planningDetails.moveDate,
            calculateEndTime(move.planningDetails.moveTime, move.planningDetails.moveDuration)
        );
            
            const moveEvent = {
                summary: move.cubicMeters ? (`Verhuizing ${move.relationName} ${move.cubicMeters}m³`) : (`Verhuizing ${move.relationName}`),
                description: move.notes || 'No additional notes.',
                location: `${move.startingAddress.address}, ${move.startingAddress.postcode} ${move.startingAddress.city}`,
                start: {
                    dateTime: startDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
                end: {
                    dateTime: endDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
            };

            console.log('Google Calendar Event data:', moveEvent);

            const createdMoveEvent = await calendar.events.insert({
                calendarId: 'primary',
                resource: moveEvent,
            });
            console.log('Google Calendar Event created:', createdMoveEvent.data); 
            move.planningDetails.moveEventId = createdMoveEvent.data.id;
        }

        // Create Visit Event
        if (move.planningDetails.houseVisit === 'Ja') {
            const visitStartDateTime = combineDateAndTime(move.planningDetails.visitDate, move.planningDetails.visitTime);
            const visitEndDateTime = new Date(visitStartDateTime.getTime() + 30 * 60 * 1000);

            const visitEvent = {
                summary: `Bezichtiging ${move.relationName}`,
                description: move.notes || 'no notes',
                location: `${move.startingAddress.address}, ${move.startingAddress.postcode} ${move.startingAddress.city}`,
                colorId: 9,
                start: {
                    dateTime: visitStartDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
                end: {
                    dateTime: visitEndDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
            };

            const createdVisitEvent = await calendar.events.insert({
                calendarId: 'primary',
                resource: visitEvent,
            });
            console.log('Visit Event created:', createdVisitEvent.data);
            move.planningDetails.visitEventId = createdVisitEvent.data.id;
        }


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
        const updatedMoveData = req.body;

        const tokens = JSON.parse(fs.readFileSync('token.json'));
        oAuth2Client.setCredentials(tokens);

        const calendar = google.calendar({ version: 'v3', auth: oAuth2Client });

        // Update the move in the database first
        const updatedMove = await Move.findByIdAndUpdate(id, updatedMoveData, {
            new: true,
            runValidators: true,
        });

        // in existing move item: create new google calendar MOVE event or update existing MOVE event
        if (updatedMove.planningDetails.moveDate && updatedMove.planningDetails.moveTime && updatedMove.planningDetails.moveDuration) {
            const startDateTime = combineDateAndTime(updatedMove.planningDetails.moveDate, updatedMove.planningDetails.moveTime);
            const endDateTime = combineDateAndTime(
                updatedMove.planningDetails.moveDate,
                calculateEndTime(updatedMove.planningDetails.moveTime, updatedMove.planningDetails.moveDuration)
            );

            const eventDetails = {
                summary: updatedMove.cubicMeters
                    ? `Verhuizing ${updatedMove.relationName} ${updatedMove.cubicMeters}m³`
                    : `Verhuizing ${updatedMove.relationName}`,
                description: updatedMove.notes || 'No additional notes.',
                location: `${updatedMove.startingAddress.address}, ${updatedMove.startingAddress.postcode} ${updatedMove.startingAddress.city}`,
                start: {
                    dateTime: startDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
                end: {
                    dateTime: endDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
            };

            if (updatedMove.planningDetails.moveEventId) {
                // Update the existing Google Calendar event
                await calendar.events.update({
                    calendarId: 'primary',
                    eventId: updatedMove.planningDetails.moveEventId,
                    resource: eventDetails,
                });
            } else {
                // Create a new Google Calendar event
                const createdEvent = await calendar.events.insert({
                    calendarId: 'primary',
                    resource: eventDetails,
                });

                // Save the new event ID in the database
                updatedMove.planningDetails.moveEventId = createdEvent.data.id;
                await updatedMove.save();
            }
        }

        // in existing move item: create new google calendar VISIT event or update existing VISIT event
        if (updatedMove.planningDetails.houseVisit === 'Ja') {
            const visitStartDateTime = combineDateAndTime(updatedMove.planningDetails.visitDate, updatedMove.planningDetails.visitTime);
            const visitEndDateTime = new Date(visitStartDateTime.getTime() + 30 * 60 * 1000);

            const visitEvent = {
                summary: `Bezichtiging ${updatedMove.relationName}`,
                description: updatedMove.notes || 'no notes',
                location: `${updatedMove.startingAddress.address}, ${updatedMove.startingAddress.postcode} ${updatedMove.startingAddress.city}`,
                colorId: 9,
                start: {
                    dateTime: visitStartDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
                end: {
                    dateTime: visitEndDateTime.toISOString(),
                    timeZone: 'Europe/Amsterdam',
                },
            };

            if (updatedMove.planningDetails.visitEventId) {
                // Update the existing Google Calendar event
                await calendar.events.update({
                    calendarId: 'primary',
                    eventId: updatedMove.planningDetails.visitEventId,
                    resource: visitEvent,
                });
            } else {
                // Create a new Google Calendar event
                const createdVisitEvent = await calendar.events.insert({
                    calendarId: 'primary',
                    resource: visitEvent,
                });

                // Save the new event ID in the database
                updatedMove.planningDetails.visitEventId = createdVisitEvent.data.id;
                await updatedMove.save();
            }
        }


        res.json(updatedMove);
    } catch (err) {
        console.error('Error updating move:', err);
        res.status(400).send({ error: 'Error updating move', details: err });
    }
});


// Delete a move
router.delete('/verhuizingen/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;

        // Fetch the move to get event IDs before deleting it
        const move = await Move.findById(id);
        if (!move) {
            return res.status(404).json({ error: 'Move not found' });
        }

        // Load Google Calendar API credentials
        const tokens = JSON.parse(fs.readFileSync('token.json'));
        oAuth2Client.setCredentials(tokens);

        const calendar = google.calendar({ version: 'v3', auth: oAuth2Client });

        // Function to delete a Google Calendar event
        const deleteEvent = async (eventId) => {
            try {
                await calendar.events.delete({
                    calendarId: 'primary',
                    eventId: eventId,
                });
                console.log(`Event with ID ${eventId} deleted successfully.`);
            } catch (error) {
                if (error.code === 404) {
                    console.log(`Event with ID ${eventId} not found. It might have already been deleted.`);
                } else {
                    throw new Error(`Failed to delete event with ID ${eventId}: ${error.message}`);
                }
            }
        };

        // Delete MOVE event if it exists
        if (move.planningDetails.moveEventId) {
            await deleteEvent(move.planningDetails.moveEventId);
        }

        // Delete VISIT event if it exists
        if (move.planningDetails.visitEventId) {
            await deleteEvent(move.planningDetails.visitEventId);
        }

        // Delete the move from the database
        await Move.findByIdAndDelete(id);

        res.json({ message: 'Move and associated events deleted successfully' });
    } catch (err) {
        console.error('Error deleting move:', err);
        res.status(400).send({ error: 'Error deleting move', details: err.message });
    }
});


module.exports = router;
