const { getEntryAsUser } = require("../services/entryService");

/**
 * Middleware that checks whether the authenticated user has access
 * to the entry specified in req.params or req.body (as entryId).
 *
 * - A user has access if they are the owner of the parent category
 *   OR if the parent category is shared with them.
 */
async function checkEntryAccess(req, res, next) {
    try {
        const userId = req.user.userId; //from authenticate middleware
        const entryId = req.params.entryId || req.body.entryId;

        if (!entryId) {
            return res.status(400).json({ error: 'Entry ID is required' });
        }

        const entry = await getEntryAsUser(userId, entryId);
        if (!entry) {
            return res.status(403).json({
                error: 'Access denied: you do not have permission for this entry'
            });
        }

        req.entry = entry;
        next();

    } catch (error) {
        console.error('checkEntryAccess error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { checkEntryAccess };