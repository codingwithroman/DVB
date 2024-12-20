const express = require('express');
const auth = require('../middlewares/auth');
const { google } = require('googleapis');
const path = require('path'); 
const fs = require('fs');

const router = express.Router();

const credentials = require('../credentials.json');
const { client_id, client_secret, redirect_uris } = credentials.web;

const oAuth2Client = new google.auth.OAuth2(client_id, client_secret, redirect_uris[0]);

// Generate Auth Url
router.get('/auth/google', (req, res) => {
    const authUrl = oAuth2Client.generateAuthUrl({
        access_type: 'offline', 
        scope: ['https://www.googleapis.com/auth/calendar'],
        prompt: 'consent', 
    });
    console.log('Redirecting to:', authUrl);
    res.redirect(authUrl);
});

// Handle Callback
router.get('/oauth2callback', async (req, res) => {
    console.log('OAuth2 Callback reached'); // Log to confirm route is hit
    try {
        const { code } = req.query; // Log received query parameters
        console.log('Authorization code:', code);
        const { tokens } = await oAuth2Client.getToken(code); // Log tokens
        console.log('Tokens received:', tokens);
        
        if (!tokens.refresh_token) {
            console.error('No refresh token received');
            return res.status(400).send('Auth failed: no refresh token');
        }


        oAuth2Client.setCredentials(tokens);
        fs.writeFileSync('token.json', JSON.stringify(tokens)); // Log token storage
        console.log('Tokens saved:', tokens);


        res.redirect('/success'); 
    } catch (error) {
        console.error('Error handling /oauth2callback:', error); // Log detailed errors
        res.status(500).send('An error occurred during authentication.');
    }
});

module.exports = { router, oAuth2Client };