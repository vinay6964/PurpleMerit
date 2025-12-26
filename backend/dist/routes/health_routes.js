"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const data_source_1 = require("../config/data_source");
const redis_1 = require("../config/redis");
const router = (0, express_1.Router)();
router.get('/health', async (_req, res) => {
    const db_ready = data_source_1.app_data_source.isInitialized;
    const redis_ready = redis_1.redis_client.status === 'ready';
    res.json({ status: 'ok', db_ready, redis_ready });
});
exports.default = router;
