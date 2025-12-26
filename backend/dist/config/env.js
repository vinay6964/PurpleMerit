"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env_config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const parse_number = (value, fallback) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
};
const parse_boolean = (value, fallback) => {
    if (!value)
        return fallback;
    if (value.toLowerCase() === 'true')
        return true;
    if (value.toLowerCase() === 'false')
        return false;
    return fallback;
};
exports.env_config = {
    port: parse_number(process.env.PORT, 4000),
    api_prefix: process.env.API_PREFIX || '/api/v1',
    db_type: process.env.DB_TYPE || 'postgres',
    postgres_url: process.env.POSTGRES_URL ||
        'postgres://postgres:postgres@localhost:5432/purple_mint',
    mongo_uri: process.env.MONGO_URI || 'mongodb://mongo:27017/purple_mint_collab',
    redis_url: process.env.REDIS_URL || 'redis://localhost:6379',
    jwt_secret: process.env.JWT_SECRET || 'dev_jwt_secret',
    refresh_secret: process.env.REFRESH_SECRET || 'dev_refresh_secret',
    access_token_ttl: process.env.ACCESS_TOKEN_TTL || '15m',
    refresh_token_ttl: process.env.REFRESH_TOKEN_TTL || '7d',
    rate_limit_window_ms: parse_number(process.env.RATE_LIMIT_WINDOW_MS, 60000),
    rate_limit_max: parse_number(process.env.RATE_LIMIT_MAX, 100),
    cors_origins: process.env.CORS_ORIGINS?.split(',').map((item) => item.trim()) || ['*'],
    feature_flags: {
        enable_job_retry: parse_boolean(process.env.FEATURE_JOB_RETRY, true),
        enable_metrics: parse_boolean(process.env.FEATURE_METRICS, true),
        enable_cache: parse_boolean(process.env.FEATURE_CACHE, true)
    }
};
