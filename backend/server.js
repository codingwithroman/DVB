require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const bcrypt = require('bcrypt');
const auth = require('./middlewares/auth');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const soap = require('strong-soap').soap;
const moveRoutes = require('./routes/moveRoutes');
const {router: googleRoutes} = require('./routes/googleRoutes');



const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use('/api', moveRoutes);
app.use('/google', googleRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const url = 'https://soap.e-boekhouden.nl/soap.asmx?wsdl';
const requestArgs = {
    Username: process.env.EBOEKHOUDEN_USERNAME,
    SecurityCode1: process.env.EBOEKHOUDEN_SECURITY_CODE_1,
    SecurityCode2: process.env.EBOEKHOUDEN_SECURITY_CODE_2
};
const options = {
    envelopeKey: "soap",
    wsdl_options: {
        xmlKey: "$xml",
        overrideRootElement: {
            namespace: "xmlns:soap",
        },
    },
};

let sessionID;

soap.createClient(url, options, function (err, client) {
    if (err) throw err;

    client.OpenSession(requestArgs, function (err, result) {
        if (err) throw err;
        sessionID = result.OpenSessionResult.SessionID;
        console.log("Session started: ", sessionID);
    });
});



app.listen(5000, () => console.log('Server running on port 5000'));

app.post('/register', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).send({ message: 'User registered succesfully'});
    } catch (error) {
        res.status(400).send({ error: 'Registration failed' });
    }
});


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
        console.log('User not found');
        return res.status(404).send({ error: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) { 
        console.log('Invalid password');
        return res.status(400).send({ error: 'Invalid password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    console.log('Generated token:', token);
    res.send({ token, firstName: user.firstName });
});

// server side verification protected routes
app.get('/dashboard', auth, (req, res) => {
    res.send('This is your dashboard. Only authenticated users can see this!');
});

// verhuizingen page protected route
app.get('/verhuizingen', auth, (req, res) => {
    console.log('Verhuizingen route accessed');
    res.send('This is the verhuizingen page. Only authenticated users can see this!');
});



// klanten pagina routes
app.get('/klanten', auth, (req, res) => {
    console.log('Klanten route accessed');

    soap.createClient(url, options, function (err, client) {
        if (err) return res.status(500).send({ error: "SOAP Client Error" });
    
        client.GetRelaties(
            {
                SessionID: sessionID,
                SecurityCode2: requestArgs.SecurityCode2,
                cFilter: {}, // Optional filter for relations
            },
            function (err, result) {
                if (err) {
                    console.error('API Error:', err);
                    return res.status(500).send({ error: "API Error", details: err });
                }
        
                const relations = result.GetRelatiesResult.Relaties?.cRelatie || [];
                // console.log('Fetched relations:', relations); // Log fetched relations for debugging
                res.json(relations);
                }
        );
    });
});

// update relatie route
app.put('/klanten/update', auth, (req, res) => {
    console.log("Update route accessed, payload:", req.body);
    
    const { ID, Code, Bedrijf, Adres, Postcode, Plaats, Telefoon, Email } = req.body;

    soap.createClient(url, options, function (err, client) {
        if (err) return res.status(500).send({ error: "SOAP Client Error" });

        const updateParams = {
            SessionID: sessionID,
            SecurityCode2: requestArgs.SecurityCode2,
            oRel: {
                ID: req.body.ID,
                Code: req.body.Code,
                Bedrijf: req.body.Bedrijf,
                Adres: req.body.Adres,
                Postcode: req.body.Postcode,
                Plaats: req.body.Plaats,
                Telefoon: req.body.Email,
                Email: req.body.Email,
                BP: "P",
            },
        };

        console.log("Sending update parameters to SOAP API:", updateParams);

        client.UpdateRelatie(updateParams, (err, result) => {
            if (err) {
                console.error("API Error: ", err);
                return res.status(500).send({ error: "API Error", details: err });
            }

            console.log("Update Relation:", result);
            res.json({ message: "Relation updated succesfully", result });
        });
    });
});

// add relatie route
app.post('/klanten/add', auth, (req, res) => {
    const { Code, Bedrijf, Adres, Postcode, Plaats, Telefoon, Email } = req.body;

    soap.createClient(url, options, function (err, client) {
        if (err) return res.status(500).send({ error: "SOAP Client Error" });

        const addParams = {
            SessionID: sessionID,
            SecurityCode2: requestArgs.SecurityCode2,
            oRel: {
                Code, // Unique Code
                Bedrijf, // Name
                Adres, // Address
                Postcode,
                Plaats, // City
                Telefoon, // Phone
                Email, // Email 
                BP: 'P', // Assume 'P' for private relation
            },
        };

        console.log("Adding relation with parameters:", addParams);

        client.AddRelatie(addParams, (err, result) => {
            if (err) {
                console.error("API Error:", err);
                return res.status(500).send({ error: "API Error", details: err });
            }

            console.log("Add Relation Response:", result);
            res.json({ message: "Relation added successfully", result });
        });
    });
});
