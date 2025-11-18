const { getCategoryAsUser } = require("../services/categoryService");

/**
 * Middleware that checks whether the authenticated user has access
 * to the category specified in req.params or req.body (as categoryId).
 *
 * - A user has access if they are the owner of the category
 *   OR if the category is shared with them.
 */
async function checkCategoryAccess(req, res, next) {
    try {
        const userId = req.user.userId; //from authenticate middleware
        const categoryId = req.params.categoryId || req.body.categoryId;

        if (!categoryId) {
            return res.status(400).json({ error: 'Category ID is required' });
        }

        const category = await getCategoryAsUser(userId, categoryId);
        if (!category) {
            return res.status(403).json({
                error: 'Access denied: you do not have permission for this category'
            });
        }

        req.category = category;
        next();

    } catch (error) {
        console.error('checkCategoryAccess error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

//TODO: checkCategoryOwnership middleware?

module.exports = {checkCategoryAccess};