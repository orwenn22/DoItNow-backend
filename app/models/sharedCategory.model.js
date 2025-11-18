const {Sequelize, DataTypes} = require("sequelize");

/**
 *
 * @param {Sequelize} sequelize
 * @returns {*|ModelCtor<Model>|void}
 */
module.exports = (sequelize) => {
    return sequelize.define('SharedCategory', {}); //{timestamps: false} //bad?
};