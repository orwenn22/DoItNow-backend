const { User, Category, List, Entry } = require('../models');

async function getUserProfile(userId) {
    if (!userId) {
        throw new Error('getUserProfile: userId is required');
    }

    const user = await User.findOne({
        where: { userId },
        include: [
            {
                model: Category,
                as: 'categories', //owned categories
                include: [
                    {
                        model: List,
                        as: 'lists',
                        include: [{ model: Entry, as: 'entries' }]
                    }
                ]
            },
            {
                model: Category,
                as: 'sharedCategory', //shared categories (owned by other users)
                include: [
                    {
                        model: List,
                        as: 'lists',
                        include: [{ model: Entry, as: 'entries' }]
                    }
                ]
            }
        ]
    });

    if (!user) return null;

    //convert to plain JS object
    const userData = user.get({ plain: true });

    //merge owned and shared categories into one array
    const owned = userData.categories || [];
    const shared = userData.sharedCategory || [];

    userData.categories = [...owned, ...shared];

    //mark shared ones (probably useless because the userid is included in the /me response anyway, but could be useful for frontend)
    userData.categories = userData.categories.map(cat => ({
        ...cat,
        isShared: !owned.some(o => o.categoryId === cat.categoryId)
    }));

    //remove original field + sensitive info
    delete userData.sharedCategory;
    delete userData.userPassword;

    return userData;
}


module.exports = { getUserProfile };
