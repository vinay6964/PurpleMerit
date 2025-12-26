"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.role_guard = exports.auth_guard = void 0;
const token_1 = require("../utils/token");
const auth_guard = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) {
        res.status(401).json({ message: 'missing_token' });
        return;
    }
    const [, token] = header.split(' ');
    if (!token) {
        res.status(401).json({ message: 'invalid_token' });
        return;
    }
    try {
        const payload = (0, token_1.verify_access_token)(token);
        req.auth_user = payload;
        next();
    }
    catch {
        res.status(401).json({ message: 'unauthorized' });
    }
};
exports.auth_guard = auth_guard;
const role_guard = (allowed_roles) => (req, res, next) => {
    const workspace_id = req.params.workspace_id ||
        req.params.id ||
        req.query.workspace_id ||
        req.body.workspace_id;
    if (!workspace_id || !req.auth_user) {
        res.status(403).json({ message: 'forbidden' });
        return;
    }
    const role = req.auth_user.roles.find((item) => item.workspace_id === workspace_id);
    if (!role || !allowed_roles.includes(role.role)) {
        res.status(403).json({ message: 'forbidden' });
        return;
    }
    next();
};
exports.role_guard = role_guard;
