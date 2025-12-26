import 'reflect-metadata';
import http from 'http';
import { build_app } from './app';
import { app_data_source } from './config/data_source';
import { connect_mongo } from './config/mongo';
import { app_logger } from './config/logger';
import { env_config } from './config/env';
import { init_socket } from './realtime/socket';

const start_server = async () => {
  if (!app_data_source.isInitialized) {
    await app_data_source.initialize();
  }
  await connect_mongo();
  const app = build_app();
  const server = http.createServer(app);
  init_socket(server);
  server.listen(env_config.port, () => {
    app_logger.info({ port: env_config.port }, 'server_started');
  });
};

start_server().catch((err) => {
  app_logger.error({ err }, 'bootstrap_failed');
  process.exit(1);
});

