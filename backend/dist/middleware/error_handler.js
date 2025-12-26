"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.error_handler = void 0;
const logger_1 = require("../config/logger");
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const error_handler = (err, req, res, _next) => {
    logger_1.app_logger.error({ err, path: req.path }, 'unhandled_error');
    res.status(500).json({ message: 'internal_error' });
};
exports.error_handler = error_handler;
