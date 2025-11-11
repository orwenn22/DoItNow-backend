const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    const Session = sequelize.define("Session", {
        sessionId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        sessionToken: { type: DataTypes.STRING, allowNull: false, unique: true },
        //expiresAt: { type: DataTypes.DATE,  allowNull: false }, //overkill?
    });

    Session.associate = (models) => {
        Session.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user',
            onDelete: "CASCADE" //if a user is deleted, we want to destroy all of his sessions
        });
    };

    return Session;
}