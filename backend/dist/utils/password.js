"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verify_password = exports.hash_password = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const hash_password = async (raw) => bcryptjs_1.default.hash(raw, 10);
exports.hash_password = hash_password;
const verify_password = (raw, hashed) => bcryptjs_1.default.compare(raw, hashed);
exports.verify_password = verify_password;
