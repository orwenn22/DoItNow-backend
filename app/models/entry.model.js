const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    const Entry = sequelize.define('Entry', {
        entryId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        entryTitle: { type: DataTypes.STRING, allowNull: false },
        entryDate: { type: DataTypes.DATE, allowNull: false },
        entryDescription: { type: DataTypes.TEXT },
        entryStatus: { type: DataTypes.BOOLEAN, allowNull: false },
    });

    Entry.associate = (models) => {
        Entry.belongsTo(models.List, { foreignKey: 'listId', as: 'list' }); //onDelete: cascade ?
        Entry.belongsTo(models.User, { foreignKey: 'userId', as: 'creator' });
    };

    return Entry;
};
