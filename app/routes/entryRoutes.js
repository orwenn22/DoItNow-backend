const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const {createEntry, toggleEntry, deleteEntry } = require("../services/entryService");
const {checkListAccess} = require("../middleware/listMiddleware");
const {checkEntryAccess} = require("../middleware/entryMiddleware");

const router = express.Router();

// POST /api/entry/create (REQUIRE TOKEN)
// POST params : listId (the list in which the user want to create the entry) (used by checkListAccess)
//               entryTitle (the name of the entry to create)
//               date (the date of the entry)
// RESPONSE : { message: "", entry: {...} }
router.post("/create", authenticate, checkListAccess, async (req, res) => {
    try {
        const userId = req.user.userId; //from middleware
        const { listId, entryTitle, date } = req.body;

        if (!entryTitle) return res.status(400).json({ error: 'entryTitle is required' });
        if (!listId) return res.status(400).json({ error: 'listId is required' });
        if (!date) return res.status(400).json({ error: 'date is required' });

        const newEntry = await createEntry(userId, listId, entryTitle, date);

        return res.status(201).json({
            message: 'Category created successfully',
            entry: newEntry
        });
    } catch (error) {
        console.error('Error creating entry:', error);
        return res.status(500).json({ error: error.message });
    }
});


// POST /api/entry/toggle (REQUIRE TOKEN)
// POST params : entryId (the id of the entry the user wants to toggle) (used by checkEntryAccess)
// RESPONSE : { message: "", entry: {...} }
router.post("/toggle", authenticate, checkEntryAccess, async (req, res) => {
    try {
        const entryId = req.body.entryId;

        if (!entryId) return res.status(400).json({ error: 'entryId is required' });

        const entryResult = await toggleEntry(entryId);

        return res.status(201).json({
            message: 'Entry toggled successfully',
            entry: entryResult
        });
    } catch (error) {
        console.error('Error while toggling:', error);
        return res.status(500).json({ error: error.message });
    }
});


// POST /api/entry/delete (REQUIRE TOKEN)
// POST params : entryId (the id of the entry the user wants to delete) (used by checkEntryAccess)
// RESPONSE : { message: "", result: boolean }
router.post("/delete", authenticate, checkEntryAccess, async (req, res) => {
    try {
        const entryId = req.body.entryId;

        if (!entryId) return res.status(400).json({ error: 'entryId is required' });

        const result = await deleteEntry(entryId);

        return res.status(201).json({
            message: 'Entry deleted successfully',
            result: result

        })
    } catch (error) {
        console.error('Error deleting entry:', error);
        return res.status(500).json({ error: error.message });
    }
})

module.exports = router;
