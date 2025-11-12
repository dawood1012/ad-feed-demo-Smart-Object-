const http = require('http');
const app = require('./app');
const { connectDatabase } = require('./config/db');
const { env } = require('./config/env');
const { logger } = require('./utils/logger');

const port = env.PORT;
const server = http.createServer(app);

async function start() {
  try {
    await connectDatabase();
    server.listen(port, () => {
      logger.info(`Server listening on port ${port}`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
}

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled promise rejection', reason);
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception', error);
  process.exit(1);
});

start();

