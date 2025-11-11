const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { createCategory } = require('../services/categoryService');
const {createEntry} = require("../services/entryService");
const {checkListAccess} = require("../middleware/listMiddleware");

const router = express.Router();

// POST /api/entry/create (REQUIRE TOKEN)
// POST params : listId (the list in which the user want to create the entry) (used by checkListAccess)
//               entryTitle (the name of the entry to create)
// RESPONSE : { message: "", entry: {...} }
router.post("/create", authenticate, checkListAccess, async (req, res) => {
    try {
        const userId = req.user.userId; //from middleware
        const { listId, entryTitle } = req.body;

        if (!entryTitle) return res.status(400).json({ error: 'entryTitle is required' });
        if (!listId) return res.status(400).json({ error: 'listId is required' });

        const newEntry = await createEntry(userId, listId, entryTitle);

        return res.status(201).json({
            message: 'Category created successfully',
            entry: newEntry
        });
    } catch (error) {
        console.error('Error creating category:', error);
        return res.status(500).json({ error: error.message });
    }
})

module.exports = router;
