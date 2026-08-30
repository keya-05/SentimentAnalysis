import { logger } from './logger';

logger.info('Server started on port 5000');
logger.debug('Debugging user object...');
logger.warn('Low disk space');
logger.error('Failed to connect to database');

import dotenv from 'dotenv';
dotenv.config();

import app from './src/app';


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`Server started on http://localhost:${PORT}`);
});
