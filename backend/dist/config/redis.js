"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redis_sub = exports.redis_pub = exports.redis_client = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const ioredis_mock_1 = __importDefault(require("ioredis-mock"));
const env_1 = require("./env");
const logger_1 = require("./logger");
const build_client = () => {
    if (process.env.NODE_ENV === 'test') {
        // ioredis-mock does not expose the same type, cast to align
        return new ioredis_mock_1.default();
    }
    return new ioredis_1.default(env_1.env_config.redis_url);
};
exports.redis_client = build_client();
exports.redis_pub = build_client();
exports.redis_sub = build_client();
const wire_redis_logging = (client) => {
    client.on('error', (err) => logger_1.app_logger.error({ err }, 'redis_error'));
};
wire_redis_logging(exports.redis_client);
wire_redis_logging(exports.redis_pub);
wire_redis_logging(exports.redis_sub);
