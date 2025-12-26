"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const http_1 = __importDefault(require("http"));
const app_1 = require("./app");
const data_source_1 = require("./config/data_source");
const mongo_1 = require("./config/mongo");
const logger_1 = require("./config/logger");
const env_1 = require("./config/env");
const socket_1 = require("./realtime/socket");
const start_server = async () => {
    if (!data_source_1.app_data_source.isInitialized) {
        await data_source_1.app_data_source.initialize();
    }
    await (0, mongo_1.connect_mongo)();
    const app = (0, app_1.build_app)();
    const server = http_1.default.createServer(app);
    (0, socket_1.init_socket)(server);
    server.listen(env_1.env_config.port, () => {
        logger_1.app_logger.info({ port: env_1.env_config.port }, 'server_started');
    });
};
start_server().catch((err) => {
    logger_1.app_logger.error({ err }, 'bootstrap_failed');
    process.exit(1);
});
