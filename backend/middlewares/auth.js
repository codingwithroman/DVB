const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    
    // const token = req.header('Authorization');
    const token = req.header('Authorization')?.split(' ')[1]; // This gets the token after "Bearer"
    console.log('Authorization Header: ', token);
    
    if (!token) return res.status(401).send({ error: 'Access denied' });

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        console.log('Verified Token: ', verified);
        req.user = verified;
        next();
    } catch (error) {
        console.error('Token verification error: ', error);
        res.status(400).send({ error: 'Invalid token' });
    }
}