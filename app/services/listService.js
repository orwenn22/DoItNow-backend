const { User, Category, List, Entry} = require('../models');
const { getCategoryAsUser} = require("./categoryService");

/**
 * NOTE: checking if the user has access to the category should be done at the route level with the checkCategoryAccess middleware
 * @param {number} userId the id of the user creating the list
 * @param {number} categoryId the id of the parent category of the ist
 * @param {string} listName name of the new list
 * @returns {Promise<*>}
 */
async function createList(userId, categoryId, listName) {
    if (!userId || !categoryId || !listName) {
        throw new Error('createList: userId, categoryId and listName are required');
    }

    //check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
        throw new Error(`User with ID ${userId} not found`);
    }

    //check if category exists
    const category = await Category.findByPk(categoryId);
    if (!category) {
        throw new Error(`Category with ID ${categoryId} not found`);
    }

    //const category = await user.createCategory({ categoryName });
    const list = await List.create({
        listName,
        userId,
        categoryId,
    });

    return list.get({ plain: true });
}


async function getListAsUser(userId, listId) {
    if(!userId || !listId) throw new Error('getUser: userId and listId are required');

    const list = await List.findByPk(listId);
    if (!list) return null;

    //check if user can access the category
    const category = await getCategoryAsUser(userId, list.categoryId);
    if (!category) return null;

    return category;
}


async function deleteList(listId) {
    if (!listId) throw new Error('deleteList: listId is required');

    const list = await List.findByPk(listId);
    if (!list) return new Error("can't find list");

    await list.destroy();
    return true;
}

module.exports = { createList, getListAsUser, deleteList }