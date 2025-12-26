"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cache_delete = exports.cache_get_json = exports.cache_set_json = void 0;
const redis_1 = require("../config/redis");
const cache_set_json = async (key, value, ttl_seconds) => {
    await redis_1.redis_client.set(key, JSON.stringify(value), 'EX', ttl_seconds);
};
exports.cache_set_json = cache_set_json;
const cache_get_json = async (key) => {
    const raw = await redis_1.redis_client.get(key);
    return raw ? JSON.parse(raw) : null;
};
exports.cache_get_json = cache_get_json;
const cache_delete = async (key) => {
    await redis_1.redis_client.del(key);
};
exports.cache_delete = cache_delete;
