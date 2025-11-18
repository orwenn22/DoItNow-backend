const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const  { checkCategoryAccess } = require('../middleware/categoryMiddleware');
const { createList, deleteList } = require('../services/listService');
const {checkListAccess} = require("../middleware/listMiddleware");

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


// POST /api/list/delete (REQUIRE TOKEN)
// POST params: listId (the list we want to delete)
// RESPONSE : {message: "", result: boolean}
router.post('/delete', authenticate, checkListAccess, async (req, res) => {
    try {
        const listId = req.body.listId;
        if (!listId) return new Error("listId is required");

        const result = await deleteList(listId);
        res.status(201).json({ message: "list deleted successfully", result });
    } catch (err) {
        console.error("Error deleting list:", err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;