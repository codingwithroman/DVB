require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');
const bcrypt = require('bcrypt');
const auth = require('./middlewares/auth');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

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
    res.send({ token });
});

// server side verification protected routes
app.get('/dashboard', auth, (req, res) => {
    res.send('This is your dashboard. Only authenticated users can see this!');
});

app.get('/verhuizingen', auth, (req, res) => {
    console.log('Verhuizingen route accessed');
    res.send('This is the verhuizingen page. Only authenticated users can see this!');
});

app.get('/klanten', auth, (req, res) => {
    res.send('This is the klanten page. Only authenticated users can see this!');
});