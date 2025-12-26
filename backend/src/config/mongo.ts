import mongoose from 'mongoose';
import { env_config } from './env';
import { app_logger } from './logger';

export const connect_mongo = async () => {
  await mongoose.connect(env_config.mongo_uri);
  app_logger.info('mongo_connected');
};

