"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const auth_schema_1 = require("../schemas/auth_schema");
const auth_service_1 = require("../services/auth_service");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.post('/register', (0, validate_1.validate_body)(auth_schema_1.register_schema), async (req, res) => {
    const body = req.validated_body;
    try {
        const result = await (0, auth_service_1.register_user)(body);
        res.status(201).json(result);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'register_failed';
        res.status(400).json({ message });
    }
});
router.post('/login', (0, validate_1.validate_body)(auth_schema_1.login_schema), async (req, res) => {
    const body = req.validated_body;
    try {
        const result = await (0, auth_service_1.login_user)(body);
        res.status(200).json(result);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'login_failed';
        res.status(401).json({ message });
    }
});
router.post('/refresh', (0, validate_1.validate_body)(auth_schema_1.refresh_schema), async (req, res) => {
    const body = req.validated_body;
    try {
        const result = await (0, auth_service_1.refresh_session)(body.refresh_token);
        res.status(200).json(result);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'refresh_failed';
        res.status(401).json({ message });
    }
});
router.get('/me', auth_1.auth_guard, async (req, res) => {
    res.json({ user: req.auth_user });
});
exports.default = router;
