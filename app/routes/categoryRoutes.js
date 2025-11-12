const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { createCategory, deleteCategoryAsUser} = require('../services/categoryService');
const { checkCategoryAccess } = require("../middleware/categoryMiddleware");

const router = express.Router();

// POST /api/category/create (REQUIRE TOKEN)
// POST params : categoryName (the name of the category to create)
// RESPONSE : { message: "", category: {...} }
router.post("/create", authenticate, async (req, res) => {
    try {
        const userId = req.user.userId; //from authenticate middleware
        const { categoryName } = req.body;

        if (!categoryName) {
            return res.status(400).json({ error: 'categoryName is required' });
        }

        const newCategory = await createCategory(userId, categoryName);

        return res.status(201).json({
            message: 'Category created successfully',
            category: newCategory
        });
    } catch (error) {
        console.error('Error creating category:', error);
        return res.status(500).json({ error: error.message });
    }
})


// POST /api/category/delete (REQUIRE TOKEN)
// POST params : categoryId (the category the user wants to delete)
// RESPONSE : { message: "", result: boolean }
router.post("/delete", authenticate, checkCategoryAccess, async (req, res) => {
    try {
        const userId = req.user.userId; //from authenticate middleware
        const { categoryId } = req.body;

        //TODO: technically we could just delete the category here in less than two lines, but idk if it's a good idea
        const result = await deleteCategoryAsUser(userId, categoryId);

        return res.status(201).json({
            message: 'Request handled successfully', //TODO: different message if deleting fails?
            result
        })
    } catch (error) {
        console.error('Error creating category:', error);
        return res.status(500).json({ error: error.message });
    }
})

module.exports = router;
