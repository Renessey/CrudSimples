require('dotenv').config();

const express = require('express');
const { connectDB } = require('./config/db_mongo');
const { initPostgres } = require('./config/db_postgres');
const routeIndex = require('./routes');
const swaggerSetup = require('./swagger');
const errorHandler = require('./middleware/errorHandler');
require('./models');

const app = express();

app.use(express.json());
app.use('/api', routeIndex);
swaggerSetup(app);
app.use(errorHandler);

const initializeDatabases = async () => {
  await connectDB();
  await initPostgres();
};

module.exports = { app, initializeDatabases };
