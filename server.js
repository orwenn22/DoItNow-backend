//libs
const cors = require('cors');
const express = require('express');
const {json, urlencoded} = require("express/lib/express");
const { sequelize } = require('./app/models');

//routes
const authRoutes = require('./app/routes/authRoutes');
const userRoutes = require('./app/routes/userRoutes');
const categoryRoutes = require('./app/routes/categoryRoutes');
const listRoutes = require('./app/routes/listRoutes');
const entryRoutes = require('./app/routes/entryRoutes');

const corsOption = {
    origin: 'http://localhost:5173',
    credentials:true,
}

const PORT = 8080;

const app = express();
app.use(cors(corsOption));
app.use(json());
app.use(urlencoded({extended: true}));

//generate db
sequelize.sync();

//root endpoint, mostly for debugging
app.get('/', (req, res) => {
    res.status(200).json({"doitnow": "doitnow"});
});

//Actual api routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/list', listRoutes);
app.use('/api/entry', entryRoutes);

app.listen(PORT, ()=> console.log(`Listening on ${PORT}`));
    