const { User, List, Entry } = require('../models');
const {getListAsUser} = require("./listService");

/**
 *
 * @param {number} userId the id of the user creating the entry
 * @param {number} listId the id of the parent category of the list
 * @param {string} entryTitle name of the new entry
 * @param {string} dateString the date as a string
 * @returns {Promise<*>}
 */
async function createEntry(userId, listId, entryTitle, dateString) {
    if (!userId || !listId || !entryTitle) {
        throw new Error('createList: userId, listId and entryTitle are required');
    }

    const date = (!dateString) ? new Date() : new Date(dateString);

    //check if user exists
    const user = await User.findByPk(userId);
    if (!user) {
        throw new Error(`User with ID ${userId} not found`);
    }

    //check if list exists
    const list = await List.findByPk(listId);
    if (!list) {
        throw new Error(`List with ID ${listId} not found`);
    }

    const entry = await Entry.create({
        entryTitle,
        entryDate: date,
        entryDescription: "",
        entryStatus: false,

        //foreign keys
        listId,
        userId
    });

    return entry.get({ plain: true });
}


async function getEntryAsUser(userId, entryId) {
    if (!userId || !entryId) throw new Error('getEntryAsUser: userId and entryId are required');

    const entry = await Entry.findByPk(entryId);
    if (!entry) return null;

    //check if user can access the list
    const list = await getListAsUser(userId, entry.listId);
    if (!list) return null;

    return entry.get({ plain: true });
}


async function toggleEntry(entryId) {
    if (!entryId) throw new Error('toggleEntry: entryId is required');

    const entry = await Entry.findByPk(entryId);
    if (!entry) return new Error('toggleEntry: entry not found');

    entry.entryStatus = !entry.entryStatus;

    await entry.save();

    return entry.get({ plain: true });
}

async function deleteEntry(entryId) {
    if (!entryId) throw new Error('deleteEntry: entryId is required');

    const entry = await Entry.findByPk(entryId);
    if (!entry) return new Error('entryId is required');

    await entry.destroy();
    return true;
}

module.exports = { createEntry, getEntryAsUser, toggleEntry, deleteEntry };