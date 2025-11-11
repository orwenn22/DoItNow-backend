const { Sequelize, DataTypes } = require('sequelize');
const {DATABASE_CONFIG} = require("../config/dbConfig");

//database connection
const sequelize = new Sequelize(DATABASE_CONFIG.DB, DATABASE_CONFIG.USER, DATABASE_CONFIG.PASSWORD, {
    host: DATABASE_CONFIG.HOST,
    dialect: DATABASE_CONFIG.dialect,
    port: 3306,
    operatorAliases: false
});

//ok so, basically, each model modules export a function that takes the database
//connection as a parameter. this function just defines the model, and also defines a callback
//".associate()" for the associations between the tables. then, after all the tables have been created,
//all the models with a ".associate()" method will be associated with each others.
//associations works by pair, which mean that for one association call in one model there should
//be another association call in the other model, and foreign key names should match.
//usually:
//1:n -> hasMany:BelongsTo
//n:n -> belongsToMany:belongsToMany (+ create dedicated model)
//1:1 -> i have no idea, but we don't have any relation like this anyway


const models = {
    User: require("./user.model")(sequelize),
    List: require("./list.model")(sequelize),
    Category: require("./category.model")(sequelize),
    Entry: require("./entry.model")(sequelize),
    SharedCategory: require("./sharedCategory.model")(sequelize),
    Session: require("./session.model")(sequelize),
}

//run associations
Object.values(models)
    .filter((m) => m.associate)
    .forEach((m) => m.associate(models));

console.log("this should only be displayed once, or something went wrong");
module.exports = { ...models, sequelize };