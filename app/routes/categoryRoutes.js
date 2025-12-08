const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { createCategory, deleteCategoryAsUser,getAllCategories, shareCategory} = require('../services/categoryService');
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

        if (!categoryId) return res.status(400).json({message: 'categoryId is required'});

        //TODO: technically we could just delete the category here in less than two lines, but idk if it's a good idea
        const result = await deleteCategoryAsUser(userId, categoryId);

        return res.status(201).json({
            message: 'Request handled successfully', //TODO: different message if deleting fails?
            result
        });
    } catch (error) {
        console.error('Error creating category:', error);
        return res.status(500).json({ error: error.message });
    }
});


// TODO: maybe we want a checkCategoryOwnership middleware for this?
// POST /api/category/share (REQUIRE TOKEN)
// POST params : userEmail (the email of the user we want to share the category with)
//               categoryId (the category we want to share)
// RESPONSE : { message: "", result: {} }
router.post("/share", authenticate, checkCategoryAccess, async (req, res) => {
    try {
        const { userEmail, categoryId } = req.body;
        if (!userEmail || !categoryId) return res.status(400).json({message: 'userEmail and categoryId are required'});

        const result = await shareCategory(userEmail, categoryId);

        return res.status(201).json({
            message: "category shared successfully",
            result
        });
    } catch (error) {
        console.error('Error creating share:', error);
        return res.status(500).json({ error: error.message });
    }
});

router.get("/all", authenticate, async (req, res) => {
    try {
        const userId = req.user.userId; // Récupéré via le token
        const categories = await getAllCategories(userId);
        res.status(200).json(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ error: error.message });
    }
});
module.exports = router;
