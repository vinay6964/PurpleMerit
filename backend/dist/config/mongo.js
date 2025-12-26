"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connect_mongo = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
const logger_1 = require("./logger");
const connect_mongo = async () => {
    await mongoose_1.default.connect(env_1.env_config.mongo_uri);
    logger_1.app_logger.info('mongo_connected');
};
exports.connect_mongo = connect_mongo;
