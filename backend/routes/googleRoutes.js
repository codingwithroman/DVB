const { google } = require('googleapis');
const path = require('path'); 
const fs = require('fs');

const credentials = require('./credentials.json');
const { client_id, client_secret, redirect_uris } = credentials.web;

const oAuth2Client = new google.auth.OAth2(client_id, client_secret, redirect_uris[0]);

// Generate Auth Url
app.get('/auth/google', (req, res) => {
    const authUrl = oAuth2Client.generateAuthUrl({
        acces_type: 'offline', 
        scope: ['https://www.googleapis.com/auth/calendar'],
    });
    res.redirect(authUrl);
});

// Handle Callback
app.get('/oauth2callback', async (req, res) => {
    const { code } = req.query;
    const { tokens } = await oAuth2Client.getToken(code);
    oAuth2Client.setCredentials(tokens);

    fs.writeFileSync('token.json', JSON.stringify(tokens));
    res.send('Google Calendar API authenticated successfully!')
})