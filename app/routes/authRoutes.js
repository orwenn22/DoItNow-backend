const express = require('express');
const { registerUser, loginUser } = require('../services/authService');
const { getUserProfile, createCategory } = require('../services/userService');
const { Session } = require('../models');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/register
// POST params : userName (name of the user to create)
//               userEamil (email of the user to create)
//               userPassword (password of the user)
router.post('/register', async (req, res) => {
    try {
        console.log(req.body);
        const { userName, userEmail, userPassword } = req.body;

        if (!userName || !userEmail || !userPassword) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const user = await registerUser({ userName, userEmail, userPassword });
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// POST /api/auth/login
// POST params : userEmail (email of the user) TODO : login with username instead? also make usernames and emails unique in db?
//               userPassword (password of the user)
// RESPONSE { message: "", TOKEN: "verylonganduniquestringprobablyidk" }
router.post('/login', async (req, res) => {
    try {
        const { userEmail, userPassword } = req.body;

        if (!userEmail || !userPassword) {
            return res.status(400).json({ error: 'Missing email or password' });
        }

        const token = await loginUser(userEmail, userPassword);
        res.json({ message: 'Login successful', token });
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
});


// POST /api/auth/logout (REQUIRE TOKEN)
//TODO: make this a GET since it doesn't require parameters?
router.post('/logout', authenticate, async (req, res) => {
    try {
        const token = req.token;
        await Session.destroy({ where: { sessionToken: token } });
        res.json({ message: 'Logged out successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Could not log out' });
    }
});


module.exports = router;
