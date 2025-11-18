const { Category, SharedCategory, User} = require('../models');

async function createCategory(userId, categoryName) {
    if (!userId || !categoryName) throw new Error('createCategory: userId and categoryName are required');

    const user = await User.findByPk(userId);
    if (!user) throw new Error(`User with ID ${userId} not found`);

    //const category = await user.createCategory({ categoryName });
    const category = await Category.create({
        categoryName,
        ownerUserId: userId,
    });

    return category.get({ plain: true });
}


/**
 * get a category as a user. Returns null if the specified userid don't have access to the category, or if it doesn't exist
 * @param {number} userId
 * @param {number} categoryId
 * @returns {Promise<*>}
 */
async function getCategoryAsUser(userId, categoryId) {
    if (!userId || !categoryId) throw new Error('getCategory: userId and categoryId are required');

    const category = await Category.findByPk(categoryId);
    if (!category) return null;

    //check ownership
    if (category.ownerUserId === userId) return category;

    //check if shared
    const shared = await SharedCategory.findOne({
        where: { userId, categoryId }
    });

    if (!shared) return null;
    return category;
}


/**
 * delete a category as a user. the userid isn't the owner of the category then an error will be thrown
 * @param {number} userId
 * @param {number} categoryId
 * @returns {Promise<boolean>}
 */
async function deleteCategoryAsUser(userId, categoryId) {
    if (!userId || !categoryId) throw new Error('deleteCategory: userId and categoryId are required');

    const category = await Category.findByPk(categoryId);
    if (!category) throw new Error(`deleteCategory: category doesn't exist`);

    if (category.ownerUserId !== userId) return false;

    await category.destroy();
    return true;
}


/**
 * Share a category with a user (NOTE: this doesn't check if the user is allowed to share)
 * @param userEmail the category will be shared with this user
 * @param categoryId the category we are trying to share
 * @returns {Promise<void>}
 */
async function shareCategory(userEmail, categoryId) {
    if (!userEmail || !categoryId) throw new Error('shareCategory: userEmail and categoryId are required');

    //const user = await User.findByPk(userId);
    const user = await User.findOne({ where: { userEmail: userEmail } });
    if (!user) throw new Error(`shareCategory: user not found`);
    const userId = user.userId;

    //check if category exists
    const category = await Category.findByPk(categoryId);
    if (!category) throw new Error(`shareCategory: category not found`);

    //check if the user we are sharing with is the owner
    if (category.ownerUserId === userId) throw new Error('shareCategory: userId is owner of category');

    //check if the user already has access
    const shared = await SharedCategory.findOne({where: { userId, categoryId }});
    if (shared) throw new Error('shareCategory: category already shared with this user');

    const new_shared = await SharedCategory.create({userId, categoryId});
    return new_shared.get({ plain: true });
}


module.exports = { createCategory, getCategoryAsUser, deleteCategoryAsUser, shareCategory };