const express = require('express');
const { getUserProfile, createCategory } = require('../services/userService');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/user/me (REQUIRE TOKEN)
router.get('/me', authenticate, async (req, res) => {
    try {
        res.json(await getUserProfile(req.user.userId));
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user info' });
    }
});


module.exports = router;
