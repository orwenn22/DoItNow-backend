const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    const List = sequelize.define('List', {
        listId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        listName: { type: DataTypes.STRING, allowNull: false }
    });

    List.associate = (models) => {
        List.belongsTo(models.User, { foreignKey: 'userId', as: 'creator' });
        List.belongsTo(models.Category, { foreignKey: 'categoryId', as: 'category' }); //onDelete: 'CASCADE'
        List.hasMany(models.Entry, { foreignKey: 'listId', as: 'entries' }); //onDelete: 'CASCADE', hooks: true
    };

    return List;
};
