const { getListAsUser } = require("../services/listService");

/**
 * Middleware that checks whether the authenticated user has access
 * to the list specified in req.params or req.body (as listId).
 *
 * - A user has access if they are the owner of the parent category
 *   OR if the parent category is shared with them.
 */
async function checkListAccess(req, res, next) {
    try {
        const userId = req.user.userId; //from authenticate middleware
        const listId = req.params.listId || req.body.listId;

        if (!listId) {
            return res.status(400).json({ error: 'List ID is required' });
        }

        const list = await getListAsUser(userId, listId);
        if (!list) {
            return res.status(403).json({
                error: 'Access denied: you do not have permission for this list'
            });
        }

        req.list = list;
        next();

    } catch (error) {
        console.error('checkListAccess error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { checkListAccess };