const mongoose = require('mongoose');
const { env } = require('./env');
const { logger } = require('../utils/logger');

let isConnected = false;

async function connectDatabase() {
  if (isConnected) {
    return mongoose.connection;
  }

  try {
    await mongoose.connect(env.MONGODB_URI, {
      maxPoolSize: 10,
    });
    isConnected = true;
    logger.info('Connected to MongoDB');
    return mongoose.connection;
  } catch (error) {
    logger.error('MongoDB connection error', error);
    throw error;
  }
}

module.exports = { connectDatabase };

