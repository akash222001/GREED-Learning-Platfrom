const User = require('../modules/User');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const user = await User.create({
            name,
            email,
            password_hash: password,
            role: role || 'STUDENT'
        });
        res.status(201).json({ message: 'User registered successfully!', userId: user.id });
    } catch (err) {
        res.status(400).json({ error: 'Registration failed', details: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user || user.password_hash !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '10h' }
        );

        res.json({ message: 'Login successful', token, role: user.role });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
};
