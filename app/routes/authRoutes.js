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
// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        console.log("Reçu du frontend:", req.body); // Pour le debug

        // 1. We take the info send by the Frontend (username, email, password)
        const { username, email, password } = req.body;

        // 2. Verification
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Missing required fields (username, email, password)' });
        }

        /// 3. The service is called by mapping to the names of your BDD (userName, userEmail...)
        //   transformation of 'username' to 'userName' here
        const user = await registerUser({ 
            userName: username, 
            userEmail: email, 
            userPassword: password 
        });

        res.status(201).json({ message: 'User registered successfully', user });
    } catch (err) {
        console.error(err);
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
