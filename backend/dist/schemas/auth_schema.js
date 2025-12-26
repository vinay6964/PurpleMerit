"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refresh_schema = exports.login_schema = exports.register_schema = void 0;
const zod_1 = require("zod");
exports.register_schema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
    display_name: zod_1.z.string().min(2)
});
exports.login_schema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8)
});
exports.refresh_schema = zod_1.z.object({
    refresh_token: zod_1.z.string().min(10)
});
