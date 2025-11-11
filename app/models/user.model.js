const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    const User = sequelize.define('User', {
        userId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        userName: { type: DataTypes.STRING, allowNull: false },
        userPassword: { type: DataTypes.STRING, allowNull: false },
        userEmail: { type: DataTypes.STRING, allowNull: false, unique: true }
    });

    User.associate = (models) => {
        User.hasMany(models.List, { foreignKey: 'userId', as: 'lists' });
        User.hasMany(models.Category, { foreignKey: 'ownerUserId', as: 'categories' });
        User.hasMany(models.Entry, { foreignKey: 'userId', as: 'entriesCreated' });
        User.hasMany(models.Session, { foreignKey: 'userId', as: 'sessions' });

        // for "Shared"
        User.belongsToMany(models.Category, {
            through: 'SharedCategories',
            as: 'sharedCategory',
            foreignKey: 'userId',
            otherKey: "categoryId"
        });
    };

    return User;
};