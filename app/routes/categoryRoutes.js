const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { createCategory } = require('../services/categoryService');

const router = express.Router();

// POST /api/category/create (REQUIRE TOKEN)
// POST params : categoryName (the name of the category to create)
// RESPONSE : { message: "", category: {...} }
router.post("/create", authenticate, async (req, res) => {
    try {
        const userId = req.user.userId; //from middleware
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

module.exports = router;
