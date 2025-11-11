const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const  { checkCategoryAccess } = require('../middleware/categoryMiddleware');
const { createList } = require('../services/listService');

const router = express.Router();


// POST /api/list/create (REQUIRE TOKEN)
// POST params: categoryId (the category in which we want to create the list) (checked by checkCategoryAccess middleware)
//              listName (the name of the category we want to create)
// RESPONSE : { message: "", list: {...} }
router.post('/create', authenticate, checkCategoryAccess, async (req, res) => {
    try {
        const { categoryId, listName } = req.body;
        const userId = req.user.userId;

        const list = await createList(userId, categoryId, listName);
        res.status(201).json({ message: 'List created successfully', list });
    } catch (err) {
        console.error('Error creating list:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;