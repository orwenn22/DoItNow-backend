const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    const Category = sequelize.define('Category', {
        categoryId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        categoryName: { type: DataTypes.STRING, allowNull: false }
    });

    Category.associate = (models) => {
        Category.belongsTo(models.User, { foreignKey: 'ownerUserId', as: 'owner' });
        Category.hasMany(models.List, { foreignKey: 'categoryId', as: 'lists' }); //onDelete: 'CASCADE', hooks: true

        //for "Shared"
        Category.belongsToMany(models.User, {
            through: models.SharedCategory,
            as: 'sharedWith',
            foreignKey: 'categoryId',
            otherKey: 'userId'
        });
    };

    return Category;
};
