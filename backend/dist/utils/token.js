"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verify_refresh_token = exports.verify_access_token = exports.sign_refresh_token = exports.sign_access_token = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const sign_access_token = (payload) => jsonwebtoken_1.default.sign(payload, env_1.env_config.jwt_secret, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expiresIn: env_1.env_config.access_token_ttl
});
exports.sign_access_token = sign_access_token;
const sign_refresh_token = (payload) => jsonwebtoken_1.default.sign(payload, env_1.env_config.refresh_secret, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expiresIn: env_1.env_config.refresh_token_ttl
});
exports.sign_refresh_token = sign_refresh_token;
const verify_access_token = (token) => jsonwebtoken_1.default.verify(token, env_1.env_config.jwt_secret);
exports.verify_access_token = verify_access_token;
const verify_refresh_token = (token) => jsonwebtoken_1.default.verify(token, env_1.env_config.refresh_secret);
exports.verify_refresh_token = verify_refresh_token;
